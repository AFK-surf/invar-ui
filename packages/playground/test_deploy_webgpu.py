"""Tests for deploy.py WebGPU companion packaging, retention, and boot_js edge cases."""
import gzip
import hashlib
import importlib.util
import json
import os
import re
import shutil
import subprocess
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('deploy', HERE / 'deploy.py')
deploy = importlib.util.module_from_spec(spec)
spec.loader.exec_module(deploy)


def make_fake_release(d: Path, tag: str) -> dict[str, bytes]:
    d.mkdir(parents=True, exist_ok=True)
    files = {
        'index.html': b'<!doctype html>',
        'invar_playground.wasm': b'\0asm\x01\x00\x00\x00' + tag.encode() * 10,
        'host.js': f'globalThis.__hostTag = "{tag}"; globalThis.__mbhost = {{ sawPending: !!globalThis.__invarPendingWebGPU, tag: "{tag}" }};'.encode(),
        'host_webgpu.js': f'globalThis.__invarPendingWebGPU = {{ abi: 3, tag: "{tag}", factory: () => ({{}}) }};'.encode(),
        'pion_host_bridge.mjs': f'export function attachHostBridge() {{ return {{ enter() {{}}, frameTimes: [] }}; }} // {tag}'.encode(),
        'pion_wasm_rt_web.min.mjs': f'export function createPionRuntime() {{ return {{ imports: {{}}, bindExports() {{}}, getMemory() {{ return null; }} }}; }} // {tag}'.encode(),
        'inter.woff2': b'wOF2' + tag.encode(),
    }
    for name, data in files.items():
        (d / name).write_bytes(data)
    return files


def test_python_packaging_and_retention() -> None:
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        # Release 1: legacy manifest without webgpu
        r1 = root / 'releases' / 'r1'
        r1.mkdir(parents=True)
        old_host = r1 / 'host.111111111111.js'
        old_host.write_bytes(b'legacy-js-1')
        old_host.with_name(old_host.name + '.gzb').write_bytes(gzip.compress(b'legacy-js-1'))
        (r1 / 'manifest.json').write_text(json.dumps({
            'host': {'u': './host.111111111111.js', 'gz': './host.111111111111.js.gzb'},
            'deltas': {},
        }))
        os.utime(r1, (1000, 1000))

        # Release 2: has webgpu
        r2 = root / 'releases' / 'r2'
        make_fake_release(r2, 'v2')
        m2 = deploy.prepare_release(root, r2)
        # The boot page and content-hashed assets must not record the packaging time.
        for name in ('index.html.gz', m2['wasm']['gz'], m2['host']['u'] + '.gz'):
            assert (r2 / name).read_bytes()[4:8] == bytes(4), name
        os.utime(r2, (2000, 2000))

        # Release 3: has webgpu
        r3 = root / 'releases' / 'r3'
        make_fake_release(r3, 'v3')
        m3 = deploy.prepare_release(root, r3)
        os.utime(r3, (3000, 3000))

        # Release 4: latest
        r4 = root / 'releases' / 'r4'
        f4 = make_fake_release(r4, 'v4')
        m4 = deploy.prepare_release(root, r4)

        assert 'webgpu' in m4
        wgpu_sha = hashlib.sha256(f4['host_webgpu.js']).hexdigest()
        h12 = wgpu_sha[:12]
        assert m4['webgpu']['h'] == h12
        assert m4['webgpu']['u'] == f'./host_webgpu.{h12}.js'
        assert m4['webgpu']['gz'] == f'./host_webgpu.{h12}.js.gzb'
        assert m4['webgpu']['b'] == len(f4['host_webgpu.js'])
        for suffix in ('', '.gz', '.gzb', '.br'):
            assert (r4 / f'host_webgpu.{h12}.js{suffix}').is_file(), f'missing suffix {suffix}'
        assert gzip.decompress((r4 / f'host_webgpu.{h12}.js.gzb').read_bytes()) == f4['host_webgpu.js']

        # Non-recursive retention: r3 and r2 webgpu retained (hard-linked), r1 NOT retained
        w2_name = m2['webgpu']['u'][2:]
        w3_name = m3['webgpu']['u'][2:]
        for wname, src_dir in ((w2_name, r2), (w3_name, r3)):
            for suf in ('', '.gz', '.gzb', '.br'):
                dst = r4 / (wname + suf)
                src = src_dir / (wname + suf)
                assert dst.is_file(), f'missing retained {dst.name}'
                assert dst.stat().st_ino == src.stat().st_ino, f'expected hard link for {dst.name}'
        assert not (r4 / 'host.111111111111.js').exists(), 'r1 should not be retained'

        html = (r4 / 'index.html').read_text('utf-8')
        assert 'WebGPU or WebGL2' in html
        assert f'host_webgpu.{h12}.js' in html
        assert 'id="pg-shell"' in html
        assert 'id="boot"' not in html
        assert 'Loading runtime' not in html
        assert f'rel="preload" href="{m4["host"]["u"]}" as="script"' in html
        assert f'rel="modulepreload" href="{m4["rt"]["u"]}"' in html
        assert f'rel="modulepreload" href="{m4["bridge"]["u"]}"' in html
    print('PASS: test_python_packaging_and_retention')


