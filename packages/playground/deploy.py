"""Publishes a built playground (web.sh) as a release: content-hashed assets (.gz / .gzb / .br), SFDELTA1 wasm
patches against recent bases, a minified boot index.html, the previous two releases' hashed assets hard-linked in
(never recursively), and an atomic `current` swap. PG_DEPLOY_ROOT overrides the release root (tests)."""
from __future__ import annotations

from pathlib import Path
import gzip
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile

COMPRESSIBLE = {'.wasm', '.js', '.mjs', '.html', '.css', '.svg', '.json', '.delta'}
HASHED_ASSET_RE = re.compile(r'\.[0-9a-f]{12}\.(?:wasm|js|mjs|css|woff2)(?:\.gz|\.gzb|\.br)?$')
DELTA_ASSET_RE = re.compile(r'^[0-9a-f]{12}-[0-9a-f]{12}\.delta(?:\.gz|\.gzb|\.br)?$')
RETAIN_PREV_RELEASES = 2
EXPECTED = {
    'index.html',
    'invar_playground.wasm',
    'host.js',
    'host_webgpu.js',
    'pion_host_bridge.mjs',
    'pion_wasm_rt_web.min.mjs',
}
# The library's face (packages/desktop_tokens/fonts: Inter Variable 4.1, SIL OFL 1.1, the subset the wasm carries) as
# WOFF2, served beside the boot page so its words are set in the face the app's then are, at the app's tracking.
FACE_WOFF2 = Path(__file__).resolve().parent.parent / 'desktop_tokens' / 'fonts' / 'InterVariable.woff2'
PHOTOS_DIR = Path(__file__).resolve().parent / 'assets' / 'photos'
# The demos' clip, its first frame and their sound.
MEDIA_DIR = Path(__file__).resolve().parent / 'assets' / 'media'
# The faces the home page sets its looks in (WOFF2, each asked for as its look is likely next).
FACES_DIR = Path(__file__).resolve().parent / 'assets' / 'faces'
# The #/create Liquid Glass wallpaper (fixed filename matching web.sh; already JPEG-compressed, no .gz/.br twins).
AQUA_WALLPAPER_JPG = Path(__file__).resolve().parent / 'assets' / 'os-x-panther-aqua.jpg'
# The site's own icon and the picture a link to it is shown by.
SITE_DIR = Path(__file__).resolve().parent / 'assets' / 'site'
BRANDS_DIR = Path(__file__).resolve().parent / 'assets' / 'brands'
# The boot page's letter spacing by size, in em: desktop_tokens' TextStyle::tracking (type.pion), the size's nearest
# style at or under it (tracking_at).
TRACKING_EM = {11: '.004em', 12: '-.002em', 13: '-.006em', 14: '-.01em', 16: '-.014em', 18: '-.018em', 20: '-.022em', 24: '-.025em'}
# The sidebar's places as the boot page shows them (affect_sidebar.pion's, in its order: test_deploy.cjs holds the two
# alike): the route that lights a row, its name, its count.
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'scripts'))
import icon_catalog  # noqa: E402

BOOT_PLACES = [
    ('lib', 'Library', None),
    ('saved', 'Saved', None),
    ('styles', 'Product Styles', 21),
    ('colors', 'Colors', 17),
    ('icons', 'Icons', len(icon_catalog.read(icon_catalog.LIST.read_text()).icons)),
    ('create', 'Create', None),
]
# (as many Desktop components as the registry has: said once, in its test, which counts them)
BOOT_DESKTOP = int(re.search(r'expected (\d+) Desktop components', (Path(__file__).resolve().parent / 'src' / 'playground_test.pion').read_text(encoding='utf-8')).group(1))
MAX_DELTA_BASES = 5
DELTA_KEEP_RATIO = 0.85


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def find_esbuild(root: Path) -> str | None:
    env_bin = (os.environ.get('INVAR_ESBUILD') or '').strip()
    if env_bin and Path(env_bin).is_file():
        return env_bin
    for cand in [
        shutil.which('esbuild'),
        str(root / 'tools' / 'node_modules' / '.bin' / 'esbuild'),
        str(root.parent / '_esb_local' / 'node_modules' / '.bin' / 'esbuild'),
    ]:
        if cand and Path(cand).is_file():
            return cand
    return None