def test_keep_published() -> None:
    """A page that stands open while the next ones are published still gets its own files, and never another's."""
    with tempfile.TemporaryDirectory() as td:
        repo = Path(td) / 'repo'
        git = ['git', '-C', str(repo), '-c', 'user.name=Lin', '-c', 'user.email=lin@example.com', '-c', 'commit.gpgsign=false']
        subprocess.run(['git', 'init', '-q', '-b', 'gh-pages', str(repo)], check=True)

        def lay(site: Path, tag: int) -> None:
            for part, name in (('.', 'host'), ('icons', 'set')):
                own = f'{name}.{str(tag) * 12}.js'
                (site / part).mkdir(parents=True, exist_ok=True)
                (site / part / own).write_text(f'{name} {tag}')
                (site / part / 'manifest.json').write_text(json.dumps({name: {'u': f'./{own}'}}))
            (site / 'icons/index.html').write_text(f'page {tag}')

        # Each is published with what the ones before it left there; the first is from before the icons' page had a manifest.
        for tag in (1, 2, 3):
            lay(repo, tag)
            if tag == 1:
                (repo / 'icons/manifest.json').unlink()
            subprocess.run([*git, 'add', '-A'], check=True)
            subprocess.run([*git, 'commit', '-qm', f'publish {tag}'], check=True)
        site = Path(td) / 'site'
        lay(site, 4)
        deploy.keep_published(site, repo.as_uri())
        for part, name in (('.', 'host'), ('icons', 'set')):
            there = {p.name: p.read_text() for p in (site / part).glob(f'{name}.*.js')}
            assert there == {f'{name}.{str(tag) * 12}.js': f'{name} {tag}' for tag in (2, 3, 4)}, there
        assert (site / 'icons/index.html').read_text() == 'page 4'
        assert '444444444444' in (site / 'icons/manifest.json').read_text()
    print('PASS: test_keep_published')


def test_boot_js_edge_cases() -> None:
    node = shutil.which('node')
    assert node, 'node required'
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        r = root / 'releases' / 'r1'
        f = make_fake_release(r, 'v1')
        m = deploy.prepare_release(root, r)
        html = (r / 'index.html').read_text('utf-8')
        script_m = re.search(r'<script>([\s\S]*?)</script>', html)
        assert script_m
        boot_js = script_m.group(1)

        # Build a clean Node VM harness that exercises boot_js across edge cases
        # with native same-origin <script> tags (zero Blob / createObjectURL).
        harness = r"""
const vm = require('vm');
const assert = require('assert');

const bootJs = process.env.BOOT_JS;
const hostEntry = JSON.parse(process.env.HOST_ENTRY);
const wgpuEntry = JSON.parse(process.env.WGPU_ENTRY);
const hostCode = Buffer.from(process.env.HOST_B64, 'base64').toString('utf8');
const wgpuCode = Buffer.from(process.env.WGPU_B64, 'base64').toString('utf8');

async function runCase(name, opts) {
  const execOrder = [];
  const scriptSrcs = [];

  const listeners = {};
  const ctxObj = {
    URL,
    URLSearchParams,
    Uint8Array,
    ArrayBuffer,
    Error,
    Promise,
    CustomEvent: class { constructor(t, d) { this.type = t; this.detail = d?.detail; } },
    Event: class {},
    AbortController,
    performance: { now: () => 0 },
    setTimeout: (fn, ms) => {
      if (opts.instantAbortMs && ms === opts.instantAbortMs) {
        return setTimeout(fn, 15);
      }
      return setTimeout(fn, ms);
    },
    clearTimeout,
    queueMicrotask,
    console,
    location: { href: 'https://example.com/invar-ui/' + (opts.search || ''), search: opts.search || '', hash: '', reload() {} },
    WebAssembly: { RuntimeError: class {}, CompileError: class {}, LinkError: class {}, async compile() { return {}; }, async instantiate() { return { exports: {} }; } },
    addEventListener(t, fn) { (listeners[t] ||= []).push(fn); },
    removeEventListener() {},
    dispatchEvent() {},
    document: {
      readyState: 'loading',
      documentElement: { className: '', dataset: {}, appendChild(el) { handleScript(el); } },
      head: { appendChild(el) { handleScript(el); } },
      getElementById() { return null; },
      querySelector() { return null; },
      addEventListener() {},
      createElement(tag) { return { tag, src: '', onload: null, onerror: null, remove() {} }; },
    },
  };

  if (opts.orientation !== undefined) ctxObj.orientation = opts.orientation;
  ctxObj.window = ctxObj;
  ctxObj.globalThis = ctxObj;
  ctxObj.navigator = opts.navigator;

  let resolveHostDone;
  const hostDone = new Promise(r => { resolveHostDone = r; });

  function handleScript(el) {
    scriptSrcs.push(el.src);
    const isWgpu = el.src.includes('host_webgpu');
    const isHost = el.src.includes('host.') && !isWgpu;
    if (isWgpu) {
      if (opts.wgpuStall) return; // never fires onload/onerror -> triggers timeout fallback
      const run = () => {
        if (opts.wgpu404 || opts.wgpuScriptError) {
          el.onerror && el.onerror(new Error('load error'));
          return;
        }
        execOrder.push('webgpu');
        vm.runInContext(wgpuCode, ctx);
        el.onload && el.onload();
      };
      if (opts.wgpuDelayMs) setTimeout(run, opts.wgpuDelayMs);
      else queueMicrotask(run);
    } else if (isHost) {
      const run = () => {
        execOrder.push('host');
        vm.runInContext(hostCode, ctx);
        el.onload && el.onload();
        resolveHostDone();
      };
      if (opts.hostDelayMs) setTimeout(run, opts.hostDelayMs);
      else queueMicrotask(run);
    }
  }

  ctxObj.fetch = async (url) => {
    const u = String(url);
    if (u.includes('invar_playground')) {
      return { ok: true, status: 200, headers: { get: () => 'application/wasm' }, async arrayBuffer() { return Buffer.from('\0asm\x01\x00\x00\x00'); } };
    }
    return { ok: false, status: 404 };
  };

  let codeToRun = bootJs;
  if (opts.stripWebgpuManifest) {
    codeToRun = codeToRun.replace(/,"?webgpu"?:\{[^}]+\}/, '');
  }
  const ctx = vm.createContext(ctxObj);
  const emptyMod = new vm.SyntheticModule(['createPionRuntime', 'attachHostBridge'], function() {}, { context: ctx });
  await emptyMod.link(() => {});
  await emptyMod.evaluate();
  vm.runInContext(codeToRun, ctx, { importModuleDynamically: async () => emptyMod });
  await Promise.race([hostDone, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout waiting host in ' + name + ' exec=' + JSON.stringify(execOrder) + ' scripts=' + JSON.stringify(scriptSrcs))), 500))]);
  await new Promise(r => setTimeout(r, 15));

  opts.check({ ctxObj, execOrder, scriptSrcs });
  console.log('  PASS:', name);
}

const desktopGpu = { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } };
const desktopNoGpu = { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 0 };

(async () => {
  // 1. Desktop cold: webgpu executes strictly BEFORE host even when webgpu is slower; native same-origin URL (no blob:)
  await runCase('desktop (webgpu slower, native same-origin script)', {
    navigator: desktopGpu,
    wgpuDelayMs: 25,
    hostDelayMs: 1,
    check({ ctxObj, execOrder, scriptSrcs }) {
      assert.strictEqual(ctxObj.__invarWebgpuUrl, wgpuEntry.u);
      assert.deepStrictEqual(execOrder, ['webgpu', 'host']);
      assert.strictEqual(ctxObj.__mbhost.sawPending, true);
      assert.strictEqual(ctxObj.__perf.webgpuSource, 'http');
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      assert.ok(scriptSrcs.every(u => !u.startsWith('blob:')));
    },
  });

  // 2. Desktop no GPU: 0 scripts for webgpu
  await runCase('desktop no navigator.gpu', {
    navigator: desktopNoGpu,
    check({ ctxObj, execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
      assert.strictEqual(ctxObj.__perf.webgpuSource, '');
    },
  });

  // 3. Explicit ?INVAR_WEB_BACKEND=webgl2 and ?MBUI_WEB_BACKEND=webgl2
  for (const param of ['?INVAR_WEB_BACKEND=webgl2', '?MBUI_WEB_BACKEND=webgl2']) {
    await runCase('explicit ' + param, {
      navigator: desktopGpu,
      search: param,
      check({ execOrder, scriptSrcs }) {
        assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
        assert.deepStrictEqual(execOrder, ['host']);
      },
    });
  }

  // 4. Mobile browsers: 0 bytes for webgpu
  const mobiles = [
    ['iPhone', { userAgent: 'iPhone OS 26_0', platform: 'iPhone', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['Android', { userAgent: 'Linux; Android 16', platform: 'Linux armv8l', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['iPad desktop mode', { userAgent: 'Macintosh; Intel Mac OS X 10_15_7', platform: 'MacIntel', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['Android desktop mode', { userAgent: 'X11; Linux x86_64', platform: 'Linux aarch64', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['userAgentData.mobile', { userAgent: 'Mozilla/5.0', platform: '', userAgentData: { mobile: true, platform: '' }, maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } }],
    ['window.orientation + touch on Linux', { userAgent: 'X11; Linux x86_64', platform: 'Linux x86_64', maxTouchPoints: 2, gpu: { requestAdapter: async () => ({}) } }, 0],
  ];
  for (const [label, nav, ori] of mobiles) {
    await runCase('mobile skip: ' + label, {
      navigator: nav,
      orientation: ori,
      check({ execOrder, scriptSrcs }) {
        assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
        assert.deepStrictEqual(execOrder, ['host']);
      },
    });
  }

  // 5. Desktop false-positive guards: MUST still load webgpu
  await runCase('desktop Win32 touch Tablet PC 2.0', {
    navigator: { userAgent: 'Windows NT 10.0; Tablet PC 2.0', platform: 'Win32', maxTouchPoints: 10, gpu: { requestAdapter: async () => ({}) } },
    orientation: 0,
    check({ scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
    },
  });
  await runCase('desktop Linux non-touch with orientation', {
    navigator: { userAgent: 'X11; Linux x86_64', platform: 'Linux x86_64', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    orientation: 0,
    check({ scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
    },
  });

  // 6. Safari desktop auto-fallback (0 bytes), plus explicit override & Chrome/Edge/Electron/Firefox guards
  await runCase('Safari desktop skip (0 bytes)', {
    navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });
  await runCase('WKWebView desktop without Safari token skip (0 bytes)', {
    navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) ExampleApp/1.0', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });
  await runCase('Safari desktop explicit ?INVAR_WEB_BACKEND=webgpu', {
    navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    search: '?INVAR_WEB_BACKEND=webgpu',
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      assert.deepStrictEqual(execOrder, ['webgpu', 'host']);
    },
  });
  for (const [label, ua] of [
    ['Chrome', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36'],
    ['Edge', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0'],
    ['Electron', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) MyApp/1.0 Electron/35.0 Safari/537.36'],
    ['Firefox', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:140.0) Gecko/20100101 Firefox/140.0'],
  ]) {
    await runCase('desktop browser allowed: ' + label, {
      navigator: { userAgent: ua, platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
      check({ scriptSrcs }) {
        assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      },
    });
  }

  // 7. Mobile explicit ?INVAR_WEB_BACKEND=webgpu overrides auto-fallback
  await runCase('mobile explicit ?INVAR_WEB_BACKEND=webgpu', {
    navigator: { userAgent: 'iPhone OS 26_0', platform: 'iPhone', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } },
    search: '?INVAR_WEB_BACKEND=webgpu',
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      assert.deepStrictEqual(execOrder, ['webgpu', 'host']);
    },
  });

  // 8. host_webgpu 404 / error: fallback recorded, host still boots cleanly
  await runCase('host_webgpu 404 fallback', {
    navigator: desktopGpu,
    wgpu404: true,
    check({ ctxObj, execOrder }) {
      assert.deepStrictEqual(execOrder, ['host']);
      assert.strictEqual(ctxObj.__mbhost.sawPending, false);
      assert.strictEqual(ctxObj.__perf.webgpuSource, 'fallback');
    },
  });

  // 9. host_webgpu stall timeout: aborts and host still boots
  await runCase('host_webgpu timeout fallback', {
    navigator: desktopGpu,
    wgpuStall: true,
    instantAbortMs: 2500,
    check({ ctxObj, execOrder }) {
      assert.deepStrictEqual(execOrder, ['host']);
      assert.strictEqual(ctxObj.__mbhost.sawPending, false);
      assert.strictEqual(ctxObj.__perf.webgpuSource, 'fallback');
    },
  });

  // 10. Throwing navigator.gpu getter: caught, host boots
  const badNav = {};
  Object.defineProperty(badNav, 'gpu', { get() { throw new Error('blocked'); } });
  await runCase('throwing navigator.gpu getter', {
    navigator: badNav,
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });

  // 11. Manifest without webgpu key: safe
  await runCase('manifest without webgpu key', {
    navigator: desktopGpu,
    stripWebgpuManifest: true,
    check({ ctxObj, execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.strictEqual(ctxObj.__invarWebgpuUrl, undefined);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });

  // 12. Resilience: retry dynamic import(), host.js, wasm, CacheStorage SHA-256 fallback, stale manifest reload once.
  const validWasmBytes = Buffer.from(process.env.WASM_B64, 'base64');

  async function runResilienceCase(name, opts) {
    const importUrls = [];
    const scriptUrls = [];
    const removedScripts = [];
    const fetchCalls = [];
    let reloadCount = 0;
    let errText = null;
    let manifestAborted = false;
    const ls = opts.sharedLs || new Map(opts.localStorage || []);
    const ss = opts.sharedSs || new Map(opts.sessionStorage || []);
    const cacheMap = opts.sharedCache || new Map(opts.cacheEntries || []);
    let hostAttempts = 0;
    let wasmAttempts = 0;
    let bridgeAttempts = 0;
    let firstFrameCb = null;

    const mkErrEl = () => {
      const et = { textContent: '' };
      const em = { textContent: '' };
      const er = { textContent: '', onclick: null };
      return {
        id: 'pg-err',
        setAttribute() {},
        set innerHTML(_) {},
        querySelector(s) { return s === '.pg-et' ? et : s === '.pg-em' ? em : er; },
        clickReload() { er.onclick && er.onclick(); },
        get titleText() { return et.textContent; },
        get msgText() { return em.textContent; },
        get reloadText() { return er.textContent; },
        get summary() { return et.textContent + '|' + em.textContent; },
      };
    };
    let errEl = null;
    const winListeners = {};

    const ctxObj = {
      URL,
      URLSearchParams,
      Uint8Array,
      ArrayBuffer,
      Error,
      TypeError,
      SyntaxError,
      Promise,
      crypto: opts.noCrypto ? undefined : globalThis.crypto,
      CustomEvent: class { constructor(t, d) { this.type = t; this.detail = d?.detail; } },
      Event: class {},
      AbortController,
      performance: { now: () => 0 },
      setTimeout: (fn, ms) => setTimeout(fn, ms === 250 || ms === 750 || ms === 3000 || ms === 80 || (opts.fastFetchTimeout && ms === 30000) ? 5 : ms),
      clearTimeout,
      queueMicrotask,
      console: { log() {}, warn() {}, error() {} },
      location: { href: 'https://example.com/invar-ui/' + (opts.search || ''), search: opts.search || '', hash: '', reload() { reloadCount++; } },
      localStorage: {
        getItem: k => ls.has(k) ? ls.get(k) : null,
        setItem: (k, v) => ls.set(k, String(v)),
        removeItem: k => ls.delete(k),
      },
      sessionStorage: opts.throwSessionStorage
        ? { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('SecurityError'); } }
        : opts.throwSessionWrite
          ? {
              getItem: k => ss.has(k) ? ss.get(k) : null,
              setItem() { throw new Error('QuotaExceededError'); },
              removeItem: k => ss.delete(k),
            }
          : {
              getItem: k => ss.has(k) ? ss.get(k) : null,
              setItem: (k, v) => ss.set(k, String(v)),
              removeItem: k => ss.delete(k),
            },
      caches: {
        async open() {
          return {
            async match(k) {
              const hit = cacheMap.get(String(k));
              return hit ? { ok: true, status: 200, headers: { get: () => 'application/wasm' }, async arrayBuffer() { return Uint8Array.from(hit).buffer; } } : undefined;
            },
            async put(k, r) { cacheMap.set(String(k), Buffer.from(await r.arrayBuffer())); },
            async keys() { return [...cacheMap.keys()].map(url => ({ url })); },
            async delete(k) { cacheMap.delete(String(k)); },
          };
        },
        async delete() {},
      },
      WebAssembly: {
        RuntimeError: class {},
        CompileError: class {},
        LinkError: class {},
        compileStreaming: opts.streaming ? async (res) => {
          if (res._streamFail) throw new TypeError('network reset during stream');
          return { compiled: true };
        } : undefined,
        async compile() { return { compiled: true }; },
        async instantiate() {
          return { instance: { exports: opts.emptyWasmExports ? {} : { main() {} } } };
        },
      },
      addEventListener(t, fn) { (winListeners[t] ||= []).push(fn); },
      removeEventListener(t, fn) {
        if (!winListeners[t]) return;
        winListeners[t] = winListeners[t].filter(f => f !== fn);
      },
      dispatchEvent() {},
      navigator: opts.language ? { ...desktopNoGpu, language: opts.language } : desktopNoGpu,
      document: {
        readyState: 'complete',
        documentElement: { className: '', style: {}, dataset: {}, appendChild(el) { handleScript(el); } },
        head: { appendChild(el) { handleScript(el); } },
        body: { appendChild(el) { if (el.id === 'pg-err') errEl = el; } },
        getElementById(id) { return id === 'pg-err' ? errEl : null; },
        querySelector() { return null; },
        addEventListener() {},
        createElement(tag) {
          if (tag === 'div') return mkErrEl();
          const el = { tag, src: '', onload: null, onerror: null, remove() { removedScripts.push(el.src); } };
          return el;
        },
      },
    };
    if (opts.bootConfig) ctxObj.__invarBootConfig = opts.bootConfig;
    ctxObj.window = ctxObj;
    ctxObj.globalThis = ctxObj;

    function handleScript(el) {
      if (el.tag !== 'script') return;
      scriptUrls.push(el.src);
      queueMicrotask(() => {
        hostAttempts++;
        if (opts.failHostTimes && hostAttempts <= opts.failHostTimes) {
          el.onerror && el.onerror(new Error('net'));
          return;
        }
        if (!opts.emptyHost) ctxObj.__mbhost = { tag: 'v1' };
        el.onload && el.onload();
      });
    }

    ctxObj.fetch = async (url, init) => {
      const u = String(url);
      fetchCalls.push({ url: u, cache: init?.cache });
      if (u.includes('manifest.json')) {
        if (opts.manifestError) throw new TypeError('offline');
        if (opts.manifestBodyStall) {
          return {
            ok: true,
            status: 200,
            json() {
              return new Promise((_, rej) => {
                init?.signal?.addEventListener('abort', () => { manifestAborted = true; rej(new Error('Aborted')); }, { once: true });
              });
            },
          };
        }
        if (opts.manifestBody) return { ok: true, status: 200, async json() { return opts.manifestBody; } };
        return { ok: false, status: 404 };
      }
      if (u.includes('invar_playground')) {
        if (opts.stallWasmFetch) return new Promise(() => {});
        if (init?.cache === 'force-cache') {
          if (opts.forceCacheMustMatchUrl && u !== opts.forceCacheMustMatchUrl) return { ok: false, status: 504 };
          return { ok: true, status: 200, headers: { get: () => 'application/wasm' }, async arrayBuffer() { return Uint8Array.from(validWasmBytes).buffer; } };
        }
        wasmAttempts++;
        if (opts.wasmStatus === 404) return { ok: false, status: 404, headers: { get: () => '' } };
        if (opts.streamingFailOnce && wasmAttempts === 1) {
          const mkFailRes = () => ({
            ok: true,
            status: 200,
            _streamFail: true,
            headers: { get: () => 'application/wasm' },
            clone: () => mkFailRes(),
            async arrayBuffer() { throw new TypeError('truncated stream'); },
          });
          return mkFailRes();
        }
        if (opts.failWasmTimes && wasmAttempts <= opts.failWasmTimes) {
          if (opts.wasmStatus === 503) return { ok: false, status: 503, headers: { get: () => '' } };
          throw new TypeError('Failed to fetch');
        }
        const mkOkRes = () => ({
          ok: true,
          status: 200,
          headers: { get: () => 'application/wasm' },
          clone: () => mkOkRes(),
          async arrayBuffer() { return Uint8Array.from(validWasmBytes).buffer; },
        });
        return mkOkRes();
      }
      return { ok: false, status: 404 };
    };

    const ctx = vm.createContext(ctxObj);
    const rtMod = new vm.SyntheticModule(['createPionRuntime'], function() {
      this.setExport('createPionRuntime', () => ({ imports: {}, bindExports() {}, getMemory() { return null; } }));
    }, { context: ctx });
    await rtMod.link(() => {});
    await rtMod.evaluate();
    const bridgeMod = new vm.SyntheticModule(['attachHostBridge'], function() {
      this.setExport('attachHostBridge', (_rt, hooks) => {
        firstFrameCb = hooks?.onFirstFrame;
        return { enter() { firstFrameCb && firstFrameCb(1); }, frameTimes: [] };
      });
    }, { context: ctx });
    await bridgeMod.link(() => {});
    await bridgeMod.evaluate();

    const code = opts.code || bootJs;
    vm.runInContext(code, ctx, {
      importModuleDynamically: async (spec) => {
        importUrls.push(spec);
        if (spec.includes('pion_host_bridge')) {
          bridgeAttempts++;
          if (opts.bridgeSyntaxError) {
            throw new SyntaxError('Unexpected token');
          }
          if (opts.failBridgeTimes && bridgeAttempts <= opts.failBridgeTimes) {
            throw new TypeError('Failed to fetch dynamically imported module: https://example.com/invar-ui/' + spec.replace(/^\.\//, ''));
          }
          return bridgeMod;
        }
        return rtMod;
      },
    });

    const deadline = Date.now() + 800;
    while (Date.now() < deadline && !ctxObj.__invarReady && !errEl && reloadCount === 0) {
      await new Promise(r => setTimeout(r, 10));
    }
    if (opts.triggerFatalAfterReady && ctxObj.__invarReady) {
      for (const fn of (winListeners['invar:fatal'] || [])) {
        fn({ defaultPrevented: false, detail: { error: new Error('fatal crash') } });
      }
      await new Promise(r => setTimeout(r, 20));
    }
    await new Promise(r => setTimeout(r, opts.waitAfterMs || 35));
    errText = errEl ? errEl.summary : null;
    const out = { ctxObj, importUrls, scriptUrls, removedScripts, fetchCalls, reloadCount, errText, errEl, manifestAborted, ss, ls, cacheMap };
    opts.check && opts.check(out);
    console.log('  PASS:', name);
    return out;
  }

  const mObj = JSON.parse(process.env.MANIFEST_JSON);
  const wasmCacheKey = 'https://example.com/invar-ui/' + mObj.wasm.u.slice(2);

  await runResilienceCase('dynamic import transient failure retries with ?r=1, ?r=2 and boots', {
    failBridgeTimes: 2,
    check({ ctxObj, importUrls, reloadCount, errText }) {
      const bUrls = importUrls.filter(u => u.includes('pion_host_bridge'));
      assert.deepStrictEqual(bUrls, [mObj.bridge.u, mObj.bridge.u + '?r=1', mObj.bridge.u + '?r=2']);
      assert.strictEqual(ctxObj.__invarReady, true);
      assert.strictEqual(reloadCount, 0);
      assert.strictEqual(errText, null);
    },
  });

  await runResilienceCase('dynamic import SyntaxError does not retry', {
    bridgeSyntaxError: true,
    manifestBody: mObj,
    check({ ctxObj, importUrls, reloadCount, errText }) {
      const bUrls = importUrls.filter(u => u.includes('pion_host_bridge'));
      assert.deepStrictEqual(bUrls, [mObj.bridge.u]);
      assert.strictEqual(ctxObj.__invarReady, false);
      assert.strictEqual(reloadCount, 0);
      assert.ok(errText && errText.includes('Unexpected token'), errText);
    },
  });

  await runResilienceCase('host.js transient error removes failed script, retries with ?r=1 and boots', {
    failHostTimes: 1,
    check({ ctxObj, scriptUrls, removedScripts, errText }) {
      assert.deepStrictEqual(scriptUrls, [mObj.host.u, mObj.host.u + '?r=1']);
      assert.deepStrictEqual(removedScripts, [mObj.host.u]);
      assert.strictEqual(ctxObj.__invarReady, true);
      assert.strictEqual(errText, null);
    },
  });

  await runResilienceCase('200 empty host.js reports init error directly without consulting manifest.json', {
    emptyHost: true,
    manifestBody: { ...mObj, host: { ...mObj.host, h: '000000000000' } },
    check({ ctxObj, fetchCalls, reloadCount, errText }) {
      assert.strictEqual(ctxObj.__invarReady, false);
      assert.strictEqual(reloadCount, 0);
      assert.strictEqual(fetchCalls.filter(c => c.url === './manifest.json').length, 0);
      assert.ok(errText && errText.includes('Failed to initialize host.js'), errText);
    },
  });

  await runResilienceCase('wasm without main/_start surfaces error instead of hanging', {
    emptyWasmExports: true,
    check({ ctxObj, errText }) {
      assert.strictEqual(ctxObj.__invarReady, false);
      assert.ok(errText && errText.includes('Missing wasm entry point'), errText);
    },
  });

  await runResilienceCase('warm wasm fetch failure falls back to SHA-256-verified CacheStorage', {
    localStorage: [['invar-ui-pg-wasm-h', mObj.wasm.h]],
    cacheEntries: [[wasmCacheKey, validWasmBytes]],
    failWasmTimes: 5,
    check({ ctxObj, fetchCalls, errText }) {
      assert.strictEqual(ctxObj.__invarReady, true);
      assert.strictEqual(ctxObj.__perf.wasmSource, 'cache-fallback');
      assert.strictEqual(fetchCalls.filter(c => c.url.includes('invar_playground')).length, 1);
      assert.strictEqual(errText, null);
    },
  });

  await runResilienceCase('warm wasm CacheStorage SHA-256 mismatch evicts corrupt entry and retries network', {
    localStorage: [['invar-ui-pg-wasm-h', mObj.wasm.h]],
    cacheEntries: [[wasmCacheKey, Buffer.from('\0asm\x01\x00\x00\x00')]],
    failWasmTimes: 1,
    check({ ctxObj, fetchCalls, cacheMap, errText }) {
      const wUrls = fetchCalls.filter(c => c.url.includes('invar_playground')).map(c => c.url);
      assert.deepStrictEqual(wUrls, [mObj.wasm.u, mObj.wasm.u + '?r=1']);
      assert.strictEqual(ctxObj.__invarReady, true);
      assert.strictEqual(ctxObj.__perf.wasmSource, 'http-cache');
      assert.strictEqual(cacheMap.has(wasmCacheKey), false);
      assert.strictEqual(errText, null);
    },
  });

  await runResilienceCase('warm wasm fetch failure retries with ?r=1 when CacheStorage misses and clears stale-reload guard', {
    localStorage: [['invar-ui-pg-wasm-h', mObj.wasm.h]],
    sessionStorage: [['invar-ui-pg-stale-r', '1']],
    failWasmTimes: 1,
    check({ ctxObj, fetchCalls, ss, errText }) {
      const wUrls = fetchCalls.filter(c => c.url.includes('invar_playground')).map(c => c.url);
      assert.deepStrictEqual(wUrls, [mObj.wasm.u, mObj.wasm.u + '?r=1']);
      assert.strictEqual(ctxObj.__invarReady, true);
      assert.strictEqual(ctxObj.__perf.wasmSource, 'http-cache');
      assert.strictEqual(ss.has('invar-ui-pg-stale-r'), false);
      assert.strictEqual(errText, null);
    },
  });

  {
    const sharedLs = new Map();
    const sharedCache = new Map();
    await runResilienceCase('cold wasm compileStreaming reset retries ?r=1 and saves canonical cache entry', {
      streaming: true,
      streamingFailOnce: true,
      forceCacheMustMatchUrl: mObj.wasm.u + '?r=1',
      sharedLs,
      sharedCache,
      waitAfterMs: 50,
      check({ ctxObj, fetchCalls, errText }) {
        const wCalls = fetchCalls.filter(c => c.url.includes('invar_playground'));
        assert.deepStrictEqual(wCalls.map(c => [c.url, c.cache || '']), [
          [mObj.wasm.u, ''],
          [mObj.wasm.u + '?r=1', ''],
          [mObj.wasm.u + '?r=1', 'force-cache'],
        ]);
        assert.strictEqual(ctxObj.__invarReady, true);
        assert.strictEqual(sharedLs.get('invar-ui-pg-wasm-h'), mObj.wasm.h);
        assert.ok(sharedCache.get(wasmCacheKey)?.equals(validWasmBytes));
        assert.strictEqual(errText, null);
      },
    });
    await runResilienceCase('warm load after retry-saved cache boots offline via cache-fallback', {
      sharedLs,
      sharedCache,
      failWasmTimes: 5,
      check({ ctxObj, errText }) {
        assert.strictEqual(ctxObj.__invarReady, true);
        assert.strictEqual(ctxObj.__perf.wasmSource, 'cache-fallback');
        assert.strictEqual(errText, null);
      },
    });
  }

  await runResilienceCase('cold wasm 404 skips retry', {
    wasmStatus: 404,
    manifestBody: mObj,
    check({ ctxObj, fetchCalls, reloadCount, errText }) {
      const wUrls = fetchCalls.filter(c => c.url.includes('invar_playground')).map(c => c.url);
      assert.deepStrictEqual(wUrls, [mObj.wasm.u]);
      assert.strictEqual(ctxObj.__invarReady, false);
      assert.strictEqual(reloadCount, 0);
      assert.ok(errText && errText.includes('HTTP 404'), errText);
    },
  });

  const staleManifest = { ...mObj, bridge: { ...mObj.bridge, h: '000000000000' } };

  {
    const sharedSs = new Map();
    await runResilienceCase('stale index.html A reloads once when live manifest differs', {
      failBridgeTimes: 5,
      manifestBody: staleManifest,
      sharedSs,
      check({ fetchCalls, reloadCount, errText }) {
        assert.ok(fetchCalls.some(c => c.url === './manifest.json' && c.cache === 'no-store'));
        assert.strictEqual(reloadCount, 1);
        assert.strictEqual(sharedSs.get('invar-ui-pg-stale-r'), '1');
        assert.strictEqual(errText, null);
      },
    });
    // Alternate stale page B with a different bridge hash in the same tab: must NOT reload again.
    const bootJsB = bootJs.replace(mObj.bridge.h, 'aaaaaaaaaaaa');
    await runResilienceCase('alternating stale index.html B in same tab does not loop and Reload clears guard', {
      code: bootJsB,
      failBridgeTimes: 5,
      manifestBody: staleManifest,
      sharedSs,
      check({ fetchCalls, reloadCount, errText, errEl }) {
        assert.strictEqual(fetchCalls.filter(c => c.url === './manifest.json').length, 0);
        assert.strictEqual(reloadCount, 0);
        assert.ok(errText && errText.includes('Failed to load'), errText);
        errEl.clickReload();
        assert.strictEqual(sharedSs.has('invar-ui-pg-stale-r'), false);
      },
    });
  }

  await runResilienceCase('stalled manifest.json body aborts at timeout and surfaces original error', {
    failBridgeTimes: 5,
    manifestBodyStall: true,
    waitAfterMs: 50,
    check({ reloadCount, manifestAborted, errText }) {
      assert.strictEqual(reloadCount, 0);
      assert.strictEqual(manifestAborted, true);
      assert.ok(errText && errText.includes('Failed to fetch dynamically imported module'), errText);
    },
  });

  await runResilienceCase('stale index.html does not reload when sessionStorage is unavailable', {
    failBridgeTimes: 5,
    manifestBody: staleManifest,
    throwSessionStorage: true,
    check({ reloadCount, errText }) {
      assert.strictEqual(reloadCount, 0);
      assert.ok(errText && errText.includes('Failed to load'), errText);
    },
  });

  await runResilienceCase('stale index.html does not reload when sessionStorage.setItem throws', {
    failBridgeTimes: 5,
    manifestBody: staleManifest,
    throwSessionWrite: true,
    check({ reloadCount, errText }) {
      assert.strictEqual(reloadCount, 0);
      assert.ok(errText && errText.includes('Failed to load'), errText);
    },
  });

  const i18nCases = [
    ['en-US', 'Failed to load', 'This page stopped after an error.', 'Reload', 'Loading timed out after 30s'],
    ['zh-CN', '加载失败', '页面因错误已停止运行。', '重新加载', '加载超时（30 秒）'],
    ['ko-KR', '불러오지 못했습니다', '오류로 인해 이 페이지가 중지되었습니다.', '새로고침', '30초 후 불러오기 시간이 초과되었습니다'],
    ['ja-JP', '読み込みに失敗しました', 'エラーが発生したため、このページは停止しました。', '再読み込み', '30秒後に読み込みがタイムアウトしました'],
    ['de-DE', 'Laden fehlgeschlagen', 'Diese Seite wurde nach einem Fehler angehalten.', 'Neu laden', 'Zeitüberschreitung beim Laden nach 30 s'],
    ['es-ES', 'No se pudo cargar', 'Esta página se detuvo tras un error.', 'Recargar', 'Tiempo de carga agotado tras 30 s'],
    ['fr-FR', 'Failed to load', 'This page stopped after an error.', 'Reload', 'Loading timed out after 30s'],
  ];
  for (const [language, wantTitle, wantStopped, wantReload, wantTimeout] of i18nCases) {
    await runResilienceCase('i18n timeout & error page: ' + language, {
      language,
      stallWasmFetch: true,
      fastFetchTimeout: true,
      check({ errEl }) {
        assert.ok(errEl, 'expected #pg-err');
        assert.strictEqual(errEl.titleText, wantTitle);
        assert.strictEqual(errEl.msgText, wantTimeout);
        assert.strictEqual(errEl.reloadText, wantReload);
      },
    });
    await runResilienceCase('i18n stopped page: ' + language, {
      language,
      triggerFatalAfterReady: true,
      check({ errEl }) {
        assert.ok(errEl, 'expected #pg-err after invar:fatal');
        assert.strictEqual(errEl.titleText, wantStopped);
        assert.strictEqual(errEl.msgText, 'fatal crash');
        assert.strictEqual(errEl.reloadText, wantReload);
      },
    });
  }

  await runResilienceCase('__invarBootConfig overrides localized errorTitle', {
    language: 'zh-CN',
    bootConfig: { errorTitle: 'Custom Override Title' },
    wasmStatus: 404,
    manifestBody: mObj,
    check({ errEl }) {
      assert.ok(errEl);
      assert.strictEqual(errEl.titleText, 'Custom Override Title');
      assert.strictEqual(errEl.reloadText, '重新加载');
    },
  });

  await runResilienceCase('__invarBootConfig overrides localized stoppedTitle', {
    language: 'de-DE',
    bootConfig: { stoppedTitle: 'Custom Stopped Override' },
    triggerFatalAfterReady: true,
    check({ errEl }) {
      assert.ok(errEl);
      assert.strictEqual(errEl.titleText, 'Custom Stopped Override');
      assert.strictEqual(errEl.reloadText, 'Neu laden');
    },
  });
})();
"""
        import base64
        env = dict(os.environ)
        env.update({
            'BOOT_JS': boot_js,
            'MANIFEST_JSON': json.dumps(m),
            'HOST_ENTRY': json.dumps(m['host']),
            'WGPU_ENTRY': json.dumps(m['webgpu']),
            'HOST_B64': base64.b64encode(f['host.js']).decode(),
            'WGPU_B64': base64.b64encode(f['host_webgpu.js']).decode(),
            'WASM_B64': base64.b64encode(f['invar_playground.wasm']).decode(),
        })
        res = subprocess.run([node, '--experimental-vm-modules', '-e', harness], env=env, capture_output=True, text=True)
        print(res.stdout, end='')
        if res.returncode != 0:
            print(res.stderr)
            raise SystemExit(res.returncode)
    print('PASS: test_boot_js_edge_cases')


if __name__ == '__main__':
    test_python_packaging_and_retention()
    test_keep_published()
    test_boot_js_edge_cases()