def minify_inline_js(code: str, root: Path) -> str:
    esb = find_esbuild(root)
    if esb:
        res = subprocess.run(
            [esb, '--loader=js', '--minify', '--target=es2022'],
            input=code,
            text=True,
            capture_output=True,
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip()
    return code


def precompress_files(files: list[Path], skip_existing_gz: bool = True) -> None:
    targets = [p for p in files if p.is_file() and p.suffix in COMPRESSIBLE]
    for p in targets:
        gz = p.with_name(p.name + '.gz')
        if skip_existing_gz and gz.is_file() and gz.stat().st_mtime >= p.stat().st_mtime:
            continue
        gz.write_bytes(gzip.compress(p.read_bytes(), compresslevel=9, mtime=0))
    node = shutil.which('node')
    br_targets = [
        p for p in targets
        if not (skip_existing_gz and p.with_name(p.name + '.br').is_file()
                and p.with_name(p.name + '.br').stat().st_mtime >= p.stat().st_mtime)
    ]
    if node and br_targets:
        script = (
            "const fs=require('fs'),zlib=require('zlib');"
            "for(const f of process.argv.slice(1)){"
            "const out=f+'.br';"
            "const raw=fs.readFileSync(f);"
            "const br=zlib.brotliCompressSync(raw,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:11}});"
            "fs.writeFileSync(out,br);}"
        )
        subprocess.run([node, '-e', script, *[str(p) for p in br_targets]], check=True)


def precompress_dir(d: Path) -> None:
    targets = [p for p in sorted(d.rglob('*')) if p.is_file() and p.suffix in COMPRESSIBLE]
    precompress_files(targets, skip_existing_gz=True)


def register_wasm_base(root: Path, wasm_path: Path) -> str:
    """Register an existing WASM binary into releases/wasm-deltas as a historical base."""
    store_dir = root / 'releases' / 'wasm-deltas'
    store_dir.mkdir(parents=True, exist_ok=True)
    bases_file = store_dir / 'bases.json'
    history: list[str] = []
    if bases_file.is_file():
        try:
            parsed = json.loads(bases_file.read_text('utf-8'))
            if isinstance(parsed, list):
                history = [x.lower() for x in parsed if isinstance(x, str) and len(x) == 64]
        except Exception:
            history = []
    sha = sha256_bytes(wasm_path.read_bytes())
    dst = store_dir / f'{sha}.wasm'
    if not dst.is_file():
        shutil.copy2(wasm_path, dst)
    updated = [sha] + [x for x in history if x != sha]
    bases_file.write_text(json.dumps(updated[:MAX_DELTA_BASES], indent=2) + '\n', 'utf-8')
    return sha


def generate_wasm_deltas(root: Path, release_dir: Path, wasm_path: Path, new_sha: str, new_gz_len: int) -> dict:
    """Maintain recent WASM bases in releases/wasm-deltas and emit SFDELTA1 patches."""
    delta_tool = root / 'tools' / 'scripts' / 'wasm-delta.mjs'
    node = shutil.which('node')
    if not delta_tool.is_file() or not node:
        return {}

    store_dir = root / 'releases' / 'wasm-deltas'
    store_dir.mkdir(parents=True, exist_ok=True)
    bases_file = store_dir / 'bases.json'
    history: list[str] = []
    if bases_file.is_file():
        try:
            parsed = json.loads(bases_file.read_text('utf-8'))
            if isinstance(parsed, list):
                history = [x.lower() for x in parsed if isinstance(x, str) and len(x) == 64]
        except Exception:
            history = []

    deltas_map: dict = {}
    out_deltas_dir = release_dir / 'deltas'
    new12 = new_sha[:12]

    for old_sha in history[:MAX_DELTA_BASES]:
        if old_sha == new_sha:
            continue
        old_wasm = store_dir / f'{old_sha}.wasm'
        if not old_wasm.is_file():
            continue
        old12 = old_sha[:12]
        cached_delta = store_dir / f'{old_sha}-{new_sha}.delta'
        if not cached_delta.is_file():
            res = subprocess.run(
                [
                    node,
                    str(delta_tool),
                    'make',
                    '--old', str(old_wasm),
                    '--new', str(wasm_path),
                    '--name', 'invar_playground.wasm',
                    '--out', str(cached_delta),
                ],
                capture_output=True,
                text=True,
            )
            if res.returncode != 0:
                print(f'warn: delta make failed for {old12}->{new12}: {res.stderr.strip()}', file=sys.stderr)
                continue
            if not cached_delta.is_file():
                print(f'warn: delta make wrote nothing for {old12}->{new12}', file=sys.stderr)
                continue
        raw_delta = cached_delta.read_bytes()
        gz_delta = gzip.compress(raw_delta, compresslevel=9, mtime=0)
        if len(gz_delta) >= DELTA_KEEP_RATIO * new_gz_len:
            continue
        out_deltas_dir.mkdir(parents=True, exist_ok=True)
        fname = f'{old12}-{new12}.delta'
        dst = out_deltas_dir / fname
        dst.write_bytes(raw_delta)
        dst.with_name(fname + '.gz').write_bytes(gz_delta)
        # .gzb raw gzip payload for DecompressionStream("gzip") + legacy serve.py zero-restart compat
        dst.with_name(fname + '.gzb').write_bytes(gz_delta)
        deltas_map[old12] = {
            'u': f'./deltas/{fname}',
            'gz': f'./deltas/{fname}.gzb',
            'b': len(raw_delta),
            'gzB': len(gz_delta),
        }

    # Record current WASM as newest base and prune older bases
    new_base = store_dir / f'{new_sha}.wasm'
    if not new_base.is_file():
        shutil.copy2(wasm_path, new_base)
    updated = [new_sha] + [x for x in history if x != new_sha]
    kept = updated[:MAX_DELTA_BASES]
    bases_file.write_text(json.dumps(kept, indent=2) + '\n', 'utf-8')
    kept_set = set(kept)
    for stale in store_dir.glob('*.wasm'):
        if stale.stem not in kept_set:
            try:
                stale.unlink()
            except OSError:
                pass
    return deltas_map


def build_boot_html(manifest: dict, root: Path, keep_font_preload: bool = False) -> str:
    manifest_json = json.dumps(manifest, separators=(',', ':'))
    font_preload = (
        '<link rel="preload" href="./inter.woff2" as="font" type="font/woff2" crossorigin>'
        if keep_font_preload else ''
    )
    font_wait_js = (
        'let fd=0,f1=()=>fd=1,fp=Promise.resolve().then(()=>Y.__mbhost?.faceAddAsync?.(1,"./inter.woff2",0)).then(f1,f1);'
        'if(!fd){let ft=0;await Promise.race([fp,new Promise(x=>{ft=setTimeout(x,180)})]);clearTimeout(ft)}'
        if keep_font_preload else ''
    )
    face = manifest.get('face')
    face_preload = (
        f'<link rel="preload" href="{face["u"]}" as="font" type="font/woff2" crossorigin>' if face else ''
    )
    # (Inter Variable, its weight axis whole: every weight the shell sets drawn from the one file, swapped in as it
    # arrives; preloaded, it is there before the wasm that sets the same face)
    face_css = (
        '@font-face{font-family:"Inter Variable";font-style:normal;font-weight:100 900;font-display:swap;'
        f'src:url({face["u"]}) format("woff2")}}' if face else ''
    )
    # (with home's pictures the boot script asks for the program's scripts itself, once those are in: `clear`)
    script_preloads = '' if manifest.get('shell') else (
        f'<link rel="preload" href="{manifest["host"]["u"]}" as="script">'
        f'<link rel="modulepreload" href="{manifest["rt"]["u"]}">'
        f'<link rel="modulepreload" href="{manifest["bridge"]["u"]}">'
    )
    preloads = f'{face_preload}{script_preloads}{font_preload}'

    boot_js_raw = f"""(()=>{{
const M={manifest_json};
const Y=window,D=document,K=location,W=WebAssembly,N=()=>performance.now(),F=n=>+n.toFixed(2);
const q=new URLSearchParams(K.search),dk=q.get("dark"),pg=(q.get("pg")||"").split(","),cw=q.get("wasm");
const LS_PG="invar-ui-playground-v1",LS_WH="invar-ui-pg-wasm-h",SS_RL="invar-ui-pg-stale-r";

// 0ms synchronous theme / sidebar / language / route resolution before first paint.
// Reads what storage.mjs writes: JSON of [key, line] pairs (also plain lines or {{key: line}}), the main key then the
// old spill key, with state.pion's St::load rules: `pg dark 1|0`, `pg side 0|1`, `pg glass 1|0`, `lang -1 <tag>`, and an
// old `pg zh 1|0` over the language said (the bare `dark 1` / `side 0` / `glass 1` / `lang <tag>` still read).
const LT=t=>{{t=String(t||"").toLowerCase();return t.startsWith("zh")?"zh":t.startsWith("ko")?"ko":t.startsWith("ja")?"ja":t.startsWith("de")?"de":t.startsWith("es")?"es":"en"}};
let isDark=null,sideOpen=true,lang="",glass=false,said="",legacy="";
const readSetting=k=>{{try{{return Y.localStorage?.getItem(k)}}catch{{return null}}}};
let settings=[readSetting(LS_PG),readSetting("invar-ui-playground-pending")];
if(settings.every(v=>v==null))settings=[readSetting("invar-component-playground-v1"),readSetting("invar-component-playground-pending")];
for(const raw of settings){{
  try{{
    if(!raw)continue;
    const v=JSON.parse(raw);
    const ls=Array.isArray(v)?v.map(e=>Array.isArray(e)?e[1]:e):(v&&typeof v==="object"?Object.values(v):[]);
    for(const ln of ls){{
      if(typeof ln!=="string")continue;
      let w=ln.trim().split(/\\s+/);
      if(w[0]==="pg")w=w.slice(1);
      else if(w[0]==="lang"){{if(w[1]==="-1")w=w.slice(1);if(w.length>=2&&w[1])said=LT(w[1]);continue}}
      if(w.length<2)continue;
      const x=w[1];
      if(w[0]==="dark")isDark=x==="1";
      else if(w[0]==="side")sideOpen=x!=="0";
      else if(w[0]==="glass")glass=x==="1";
      else if(w[0]==="zh"){{if(x==="1")legacy="zh";else if(x==="0")legacy="en";else legacy=""}}
    }}
  }}catch{{}}
}}
lang=legacy||said;
if(pg.includes("dark"))isDark=true;
else if(pg.includes("light"))isDark=false;
if(pg.includes("collapsed"))sideOpen=false;
if(pg.includes("glass"))glass=true;
for(const l of["en","zh","ko","ja","de","es"])if(pg.includes(l))lang=l;
if(dk==="0"||dk==="1")isDark=dk==="1";
if(isDark===null)isDark=false;
if(!lang)lang=LT(Y.navigator?.language||"en");
const de=D.documentElement;
de.className=isDark?"d":"l";
if(de.style)de.style.colorScheme=isDark?"dark":"light";
try{{D.querySelector?.('meta[name="theme-color"]')?.setAttribute("content",isDark?"#0F0F0F":"#F2F2F2")}}catch{{}}
const hs=K.hash||"";
const route=(!hs||hs==="#"||hs==="#/")?"home":(hs==="#/components"||hs==="#/design-system"||hs==="#/device"||hs==="#/desktop-preview"||hs==="#/desktop-preview/"||hs==="#/cases"||hs.startsWith("#/cases/"))?"lib":(hs==="#/desktop"||hs.startsWith("#/desktop/"))?"desktop":(hs==="#/styles"||hs.startsWith("#/styles/"))?"styles":(hs==="#/colors"||hs==="#/colors/")?"colors":(hs==="#/icons"||hs.startsWith("#/icons/"))?"icons":hs==="#/saved"?"saved":(hs==="#/create"||hs.startsWith("#/create/"))?"create":"detail";
if(de.dataset){{
  de.dataset.side=sideOpen?"1":"0";
  de.dataset.lang=lang;
  de.dataset.glass=glass?"1":"0";
  de.dataset.route=route;
  de.dataset.page=route==="lib"?"lib":"other";
}}

// Home's first screen as pictures of the page itself (shell_shots.mjs), up as soon as they are here: the words in this
// language, of the width whose column is the nearest to this window's (it is what they wrap in), and the wall, of the
// nearest width. The wall is made as wide as the room it has here, as its columns are (each card as tall as ever); the
// words are never scaled, the top line's end keeps to the window's right edge, without the mark at its start.
let shellUp=false;
const shots=[];
if(route==="home"&&M.shell&&Y.innerWidth>0&&Y.Image){{
  const S=M.shell,w=Y.innerWidth,th=isDark?"dark":"light",second=w=>w<960?w:w<1180?440:Math.min(820,Math.max(524,w*.29));
  const col=w=>w<960?w:Math.min(480,second(w)-96);
  const near=(t,ok,far=k=>Math.abs(k-w))=>{{let b=0;for(const k in t||{{}})if(ok(+k)&&(!b||far(+k)<far(b)))b=+k;return b}};
  const show=(name,u,vs)=>{{
    const i=new Y.Image();i.fetchPriority="high";
    shots.push(new Promise(a=>{{i.addEventListener("load",a);i.addEventListener("error",a)}}));
    i.src=u;
    const up=()=>{{de.style.setProperty(name,`url(${{u}})`);for(const k in vs)de.style.setProperty(k,vs[k]+"px");shellUp=true;p.shellMs=F(N())}};
    (i.decode?i.decode():new Promise((a,b)=>{{i.onload=a;i.onerror=b}})).then(up,()=>{{}});
  }};
  const wt=S.words?.[lang]?.[th],wp=w>860&&w<960?0:near(wt,k=>(k>=960)===(w>=960)&&(k>=1180)===(w>=1180),k=>Math.abs(col(k)-col(w))*1e4+Math.abs(k-w));
  if(wp)show("--sw",`./shell/words-${{lang}}-${{th}}-${{wp}}.${{wt[wp]}}.webp`,{{"--sww":wp,"--swl":Math.max(0,w-wp)+160}});
  const at=S.wall?.[th],ap=w<960?0:near(at,k=>(k>=1180)===(w>=1180));
  if(ap){{const x=second(ap),z=(w-second(w))/(ap-x);show("--sa",`./shell/wall-${{th}}-${{ap}}.${{at[ap]}}.webp`,{{"--saw":ap*z,"--sah":S.high,"--sax":-x*z,"--say":-S.bar}})}}
}}

const customWasm=cw&&/^\\.\\/(?!.*\\.\\.)[A-Za-z0-9._-]+\\.wasm$/.test(cw)?cw:null;
const hasDS=typeof DecompressionStream==="function";
const abs=u=>new URL(u,K.href).href;
const p=Y.__perf={{wasmUrl:customWasm||M.wasm.u,wasmFetchMs:0,compileInstantiateMs:0,gpuInitMs:0,firstFrameMs:0,navToFirstFrameMs:0,wasmBytes:0,memoryMB:0,frameCount:0,frameTimesMs:[],wasmSource:"",jsSource:"",webgpuSource:"",wireBytes:0,deltaBytes:0}};
Y.__invarReady=!1;
const em=d=>{{try{{Y.__invarBoot?.(d)}}catch{{}}try{{Y.dispatchEvent(new CustomEvent("invar:boot",{{detail:d}}))}}catch{{}}}};

// Same-origin static URL fallback for host.js resolveWgpuCompanionUrl()
if(M.webgpu)Y.__invarWebgpuUrl=M.webgpu.u;
// Mirrors AFK-surf/invar web/host.js autoFallbackReason() (mobile + Safari/WebKit desktop)
// so browsers that auto-fallback to WebGL2 download 0 bytes of host_webgpu.
const isAutoFb=()=>{{
  try{{
    const nav=Y.navigator||(typeof navigator!=="undefined"?navigator:null);
    if(!nav)return false;
    if(nav.userAgentData&&nav.userAgentData.mobile===true)return true;
    const up=String(nav.userAgentData?.platform||""),np=String(nav.platform||""),ua=String(nav.userAgent||"");
    const mr=/iphone|ipad|ipod|ios|ipados|android|mobile/i,tr=/\\btablet\\b(?!\\s*pc)/i;
    if(mr.test(up)||mr.test(np)||mr.test(ua)||tr.test(up)||tr.test(np)||tr.test(ua))return true;
    const mt=Number(nav.maxTouchPoints)||0;
    if((/mac/i.test(up)||/mac/i.test(np)||/macintosh/i.test(ua))&&mt>1)return true;
    if(!/win|mac/i.test(up+" "+np+" "+ua)&&mt>0&&typeof Y.orientation==="number")return true;
    if(/^linux\\s+(?:armv|aarch64)/i.test(np)&&/x86_64/i.test(ua)&&mt>1)return true;
    if(/applewebkit/i.test(ua)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(ua))return true;
    return false;
  }}catch{{return false}}
}};
const rawB=(q.get("INVAR_WEB_BACKEND")??q.get("MBUI_WEB_BACKEND")??"").trim().toLowerCase();
const hasGpu=(()=>{{try{{const nav=Y.navigator||(typeof navigator!=="undefined"?navigator:null);return !!(nav?.gpu&&typeof nav.gpu.requestAdapter==="function")}}catch{{return false}}}})();
const wantWgpu=!!M.webgpu&&hasGpu&&(rawB==="webgpu"||((!rawB||rawB==="auto")&&!isAutoFb()));

const openCache=()=>{{try{{return "caches"in Y&&Y.caches?Y.caches.open("invar-ui-pg-v2").catch(()=>null):Promise.resolve(null)}}catch{{return Promise.resolve(null)}}}};

async function cleanPrefix(cache,keepUrl,re){{
  if(!cache)return;
  try{{
    const ks=await cache.keys();
    for(const req of ks){{if(req.url!==keepUrl&&re.test(req.url))cache.delete(req).catch(()=>{{}});}}
  }}catch{{}}
}}

const bust=(u,n)=>n?u+(u.includes("?")?"&":"?")+"r="+n:u;
const sleep=ms=>new Promise(a=>setTimeout(a,ms));
async function retryLoad(fn,canRetry=()=>true,delays=[250,750]){{
  let err;
  for(let n=0;n<=delays.length;n++){{
    try{{return await fn(n)}}catch(e){{
      err=e;
      if(n===delays.length||!canRetry(e))throw e;
      await sleep(delays[n]);
    }}
  }}
  throw err;
}}
const FETCH_TIMEOUT_MS=30000;
const BOOT_HINT_MS=1200;
const ERR_TXT={{
  title:{{en:"Failed to load",zh:"加载失败",ko:"불러오지 못했습니다",ja:"読み込みに失敗しました",de:"Laden fehlgeschlagen",es:"No se pudo cargar"}},
  stopped:{{en:"This page stopped after an error.",zh:"页面因错误已停止运行。",ko:"오류로 인해 이 페이지가 중지되었습니다.",ja:"エラーが発生したため、このページは停止しました。",de:"Diese Seite wurde nach einem Fehler angehalten.",es:"Esta página se detuvo tras un error."}},
  reload:{{en:"Reload",zh:"重新加载",ko:"새로고침",ja:"再読み込み",de:"Neu laden",es:"Recargar"}},
  timeout:{{en:"Loading timed out after {{s}}s",zh:"加载超时（{{s}} 秒）",ko:"{{s}}초 후 불러오기 시간이 초과되었습니다",ja:"{{s}}秒後に読み込みがタイムアウトしました",de:"Zeitüberschreitung beim Laden nach {{s}} s",es:"Tiempo de carga agotado tras {{s}} s"}}
}};
const errTxt=(k,s)=>{{
  const m=ERR_TXT[k],t=m[lang]||m.en;
  return s===undefined?t:t.replace("{{s}}",String(s));
}};
const mkTimeoutErr=ms=>{{const e=Error(errTxt("timeout",Math.round(ms/1000)));e.timedOut=true;return e}};
const withTimeout=(fn,ms=FETCH_TIMEOUT_MS)=>{{
  let ac=null,tm=0,to=false,ab=false;
  const te=()=>mkTimeoutErr(ms);
  const cancel=()=>{{ab=true;try{{ac?.abort()}}catch{{}}}};
  const abortP=new Promise((_,rej)=>{{
    if(typeof AbortController==="function")ac=new AbortController();
    tm=setTimeout(()=>{{
      to=true;
      rej(te());
      cancel();
    }},ms);
  }});
  return Promise.race([Promise.resolve().then(()=>fn(ac?ac.signal:undefined,()=>to||ab)),abortP])
    .catch(err=>{{if(!to)cancel();throw to?te():err}})
    .finally(()=>{{tm&&clearTimeout(tm)}});
}};
const importMod=u=>retryLoad(n=>withTimeout(()=>import(bust(u,n)),FETCH_TIMEOUT_MS),e=>e?.name!=="SyntaxError"&&!e?.timedOut);

function loadScript(url,timeoutMs){{
  return new Promise((res,rej)=>{{
    let done=false,tm=0;
    const s=D.createElement("script");
    s.src=url;
    const fin=(ok,err)=>{{
      if(done)return;
      done=true;
      tm&&clearTimeout(tm);
      s.onload=s.onerror=null;
      if(!ok)try{{s.remove?.()}}catch{{}}
      ok?res():rej(err||Error("Failed to load "+url));
    }};
    s.onload=()=>fin(true);
    s.onerror=()=>fin(false,Error("Failed to load "+url));
    if(timeoutMs)tm=setTimeout(()=>{{const e=Error("timeout "+url);e.timedOut=true;fin(false,e)}},timeoutMs);
    (D.head||D.documentElement).appendChild(s);
  }});
}}

// Native same-origin <script> tags so V8 caches parsed bytecode on disk (zero Blob/createObjectURL).
// host.<h>.js is already preloaded in <head>; host_webgpu.<h>.js loads & executes strictly before host.js
// when wantWgpu is true, with 2500ms timeout fallback; 0 bytes downloaded on mobile/Safari/no-GPU.
async function loadHostAndWgpu(){{
  if(wantWgpu){{
    try{{
      await loadScript(M.webgpu.u,2500);
      p.webgpuSource="http";
    }}catch{{
      p.webgpuSource="fallback";
    }}
  }}
  await retryLoad(n=>loadScript(bust(M.host.u,n),FETCH_TIMEOUT_MS),e=>!e?.timedOut);
  return "http";
}}

async function fetchDeltaBytes(dInfo,signal,expired){{
  const tryOne=async(url,decompress)=>{{
    const res=await fetch(url,signal?{{signal}}:undefined);
    if(expired?.()||signal?.aborted)throw Error("aborted");
    if(!res.ok)throw Error("HTTP "+res.status);
    if(decompress&&hasDS&&res.body){{
      const ab=await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
      return new Uint8Array(ab);
    }}
    const ab=await res.arrayBuffer();
    if(decompress&&hasDS){{
      const out=await new Response(new Response(ab).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
      return new Uint8Array(out);
    }}
    return new Uint8Array(ab);
  }};
  if(hasDS&&dInfo.gz){{
    try{{return await tryOne(dInfo.gz,true)}}catch(e){{if(expired?.()||signal?.aborted)throw e}}
  }}
  return tryOne(dInfo.u,false);
}}

let pendingCacheSave=null;
const wasmRe=/\\/invar_playground\\.[0-9a-f]{{12}}\\.wasm$/;

const concatChunks=(chunks,len)=>{{
  if(chunks.length===1&&chunks[0].byteLength===len)return chunks[0];
  const out=new Uint8Array(len);
  let off=0;
  for(const c of chunks){{out.set(c,off);off+=c.byteLength}}
  return out;
}};
const xhrFetchWithStall=(url,ms=FETCH_TIMEOUT_MS,total=0)=>new Promise((res,rej)=>{{
  const xhr=new XMLHttpRequest();
  let tm=0,stalled=false,done=false;
  const te=()=>mkTimeoutErr(ms);
  const clear=()=>{{if(tm){{clearTimeout(tm);tm=0}}}};
  const fail=e=>{{if(done)return;done=true;clear();rej(e)}};
  const bump=()=>{{
    clear();
    tm=setTimeout(()=>{{
      stalled=true;
      const e=te();
      fail(e);
      try{{xhr.abort()}}catch{{}}
    }},ms);
  }};
  try{{
    xhr.open("GET",url,true);
    xhr.responseType="arraybuffer";
  }}catch(e){{rej(e);return}}
  xhr.onreadystatechange=()=>{{
    if(done||xhr.readyState!==2)return;
    if(xhr.status&&(xhr.status<200||xhr.status>=300)){{
      const e=Error("HTTP "+xhr.status);e.httpStatus=xhr.status;
      fail(e);
      try{{xhr.abort()}}catch{{}}
      return;
    }}
    bump();
  }};
  xhr.onprogress=ev=>{{
    if(done||stalled)return;
    bump();
    if(total&&ev?.loaded)em({{phase:"fetch",loaded:Math.min(ev.loaded,total),total,progress:Math.min(1,ev.loaded/total)}});
  }};
  xhr.onload=()=>{{
    if(done)return;
    if(stalled){{fail(te());return}}
    if(xhr.status<200||xhr.status>=300){{
      const e=Error("HTTP "+xhr.status);e.httpStatus=xhr.status;
      fail(e);
      return;
    }}
    done=true;
    clear();
    res(new Uint8Array(xhr.response));
  }};
  xhr.onerror=()=>fail(stalled?te():Error("Failed to load "+url));
  xhr.onabort=()=>fail(stalled?te():Error("aborted"));
  bump();
  try{{xhr.send()}}catch(e){{fail(e)}}
}});
const readReaderWithStall=(reader,ac,ms=FETCH_TIMEOUT_MS,total=0)=>new Promise((res,rej)=>{{
  let tm=0,stalled=false,done=false,loaded=0;
  const chunks=[];
  const te=()=>mkTimeoutErr(ms);
  const clear=()=>{{if(tm){{clearTimeout(tm);tm=0}}}};
  const fail=e=>{{if(done)return;done=true;clear();rej(stalled?te():e)}};
  const bump=()=>{{
    clear();
    tm=setTimeout(()=>{{
      stalled=true;
      const e=te();
      try{{reader.cancel?.(e)?.catch?.(()=>{{}})}}catch{{}}
      try{{ac?.abort(e)}}catch{{}}
      fail(e);
    }},ms);
  }};
  const pump=()=>{{
    if(done)return;
    bump();
    Promise.resolve().then(()=>reader.read()).then(r=>{{
      if(done)return;
      if(stalled){{fail(te());return}}
      if(r.done){{
        const bytes=concatChunks(chunks,loaded);
        done=true;
        clear();
        res(bytes);
        return;
      }}
      const v=r.value;
      if(v&&v.byteLength){{
        const u=v instanceof Uint8Array?v:new Uint8Array(v.buffer||v,v.byteOffset||0,v.byteLength);
        chunks.push(u);
        loaded+=u.byteLength;
        if(total)em({{phase:"fetch",loaded:Math.min(loaded,total),total,progress:Math.min(1,loaded/total)}});
      }}
      pump();
    }}).catch(fail);
  }};
  pump();
}});
const canStreamFetch=()=>{{
  if(typeof Response!=="function")return true;
  try{{return !!new Response("").body?.getReader}}catch{{return false}}
}};
const fetchWithStall=(url,init,ms=FETCH_TIMEOUT_MS,total=0)=>{{
  if(!canStreamFetch()&&typeof XMLHttpRequest==="function"){{
    return xhrFetchWithStall(url,ms,total).then(bytes=>({{bytes,stalled:()=>false,err:()=>Error("timeout"),stop:()=>{{}},done:()=>{{}}}}));
  }}
  let ac=typeof AbortController==="function"?new AbortController():null;
  let tm=0,stalled=false,loaded=0,tsCtrl=null,rejHead=null;
  const te=()=>mkTimeoutErr(ms);
  const clear=()=>{{if(tm){{clearTimeout(tm);tm=0}}}};
  const headP=new Promise((_,rej)=>{{rejHead=rej}});
  const bump=()=>{{
    clear();
    tm=setTimeout(()=>{{
      stalled=true;
      const e=te();
      try{{tsCtrl?.error(e)}}catch{{}}
      try{{ac?.abort(e)}}catch{{}}
      rejHead?.(e);
    }},ms);
  }};
  const opts=ac?Object.assign({{}},init,{{signal:ac.signal}}):init;
  bump();
  return Promise.race([Promise.resolve().then(()=>fetch(url,opts)),headP]).then(res=>{{
    clear();
    rejHead=null;
    if(!res.ok){{const e=Error("HTTP "+res.status);e.httpStatus=res.status;throw e}}
    if(res.body&&typeof res.body.pipeThrough==="function"&&typeof TransformStream==="function"&&typeof Response==="function"){{
      try{{
        const ts=new TransformStream({{
          start(ctrl){{tsCtrl=ctrl}},
          transform(chunk,ctrl){{
            if(stalled){{ctrl.error(te());return}}
            bump();
            loaded+=chunk?.byteLength||0;
            if(total)em({{phase:"fetch",loaded:Math.min(loaded,total),total,progress:Math.min(1,loaded/total)}});
            ctrl.enqueue(chunk);
          }},
          flush(){{clear();tsCtrl=null}}
        }});
        const outRes=new Response(res.body.pipeThrough(ts),{{status:res.status,statusText:res.statusText,headers:res.headers}});
        bump();
        return {{res:outRes,stalled:()=>stalled,err:te,stop:clear,done:()=>{{clear();if(stalled)throw te()}}}};
      }}catch(err){{
        clear();
        tsCtrl=null;
        if(typeof res.body?.getReader!=="function"||res.body.locked)throw err;
      }}
    }}
    if(typeof res.body?.getReader==="function"){{
      return readReaderWithStall(res.body.getReader(),ac,ms,total).then(bytes=>({{bytes,stalled:()=>false,err:te,stop:()=>{{}},done:()=>{{}}}}));
    }}
    if(typeof XMLHttpRequest==="function"){{
      try{{ac?.abort()}}catch{{}}
      return xhrFetchWithStall(url,ms,total).then(bytes=>({{bytes,stalled:()=>false,err:te,stop:()=>{{}},done:()=>{{}}}}));
    }}
    return {{res,stalled:()=>stalled,err:te,stop:clear,done:()=>{{clear();if(stalled)throw te()}}}};
  }},err=>{{clear();rejHead=null;throw stalled?te():err}});
}};
async function compileWasmResponse(res,t0,isStalled){{
  const k=N();
  const ct=res.headers?.get?.("content-type")||"";
  let mod;
  if(W.compileStreaming&&/^\\s*application\\/wasm/.test(ct)){{
    const fb=res.clone?.();
    try{{
      mod=await W.compileStreaming(res);
      fb?.body?.cancel?.().catch?.(()=>{{}});
    }}catch(err){{
      if(err?.timedOut||isStalled?.()){{fb?.body?.cancel?.().catch?.(()=>{{}});throw err}}
      if(fb)res=fb;
    }}
  }}
  if(!mod){{
    const ab=await res.arrayBuffer();
    if(isStalled?.())throw Error("aborted");
    p.wasmBytes=ab.byteLength;
    mod=await W.compile(ab);
  }}
  return {{mod,compileMs:N()-k,fetchMs:k-t0}};
}}

const canRetryWasm=e=>e?.httpStatus!==404&&!e?.timedOut;
const sha256Hex=async buf=>{{
  const d=await Y.crypto.subtle.digest("SHA-256",buf);
  return Array.from(new Uint8Array(d),b=>b.toString(16).padStart(2,"0")).join("");
}};
async function fetchAndCompileWasm(url,init,t0){{
  const fh=await fetchWithStall(url,init,FETCH_TIMEOUT_MS,M.wasm.b);
  try{{
    if(fh.bytes){{
      const k=N();
      p.wasmBytes=fh.bytes.byteLength;
      const mod=await W.compile(fh.bytes);
      return {{mod,compileMs:N()-k,fetchMs:k-t0}};
    }}
    const out=await compileWasmResponse(fh.res,t0,fh.stalled);
    fh.done();
    return out;
  }}catch(e){{fh.stop();throw fh.stalled()?fh.err():e}}
}}

// 0.05ms synchronous localStorage dispatch (zero caches.open on hot/cold critical path):
// - Warm hit (saved === M.wasm.h): compileStreaming(fetch(M.wasm.u)) -> browser HTTP cache + V8 WASM code cache!
//   If revalidation or network fails (e.g. past 10m max-age), fall back to SHA-256-verified CacheStorage, then retry with ?r=n.
// - Cross-version upgrade (M.deltas[saved]): SFDELTA1 patch from CacheStorage old base -> W.compile(patched)!
// - Cold load: compileStreaming(fetch(M.wasm.u)) immediately at t=0, persist to CacheStorage after first frame!
async function loadWasm(){{
  const t0=N();
  if(customWasm){{
    const fh=await fetchWithStall(customWasm,undefined,FETCH_TIMEOUT_MS,0);
    try{{
      const ab=fh.bytes||await fh.res.arrayBuffer();
      fh.done();
      const k=N();
      const mod=await W.compile(ab);
      p.wasmSource="custom";
      p.wasmBytes=ab.byteLength;
      p.wireBytes+=ab.byteLength;
      return {{mod,fetchMs:k-t0,compileMs:N()-k}};
    }}catch(e){{fh.stop();throw fh.stalled()?fh.err():e}}
  }}
  const key=abs(M.wasm.u);
  p.wasmBytes=M.wasm.b;
  let saved="";
  try{{saved=Y.localStorage?.getItem(LS_WH)||""}}catch{{}}

  // 1. Warm hit: same wasm hash -> direct compileStreaming(fetch) hits HTTP cache + V8 WASM compiled code cache
  if(saved===M.wasm.h){{
    try{{
      const out=await fetchAndCompileWasm(M.wasm.u,undefined,t0);
      p.wasmSource="http-cache";
      return out;
    }}catch(firstErr){{
      try{{
        const ab=await withTimeout(async(_sig,expired)=>{{
          const cache=await openCache();
          if(expired()||!cache)return null;
          const hit=await cache.match(key);
          if(expired()||!hit||!hit.ok)return null;
          const buf=await hit.arrayBuffer();
          if(expired())return null;
          if(M.wasm.sha){{
            if(!Y.crypto?.subtle)throw Error("Cannot verify cached wasm");
            const got=await sha256Hex(buf);
            if(expired())return null;
            if(got!==M.wasm.sha){{
              cache.delete(key).catch(()=>{{}});
              throw Error("Cache sha mismatch");
            }}
          }}
          if(expired())return null;
          return buf;
        }},10000);
        if(ab){{
          const k=N();
          const mod=await W.compile(ab);
          p.wasmBytes=ab.byteLength;
          p.wasmSource="cache-fallback";
          return {{mod,compileMs:N()-k,fetchMs:k-t0}};
        }}
      }}catch{{}}
      if(!canRetryWasm(firstErr))throw firstErr;
      await sleep(250);
      const out=await retryLoad(n=>fetchAndCompileWasm(bust(M.wasm.u,n+1),undefined,t0),canRetryWasm,[750]);
      p.wasmSource="http-cache";
      return out;
    }}
  }}

  // 2. Cross-version SFDELTA1 incremental upgrade (when old base is cached in CacheStorage)
  if(M.deltas&&Object.keys(M.deltas).length&&Y.crypto?.subtle){{
    try{{
      const dRes=await withTimeout(async(signal,expired)=>{{
        const cache=await openCache();
        if(expired()||!cache)return null;
        let oldReq=null,old12=null;
        if(saved&&M.deltas[saved]){{
          const cand=abs("./invar_playground."+saved+".wasm");
          const hit=await cache.match(cand);
          if(expired())throw Error("aborted");
          if(hit&&hit.ok){{oldReq=cand;old12=saved}}
        }}
        if(!oldReq){{
          const ks=await cache.keys();
          if(expired())throw Error("aborted");
          for(const req of ks){{
            const m=req.url.match(/\\/invar_playground\\.([0-9a-f]{{12}})\\.wasm$/);
            if(m&&m[1]!==M.wasm.h&&M.deltas[m[1]]){{oldReq=req;old12=m[1];break}}
          }}
        }}
        if(!oldReq||!old12)return null;
        const dInfo=M.deltas[old12];
        const [oldRes,dMod,deltaBytes]=await Promise.all([
          cache.match(oldReq),
          import(M.deltaMod.u),
          fetchDeltaBytes(dInfo,signal,expired),
        ]);
        if(expired()||signal?.aborted)throw Error("aborted");
        if(!oldRes)throw Error("Missing cached base");
        const oldBuf=new Uint8Array(await oldRes.arrayBuffer());
        if(expired()||signal?.aborted)throw Error("aborted");
        const patched=await dMod.applyWasmDelta(oldBuf,deltaBytes,{{expectedSha256:M.wasm.sha}});
        if(expired()||signal?.aborted)throw Error("aborted");
        return {{cache,patched,fetchMs:N()-t0,deltaBytes:dInfo.gzB||deltaBytes.byteLength}};
      }},15000);
      if(dRes){{
        const k=N();
        const mod=await W.compile(dRes.patched);
        p.wasmSource="delta";
        p.deltaBytes=dRes.deltaBytes;
        p.wasmBytes=dRes.patched.byteLength;
        p.wireBytes+=p.deltaBytes;
        pendingCacheSave=async()=>{{
          try{{
            await dRes.cache.put(key,new Response(dRes.patched,{{headers:{{"Content-Type":"application/wasm"}}}}));
            await cleanPrefix(dRes.cache,key,wasmRe);
            Y.localStorage?.setItem(LS_WH,M.wasm.h);
          }}catch{{}}
        }};
        return {{mod,fetchMs:dRes.fetchMs,compileMs:N()-k}};
      }}
    }}catch{{}}
  }}

  // 3. Cold load: direct compileStreaming(fetch(M.wasm.u)) at t=0 (native gzip/br + V8 WASM code cache)
  let wasmLoadedUrl=M.wasm.u;
  const out=await retryLoad(n=>{{
    wasmLoadedUrl=bust(M.wasm.u,n);
    return fetchAndCompileWasm(wasmLoadedUrl,undefined,t0);
  }},canRetryWasm);
  p.wasmSource="http";
  p.wireBytes+=M.wasm.gzB||M.wasm.b;
  pendingCacheSave=async()=>{{
    try{{
      const cache=await openCache();
      if(cache){{
        const r=await fetch(wasmLoadedUrl,{{cache:"force-cache"}});
        if(r.ok){{
          await cache.put(key,r);
          await cleanPrefix(cache,key,wasmRe);
        }}
      }}
      Y.localStorage?.setItem(LS_WH,M.wasm.h);
    }}catch{{}}
  }};
  return out;
}}

// Start ALL resources in parallel at t=0 with zero caches.open blocking
// (but the scripts, on home, behind its pictures: on a slow line they are here long before the wasm all the same)
const clear=shots.length?Promise.race([Promise.all(shots),new Promise(a=>setTimeout(a,900))]):null;
const scripts=()=>{{
  if(M.shell)for(const [rel,u] of [["preload",M.host.u],["modulepreload",M.rt.u],["modulepreload",M.bridge.u]]){{
    const l=D.createElement("link");
    l.rel=rel;
    if(rel==="preload")l.as="script";
    l.href=u;
    (D.head||D.documentElement).appendChild(l);
  }}
  return Promise.all([loadHostAndWgpu(),importMod(M.rt.u),importMod(M.bridge.u)]);
}};
const bootPromise=Promise.all([clear?clear.then(scripts):scripts(),loadWasm()]).then(([a,w])=>[...a,w]);
bootPromise.catch(()=>{{}});

const maybeReloadStale=async()=>{{
  if(customWasm)return false;
  let canGuard=false;
  try{{
    if(Y.sessionStorage?.getItem&&Y.sessionStorage?.setItem){{
      if(Y.sessionStorage.getItem(SS_RL)==="1")return false;
      canGuard=true;
    }}
  }}catch{{}}
  if(!canGuard)return false;
  let ac=null,tm=0;
  try{{
    const abortP=new Promise((_,rej)=>{{
      if(typeof AbortController==="function")ac=new AbortController();
      tm=setTimeout(()=>{{try{{ac?.abort()}}catch{{}}rej(Error("timeout"))}},3000);
    }});
    const res=await Promise.race([Promise.resolve().then(()=>fetch("./manifest.json",ac?{{cache:"no-store",signal:ac.signal}}:{{cache:"no-store"}})),abortP]);
    if(!res.ok)return false;
    const live=await Promise.race([res.json(),abortP]);
    const stale=["host","rt","bridge","wasm"].some(k=>live?.[k]?.h&&M[k]?.h&&live[k].h!==M[k].h);
    if(!stale)return false;
    try{{Y.sessionStorage.setItem(SS_RL,"1")}}catch{{return false}}
    K.reload();
    return true;
  }}catch{{return false}}finally{{tm&&clearTimeout(tm)}}
}};

const HERO={{
  en:"Native-feeling GPU components for Pion and Invar.",
  zh:"为 Pion 与 Invar 打造的原生质感 GPU 组件。",
  ko:"Pion과 Invar를 위한 네이티브 GPU 컴포넌트.",
  ja:"Pion と Invar のための、ネイティブ品質の GPU コンポーネント。",
  de:"GPU-Komponenten mit nativem Gefühl für Pion und Invar.",
  es:"Componentes GPU con tacto nativo para Pion e Invar."
}};

const showErr=(title,msg)=>{{
  let el=D.getElementById("pg-err");
  if(!el){{
    el=D.createElement("div");
    el.id="pg-err";
    el.setAttribute("role","alert");
    el.innerHTML='<div class="pg-ec"><div class="pg-et"></div><div class="pg-em"></div><button class="pg-er" type="button"></button></div>';
    const btn=el.querySelector(".pg-er");
    btn.textContent=errTxt("reload");
    btn.onclick=()=>{{try{{Y.sessionStorage?.removeItem?.(SS_RL)}}catch{{}}K.reload()}};
    D.body?.appendChild(el);
  }}
  el.querySelector(".pg-et").textContent=title;
  el.querySelector(".pg-em").textContent=msg;
}};

const HERO_DESK={{en:"Desktop Components",zh:"桌面组件库",ko:"데스크톱 컴포넌트",ja:"デスクトップコンポーネント",de:"Desktop-Komponenten",es:"Componentes de escritorio"}};
const LOAD_TXT={{en:"Loading\u2026",zh:"\u52a0\u8f7d\u4e2d\u2026",ko:"\ubd88\ub7ec\uc624\ub294 \uc911\u2026",ja:"\u8aad\u307f\u8fbc\u307f\u4e2d\u2026",de:"Wird geladen\u2026",es:"Cargando\u2026"}};

const startApp=async()=>{{
  const heroEl=D.getElementById("pg-hero");
  if(heroEl){{const hm=route==="desktop"?HERO_DESK:HERO;if(hm[lang])heroEl.textContent=hm[lang];}}
  const loadEl=D.getElementById("pg-load");
  if(loadEl&&LOAD_TXT[lang])loadEl.textContent=LOAD_TXT[lang];
  const on=(t,f,c)=>Y.addEventListener?.(t,f,c),off=(t,f,c)=>Y.removeEventListener?.(t,f,c);
  const C=Object.assign({{errorTitle:errTxt("title"),stoppedTitle:errTxt("stopped")}},Y.__invarBootConfig||{{}});
  let hintTm=0;
  const hintEvs=["touchstart","pointerdown","wheel"];
  const clearHint=()=>{{
    if(hintTm){{clearTimeout(hintTm);hintTm=0;}}
    for(const ev of hintEvs)off(ev,showHint,true);
  }};
  const showHint=()=>{{
    if(Y.__invarReady||D.getElementById("pg-err"))return;
    const sh=D.getElementById("pg-shell");
    if(sh)sh.classList?.add?.("pg-busy");
    clearHint();
  }};
  const hideHint=()=>{{clearHint();D.getElementById("pg-shell")?.classList?.remove?.("pg-busy")}};
  hintTm=setTimeout(showHint,BOOT_HINT_MS);
  for(const ev of hintEvs)on(ev,showHint,{{capture:true,passive:true}});
  let errRec=false,errFatal=false;
  const se=(e,rec=false)=>{{
    if(Y.__invarReady)return;
    if(errFatal&&rec)return;
    if(!rec)errFatal=true;
    errRec=rec;
    hideHint();
    const m=""+(e?.message||e);
    Y.__bootError=""+(e?.stack||e);
    em({{phase:"error",message:m,error:e}});
    if(Y.__invarReady&&rec&&!errFatal)return;
    showErr(C.errorTitle,m);
  }};
  const stp=e=>{{errFatal=true;errRec=false;hideHint();showErr(C.stoppedTitle,""+(e?.message||e))}};
  const deferErr=(e,val,rec)=>{{if(!e?.defaultPrevented)setTimeout(()=>{{if(!e?.defaultPrevented&&!Y.__invarReady)se(val,rec)}},0)}};
  const oe=e=>{{if(e?.error||e?.message)deferErr(e,e.error||e.message,true)}};
  const or=e=>{{deferErr(e,e?.reason||e,true)}};
  on("error",oe);on("unhandledrejection",or);
  on("invar:fatal",e=>queueMicrotask(()=>{{if(!e?.defaultPrevented)(Y.__invarReady?stp:se)(e.detail?.error)}}));
  em({{phase:"fetch",loaded:0,total:0,progress:null}});
  try{{
    let hostSrc,rtMod,bridgeMod,wasmRes;
    try{{[hostSrc,rtMod,bridgeMod,wasmRes]=await bootPromise}}catch(e){{if(await maybeReloadStale())return;throw e}}
    p.jsSource=hostSrc;
    p.wasmFetchMs=F(wasmRes.fetchMs);
    if(!Y.__mbhost)throw Error("Failed to initialize host.js");
    const R=rtMod.createPionRuntime,B=bridgeMod.attachHostBridge;
    const rt=Y.__pionRt=R({{print:console.log,println:console.log,eprintln:console.error}});
    const mb=()=>F(rt.getMemory()?.buffer.byteLength/(1<<20)||0);
    // (the photographs the app has asked for and not been given, and glass still compiling, drawn plain till it is: the
    // shell's picture stays over them till they are in)
    const mh=Y.__mbhost,asked=[],load=mh.imageLoad,info=[0,0,0,0];
    if(load)mh.imageLoad=(...a)=>{{const id=load.apply(mh,a);asked.push(id);return id}};
    const waits=Y.__shellWaits=()=>asked.some(id=>mh.imageInfo(id,info)===0)||!!mh.isShaderWaiting?.();
    const dropShell=()=>{{
      const el=D.getElementById("pg-shell");
      if(!el)return;
      if(!shellUp){{el.remove();return}}
      const t=N(),evs=["pointerdown","wheel","keydown","touchstart"];
      let gone=false,quiet=0;
      const go=fade=>{{
        if(gone)return;
        gone=true;
        for(const e of evs)off(e,now,true);
        if(!fade){{el.remove();return}}
        el.style.transition="opacity .16s linear";el.style.opacity="0";
        setTimeout(()=>el.remove(),180);
      }},now=()=>go(false);
      for(const e of evs)on(e,now,true);
      // (two frames past the last photograph; never as long as the first look is worn, `home_look_ms`)
      const look=()=>{{if(gone)return;quiet=waits()?0:quiet+1;if(quiet>2||N()-t>2400)go(true);else requestAnimationFrame(look)}};
      look();
    }};
    const hb=Y.__hostBridge=B(rt,{{
      onFirstFrame(d){{
        p.firstFrameMs=d;p.navToFirstFrameMs=F(N());p.memoryMB=mb();
        Y.__invarReady=!0;delete Y.__bootError;
        hideHint();
        if(errRec&&!errFatal){{errRec=false;D.getElementById("pg-err")?.remove?.();}}
        try{{Y.sessionStorage?.removeItem?.(SS_RL)}}catch{{}}
        off("error",oe);off("unhandledrejection",or);
        dropShell();
        em({{phase:"ready",firstFrameMs:d,navToFirstFrameMs:p.navToFirstFrameMs}});
        const save=pendingCacheSave;pendingCacheSave=null;
        setTimeout(()=>{{
          try{{Y.caches?.delete?.("invar-component-pg-v2").catch(()=>{{}})}}catch{{}}
          try{{Y.localStorage?.removeItem?.("invar-component-pg-wasm-h")}}catch{{}}
          if(save)save();
        }},80);
      }},
      onFrame(){{p.frameCount++;p.frameTimesMs=hb.frameTimes;p.memoryMB=mb()}}
    }});
    const tInst=N();
    const z=await W.instantiate(wasmRes.mod,rt.imports);
    const inst=z.instance||z;
    p.compileInstantiateMs=F(wasmRes.compileMs+N()-tInst);
    em({{phase:"start",loaded:p.wasmBytes,total:p.wasmBytes,progress:1}});
    {font_wait_js}
    const ex=inst.exports;
    rt.bindExports(ex);
    p.memoryMB=mb();
    Y.__pionInstance=inst;
    const m0=ex.main||ex._start;
    if(typeof m0!=="function")throw Error("Missing wasm entry point");
    hb.enter(m0,0,0n);
  }}catch(e){{se(e)}}
}};

if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",startApp,{{once:true}});
else startApp();
}})();"""

    boot_js = minify_inline_js(boot_js_raw, root)

    return (
        '<!doctype html>\n'
        '<html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        '<meta name="theme-color" content="#F2F2F2">'
        '<link rel="icon" href="./favicon.svg" type="image/svg+xml"><link rel="icon" href="./favicon.png" type="image/png" sizes="96x96">'
        '<link rel="apple-touch-icon" href="./apple-touch-icon.png"><title>Invar UI</title>'
        '<meta name="description" content="Invar UI: native-feeling GPU components for Pion and Invar, Mobile and Desktop.">'
        '<meta property="og:title" content="Invar UI">'
        '<meta property="og:type" content="website">'
        '<meta property="og:description" content="Interfaces, redrawn. Desktop and mobile components for apps built with Invar, drawn on the GPU.">'
        '<meta property="og:image" content="https://afk-surf.github.io/invar-ui/og.png">'
        '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
        '<meta property="og:image:alt" content="Invar: interfaces, redrawn">'
        '<meta name="twitter:card" content="summary_large_image">'
        '<meta property="og:url" content="https://afk-surf.github.io/invar-ui/">'
        '<link rel="canonical" href="https://afk-surf.github.io/invar-ui/">'
        f'{preloads}'
        f'<script>{boot_js}</script>'
        '<style>'
        # (the panel's palette, AffectUI's, as affect_theme.pion's pal_of reads mobile_tokens' theme.pion: one byte for one;
        # `--pv` and `--dc`, what most of the Mobile and the Desktop components stand on on their cards, the canvas of
        # mobile_tokens and of desktop_tokens, `--pe` its hairline: none where it is the card's own ground)
        ':root,:root.l{--bg:#F2F2F2;--pn:#FFFFFF;--ed:#E8E8E8;--cd:#FFFFFF;--ce:rgba(13,13,13,.055);--pv:#FFFFFF;--dc:#FFFFFF;--pe:transparent;--sf:#FFFFFF;--hv:#E2E2E2;--mt:#F2F2F2;--ik:#0D0D0D;--i2:#6B6B6B;--i3:#A3A3A3;--ac:#0E87FF;color-scheme:light}'
        '@media(prefers-color-scheme:dark){:root:not(.l){--bg:#0F0F0F;--pn:#1A1A1A;--ed:#262626;--cd:#212121;--ce:rgba(255,255,255,.07);--pv:#0F0F0F;--dc:#121212;--pe:rgba(255,255,255,.07);--sf:#181818;--hv:#252525;--mt:#262626;--ik:#F5F5F5;--i2:#BABABA;--i3:#808080;--ac:#4EA1FF;color-scheme:dark}}'
        ':root.d{--bg:#0F0F0F;--pn:#1A1A1A;--ed:#262626;--cd:#212121;--ce:rgba(255,255,255,.07);--pv:#0F0F0F;--dc:#121212;--pe:rgba(255,255,255,.07);--sf:#181818;--hv:#252525;--mt:#262626;--ik:#F5F5F5;--i2:#BABABA;--i3:#808080;--ac:#4EA1FF;color-scheme:dark}'
        f'{face_css}'
        '*{box-sizing:border-box}'
        'html,body{margin:0;height:100%;overflow:hidden;background:var(--bg);color:var(--ik);font-family:"Inter Variable","Inter",-apple-system,BlinkMacSystemFont,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overscroll-behavior:none;-webkit-tap-highlight-color:transparent}'
        '#c,#ime,#pg-shell,#pg-err{position:fixed}#c,#pg-shell,#pg-err{inset:0}'
        '#c{width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'
        '#ime{left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow:hidden;font-size:16px;color:#0000;background:0;outline:0;pointer-events:none}'
        '#pg-shell{z-index:1;display:flex;background:var(--bg);pointer-events:none}'
        '#pg-bar{position:fixed;left:0;right:0;top:0;height:2px;overflow:hidden;opacity:0;transition:opacity .18s ease;z-index:2}'
        '#pg-bar:before{content:"";position:absolute;inset:0;width:42%;background:var(--ac);animation:pg-sl 1.15s cubic-bezier(.4,0,.2,1) infinite}'
        '@keyframes pg-sl{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}'
        f'#pg-load{{position:fixed;left:50%;bottom:max(20px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:6px 14px;border-radius:999px;background:var(--cd);border:1px solid var(--ce);color:var(--i2);font-size:12px;font-weight:500;letter-spacing:{TRACKING_EM[12]};line-height:1.2;box-shadow:0 4px 16px rgba(0,0,0,.08);opacity:0;transition:opacity .18s ease;z-index:2}}'
        '#pg-shell.pg-busy #pg-bar,#pg-shell.pg-busy #pg-load{opacity:1}'
        '.pg-s{width:256px;flex:0 0 256px;padding:8px 10px 0;display:flex;flex-direction:column}'
        ':root[data-side="0"] .pg-s{display:none}'
        f'.pg-sh{{height:38px;padding:0 7.5px;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;letter-spacing:{TRACKING_EM[14]}}}'
        '.pg-mk{width:18px;height:18px;display:grid;place-items:center}'
        '.pg-mk i{width:12px;height:12px;border-radius:6px;background:var(--ik);display:block}.pg-hm .pg-mk{width:12px}'
        f'.pg-sb{{margin-top:6px;height:32px;border-radius:16px;background:var(--sf);border:1px solid var(--ce);padding:0 10px 0 33px;display:flex;align-items:center;justify-content:space-between;font-size:13px;letter-spacing:{TRACKING_EM[13]};color:var(--i3)}}'
        '.pg-nv{margin-top:10.5px;display:flex;flex-direction:column;gap:1px}'
        f'.pg-ni{{height:32px;border-radius:8px;padding:0 8px 0 32px;display:flex;align-items:center;font-size:13px;font-weight:500;letter-spacing:{TRACKING_EM[13]};color:var(--ik)}}'
        + ','.join(f':root[data-route="{r}"] .pg-ni[data-r="{r}"]' for r in [p[0] for p in BOOT_PLACES] + ['desktop']) + '{background:var(--hv)}'
        '.pg-sc{margin-top:24px;display:flex;flex-direction:column;gap:1px}'
        f'.pg-ns{{height:32px;border-radius:8px;padding:0 8px 0 32px;display:flex;align-items:center;font-size:13px;font-weight:500;letter-spacing:{TRACKING_EM[13]};color:var(--ik)}}'
        ':root[data-route="styles"] .pg-style,:root[data-route="colors"] .pg-style,:root[data-route="icons"] .pg-style,:root[data-route="create"] .pg-style{display:none}'
        # (the icons' sidebar lists their parts in place of the two kits)
        ':root[data-route="icons"] .pg-ni[data-r="mobile"],:root[data-route="icons"] .pg-dk{display:none}'
        '.pg-dk{margin:auto -10px 0;padding:6px 10px 10px;position:relative}'
        '.pg-dk:before{content:"";position:absolute;left:18px;right:18px;top:0;height:1px;background:var(--ed)}'
        ':root[data-route="desktop"] .pg-dk{margin:1px 0 0;padding:0}'
        ':root[data-route="desktop"] .pg-dk:before{display:none}'
        # (a row's words stand past its glyph, which the shell leaves out; a count at the row's end, a kit's after its name)
        f'.pg-ni em{{margin-left:auto;color:var(--i3);font-style:normal;font-weight:500;font-size:12px;letter-spacing:{TRACKING_EM[12]}}}.pg-dk em{{margin-left:8px}}'
        '.pg-pn{flex:1;min-width:0;margin:8px 8px 8px 0;border-radius:18px;background:var(--pn);border:1px solid var(--ed);display:flex;flex-direction:column;overflow:hidden}'
        ':root[data-side="0"] .pg-pn{margin-left:8px}'
        '.pg-tb{height:54px;flex:0 0 54px;padding:0 28px;display:flex;align-items:center;justify-content:flex-end;gap:6px}'
        '.pg-pl{height:32px;border-radius:16px;background:var(--mt);border:1px solid var(--ed)}'
        '.pg-bd{flex:1;min-height:0;padding:0 28px;overflow:hidden;display:flex;flex-direction:column}'
        '.pg-in{width:100%;max-width:1120px;margin:0 auto}'
        ':root[data-page="other"]:not([data-route="saved"]):not([data-route="desktop"]) .pg-in{display:none}'
        f'#pg-hero{{padding-top:22px;max-width:420px;min-height:101px;font-size:24px;font-weight:500;line-height:30px;letter-spacing:{TRACKING_EM[24]};color:var(--ik)}}'
        ':root[data-route="desktop"] #pg-hero{min-height:88px;font-weight:600}'
        '.pg-fl{height:54px;display:flex;align-items:center;gap:10px}'
        ':root[data-route="desktop"] .pg-fl{height:50px}'
        '.pg-fp{height:32px;width:92px;border-radius:16px;background:var(--mt)}'
        '.pg-gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-top:2px}'
        ':root[data-route="desktop"] .pg-gr{padding-top:0}'
        '.pg-cd{height:295px;border-radius:14px;background:var(--cd);border:1px solid var(--ce);padding:6px 6px 0;display:flex;flex-direction:column}'
        '.pg-st{height:222px;border-radius:8px;background:var(--pv);border:1px solid var(--pe)}'
        ':root[data-route="desktop"] .pg-st{height:176px;border-radius:10px;background:var(--dc)}'
        '@media(max-width:1200px){.pg-gr{grid-template-columns:repeat(2,minmax(0,1fr))}}'
        '@media(max-width:860px){.pg-s{display:none}.pg-pn{margin:0;border-radius:0;border:0}.pg-tb{height:46px;flex-basis:46px;padding:0 12px;border-bottom:1px solid var(--ed)}.pg-bd{padding:0 16px}}'
        '@media(max-width:760px){.pg-gr{grid-template-columns:1fr}}'
        # (home, home_page.pion: no sidebar and no panel; its name where it stands and the wall's grey, home_wall.pion's)
        '.pg-hm{display:none}'
        ':root[data-route="home"] #pg-shell{background:var(--pn)}:root[data-route="home"] .pg-s,:root[data-route="home"] .pg-pn{display:none}:root[data-route="home"] .pg-hm{display:block;position:absolute;inset:0;overflow:hidden}'
        '.pg-hm .pg-sh{position:absolute;left:48px;top:21px;padding:0}'
        '.pg-hw{position:absolute;left:clamp(524px,29vw,820px);right:0;top:80px;height:clamp(840px,100vh - 80px,1500px);background-color:#EFEFEF}:root.d .pg-hw{background-color:#090909}'
        '.pg-hw{background-image:var(--sa,none);background-size:var(--saw,0) var(--sah,0);background-position:var(--sax,0) var(--say,0);background-repeat:no-repeat}'
        '.pg-hb,.pg-hn{position:absolute;top:0;background-image:var(--sw,none);background-size:var(--sww,0) auto;background-repeat:no-repeat}'
        '.pg-hb{left:0;bottom:0;width:clamp(524px,29vw,820px)}.pg-hn{left:var(--swl,160px);right:0;height:80px;background-position:100% 0}'
        '@media(max-width:1179px){.pg-hw{left:440px}.pg-hb{width:440px}}@media(max-width:959px){.pg-hw{display:none}.pg-hb{width:100%}}@media(max-width:860px){.pg-hn{height:60px}.pg-hm .pg-sh{left:16px;top:11px}}'
        '#pg-err{z-index:2;display:grid;place-items:center;background:var(--bg);padding:24px}'
        f'.pg-ec{{max-width:340px;text-align:center}}.pg-et{{font-size:16px;font-weight:600;margin-bottom:6px;letter-spacing:{TRACKING_EM[16]}}}'
        f'.pg-em{{font-size:13px;letter-spacing:{TRACKING_EM[13]};color:var(--i2);word-break:break-word;margin-bottom:16px}}'
        f'.pg-er{{height:32px;padding:0 16px;border-radius:999px;border:1px solid var(--ed);background:var(--cd);color:var(--ik);font-family:inherit;font-weight:500;font-size:13px;letter-spacing:{TRACKING_EM[13]};line-height:1;cursor:pointer}}'
        '</style></head><body><canvas id="c"></canvas><textarea id="ime"></textarea>'
        '<div id="pg-shell" aria-hidden="true">'
        '<div id="pg-bar"></div><div id="pg-load">Loading\u2026</div>'
        '<div class="pg-hm"><div class="pg-sh"><span class="pg-mk"><i></i></span><span>Invar</span></div><div class="pg-hw"></div><div class="pg-hb"></div><div class="pg-hn"></div></div>'
        '<aside class="pg-s"><div class="pg-sh"><span class="pg-mk"><i></i></span><span>Invar</span></div>'
        '<div class="pg-sb"><span>Search...</span><span>⌘K</span></div>'
        '<nav class="pg-nv">' + ''.join(f'<div class="pg-ni" data-r="{r}">{name}{"" if n is None else f"<em>{n}</em>"}</div>' for r, name, n in BOOT_PLACES) + '</nav>'
        '<div class="pg-sc"><div class="pg-ns pg-style">Style</div><div class="pg-ns">Language</div><div class="pg-ni" data-r="mobile">Mobile</div></div>'
        f'<div class="pg-dk"><div class="pg-ni" data-r="desktop">Desktop<em>{BOOT_DESKTOP}</em></div></div></aside>'
        '<main class="pg-pn"><header class="pg-tb"><span class="pg-pl" style="width:58px"></span><span class="pg-pl" style="width:62px"></span><span class="pg-pl" style="width:68px"></span><span class="pg-pl pg-style" style="width:94px"></span><span class="pg-pl" style="width:32px"></span></header>'
        '<div class="pg-bd"><div class="pg-in">'
        '<div id="pg-hero">Native-feeling GPU components for Pion and Invar.</div>'
        '<div class="pg-fl"><span class="pg-fp"></span><span class="pg-fp" style="width:118px"></span><span class="pg-fp" style="width:108px"></span></div>'
        '<div class="pg-gr">'
        '<div class="pg-cd"><div class="pg-st"></div></div>'
        '<div class="pg-cd"><div class="pg-st"></div></div>'
        '<div class="pg-cd"><div class="pg-st"></div></div>'
        '<div class="pg-cd"><div class="pg-st"></div></div>'
        '<div class="pg-cd"><div class="pg-st"></div></div>'
        '<div class="pg-cd"><div class="pg-st"></div></div>'
        '</div></div></div></main></div>'
        '<noscript>Invar requires JavaScript and WebGPU or WebGL2.</noscript></body></html>\n'
    )


def prepare_release(root: Path, d: Path, keep_font_preload: bool = False) -> dict:
    assert (d / 'invar_playground.wasm').read_bytes()[:4] == b'\0asm'

    # Copy browser wasm-delta applier into release dir
    delta_web_src = root / 'tools' / 'web' / 'wasm-delta.mjs'
    if delta_web_src.is_file():
        shutil.copy2(delta_web_src, d / 'wasm_delta.mjs')

    # Create content-hashed copies for immutable caching (single gzip pass per asset)
    specs = [
        ('host', 'host.js', 'host', '.js'),
        ('webgpu', 'host_webgpu.js', 'host_webgpu', '.js'),
        ('rt', 'pion_wasm_rt_web.min.mjs', 'pion_wasm_rt_web', '.mjs'),
        ('bridge', 'pion_host_bridge.mjs', 'pion_host_bridge', '.mjs'),
        ('wasm', 'invar_playground.wasm', 'invar_playground', '.wasm'),
    ]
    if (d / 'wasm_delta.mjs').is_file():
        specs.append(('deltaMod', 'wasm_delta.mjs', 'wasm_delta', '.mjs'))

    manifest: dict = {'deltas': {}}
    wasm_sha = ''
    wasm_gz_len = 0

    for key, src_name, stem, ext in specs:
        src_p = d / src_name
        raw = src_p.read_bytes()
        full_sha = sha256_bytes(raw)
        h12 = full_sha[:12]
        hashed_name = f'{stem}.{h12}{ext}'
        hashed_p = d / hashed_name
        hashed_p.write_bytes(raw)
        gz_bytes = gzip.compress(raw, compresslevel=9, mtime=0)
        # Write .gz (for standard Accept-Encoding) and .gzb (raw gzip for DecompressionStream + legacy serve.py)
        hashed_p.with_name(hashed_name + '.gz').write_bytes(gz_bytes)
        hashed_p.with_name(hashed_name + '.gzb').write_bytes(gz_bytes)
        src_p.with_name(src_name + '.gz').write_bytes(gz_bytes)
        entry = {
            'u': f'./{hashed_name}',
            'gz': f'./{hashed_name}.gzb',
            'b': len(raw),
            'gzB': len(gz_bytes),
            'h': h12,
        }
        if key == 'wasm':
            entry['sha'] = full_sha
            wasm_sha = full_sha
            wasm_gz_len = len(gz_bytes)
        manifest[key] = entry

    # The library's face, content-hashed beside them (already compressed: no twins)
    if FACE_WOFF2.is_file():
        raw = FACE_WOFF2.read_bytes()
        assert raw[:4] == b'wOF2', f'{FACE_WOFF2} is not WOFF2'
        h12 = sha256_bytes(raw)[:12]
        (d / f'InterVariable.{h12}.woff2').write_bytes(raw)
        manifest['face'] = {'u': f'./InterVariable.{h12}.woff2', 'b': len(raw), 'h': h12}

    # The demos' photos, clip and sound and the looks' faces served beside the release (already compressed: no .gz/.br twins)
    for src, kind in ((PHOTOS_DIR, '*.jpg'), (MEDIA_DIR, '*.[jm][p4]*'), (FACES_DIR, '*.woff2')):
        if src.is_dir():
            out = d / src.name
            out.mkdir(parents=True, exist_ok=True)
            for f in sorted(src.glob(kind)):
                if not (out / f.name).is_file():
                    shutil.copy2(f, out / f.name)

    # The #/create Liquid Glass wallpaper (fixed filename matching web.sh; already JPEG-compressed, no .gz/.br twins)
    if AQUA_WALLPAPER_JPG.is_file() and not (d / 'os-x-panther-aqua.jpg').is_file():
        shutil.copy2(AQUA_WALLPAPER_JPG, d / 'os-x-panther-aqua.jpg')

    # The site's icon and share picture (already compressed: no .gz/.br twins)
    for f in sorted(SITE_DIR.iterdir()):
        shutil.copy2(f, d / f.name)

    # Static brand logo PNGs served beside the release (already compressed: no .gz/.br twins)
    if BRANDS_DIR.is_dir():
        brands_out = d / 'brands'
        brands_out.mkdir(parents=True, exist_ok=True)
        for png in sorted(BRANDS_DIR.glob('*.png')):
            dst_png = brands_out / png.name
            if not dst_png.is_file():
                shutil.copy2(png, dst_png)

    # Generate SFDELTA1 patches against previous WASM bases
    manifest['deltas'] = generate_wasm_deltas(root, d, d / 'invar_playground.wasm', wasm_sha, wasm_gz_len)

    # Emit optimized (minified) boot shell index.html
    html = build_boot_html(manifest, root, keep_font_preload=keep_font_preload)
    (d / 'index.html').write_text(html, 'utf-8')
    (d / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n', 'utf-8')

    # Precompress remaining files (.gz where missing + .br) without re-gzipping already compressed files
    precompress_dir(d)
    # Retain content-hashed assets and deltas from the 2 most recent prior releases via hard links
    # so users mid-load on the previous index.html never hit 404 across an atomic current swap.
    retain_previous_hashed_assets(root, d)
    verify_boot_html_syntax(d / 'index.html')
    return manifest


def add_shell(d: Path, shots: Path) -> dict:
    """Puts the pictures of home's first screen (shell_shots.mjs) in the release `d` and its boot page. The table the page
    reads: kind, (language,) light or dark, width -> the picture's hash."""
    said = json.loads((shots / 'shots.json').read_text('utf-8'))
    out = d / 'shell'
    if out.is_dir():
        shutil.rmtree(out)
    out.mkdir()
    table: dict = {'bar': said['bar'], 'high': said['high'], 'wall': {}, 'words': {}}
    for shot in said['files']:
        raw = (shots / shot['f']).read_bytes()
        h12 = sha256_bytes(raw)[:12]
        look = 'dark' if shot['d'] else 'light'
        name = f'wall-{look}-{shot["w"]}' if shot['k'] == 'wall' else f'words-{shot["l"]}-{look}-{shot["w"]}'
        assert raw[:4] == b'RIFF' and shot['f'] == f'{name}.{h12}.webp', shot['f']
        shutil.copy2(shots / shot['f'], out / shot['f'])
        at = table['wall'] if shot['k'] == 'wall' else table['words'].setdefault(shot['l'], {})
        at.setdefault(look, {})[str(shot['w'])] = h12
    manifest = json.loads((d / 'manifest.json').read_text('utf-8'))
    manifest['shell'] = table
    return manifest


def link_or_copy(src: Path, dst: Path) -> None:
    if dst.exists():
        return
    dst.parent.mkdir(parents=True, exist_ok=True)
    try:
        os.link(src, dst)
    except OSError:
        shutil.copy2(src, dst)


def retain_previous_hashed_assets(root: Path, current_dir: Path) -> None:
    releases_dir = root / 'releases'
    if not releases_dir.is_dir():
        return
    cur_resolved = current_dir.resolve()
    candidates = []
    for p in releases_dir.iterdir():
        if not p.is_dir() or p.name == 'wasm-deltas':
            continue
        if p.resolve() == cur_resolved:
            continue
        try:
            mtime = p.stat().st_mtime
        except OSError:
            continue
        candidates.append((mtime, p))
    candidates.sort(key=lambda item: item[0], reverse=True)
    for _, prev_dir in candidates[:RETAIN_PREV_RELEASES]:
        keep_own_assets(prev_dir, current_dir)


def keep_own_assets(prev_dir: Path, current_dir: Path) -> None:
    """Only what that release itself served (its manifest), never what it kept of the ones before it: the kept set never
    grows past two releases' own assets."""
    for rel in own_assets(prev_dir):
        src = prev_dir / rel
        if src.is_file():
            link_or_copy(src, current_dir / rel)


def keep_published(site: Path, url: str, branch: str = 'gh-pages') -> None:
    """Puts the hashed assets of the last releases published on `branch` beside those of `site`, which takes their place:
    a page that stands open asks for some of its own only once they are wanted. The icons' page has a manifest of its own."""
    with tempfile.TemporaryDirectory() as tmp:
        git = ['git', '--git-dir', f'{tmp}/git']
        subprocess.run(['git', 'clone', '-q', '--bare', '--single-branch', '--branch', branch,
                        '--depth', str(RETAIN_PREV_RELEASES), url, f'{tmp}/git'], check=True)
        commits = subprocess.run([*git, 'rev-list', '--first-parent', '-n', str(RETAIN_PREV_RELEASES), branch],
                                 check=True, capture_output=True, text=True).stdout.split()
        for commit in commits:
            was = Path(tmp) / commit
            was.mkdir()
            subprocess.run([*git, 'archive', '-o', f'{was}.tar', commit], check=True)
            subprocess.run(['tar', '-xf', f'{was}.tar', '-C', str(was)], check=True)
            for part in ('.', 'icons'):
                keep_own_assets(was / part, site / part)
    print('kept beside it, of', *(c[:12] for c in commits))


def own_assets(release_dir: Path) -> list[str]:
    """The hashed asset and delta paths (relative) a release's own manifest names, with their compressed twins."""
    mf = release_dir / 'manifest.json'
    if not mf.is_file():
        return []
    try:
        manifest = json.loads(mf.read_text('utf-8'))
    except Exception:
        return []
    names: list[str] = []
    entries = [v for k, v in manifest.items() if k not in ('deltas', 'shell') and isinstance(v, dict)]
    entries += [v for v in (manifest.get('deltas') or {}).values() if isinstance(v, dict)]
    for e in entries:
        for key in ('u', 'gz'):
            u = e.get(key)
            if not isinstance(u, str) or not u.startswith('./'):
                continue
            rel = u[2:]
            base = rel[:-4] if rel.endswith('.gzb') else rel
            name = base.rsplit('/', 1)[-1]
            if not (HASHED_ASSET_RE.search(name) or DELTA_ASSET_RE.match(name)):
                continue
            for suffix in ('', '.gz', '.gzb', '.br'):
                if base + suffix not in names:
                    names.append(base + suffix)
    return names


def verify_boot_html_syntax(html_p: Path) -> None:
    node = shutil.which('node')
    assert node, 'node required to verify boot html'
    script = r"""
const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync(process.argv[1], 'utf8');
const scripts = [...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim());
if (scripts.length !== 1) throw new Error('expected 1 inline boot script, got ' + scripts.length);
new vm.Script(scripts[0]);
console.log('verify_boot_html_syntax OK (' + html.length + ' bytes)');
"""
    subprocess.run([node, '-e', script, str(html_p)], check=True)


def main() -> None:
    args = sys.argv[1:]
    keep_font = False
    if '--keep-font-preload' in args:
        keep_font = True
        args.remove('--keep-font-preload')

    root = Path(os.environ.get('PG_DEPLOY_ROOT') or Path(__file__).resolve().parent)
    if len(args) == 2 and args[0] == '--precompress':
        precompress_dir(Path(args[1]))
        return
    if len(args) == 2 and args[0] == '--register-base':
        sha = register_wasm_base(root, Path(args[1]))
        print('registered base:', sha[:12])
        return

    if len(args) == 3 and args[0] == '--keep-published':
        keep_published(Path(args[1]), args[2])
        return

    if len(args) == 2 and args[0] == '--shell':
        # the release served now, with the pictures of its own first screen
        d = (root / 'current').resolve()
        manifest = add_shell(d, Path(args[1]))
        (d / 'index.html').write_text(build_boot_html(manifest, root, keep_font_preload=keep_font), 'utf-8')
        (d / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n', 'utf-8')
        for name in ('index.html', 'manifest.json'):
            for twin in ('.gz', '.br'):
                (d / (name + twin)).unlink(missing_ok=True)
        precompress_files([d / 'index.html', d / 'manifest.json'])
        verify_boot_html_syntax(d / 'index.html')
        print('shell:', len(list((d / 'shell').iterdir())), 'pictures')
        return

    if len(args) == 3 and args[0] == '--from-dir':
        src_dir, version = Path(args[1]), args[2]
        d = root / 'releases' / version
        if d.exists():
            shutil.rmtree(d)
        d.mkdir(parents=True, exist_ok=True)
        for name in EXPECTED:
            assert (src_dir / name).is_file(), f'missing {name} in {src_dir}'
            shutil.copy2(src_dir / name, d / name)
        for name, kind in (('photos', '*.jpg'), ('media', '*.[jm][p4]*'), ('faces', '*.woff2')):
            if (src_dir / name).is_dir():
                (d / name).mkdir(parents=True, exist_ok=True)
                for f in sorted((src_dir / name).glob(kind)):
                    shutil.copy2(f, d / name / f.name)
        if (src_dir / 'os-x-panther-aqua.jpg').is_file():
            shutil.copy2(src_dir / 'os-x-panther-aqua.jpg', d / 'os-x-panther-aqua.jpg')
        src_brands = src_dir / 'brands'
        if src_brands.is_dir():
            dst_brands = d / 'brands'
            dst_brands.mkdir(parents=True, exist_ok=True)
            for png in sorted(src_brands.glob('*.png')):
                shutil.copy2(png, dst_brands / png.name)
        manifest = prepare_release(root, d, keep_font_preload=keep_font)
        prev = os.readlink(root / 'current') if (root / 'current').is_symlink() else '(none)'
        print(prev, '->', version, f'deltas={len(manifest["deltas"])}')
        inc = root / 'incoming'
        if inc.is_symlink() or inc.exists():
            inc.unlink()
        inc.symlink_to(d.relative_to(root))
        inc.replace(root / 'current')
        return

    src, version, digest = args
    assert sha256_bytes(Path(src).read_bytes()) == digest
    d = root / 'releases' / version
    assert not d.exists()
    with tarfile.open(src) as t:
        assert all(x.isfile() for x in t) and set(t.getnames()) == EXPECTED
        t.extractall(d, filter='data')
    manifest = prepare_release(root, d, keep_font_preload=keep_font)
    prev = os.readlink(root / 'current') if (root / 'current').is_symlink() else '(none)'
    print(prev, '->', version, f'deltas={len(manifest["deltas"])}')
    inc = root / 'incoming'
    if inc.is_symlink() or inc.exists():
        inc.unlink()
    inc.symlink_to(d.relative_to(root))
    inc.replace(root / 'current')


if __name__ == '__main__':
    main()
