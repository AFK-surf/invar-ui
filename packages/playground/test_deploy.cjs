// node packages/playground/test_deploy.cjs <invar checkout> — four releases published by deploy.py into a
// temporary root: hashed assets with their .gz / .gzb / .br twins, a boot index.html that parses, `current` swapped
// atomically, and each release keeping only the two before it's own hashed assets (never what those kept).
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const assert = require("assert");

const invar = process.argv[2] || process.env.INVAR_ROOT;
if (!invar) throw new Error("usage: node test_deploy.cjs <invar checkout>");
const here = __dirname;
// (the real path: on macOS the temp dir is a symlink, and the delta tool only runs as its own resolved path)
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "pg-deploy-")));
fs.mkdirSync(path.join(root, "tools", "scripts"), { recursive: true });
fs.mkdirSync(path.join(root, "tools", "web"), { recursive: true });
fs.copyFileSync(path.join(invar, "scripts", "wasm-delta.mjs"), path.join(root, "tools", "scripts", "wasm-delta.mjs"));
fs.copyFileSync(path.join(invar, "web", "wasm-delta.mjs"), path.join(root, "tools", "web", "wasm-delta.mjs"));

// A wasm module whose custom section holds `n` (so each release's wasm differs), and the four JS files.
function wasmOf(n) {
  const payload = Buffer.from("release-" + n + "-".repeat(4000) + n);
  const name = Buffer.from("pg");
  const body = Buffer.concat([Buffer.from([name.length]), name, payload]);
  const size = [];
  let v = body.length;
  do { let b = v & 0x7f; v >>= 7; if (v) b |= 0x80; size.push(b); } while (v);
  return Buffer.concat([Buffer.from([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0, 0]), Buffer.from(size), body]);
}
function release(n) {
  const src = fs.mkdtempSync(path.join(os.tmpdir(), "pg-src-"));
  fs.writeFileSync(path.join(src, "invar_playground.wasm"), wasmOf(n));
  fs.writeFileSync(path.join(src, "index.html"), "<!doctype html><title>x</title>");
  for (const f of ["host.js", "host_webgpu.js", "pion_host_bridge.mjs", "pion_wasm_rt_web.min.mjs"]) {
    fs.writeFileSync(path.join(src, f), `// ${f} of release ${n}\nexport const v = ${n};\n`.repeat(n === 1 ? 1 : 2));
  }
  const out = execFileSync("python3", [path.join(here, "deploy.py"), "--from-dir", src, "v" + n], { env: { ...process.env, PG_DEPLOY_ROOT: root }, encoding: "utf8" });
  // (later releases are newer by mtime, as a real deploy is)
  const t = new Date(Date.now() + n * 1000);
  fs.utimesSync(path.join(root, "releases", "v" + n), t, t);
  return out;
}
const own = n => {
  const m = JSON.parse(fs.readFileSync(path.join(root, "releases", "v" + n, "manifest.json"), "utf8"));
  return [m.wasm.u, m.host.u, m.bridge.u, m.rt.u].map(u => u.slice(2));
};

let failed = 0;
const check = (name, fn) => { try { fn(); console.log("PASS", name); } catch (e) { failed++; console.log("FAIL", name, "\n ", e.stack || e); } };

for (const n of [1, 2, 3, 4]) release(n);

check("current points at the last release", () => {
  assert.strictEqual(fs.readlinkSync(path.join(root, "current")), path.join("releases", "v4"));
});
check("the demos' clip, its first frame and sound are served as they are, their index before their data", () => {
  const from = path.join(here, "assets", "media"), to = path.join(root, "releases", "v4", "media");
  assert.deepStrictEqual(fs.readdirSync(to).sort(), ["glacier-push.jpg", "glacier-push.mp4", "slow-chimes.m4a"]);
  for (const f of fs.readdirSync(to)) {
    const b = fs.readFileSync(path.join(to, f));
    assert.ok(b.equals(fs.readFileSync(path.join(from, f))), f);
    if (!f.endsWith(".jpg")) assert.ok(b.indexOf("moov") > 0 && b.indexOf("moov") < b.indexOf("mdat"), f);
  }
});
check("hashed assets carry .gz, .gzb and .br", () => {
  for (const f of own(4)) {
    for (const suffix of ["", ".gz", ".gzb", ".br"]) assert.ok(fs.existsSync(path.join(root, "releases", "v4", f + suffix)), f + suffix);
  }
});
check("the boot index.html has one inline script that parses", () => {
  const html = fs.readFileSync(path.join(root, "releases", "v4", "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim());
  assert.strictEqual(scripts.length, 1);
  new (require("vm").Script)(scripts[0]);
  assert.ok(!html.includes("inter.woff2"), "no font preload");
});
check("the two releases before keep their own assets, hard-linked", () => {
  for (const n of [2, 3]) {
    for (const f of own(n)) {
      const a = fs.statSync(path.join(root, "releases", "v4", f));
      const b = fs.statSync(path.join(root, "releases", "v" + n, f));
      assert.strictEqual(a.ino, b.ino, f + " hard-linked from v" + n);
    }
  }
});
check("--shell puts home's pictures in the release served and in its boot page, whose script still parses", () => {
  const shots = fs.mkdtempSync(path.join(os.tmpdir(), "pg-shots-"));
  const files = [];
  for (const [k, l, w] of [["wall", "", 1440], ["words", "en", 1440], ["words", "zh", 390]]) for (const d of [0, 1]) {
    const raw = Buffer.concat([Buffer.from("RIFF"), Buffer.from([k, l, w, d].join())]);
    const h = require("crypto").createHash("sha256").update(raw).digest("hex").slice(0, 12), look = d ? "dark" : "light";
    const f = `${k === "wall" ? "wall" : "words-" + l}-${look}-${w}.${h}.webp`;
    fs.writeFileSync(path.join(shots, f), raw);
    files.push({ f, k, d, w, ...(l ? { l } : {}) });
  }
  fs.writeFileSync(path.join(shots, "shots.json"), JSON.stringify({ bar: 80, high: 1600, files }));
  execFileSync("python3", [path.join(here, "deploy.py"), "--shell", shots], { env: { ...process.env, PG_DEPLOY_ROOT: root }, encoding: "utf8" });
  const d = path.join(root, "current"), m = JSON.parse(fs.readFileSync(path.join(d, "manifest.json"), "utf8"));
  for (const x of files) {
    assert.ok(fs.existsSync(path.join(d, "shell", x.f)), x.f);
    const t = x.k === "wall" ? m.shell.wall : m.shell.words[x.l];
    assert.strictEqual(t[x.d ? "dark" : "light"][x.w], x.f.split(".")[1]);
  }
  const html = fs.readFileSync(path.join(d, "index.html"), "utf8");
  new (require("vm").Script)([...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(x => x[1]).filter(x => x.trim())[0]);
  assert.ok(html.includes(m.shell.wall.light[1440]) && html.includes('class="pg-hb"'));
  assert.strictEqual(m.shell.high, 1600, "how high the wall's pictures are is told");
  assert.strictEqual(require("zlib").gunzipSync(fs.readFileSync(path.join(d, "index.html.gz"))).toString(), html, "its .gz is of the page as it is now");
});
check("never recursive: release 1's own wasm is not carried into release 4", () => {
  const w1 = own(1)[0];
  assert.ok(!own(2).includes(w1) && !own(3).includes(w1));
  assert.ok(fs.existsSync(path.join(root, "releases", "v3", w1)), "v3 still keeps v1's (two back)");
  assert.ok(!fs.existsSync(path.join(root, "releases", "v4", w1)), "v4 does not (three back)");
});
check("the manifest lists deltas (an object, patches where smaller)", () => {
  const m = JSON.parse(fs.readFileSync(path.join(root, "releases", "v4", "manifest.json"), "utf8"));
  assert.strictEqual(typeof m.deltas, "object");
  for (const d of Object.values(m.deltas)) assert.ok(fs.existsSync(path.join(root, "releases", "v4", d.gz.slice(2))));
});

check("the boot page sets its words in the library's Inter Variable, hashed, preloaded, at the type ladder's tracking", () => {
  const m = JSON.parse(fs.readFileSync(path.join(root, "releases", "v4", "manifest.json"), "utf8"));
  const font = fs.readFileSync(path.join(here, "..", "desktop_tokens", "fonts", "InterVariable.woff2"));
  assert.ok(m.face && /^\.\/InterVariable\.[0-9a-f]{12}\.woff2$/.test(m.face.u), "manifest face " + JSON.stringify(m.face));
  assert.ok(fs.readFileSync(path.join(root, "releases", "v4", m.face.u.slice(2))).equals(font), "the face served is the library's");
  const html = fs.readFileSync(path.join(root, "releases", "v4", "index.html"), "utf8");
  assert.ok(html.includes(`<link rel="preload" href="${m.face.u}" as="font" type="font/woff2" crossorigin>`), "face preloaded");
  assert.ok(html.includes(`@font-face{font-family:"Inter Variable";font-style:normal;font-weight:100 900;font-display:swap;src:url(${m.face.u}) format("woff2")}`), "@font-face");
  assert.ok(html.includes('font-family:"Inter Variable","Inter",'), "Inter Variable first");
  // (type.pion's TextStyle::tracking, by the size each of the shell's words is set at)
  const tok = fs.readFileSync(path.join(here, "..", "desktop_tokens", "src", "type.pion"), "utf8");
  const fn = tok.slice(tok.indexOf("pub fn TextStyle::tracking"), tok.indexOf("\n}\n", tok.indexOf("pub fn TextStyle::tracking")));
  const em = { 12: "Footnote", 13: "Body", 14: "Callout", 16: "Headline", 24: "Title1" };
  for (const [size, style] of Object.entries(em)) {
    const v = Number(fn.match(new RegExp(`\\b${style} => (-?[0-9.]+)`))[1]);
    const css = (v < 0 ? "-" : "") + String(Math.abs(v)).replace(/^0/, "") + "em";
    const sized = [...html.matchAll(new RegExp(`font-size:${size}px[^}]*letter-spacing:([^;}]+)`, "g"))].map(x => x[1]);
    assert.ok(sized.length > 0, `words at ${size}px`);
    for (const ls of sized) assert.strictEqual(ls, css, `${size}px tracking (${style})`);
  }
  assert.ok(!html.includes("letter-spacing:-.6px") && !html.includes("letter-spacing:-.2px"), "no tracking in px left");
});

// The instant shell's palette: affect_theme.pion's pal_of over mobile_tokens' theme.pion, byte for byte.
const bootHtml = () => fs.readFileSync(path.join(root, "releases", "v4", "index.html"), "utf8");
check("the page has its icon and its share picture, each served beside it", () => {
  const html = bootHtml();
  for (const f of ["favicon.svg", "favicon.png", "apple-touch-icon.png"]) assert.ok(html.includes(`href="./${f}"`), f);
  assert.ok(html.includes("<title>Invar UI</title>"));
  assert.ok(html.includes('<meta name="description" content="Invar UI: native-feeling GPU components for Pion and Invar, Mobile and Desktop.">'));
  assert.ok(html.includes('<meta property="og:title" content="Invar UI">'));
  assert.ok(html.includes('<meta property="og:url" content="https://afk-surf.github.io/invar-ui/">'));
  assert.ok(html.includes('<link rel="canonical" href="https://afk-surf.github.io/invar-ui/">'));
  assert.match(html, /delete.{0,5}["']invar-component-pg-v2["']/);
  assert.match(html, /removeItem.{0,5}["']invar-component-pg-wasm-h["']/);
  const publicHtml = html.replace(/(["'])invar-component-(?:playground-(?:v1|pending)|pg-(?:v2|wasm-h))\1/g, "");
  assert.doesNotMatch(publicHtml, /invar-component|Invar Components/i);
  assert.ok(html.includes('<meta property="og:image" content="https://afk-surf.github.io/invar-ui/og.png">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  for (const f of ["favicon.svg", "favicon.png", "apple-touch-icon.png", "og.png"]) assert.ok(fs.statSync(path.join(root, "releases", "v4", f)).size > 0, f);
  const og = fs.readFileSync(path.join(root, "releases", "v4", "og.png"));
  assert.deepStrictEqual([og.readUInt32BE(16), og.readUInt32BE(20)], [1200, 630], "og.png is as big as the page says");
});
check("the shell's palette is AffectUI's (affect_theme.pion + mobile_tokens theme.pion)", () => {
  const html = bootHtml();
  const light = html.match(/:root,:root\.l\{([^}]*)\}/)[1];
  const dark = html.match(/:root\.d\{([^}]*)\}/)[1];
  const media = html.match(/@media\(prefers-color-scheme:dark\)\{:root:not\(\.l\)\{([^}]*)\}\}/)[1];
  const vars = s => Object.fromEntries(s.split(";").filter(Boolean).map(kv => kv.split(":")));
  assert.deepStrictEqual(vars(light), {
    "--bg": "#F2F2F2", "--pn": "#FFFFFF", "--ed": "#E8E8E8", "--cd": "#FFFFFF", "--ce": "rgba(13,13,13,.055)", "--pv": "#FFFFFF", "--dc": "#FFFFFF", "--pe": "transparent",
    "--sf": "#FFFFFF", "--hv": "#E2E2E2", "--mt": "#F2F2F2", "--ik": "#0D0D0D", "--i2": "#6B6B6B", "--i3": "#A3A3A3", "--ac": "#0E87FF", "color-scheme": "light",
  });
  const want = {
    "--bg": "#0F0F0F", "--pn": "#1A1A1A", "--ed": "#262626", "--cd": "#212121", "--ce": "rgba(255,255,255,.07)", "--pv": "#0F0F0F", "--dc": "#121212", "--pe": "rgba(255,255,255,.07)",
    "--sf": "#181818", "--hv": "#252525", "--mt": "#262626", "--ik": "#F5F5F5", "--i2": "#BABABA", "--i3": "#808080", "--ac": "#4EA1FF", "color-scheme": "dark",
  };
  assert.deepStrictEqual(vars(dark), want);
  assert.deepStrictEqual(vars(media), want);
  for (const old of ["#F2F2F7", "#090A0E", "#111217", "#17181E", "#007AFF", "#0A84FF"]) assert.ok(!html.includes(old), "no old " + old);
  assert.ok(html.includes('<meta name="theme-color" content="#F2F2F2">'));
  assert.ok(!/pg-ni on/.test(html), "no Library highlight written in: the route says it");
  const src = f => fs.readFileSync(path.join(here, "src", f), "utf8");
  const kits = src("playground_test.pion").match(/expected (\d+) Desktop components/)[1];
  assert.ok(html.includes(`data-r="desktop">Desktop<em>${kits}</em>`), "Desktop's count is the registry's, " + kits);
  assert.ok(html.includes('<div class="pg-ns pg-style">Style</div>'), "Style row tagged for desktop/create hide");
  assert.ok(html.includes('<span class="pg-pl pg-style" style="width:94px"></span><span class="pg-pl" style="width:32px"></span></header>'), "topbar Style pill tagged for desktop/create hide and followed by GitHub button");
  assert.ok(html.includes(':root[data-route="styles"] .pg-style,:root[data-route="colors"] .pg-style,:root[data-route="icons"] .pg-style,:root[data-route="create"] .pg-style{display:none}'), "Product Styles, Colors, Icons and create routes hide Style controls");
  assert.ok(html.includes(':root[data-route="icons"] .pg-ni[data-r="mobile"],:root[data-route="icons"] .pg-dk{display:none}'), "Icons lists its parts in place of the kits");
  // (a row the sidebar gains or loses moves every row under it as the first frame comes: the two lists are one)
  const rows = [...html.match(/<nav class="pg-nv">(.*?)<\/nav>/)[1].matchAll(/data-r="(\w+)">([^<]+)(?:<em>(\d+)<\/em>)?</g)];
  const side = [...src("affect_sidebar.pion").matchAll(/side_row\(nav, st, fn\(\) \{ st\.tr\("([^"]+)"/g)].map(m => m[1]);
  assert.deepStrictEqual(rows.map(r => r[2]), side, "the boot page's places are the sidebar's");
  assert.strictEqual(+rows.find(r => r[1] === "icons")[3], fs.readFileSync(path.join(here, "../../scripts/invar_icons.txt"), "utf8").match(/^[a-z0-9].*/gm).length, "as many icons as the list has");
  for (const r of rows) assert.ok(html.includes(`:root[data-route="${r[1]}"] .pg-ni[data-r="${r[1]}"]`), r[2] + "'s row lit on its route");
  assert.ok(!html.includes('data-r="cases"') && !html.includes('>Cases<'), "no removed Cases in instant shell");
  assert.ok(!html.includes("Mobile Preview") && !html.includes("Desktop Preview"), "no removed Mobile Preview or Desktop Preview in instant shell");
});
check("the palette's values are the ones the Pion sources hold", () => {
  const src = fs.readFileSync(path.join(here, "src", "affect_theme.pion"), "utf8");
  for (const v of ["0x262626FFL", "0xFFFFFF12L", "0xE8E8E8FFL", "0x0D0D0D0EL"]) assert.ok(src.includes(v), v);
  // (mobile_tokens says its colours in OKLCH: boot_palette_test.pion holds each of these against the theme it works out)
  const held = fs.readFileSync(path.join(here, "src", "boot_palette_test.pion"), "utf8");
  const css = bootHtml();
  for (const look of [css.match(/:root,:root\.l\{([^}]*)\}/)[1], css.match(/:root\.d\{([^}]*)\}/)[1]]) {
    for (const name of ["bg", "pv", "dc", "sf", "hv", "ik", "i2", "i3", "ac"]) {
      const v = look.match(new RegExp("--" + name + ":#([0-9A-F]{6})"))[1];
      assert.ok(held.includes("0x" + v + "FFL"), "boot_palette_test.pion " + name + " " + v);
    }
  }
});

// The boot script run for real in a sandbox, up to its first paint: what it makes of localStorage, the link and the hash.
function boot({ entries = {}, saved, search = "", hash = "", language = "en-US" }) {
  const script = [...bootHtml().matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim())[0];
  const meta = { a: { content: "#F2F2F2" }, setAttribute(k, v) { this.a[k] = String(v); }, getAttribute(k) { return this.a[k]; } };
  const de = { className: "", style: {}, dataset: {} };
  const store = new Map(saved === undefined ? [] : [["invar-ui-playground-v1", typeof saved === "string" ? saved : JSON.stringify(saved)]]);
  for (const [key, value] of Object.entries(entries)) store.set(key, JSON.stringify(value));
  const sandbox = {
    document: {
      readyState: "loading", documentElement: de, head: { appendChild() {} },
      addEventListener() {}, createElement: () => ({ remove() {} }),
      querySelector: sel => sel === 'meta[name="theme-color"]' ? meta : null, getElementById: () => null,
    },
    location: { search, hash, href: "https://example.com/" + search + hash },
    localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, v) },
    navigator: { language },
    performance: { now: () => 0 }, WebAssembly: {}, URL, URLSearchParams, CustomEvent: class {},
    fetch: () => new Promise(() => {}), imported: () => new Promise(() => {}), setTimeout: () => 0, clearTimeout() {}, dispatchEvent() {}, addEventListener() {},
  };
  sandbox.window = sandbox;
  new (require("vm").Script)(script.replace(/\bimport\(/g, "imported(")).runInNewContext(sandbox);
  return { de, store, color: meta.getAttribute("content") };
}
check("boot: read previous settings only when both new keys are absent", () => {
  const entries = {
    "invar-component-playground-v1": ["pg dark 1"],
    "invar-component-playground-pending": ["lang -1 ja"],
  };
  const b = boot({ entries });
  assert.deepStrictEqual([b.de.className, b.de.dataset.lang], ["d", "ja"]);
  for (const [k, v] of Object.entries(entries)) assert.strictEqual(b.store.get(k), JSON.stringify(v));
  for (const key of ["invar-ui-playground-v1", "invar-ui-playground-pending"]) {
    const { de } = boot({ entries: { ...entries, [key]: ["pg dark 0"] } });
    assert.deepStrictEqual([de.className, de.dataset.lang], ["l", "en"]);
  }
});
check("boot: [key, line] pairs dark, sidebar folded, Chinese", () => {
  const b = boot({ saved: [["pg dark", "pg dark 1"], ["pg side", "pg side 0"], ["lang -1", "lang -1 zh"]] });
  assert.strictEqual(b.de.className, "d");
  assert.strictEqual(b.de.style.colorScheme, "dark");
  assert.strictEqual(b.color, "#0F0F0F");
  assert.strictEqual(b.de.dataset.side, "0");
  assert.strictEqual(b.de.dataset.lang, "zh");
  assert.strictEqual(b.de.dataset.route, "home");
  assert.strictEqual(b.de.dataset.page, "other");
});
check("boot: light, an old pg zh 1 over the browser's, #/desktop", () => {
  const b = boot({ saved: [["pg dark", "pg dark 0"], ["pg zh", "pg zh 1"]], hash: "#/desktop", language: "de-DE" });
  assert.strictEqual(b.de.className, "l");
  assert.strictEqual(b.de.style.colorScheme, "light");
  assert.strictEqual(b.color, "#F2F2F2");
  assert.strictEqual(b.de.dataset.route, "desktop");
  assert.strictEqual(b.de.dataset.page, "other");
  assert.strictEqual(b.de.dataset.lang, "zh");
});
check("boot: pg zh 1 beats lang -1, pg zh - leaves it; lang tags normalised", () => {
  assert.strictEqual(boot({ saved: [["lang -1", "lang -1 ja-JP"], ["pg zh", "pg zh 1"]] }).de.dataset.lang, "zh");
  assert.strictEqual(boot({ saved: [["lang -1", "lang -1 ja-JP"], ["pg zh", "pg zh -"]] }).de.dataset.lang, "ja");
  assert.strictEqual(boot({ saved: [["pg zh", "pg zh 0"]], language: "ko" }).de.dataset.lang, "en");
  assert.strictEqual(boot({ saved: [], language: "es-MX" }).de.dataset.lang, "es");
  assert.strictEqual(boot({ saved: [["lang -1", "lang -1 fr"]], language: "de" }).de.dataset.lang, "en");
});
check("boot: plain lines and {key: line} still read; glass", () => {
  const a = boot({ saved: ["dark 1", "side 0", "glass 1", "lang ko"] });
  assert.deepStrictEqual([a.de.className, a.de.dataset.side, a.de.dataset.glass, a.de.dataset.lang], ["d", "0", "1", "ko"]);
  const o = boot({ saved: { "pg dark": "pg dark 1", "pg glass": "pg glass 1" } });
  assert.deepStrictEqual([o.de.className, o.de.dataset.glass], ["d", "1"]);
  const junk = boot({ saved: "{not json" });
  assert.deepStrictEqual([junk.de.className, junk.color], ["l", "#F2F2F2"]);
});
check("boot: ?pg= and ?dark= over localStorage", () => {
  const dark = [["pg dark", "pg dark 1"], ["lang -1", "lang -1 zh"]];
  assert.strictEqual(boot({ saved: dark, search: "?pg=light" }).de.className, "l");
  assert.strictEqual(boot({ saved: dark, search: "?pg=light" }).color, "#F2F2F2");
  assert.strictEqual(boot({ saved: dark, search: "?dark=0" }).de.className, "l");
  assert.strictEqual(boot({ saved: dark, search: "?pg=dark&dark=0" }).de.className, "l", "?dark= last");
  assert.strictEqual(boot({ saved: [["pg dark", "pg dark 0"]], search: "?pg=dark" }).color, "#0F0F0F");
  assert.strictEqual(boot({ saved: dark, search: "?pg=es,collapsed" }).de.dataset.lang, "es");
  assert.strictEqual(boot({ saved: dark, search: "?pg=es,collapsed" }).de.dataset.side, "0");
});
check("boot: routes", () => {
  const r = h => boot({ hash: h }).de.dataset.route;
  assert.deepStrictEqual(["", "#", "#/", "#/desktop", "#/desktop/window", "#/create", "#/design-system", "#/saved", "#/device", "#/desktop-preview", "#/desktop-preview/", "#/styles", "#/styles/linear", "#/colors", "#/colors/", "#/icons", "#/icons/bell", "#/cases", "#/cases/roadmap", "#/cases/ios", "#/components/avatar", "#/components"].map(r),
    ["home", "home", "home", "desktop", "desktop", "create", "lib", "saved", "lib", "lib", "lib", "styles", "styles", "colors", "colors", "icons", "icons", "lib", "lib", "lib", "detail", "lib"]);
});

// What the boot script asks for, in order, on a window `innerWidth` wide: its pictures (`img`), and the program's scripts.
function asked({ hash = "", innerWidth = 1440 }) {
  const script = [...fs.readFileSync(path.join(root, "current", "index.html"), "utf8").matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim())[0];
  const seen = [], images = [], timers = [];
  const de = { className: "", style: { setProperty() {} }, dataset: {} };
  class Image {
    constructor() { this.on = {}; images.push(this); }
    set src(u) { seen.push("img"); }
    addEventListener(k, f) { this.on[k] = f; }
    decode() { return new Promise(() => {}); }
  }
  const sandbox = {
    document: {
      readyState: "loading", documentElement: de, head: { appendChild(l) { if (/preload$/.test(l.rel || "")) seen.push(l.rel); } },
      addEventListener() {}, createElement: () => ({ remove() {} }), querySelector: () => null, getElementById: () => null,
    },
    location: { search: "", hash, href: "https://example.com/" + hash }, localStorage: { getItem: () => null, setItem() {} },
    navigator: { language: "en-US" }, performance: { now: () => 0 }, WebAssembly: {}, URL, URLSearchParams, CustomEvent: class {},
    fetch: () => new Promise(() => {}), imported: () => new Promise(() => {}), setTimeout: (f, ms) => { timers.push([f, ms]); return 0; }, clearTimeout() {}, dispatchEvent() {}, addEventListener() {},
    innerWidth, innerHeight: 900, Image,
  };
  sandbox.window = sandbox;
  new (require("vm").Script)(script.replace(/\bimport\(/g, "imported(")).runInNewContext(sandbox);
  return { seen, images, timers };
}
const turned = () => new Promise(a => setImmediate(a));
const scriptsOf = b => b.seen.filter(x => x !== "img").length;
const later = async (name, fn) => { try { await fn(); console.log("PASS", name); } catch (e) { failed++; console.log("FAIL", name, "\n ", e.stack || e); } };
(async () => {
await later("boot: home's pictures are asked for first, the program's scripts once they are in, or have failed", async () => {
  const b = asked({});
  await turned();
  assert.ok(b.images.length > 0, "home has pictures");
  assert.strictEqual(scriptsOf(b), 0, "no script beside the pictures: " + b.seen);
  b.images.forEach((i, k) => i.on[k ? "load" : "error"]());
  await turned();
  assert.strictEqual(scriptsOf(b), 3, "all three behind them: " + b.seen);
});
await later("boot: pictures that never come hold the scripts back 900 ms, no longer", async () => {
  const b = asked({});
  await turned();
  const t = b.timers.filter(([, ms]) => ms === 900);
  assert.strictEqual(t.length, 1);
  t[0][0]();
  await turned();
  assert.strictEqual(scriptsOf(b), 3);
});
await later("boot: a page without home's pictures asks for the scripts at once", async () => {
  const b = asked({ hash: "#/components" });
  assert.strictEqual(b.images.length, 0);
  assert.strictEqual(scriptsOf(b), 3);
});

// Full startApp sandbox to verify boot resilience: non-Wasm errors, recoverable first-frame cleanup,
// delta/customWasm/cold timeouts, no priority:"low", loading hint, and strict listener removal.
function buildPatchedHtml(patchManifest) {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "current", "manifest.json"), "utf8"));
  Object.assign(manifest, patchManifest);
  const py = [
    "import importlib.util, json, pathlib, sys",
    "spec = importlib.util.spec_from_file_location('deploy', pathlib.Path(sys.argv[1]))",
    "deploy = importlib.util.module_from_spec(spec)",
    "spec.loader.exec_module(deploy)",
    "sys.stdout.write(deploy.build_boot_html(json.loads(sys.argv[2]), pathlib.Path(sys.argv[3])))",
  ].join("\n");
  return execFileSync("python3", ["-c", py, path.join(here, "deploy.py"), JSON.stringify(manifest), root], {
    env: process.env,
    encoding: "utf8",
  });
}

function bootResilience({ hash = "", search = "", language = "zh-CN", bootConfig = undefined, fetchImpl, importImpl, localStorageData = {}, cacheEntries = null, cacheOpenImpl = null, cryptoSubtle = false, cryptoDigestImpl = null, patchManifest = null, hasAbortController = true, hasTransformStream = true, hasResponse = true, responseHasBody = true, XMLHttpRequestImpl = undefined } = {}) {
  const html = patchManifest ? buildPatchedHtml(patchManifest) : fs.readFileSync(path.join(root, "current", "index.html"), "utf8");
  const script = [...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim())[0];
  const de = { className: "", style: { setProperty() {} }, dataset: {} };
  const classes = new Set();
  let shellRemoved = false;
  const shellEl = { id: "pg-shell", style: {}, classList: { add: c => classes.add(c), remove: c => classes.delete(c), has: c => classes.has(c) }, remove() { shellRemoved = true; } };
  const loadEl = { id: "pg-load", textContent: "Loading…" };
  let errEl = null;
  const winListeners = [];
  const capOf = opts => typeof opts === "boolean" ? opts : Boolean(opts && opts.capture);
  const timers = [];
  const fetchCalls = [];
  const importCalls = [];
  const createdScripts = [];
  const cachePuts = [];
  const cacheDeletes = [];
  const makeEl = tag => {
    const el = {
      tagName: tag.toUpperCase(), id: "", style: {}, textContent: "", _inner: "",
      attrs: {}, children: [],
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      set innerHTML(v) {
        this._inner = v;
        this._et = { textContent: "" };
        this._em = { textContent: "" };
        this._er = { textContent: "", onclick: null };
      },
      querySelector(s) {
        if (s === ".pg-et") return this._et;
        if (s === ".pg-em") return this._em;
        if (s === ".pg-er") return this._er;
        return null;
      },
      remove() { if (this === errEl) errEl = null; },
    };
    if (tag === "script") createdScripts.push(el);
    return el;
  };
  let nextTid = 1;
  const lsStore = Object.assign({}, localStorageData);
  const cacheObj = cacheEntries ? {
    match: async req => {
      const k = typeof req === "string" ? req : req.url;
      return cacheEntries.get(k) || null;
    },
    keys: async () => [...cacheEntries.keys()].map(url => ({ url })),
    put: async (k, resp) => { cachePuts.push({ k, resp }); },
    delete: async k => { cacheDeletes.push(k); return true; },
  } : null;
  const RespCtor = !hasResponse ? undefined : responseHasBody ? Response : class NoBodyResponse {
    constructor(body, init) { this._body = body; this.status = init?.status || 200; this.headers = init?.headers; }
    get body() { return undefined; }
  };
  const sandbox = {
    document: {
      readyState: "complete",
      documentElement: de,
      head: { appendChild() {} },
      body: { appendChild(el) { if (el.id === "pg-err") errEl = el; } },
      addEventListener() {},
      createElement: makeEl,
      querySelector: () => null,
      getElementById: id => id === "pg-shell" ? (shellRemoved ? null : shellEl) : id === "pg-load" ? loadEl : id === "pg-err" ? errEl : null,
    },
    location: { search, hash, href: "https://example.com/" + search + hash, reload() {} },
    localStorage: { getItem: k => (k in lsStore ? lsStore[k] : null), setItem(k, v) { lsStore[k] = String(v); }, removeItem(k) { delete lsStore[k]; } },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    navigator: { language },
    performance: { now: () => 0 },
    WebAssembly: {
      RuntimeError: class extends Error {},
      CompileError: class extends Error {},
      LinkError: class extends Error {},
      compile: async ab => ({ _compiled: ab }),
      instantiate: async mod => ({ instance: { exports: { main() {} } }, _mod: mod }),
    },
    URL, URLSearchParams,
    Response: RespCtor,
    ReadableStream,
    TransformStream: hasTransformStream ? TransformStream : undefined,
    XMLHttpRequest: XMLHttpRequestImpl,
    Uint8Array, queueMicrotask,
    AbortController: hasAbortController ? AbortController : undefined,
    crypto: (cryptoSubtle || cryptoDigestImpl) ? { subtle: { digest: cryptoDigestImpl || (async () => new Uint8Array(32).buffer) } } : undefined,
    caches: (cacheObj || cacheOpenImpl) ? { open: cacheOpenImpl || (async () => cacheObj), delete: async () => true } : undefined,
    CustomEvent: class { constructor(t, d) { this.type = t; this.detail = d?.detail; } },
    fetch: (url, init) => {
      fetchCalls.push({ url, init });
      return fetchImpl ? fetchImpl(url, init) : new Promise(() => {});
    },
    imported: url => {
      importCalls.push(url);
      return importImpl ? importImpl(url) : new Promise(() => {});
    },
    setTimeout: (fn, ms) => { const id = nextTid++; timers.push({ id, fn, ms, cleared: false }); return id; },
    clearTimeout: id => { for (const t of timers) if (t.id === id) t.cleared = true; },
    requestAnimationFrame: () => 1,
    dispatchEvent() {},
    addEventListener(type, fn, opts) {
      const cap = capOf(opts);
      if (!winListeners.some(l => l.type === type && l.fn === fn && l.cap === cap)) {
        winListeners.push({ type, fn, cap });
      }
    },
    removeEventListener(type, fn, opts) {
      const cap = capOf(opts);
      const i = winListeners.findIndex(l => l.type === type && l.fn === fn && l.cap === cap);
      if (i >= 0) winListeners.splice(i, 1);
    },
    innerWidth: 390, innerHeight: 844,
    Image: class { addEventListener() {} decode() { return new Promise(() => {}); } },
  };
  if (bootConfig !== undefined) sandbox.__invarBootConfig = bootConfig;
  sandbox.window = sandbox;
  new (require("vm").Script)(script.replace(/\bimport\(/g, "imported(")).runInNewContext(sandbox);
  const fireWin = (type, ev) => {
    if (ev && typeof ev.preventDefault !== "function") ev.preventDefault = () => { ev.defaultPrevented = true; };
    for (const l of [...winListeners]) if (l.type === type) l.fn(ev);
  };
  const flushZero = () => {
    for (const t of [...timers]) {
      if (t.ms === 0 && !t.cleared) { t.cleared = true; t.fn(); }
    }
  };
  return { sandbox, classes, loadEl, getErr: () => errEl, winListeners, timers, fetchCalls, importCalls, createdScripts, cachePuts, cacheDeletes, fireWin, flushZero };
}

await later("boot resilience: non-Wasm error and unhandledrejection before first frame surface #pg-err and respect late defaultPrevented", async () => {
  const b1 = bootResilience({ hash: "" });
  await turned();
  assert.strictEqual(b1.getErr(), null);
  // Register later listeners that call preventDefault() after deploy.py's listeners run.
  b1.sandbox.addEventListener("error", e => {
    if (e.error?.message === "Later prevented") e.preventDefault();
    if (e.error?.message === "Later microtask prevented") queueMicrotask(() => e.preventDefault());
  });
  b1.sandbox.addEventListener("unhandledrejection", e => {
    if (e.reason?.message === "Later prevented rejection") queueMicrotask(() => e.preventDefault());
  });
  b1.fireWin("error", { defaultPrevented: false, error: new TypeError("Later prevented") });
  await turned();
  b1.flushZero();
  await turned();
  assert.strictEqual(b1.getErr(), null, "error prevented by later-registered listener must not show #pg-err");
  b1.fireWin("error", { defaultPrevented: false, error: new TypeError("Later microtask prevented") });
  await turned();
  b1.flushZero();
  await turned();
  assert.strictEqual(b1.getErr(), null, "error prevented via microtask before macrotask must not show #pg-err");
  b1.fireWin("unhandledrejection", { defaultPrevented: false, reason: new Error("Later prevented rejection") });
  await turned();
  b1.flushZero();
  await turned();
  assert.strictEqual(b1.getErr(), null, "unhandledrejection prevented via microtask before macrotask must not show #pg-err");
  b1.fireWin("error", { error: new TypeError("Simulated legacy WebView TypeError") });
  await turned();
  b1.flushZero();
  await turned();
  assert.ok(b1.getErr(), "#pg-err shown on non-Wasm error");
  assert.ok(b1.getErr()._em.textContent.includes("Simulated legacy WebView TypeError"));
  assert.ok(b1.sandbox.__bootError.includes("TypeError"));

  const b2 = bootResilience({ hash: "" });
  await turned();
  b2.fireWin("unhandledrejection", { reason: new RangeError("Simulated async rejection") });
  await turned();
  b2.flushZero();
  await turned();
  assert.ok(b2.getErr(), "#pg-err shown on non-Wasm unhandledrejection");
  assert.ok(b2.getErr()._em.textContent.includes("Simulated async rejection"));
});

await later("boot resilience: recoverable pre-first-frame global error & pg-busy cleared on onFirstFrame; fatal error stays sticky", async () => {
  let capturedOnFirstFrame = null;
  const b = bootResilience({
    hash: "#/components",
    fetchImpl: async () => ({
      ok: true,
      headers: { get: () => "application/octet-stream" },
      arrayBuffer: async () => new Uint8Array([0, 97, 115, 109]).buffer,
    }),
    importImpl: async url => {
      if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
      if (String(url).includes("bridge")) return {
        attachHostBridge: (_rt, hooks) => {
          capturedOnFirstFrame = hooks.onFirstFrame;
          return { enter(m0) { m0(); }, frameTimes: [] };
        },
      };
      return {};
    },
  });
  await turned();
  // Trigger pg-busy hint first, verify all 3 capture hint listeners were registered.
  for (const ev of ["touchstart", "pointerdown", "wheel"]) {
    assert.strictEqual(b.winListeners.filter(l => l.type === ev && l.cap).length, 1, `capture listener registered for ${ev}`);
  }
  b.fireWin("touchstart", {});
  assert.strictEqual(b.classes.has("pg-busy"), true);
  b.sandbox.__mbhost = { imageInfo: () => 1 };
  const hostScript = b.createdScripts.find(s => String(s.src).includes("host."));
  assert.ok(hostScript, "host script created");
  hostScript.onload();
  for (let i = 0; i < 6; i++) await turned();
  assert.ok(capturedOnFirstFrame, "bridge attached and waiting for first frame");
  // Simulate a non-fatal unhandled rejection (e.g., optional img.decode()) right before first frame.
  b.fireWin("unhandledrejection", { reason: new Error("The source image cannot be decoded.") });
  await turned();
  b.flushZero();
  await turned();
  assert.ok(b.getErr(), "transient error surfaces #pg-err before first frame");
  assert.ok(b.sandbox.__bootError);
  // Also ensure pg-busy class added before first frame is stripped by hideHint() on onFirstFrame.
  b.classes.add("pg-busy");
  capturedOnFirstFrame(42);
  assert.strictEqual(b.sandbox.__invarReady, true);
  assert.strictEqual(b.sandbox.__bootError, undefined);
  assert.strictEqual(b.getErr(), null, "recoverable #pg-err must be removed on onFirstFrame");
  assert.strictEqual(b.classes.has("pg-busy"), false, "onFirstFrame must strip pg-busy via hideHint()");
  assert.strictEqual(b.winListeners.filter(l => l.type === "error" || l.type === "unhandledrejection").length, 0, "global error listeners removed");
  for (const ev of ["touchstart", "pointerdown", "wheel"]) {
    assert.strictEqual(b.winListeners.filter(l => l.type === ev && l.cap).length, 0, `capture hint listener removed for ${ev}`);
  }

  // Re-entrant onFirstFrame called synchronously inside __invarBoot error hook must not leave #pg-err over ready canvas.
  let reentrantFF = null;
  const br = bootResilience({
    hash: "#/components",
    fetchImpl: async () => ({
      ok: true,
      headers: { get: () => "application/octet-stream" },
      arrayBuffer: async () => new Uint8Array([0, 97, 115, 109]).buffer,
    }),
    importImpl: async url => {
      if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
      if (String(url).includes("bridge")) return {
        attachHostBridge: (_rt, hooks) => { reentrantFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; },
      };
      return {};
    },
  });
  br.sandbox.__mbhost = { imageInfo: () => 1 };
  br.createdScripts.find(s => String(s.src).includes("host.")).onload();
  for (let i = 0; i < 6; i++) await turned();
  br.sandbox.__invarBoot = d => { if (d.phase === "error") reentrantFF(9); };
  br.fireWin("error", { error: new Error("re-entrant ff trigger") });
  await turned();
  br.flushZero();
  await turned();
  assert.strictEqual(br.sandbox.__invarReady, true);
  assert.strictEqual(br.getErr(), null, "synchronous onFirstFrame inside error hook must not render #pg-err");

  // Fatal error before first frame must NOT be downgraded by a subsequent/re-entrant recoverable error.
  let fatalFF = null;
  const bf = bootResilience({
    hash: "#/components",
    fetchImpl: async () => ({
      ok: true,
      headers: { get: () => "application/octet-stream" },
      arrayBuffer: async () => new Uint8Array([0, 97, 115, 109]).buffer,
    }),
    importImpl: async url => {
      if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
      if (String(url).includes("bridge")) return {
        attachHostBridge: (_rt, hooks) => {
          fatalFF = hooks.onFirstFrame;
          return { enter(m0) { m0(); }, frameTimes: [] };
        },
      };
      return {};
    },
  });
  await turned();
  bf.sandbox.__mbhost = { imageInfo: () => 1 };
  bf.createdScripts.find(s => String(s.src).includes("host.")).onload();
  for (let i = 0; i < 6; i++) await turned();
  bf.sandbox.__invarBoot = d => {
    if (d.phase === "error" && d.message === "fatal boom") {
      // Synchronous re-entrant global error while fatal is being surfaced.
      bf.fireWin("error", { error: new Error("re-entrant noise") });
    }
  };
  bf.fireWin("invar:fatal", { detail: { error: new Error("fatal boom") } });
  await turned();
  await turned();
  assert.ok(bf.getErr() && bf.getErr()._em.textContent.includes("fatal boom"));
  fatalFF(10);
  assert.ok(bf.getErr(), "fatal #pg-err must not be cleared by onFirstFrame even after re-entrant global error");
});

await later("boot resilience: home cold wasm fetch drops priority:low and times out at 30s into #pg-err", async () => {
  const b = bootResilience({
    hash: "",
    fetchImpl: (url, init) => {
      if (String(url).includes("manifest.json")) return Promise.resolve({ ok: false, status: 500 });
      return new Promise((_, rej) => {
        if (init && init.signal) {
          init.signal.addEventListener("abort", () => {
            const ae = new Error("The operation was aborted.");
            ae.name = "AbortError";
            rej(ae);
          });
        }
      });
    },
  });
  await turned();
  const wasmCall = b.fetchCalls.find(c => String(c.url).includes(".wasm"));
  assert.ok(wasmCall, "wasm fetch started");
  assert.strictEqual(wasmCall.init?.priority, undefined, "home wasm fetch must not use priority:low");
  assert.ok(wasmCall.init?.signal, "wasm fetch carries AbortController signal");
  const t30 = b.timers.filter(t => t.ms === 30000 && !t.cleared);
  assert.ok(t30.length >= 1, "30s timeout registered for stalled wasm fetch");
  t30.forEach(t => t.fn());
  for (let i = 0; i < 6; i++) await turned();
  const wasmCalls = b.fetchCalls.filter(c => String(c.url).includes(".wasm"));
  assert.strictEqual(wasmCalls.length, 1, "30s timeout must not retry stalled wasm fetch");
  assert.ok(b.getErr(), "30s timeout surfaces #pg-err instead of hanging silently");
  assert.strictEqual(b.getErr()._em.textContent, "加载超时（30 秒）");
});

await later("boot resilience: stalled delta module import or hung caches.open times out at 15s, falls back to full wasm, and ignores late delta even without AbortController", async () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "current", "manifest.json"), "utf8"));
  const oldHash = "a1b2c3d4e5f6";
  const oldUrl = "https://example.com/invar_playground." + oldHash + ".wasm";
  const fullWasmBytes = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 9, 8, 7, 6]);
  for (const hasAbortController of [true, false]) {
    const cacheEntries = new Map([[oldUrl, { ok: true, arrayBuffer: async () => new Uint8Array([1, 2, 3, 4]).buffer }]]);
    let resolveLateImport = null;
    let applyCalled = false;
    let onFF = null;
    const b = bootResilience({
      hash: "#/components",
      hasAbortController,
      localStorageData: { "invar-ui-pg-wasm-h": oldHash },
      cacheEntries,
      cryptoSubtle: true,
      patchManifest: {
        deltas: { [oldHash]: { u: "./invar_playground." + oldHash + ".delta", b: 128 } },
        deltaMod: manifest.deltaMod || { u: "./wasm_delta.deadbeef1234.mjs" },
      },
      fetchImpl: async url => {
        if (String(url).includes(".delta")) {
          return { ok: true, arrayBuffer: async () => new Uint8Array([9, 9]).buffer };
        }
        return {
          ok: true,
          headers: { get: () => "application/octet-stream" },
          arrayBuffer: async () => fullWasmBytes.buffer.slice(0),
        };
      },
      importImpl: url => {
        if (String(url).includes("wasm_delta")) {
          return new Promise(res => {
            resolveLateImport = () => res({ applyWasmDelta: async () => { applyCalled = true; return new Uint8Array([0, 97, 115, 109]); } });
          });
        }
        if (String(url).includes("rt")) return Promise.resolve({ createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) });
        if (String(url).includes("bridge")) return Promise.resolve({
          attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; },
        });
        return new Promise(() => {});
      },
    });
    b.sandbox.__mbhost = { imageInfo: () => 1 };
    b.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    assert.ok(b.importCalls.some(u => String(u).includes("wasm_delta")), `delta module import started (ac=${hasAbortController})`);
    const t15 = b.timers.filter(t => t.ms === 15000 && !t.cleared);
    assert.strictEqual(t15.length, 1, "15s timeout bounds entire delta attempt");
    assert.strictEqual(b.fetchCalls.filter(c => String(c.url).includes(".wasm")).length, 0, "full wasm not fetched before delta times out");
    t15[0].fn();
    for (let i = 0; i < 8; i++) await turned();
    assert.ok(b.fetchCalls.some(c => String(c.url).includes(manifest.wasm.u)), "delta 15s timeout falls back to full wasm fetch");
    assert.ok(onFF, "full wasm fallback completed boot to enter()");
    onFF(15);
    assert.strictEqual(b.sandbox.__perf.wasmSource, "http");
    assert.strictEqual(b.sandbox.__perf.wasmBytes, fullWasmBytes.byteLength);
    // Late delta module resolution must not run applyWasmDelta or overwrite wasmSource/wasmBytes/cache.
    resolveLateImport();
    const tSave = b.timers.find(t => t.ms === 80 && !t.cleared);
    assert.ok(tSave, "pendingCacheSave scheduled after first frame");
    tSave.fn();
    for (let i = 0; i < 6; i++) await turned();
    assert.strictEqual(applyCalled, false, `late delta must not run applyWasmDelta (ac=${hasAbortController})`);
    assert.strictEqual(b.sandbox.__perf.wasmSource, "http");
    assert.strictEqual(b.sandbox.__perf.wasmBytes, fullWasmBytes.byteLength);
    assert.strictEqual(b.cachePuts.length, 1, "full wasm persisted to cache once");
    assert.strictEqual(b.cachePuts[0].k, "https://example.com/" + manifest.wasm.u.slice(2));
  }

  // Hung caches.open during delta check must also time out at 15s and fall back to full wasm.
  const bh = bootResilience({
    hash: "#/components",
    localStorageData: { "invar-ui-pg-wasm-h": oldHash },
    cacheOpenImpl: () => new Promise(() => {}),
    cryptoSubtle: true,
    patchManifest: {
      deltas: { [oldHash]: { u: "./invar_playground." + oldHash + ".delta", b: 128 } },
      deltaMod: manifest.deltaMod || { u: "./wasm_delta.deadbeef1234.mjs" },
    },
  });
  for (let i = 0; i < 4; i++) await turned();
  const t15h = bh.timers.filter(t => t.ms === 15000 && !t.cleared);
  assert.strictEqual(t15h.length, 1, "15s timeout covers hung caches.open");
  assert.strictEqual(bh.fetchCalls.filter(c => String(c.url).includes(".wasm")).length, 0);
  t15h[0].fn();
  for (let i = 0; i < 6; i++) await turned();
  assert.ok(bh.fetchCalls.some(c => String(c.url).includes(manifest.wasm.u)), "hung caches.open falls back to full wasm at 15s");
});

await later("boot resilience: ?wasm= custom wasm fetch carries signal and times out at 30s into #pg-err", async () => {
  const b = bootResilience({
    hash: "#/components",
    search: "?wasm=./custom.wasm",
    fetchImpl: (_url, init) => new Promise((_, rej) => {
      if (init && init.signal) {
        init.signal.addEventListener("abort", () => {
          const ae = new Error("Aborted");
          ae.name = "AbortError";
          rej(ae);
        });
      }
    }),
    importImpl: async url => {
      if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
      if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
      return {};
    },
  });
  // Let host.js + rt + bridge finish so only the custom ?wasm= 30s timer remains active.
  b.sandbox.__mbhost = { imageInfo: () => 1 };
  b.createdScripts.find(s => String(s.src).includes("host.")).onload();
  for (let i = 0; i < 4; i++) await turned();
  const cCall = b.fetchCalls.find(c => String(c.url) === "./custom.wasm");
  assert.ok(cCall, "custom wasm fetch started");
  assert.ok(cCall.init?.signal, "custom wasm fetch carries AbortController signal");
  assert.strictEqual(cCall.init.signal.aborted, false);
  const t30 = b.timers.filter(t => t.ms === 30000 && !t.cleared);
  assert.strictEqual(t30.length, 1, "exactly one 30s timer active (for custom ?wasm=)");
  t30[0].fn();
  for (let i = 0; i < 6; i++) await turned();
  assert.strictEqual(cCall.init.signal.aborted, true, "custom ?wasm= AbortController signal aborted on timeout");
  assert.ok(b.getErr(), "stalled ?wasm= surfaces #pg-err at 30s");
  assert.strictEqual(b.getErr()._em.textContent, "加载超时（30 秒）");
});

await later("boot resilience: slow steady chunked wasm download (>30s total) succeeds without stall timeout, and compilation is never timed", async () => {
  const fullWasm = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 2, 3, 4]);
  for (const search of ["", "?wasm=./custom.wasm"]) {
    let streamCtrl = null;
    let onFF = null;
    let compileStarted = false;
    let resolveCompile = null;
    const b = bootResilience({
      hash: "#/components",
      search,
      fetchImpl: async url => {
        if (String(url).includes(".wasm")) {
          const body = new ReadableStream({ start(c) { streamCtrl = c; } });
          return { ok: true, status: 200, statusText: "OK", headers: { get: () => "application/octet-stream" }, body };
        }
        return new Promise(() => {});
      },
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return {
          attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; },
        };
        return {};
      },
    });
    b.sandbox.WebAssembly.compile = ab => {
      compileStarted = true;
      return new Promise(res => { resolveCompile = () => res({ _compiled: ab }); });
    };
    b.sandbox.__mbhost = { imageInfo: () => 1 };
    b.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    assert.ok(streamCtrl, `stream opened (${search || "cold"})`);
    // Deliver 4 chunks, simulating 15s between chunks (45s total > 30s): each chunk must reset the 30s stall timer!
    let prevTimerId = null;
    for (let i = 0; i < 4; i++) {
      const active30 = b.timers.filter(t => t.ms === 30000 && !t.cleared);
      assert.strictEqual(active30.length, 1, `single 30s stall timer active before chunk ${i}`);
      const tid = active30[0].id;
      if (prevTimerId !== null) assert.notStrictEqual(tid, prevTimerId, `chunk ${i - 1} reset the 30s stall timer`);
      prevTimerId = tid;
      streamCtrl.enqueue(fullWasm.slice(i * 3, (i + 1) * 3));
      await turned();
    }
    streamCtrl.close();
    for (let i = 0; i < 6; i++) await turned();
    // Stream finished (flush ran): 30s stall timer MUST be cleared before compilation runs!
    assert.strictEqual(compileStarted, true, "Wasm compilation started after stream closed");
    assert.strictEqual(b.timers.filter(t => t.ms === 30000 && !t.cleared).length, 0, "no stall timer active during Wasm compilation");
    resolveCompile();
    for (let i = 0; i < 6; i++) await turned();
    assert.ok(onFF, "boot completed after >30s slow steady download");
    onFF(20);
    assert.strictEqual(b.sandbox.__invarReady, true);
    assert.strictEqual(b.getErr(), null);
  }
});

await later("boot resilience: mid-stream wasm stall after first chunk aborts and surfaces #pg-err", async () => {
  for (const search of ["", "?wasm=./custom.wasm"]) {
    let streamCtrl = null;
    const b = bootResilience({
      hash: "#/components",
      search,
      fetchImpl: async (url, init) => {
        if (String(url).includes("manifest.json")) return { ok: false, status: 500 };
        if (String(url).includes(".wasm")) {
          const body = new ReadableStream({ start(c) { streamCtrl = c; } });
          return { ok: true, status: 200, statusText: "OK", headers: { get: () => "application/octet-stream" }, body };
        }
        return new Promise(() => {});
      },
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
        return {};
      },
    });
    b.sandbox.__mbhost = { imageInfo: () => 1 };
    b.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    const wCall = b.fetchCalls.find(c => String(c.url).includes(".wasm"));
    assert.ok(wCall && wCall.init?.signal, `wasm fetch has AbortController signal (${search || "cold"})`);
    assert.ok(streamCtrl, "response headers received and stream opened");
    // Deliver first chunk, then stall mid-stream.
    streamCtrl.enqueue(new Uint8Array([0, 97, 115, 109]));
    await turned();
    const active30 = b.timers.filter(t => t.ms === 30000 && !t.cleared);
    assert.strictEqual(active30.length, 1, "exactly one 30s mid-stream stall timer active");
    active30[0].fn();
    for (let i = 0; i < 8; i++) await turned();
    assert.strictEqual(wCall.init.signal.aborted, true, "mid-stream stall aborts fetch signal");
    assert.strictEqual(b.fetchCalls.filter(c => String(c.url).includes(".wasm")).length, 1, "mid-stream stall does not retry");
    assert.ok(b.getErr(), `mid-stream stall surfaces #pg-err (${search || "cold"})`);
    assert.strictEqual(b.getErr()._em.textContent, "加载超时（30 秒）");
  }
});

await later("boot resilience: #pg-shell shows subtle localized loading hint after 1.2s or on pre-ready touch", async () => {
  const b1 = bootResilience({ hash: "", language: "zh-CN" });
  await turned();
  assert.strictEqual(b1.loadEl.textContent, "加载中…");
  assert.strictEqual(b1.classes.has("pg-busy"), false, "no loading hint immediately at t=0");
  const tHint = b1.timers.find(t => t.ms === 1200 && !t.cleared);
  assert.ok(tHint, "1200ms loading hint timer scheduled");
  tHint.fn();
  assert.strictEqual(b1.classes.has("pg-busy"), true, "loading hint shown after 1.2s");

  const b2 = bootResilience({ hash: "", language: "en-US" });
  await turned();
  assert.strictEqual(b2.loadEl.textContent, "Loading…");
  assert.strictEqual(b2.classes.has("pg-busy"), false);
  b2.fireWin("touchstart", {});
  assert.strictEqual(b2.classes.has("pg-busy"), true, "loading hint shown immediately on pre-ready touch");
});

await later("boot resilience: legacy WebView without TransformStream/Response enforces reader.read() stall timeout and leaves compile untimed", async () => {
  const fullWasm = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 5, 6, 7, 8]);
  for (const [opts, label] of [
    [{ hasTransformStream: false }, "no-TransformStream"],
    [{ hasResponse: false }, "no-Response"],
  ]) {
    for (const search of ["", "?wasm=./custom.wasm"]) {
      // 1) Slow steady chunks (>30s total) succeed and compile is never timed.
      let ctrl = null, onFF = null, compileStarted = false, resolveCompile = null;
      const bOk = bootResilience({
        hash: "#/components", search, ...opts,
        fetchImpl: async url => {
          if (String(url).includes(".wasm")) {
            const body = new ReadableStream({ start(c) { ctrl = c; } });
            return { ok: true, status: 200, headers: { get: () => "application/wasm" }, body };
          }
          return new Promise(() => {});
        },
        importImpl: async url => {
          if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
          if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
          return {};
        },
      });
      bOk.sandbox.WebAssembly.compile = ab => { compileStarted = true; return new Promise(r => { resolveCompile = () => r({ _compiled: ab }); }); };
      bOk.sandbox.__mbhost = { imageInfo: () => 1 };
      bOk.createdScripts.find(s => String(s.src).includes("host.")).onload();
      for (let i = 0; i < 6; i++) await turned();
      assert.ok(ctrl, `reader stream opened (${label} ${search || "cold"})`);
      let prevId = null;
      for (let i = 0; i < 4; i++) {
        const a30 = bOk.timers.filter(t => t.ms === 30000 && !t.cleared);
        assert.strictEqual(a30.length, 1, `stall timer active on chunk ${i} (${label})`);
        if (prevId !== null) assert.notStrictEqual(a30[0].id, prevId, `chunk reset stall timer (${label})`);
        prevId = a30[0].id;
        ctrl.enqueue(fullWasm.slice(i * 3, (i + 1) * 3));
        await turned();
      }
      ctrl.close();
      for (let i = 0; i < 6; i++) await turned();
      assert.strictEqual(compileStarted, true);
      assert.strictEqual(bOk.timers.filter(t => t.ms === 30000 && !t.cleared).length, 0, `no stall timer during compile (${label})`);
      resolveCompile();
      for (let i = 0; i < 6; i++) await turned();
      assert.ok(onFF);
      onFF(15);
      assert.strictEqual(bOk.sandbox.__invarReady, true);

      // 2) Mid-stream stall after first chunk aborts signal & surfaces #pg-err.
      let stallCtrl = null;
      const bStall = bootResilience({
        hash: "#/components", search, ...opts,
        fetchImpl: async url => {
          if (String(url).includes("manifest.json")) return { ok: false, status: 500 };
          if (String(url).includes(".wasm")) {
            const body = new ReadableStream({ start(c) { stallCtrl = c; } });
            return { ok: true, status: 200, headers: { get: () => "application/wasm" }, body };
          }
          return new Promise(() => {});
        },
        importImpl: async url => {
          if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
          if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
          return {};
        },
      });
      bStall.sandbox.__mbhost = { imageInfo: () => 1 };
      bStall.createdScripts.find(s => String(s.src).includes("host.")).onload();
      for (let i = 0; i < 6; i++) await turned();
      const wCall = bStall.fetchCalls.find(c => String(c.url).includes(".wasm"));
      stallCtrl.enqueue(new Uint8Array([0, 97, 115, 109]));
      await turned();
      const s30 = bStall.timers.filter(t => t.ms === 30000 && !t.cleared);
      assert.strictEqual(s30.length, 1, `mid-stream stall timer active (${label} ${search || "cold"})`);
      s30[0].fn();
      for (let i = 0; i < 8; i++) await turned();
      assert.strictEqual(wCall.init.signal.aborted, true, `mid-stream stall aborts signal (${label})`);
      assert.ok(bStall.getErr(), `mid-stream stall shows #pg-err (${label})`);
      assert.strictEqual(bStall.getErr()._em.textContent, "加载超时（30 秒）");
    }
  }
});

await later("boot resilience: legacy WebView without res.body uses XHR progress stall timer without killing slow downloads", async () => {
  const fullWasm = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 4, 3, 2, 1]);
  for (const search of ["", "?wasm=./custom.wasm"]) {
    // 1) Slow steady XHR progress >30s succeeds and compile is untimed, with 0 wasted fetch calls.
    const xhrs = [];
    class FakeXHR {
      constructor() { this.readyState = 0; this.status = 0; this.response = null; this.aborted = false; xhrs.push(this); }
      open(m, u) { this.method = m; this.url = u; }
      send() {}
      abort() { this.aborted = true; this.onabort?.(); }
    }
    let onFF = null, compileStarted = false, resolveCompile = null;
    const bOk = bootResilience({
      hash: "#/components", search, responseHasBody: false, XMLHttpRequestImpl: FakeXHR,
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
        return {};
      },
    });
    bOk.sandbox.WebAssembly.compile = ab => { compileStarted = true; return new Promise(r => { resolveCompile = () => r({ _compiled: ab }); }); };
    bOk.sandbox.__mbhost = { imageInfo: () => 1 };
    bOk.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    assert.strictEqual(bOk.fetchCalls.filter(c => String(c.url).includes(".wasm")).length, 0, "no wasted fetch when res.body unavailable");
    assert.strictEqual(xhrs.length, 1, `XHR opened (${search || "cold"})`);
    const x = xhrs[0];
    x.readyState = 2; x.status = 200; x.onreadystatechange?.();
    let prevId = null;
    for (let i = 1; i <= 4; i++) {
      const a30 = bOk.timers.filter(t => t.ms === 30000 && !t.cleared);
      assert.strictEqual(a30.length, 1);
      if (prevId !== null) assert.notStrictEqual(a30[0].id, prevId, "XHR onprogress reset 30s stall timer");
      prevId = a30[0].id;
      x.onprogress?.({ loaded: i * 3, total: 12 });
    }
    x.readyState = 4; x.response = fullWasm.buffer.slice(0); x.onload?.();
    for (let i = 0; i < 6; i++) await turned();
    assert.strictEqual(compileStarted, true);
    assert.strictEqual(bOk.timers.filter(t => t.ms === 30000 && !t.cleared).length, 0, "no XHR stall timer during compile");
    resolveCompile();
    for (let i = 0; i < 6; i++) await turned();
    assert.ok(onFF);
    onFF(18);
    assert.strictEqual(bOk.sandbox.__invarReady, true);

    // 2) XHR mid-stream stall aborts XHR at 30s and shows #pg-err.
    const stallXhrs = [];
    class StallXHR {
      constructor() { this.readyState = 0; this.status = 0; this.aborted = false; stallXhrs.push(this); }
      open(m, u) { this.method = m; this.url = u; }
      send() {}
      abort() { this.aborted = true; this.onabort?.(); }
    }
    const bStall = bootResilience({
      hash: "#/components", search, responseHasBody: false, XMLHttpRequestImpl: StallXHR,
      fetchImpl: async url => String(url).includes("manifest.json") ? { ok: false, status: 500 } : new Promise(() => {}),
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
        return {};
      },
    });
    bStall.sandbox.__mbhost = { imageInfo: () => 1 };
    bStall.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    const sx = stallXhrs[0];
    sx.readyState = 2; sx.status = 200; sx.onreadystatechange?.();
    sx.onprogress?.({ loaded: 8, total: 100 });
    const s30 = bStall.timers.filter(t => t.ms === 30000 && !t.cleared);
    assert.strictEqual(s30.length, 1);
    s30[0].fn();
    for (let i = 0; i < 8; i++) await turned();
    assert.strictEqual(sx.aborted, true, "stalled XHR aborted at 30s");
    assert.ok(bStall.getErr(), "stalled XHR surfaces #pg-err");
    assert.strictEqual(bStall.getErr()._em.textContent, "加载超时（30 秒）");

    // 3) XHR HTTP 404 at readyState=2 with synchronous onabort preserves httpStatus=404 and does NOT retry.
    const xhrs404 = [];
    class NotFoundXHR {
      constructor() { this.readyState = 0; this.status = 0; this.response = null; this.aborted = false; xhrs404.push(this); }
      open(m, u) { this.method = m; this.url = u; }
      send() {}
      abort() { this.aborted = true; this.onabort?.(); }
    }
    const b404 = bootResilience({
      hash: "#/components", search, responseHasBody: false, XMLHttpRequestImpl: NotFoundXHR,
      fetchImpl: async url => String(url).includes("manifest.json") ? { ok: false, status: 500 } : new Promise(() => {}),
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
        return {};
      },
    });
    b404.sandbox.__mbhost = { imageInfo: () => 1 };
    b404.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    assert.strictEqual(xhrs404.length, 1, `single XHR for 404 (${search || "cold"})`);
    xhrs404[0].readyState = 2; xhrs404[0].status = 404; xhrs404[0].onreadystatechange?.();
    for (let i = 0; i < 10; i++) await turned();
    assert.strictEqual(xhrs404[0].aborted, true, "404 XHR aborted after failing with HTTP 404");
    assert.strictEqual(xhrs404.length, 1, `XHR 404 must not retry (${search || "cold"})`);
    assert.ok(b404.getErr(), `XHR 404 surfaces #pg-err (${search || "cold"})`);
    assert.match(b404.getErr()._em.textContent, /HTTP 404/);
  }
});

await later("boot resilience: reader concatChunks error settles to #pg-err and incomplete pipeThrough falls back to getReader", async () => {
  // 1) Exception thrown during concatChunks in readReaderWithStall must reject and surface #pg-err (never hang).
  {
    const badChunk = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
    let reads = 0;
    Object.defineProperty(badChunk, "byteLength", {
      configurable: true,
      get() { reads++; return reads <= 2 ? 2 : 8; },
    });
    const steps = [
      { value: new Uint8Array([0, 97]), done: false },
      { value: badChunk, done: false },
      { value: undefined, done: true },
    ];
    let idx = 0;
    const bConcat = bootResilience({
      hash: "#/components",
      search: "?wasm=./custom.wasm",
      transformStreamImpl: null,
      fetchImpl: async url => {
        if (String(url).includes("manifest.json")) return { ok: false, status: 500 };
        return {
          ok: true, status: 200,
          headers: { get: () => "application/wasm" },
          body: { getReader: () => ({ read: async () => steps[idx++], cancel: async () => {} }) },
        };
      },
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
        return {};
      },
    });
    bConcat.sandbox.__mbhost = { imageInfo: () => 1 };
    bConcat.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 12; i++) await turned();
    assert.ok(bConcat.getErr(), "concatChunks exception must settle promise and surface #pg-err");
    assert.strictEqual(bConcat.timers.filter(t => t.ms === 30000 && !t.cleared).length, 0, "stall timer cleared on concatChunks error");
  }

  // 2) Missing or throwing pipeThrough (with unlocked body + getReader) falls back to getReader cleanly.
  const fullWasm = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]);
  for (const mode of ["missing-pipeThrough", "throwing-pipeThrough"]) {
    let onFF = null, wasmFetches = 0;
    const bFb = bootResilience({
      hash: "#/components",
      search: "?wasm=./custom.wasm",
      fetchImpl: async url => {
        if (String(url).includes("manifest.json")) return { ok: false, status: 500 };
        wasmFetches++;
        let step = 0;
        const body = {
          locked: false,
          getReader: () => ({
            read: async () => step++ === 0 ? { value: fullWasm, done: false } : { value: undefined, done: true },
            cancel: async () => {},
          }),
        };
        if (mode === "throwing-pipeThrough") body.pipeThrough = () => { throw new TypeError("pipeThrough unsupported"); };
        return { ok: true, status: 200, headers: { get: () => "application/wasm" }, body };
      },
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
        return {};
      },
    });
    bFb.sandbox.__mbhost = { imageInfo: () => 1 };
    bFb.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 10; i++) await turned();
    assert.strictEqual(wasmFetches, 1, `no retries when falling back from ${mode}`);
    assert.strictEqual(bFb.getErr(), null, `no error on fallback from ${mode}`);
    assert.ok(onFF, `boot reached onFirstFrame via getReader fallback (${mode})`);
    onFF(11);
    assert.strictEqual(bFb.sandbox.__invarReady, true);
  }
});

await later("boot resilience: warm cache & delta compile are untimed, expired SHA mismatch skips cache.delete, delta error aborts fetch, sync fetch throw cleans timer", async () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "current", "manifest.json"), "utf8"));
  const wasmUrl = "https://example.com/" + manifest.wasm.u.slice(2);
  const wasmBuf = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]).buffer;

  // 1) Warm cache-fallback: 10s timer cleared BEFORE slow W.compile runs.
  {
    const digestBytes = Buffer.from(manifest.wasm.sha, "hex");
    const cacheEntries = new Map([[wasmUrl, { ok: true, arrayBuffer: async () => wasmBuf.slice(0) }]]);
    let resolveCompile = null, compileStarted = false, onFF = null;
    const b = bootResilience({
      hash: "#/components",
      localStorageData: { "invar-ui-pg-wasm-h": manifest.wasm.h },
      cacheEntries,
      cryptoDigestImpl: async () => digestBytes.buffer.slice(digestBytes.byteOffset, digestBytes.byteOffset + digestBytes.byteLength),
      fetchImpl: async () => ({ ok: false, status: 503 }),
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
        return {};
      },
    });
    b.sandbox.WebAssembly.compile = ab => { compileStarted = true; return new Promise(r => { resolveCompile = () => r({ _compiled: ab }); }); };
    b.sandbox.__mbhost = { imageInfo: () => 1 };
    b.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 8; i++) await turned();
    assert.strictEqual(compileStarted, true, "warm cache-fallback entered W.compile");
    assert.strictEqual(b.timers.filter(t => t.ms === 10000 && !t.cleared).length, 0, "10s cache timer cleared before W.compile");
    resolveCompile();
    for (let i = 0; i < 6; i++) await turned();
    onFF(10);
    assert.strictEqual(b.sandbox.__perf.wasmSource, "cache-fallback");
  }

  // 2) Warm cache-fallback: SHA digest resolves with mismatch AFTER 10s expiry -> must NOT call cache.delete!
  {
    let resolveDigest = null;
    const cacheEntries = new Map([[wasmUrl, { ok: true, arrayBuffer: async () => wasmBuf.slice(0) }]]);
    const b = bootResilience({
      hash: "#/components",
      localStorageData: { "invar-ui-pg-wasm-h": manifest.wasm.h },
      cacheEntries,
      cryptoDigestImpl: () => new Promise(r => { resolveDigest = () => r(new Uint8Array(32).buffer); }),
      fetchImpl: async () => ({ ok: false, status: 503 }),
      importImpl: async () => new Promise(() => {}),
    });
    for (let i = 0; i < 6; i++) await turned();
    const t10 = b.timers.filter(t => t.ms === 10000 && !t.cleared);
    assert.strictEqual(t10.length, 1, "10s warm cache timer active during slow digest");
    t10[0].fn();
    await turned();
    resolveDigest();
    for (let i = 0; i < 6; i++) await turned();
    assert.strictEqual(b.cacheDeletes.length, 0, "expired SHA mismatch must not delete concurrently updated cache entry");
  }

  // 3) Delta slow W.compile untimed + early deltaMod rejection aborts in-flight .delta fetch.
  {
    const oldHash = "a1b2c3d4e5f6";
    const oldUrl = "https://example.com/invar_playground." + oldHash + ".wasm";
    const cacheEntries = new Map([[oldUrl, { ok: true, arrayBuffer: async () => new Uint8Array([1, 2, 3, 4]).buffer }]]);
    let resolveCompile = null, compileStarted = false, onFF = null;
    const bOk = bootResilience({
      hash: "#/components",
      localStorageData: { "invar-ui-pg-wasm-h": oldHash },
      cacheEntries,
      cryptoSubtle: true,
      patchManifest: {
        deltas: { [oldHash]: { u: "./invar_playground." + oldHash + ".delta", b: 128 } },
        deltaMod: manifest.deltaMod || { u: "./wasm_delta.deadbeef1234.mjs" },
      },
      fetchImpl: async url => String(url).includes(".delta") ? { ok: true, arrayBuffer: async () => new Uint8Array([9, 9]).buffer } : new Promise(() => {}),
      importImpl: async url => {
        if (String(url).includes("wasm_delta")) return { applyWasmDelta: async () => new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]) };
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
        return {};
      },
    });
    bOk.sandbox.WebAssembly.compile = ab => { compileStarted = true; return new Promise(r => { resolveCompile = () => r({ _compiled: ab }); }); };
    bOk.sandbox.__mbhost = { imageInfo: () => 1 };
    bOk.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 8; i++) await turned();
    assert.strictEqual(compileStarted, true, "delta entered W.compile");
    assert.strictEqual(bOk.timers.filter(t => t.ms === 15000 && !t.cleared).length, 0, "15s delta timer cleared before W.compile");
    resolveCompile();
    for (let i = 0; i < 6; i++) await turned();
    onFF(12);
    assert.strictEqual(bOk.sandbox.__perf.wasmSource, "delta");

    // Early deltaMod rejection aborts in-flight .delta fetch immediately.
    const cacheEntries2 = new Map([[oldUrl, { ok: true, arrayBuffer: async () => new Uint8Array([1, 2, 3, 4]).buffer }]]);
    const bAbort = bootResilience({
      hash: "#/components",
      localStorageData: { "invar-ui-pg-wasm-h": oldHash },
      cacheEntries: cacheEntries2,
      cryptoSubtle: true,
      patchManifest: {
        deltas: { [oldHash]: { u: "./invar_playground." + oldHash + ".delta", b: 128 } },
        deltaMod: manifest.deltaMod || { u: "./wasm_delta.deadbeef1234.mjs" },
      },
      fetchImpl: url => String(url).includes(".delta") ? new Promise(() => {}) : Promise.resolve({ ok: true, headers: { get: () => "application/octet-stream" }, arrayBuffer: async () => wasmBuf.slice(0) }),
      importImpl: url => String(url).includes("wasm_delta") ? Promise.reject(new Error("deltaMod failed")) : new Promise(() => {}),
    });
    for (let i = 0; i < 8; i++) await turned();
    const dCall = bAbort.fetchCalls.find(c => String(c.url).includes(".delta"));
    assert.ok(dCall && dCall.init?.signal, "delta fetch carried AbortController signal");
    assert.strictEqual(dCall.init.signal.aborted, true, "early deltaMod failure aborts in-flight delta fetch");
    assert.ok(bAbort.fetchCalls.some(c => String(c.url).includes(manifest.wasm.u)), "falls back to full wasm");
  }

  // 4) Sync-throwing fetch wrapper cleans up its 30s timer cleanly and surfaces #pg-err.
  {
    const bSync = bootResilience({
      hash: "#/components",
      search: "?wasm=./custom.wasm",
      fetchImpl: () => { throw new TypeError("sync fetch wrapper boom"); },
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
        return {};
      },
    });
    bSync.sandbox.__mbhost = { imageInfo: () => 1 };
    bSync.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 8; i++) await turned();
    assert.strictEqual(bSync.timers.filter(t => t.ms === 30000 && !t.cleared).length, 0, "sync fetch throw does not leak 30s timer");
    assert.ok(bSync.getErr(), "sync fetch throw surfaces #pg-err");
    assert.match(bSync.getErr()._em.textContent, /sync fetch wrapper boom/);
  }
});

await later("boot resilience: error titles, Reload button, and timeout message localize across languages and respect __invarBootConfig", async () => {
  const cases = [
    ["en-US", "Failed to load", "This page stopped after an error.", "Reload", "Loading timed out after 30s"],
    ["zh-CN", "加载失败", "页面因错误已停止运行。", "重新加载", "加载超时（30 秒）"],
    ["ko-KR", "불러오지 못했습니다", "오류로 인해 이 페이지가 중지되었습니다.", "새로고침", "30초 후 불러오기 시간이 초과되었습니다"],
    ["ja-JP", "読み込みに失敗しました", "エラーが発生したため、このページは停止しました。", "再読み込み", "30秒後に読み込みがタイムアウトしました"],
    ["de-DE", "Laden fehlgeschlagen", "Diese Seite wurde nach einem Fehler angehalten.", "Neu laden", "Zeitüberschreitung beim Laden nach 30 s"],
    ["es-MX", "No se pudo cargar", "Esta página se detuvo tras un error.", "Recargar", "Tiempo de carga agotado tras 30 s"],
    ["fr-FR", "Failed to load", "This page stopped after an error.", "Reload", "Loading timed out after 30s"],
  ];
  for (const [language, wantTitle, wantStopped, wantReload, wantTimeout] of cases) {
    // 1) Pre-ready timeout error checks localized errorTitle, Reload button, and timeout message.
    const bTimeout = bootResilience({
      hash: "#/components",
      search: "?wasm=./custom.wasm",
      language,
      fetchImpl: async url => String(url).includes("manifest.json") ? { ok: false, status: 500 } : new Promise(() => {}),
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: () => ({ enter() {}, frameTimes: [] }) };
        return {};
      },
    });
    bTimeout.sandbox.__mbhost = { imageInfo: () => 1 };
    bTimeout.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    const t30 = bTimeout.timers.filter(t => t.ms === 30000 && !t.cleared);
    assert.strictEqual(t30.length, 1, `30s timeout active (${language})`);
    t30[0].fn();
    for (let i = 0; i < 6; i++) await turned();
    assert.ok(bTimeout.getErr(), `timeout surfaces #pg-err (${language})`);
    assert.strictEqual(bTimeout.getErr()._et.textContent, wantTitle, `errorTitle (${language})`);
    assert.strictEqual(bTimeout.getErr()._er.textContent, wantReload, `Reload button (${language})`);
    assert.strictEqual(bTimeout.getErr()._em.textContent, wantTimeout, `timeout message (${language})`);

    // 2) Post-ready invar:fatal checks localized stoppedTitle and Reload button.
    let onFF = null;
    const bStop = bootResilience({
      hash: "#/components",
      language,
      fetchImpl: async () => ({
        ok: true,
        headers: { get: () => "application/octet-stream" },
        arrayBuffer: async () => new Uint8Array([0, 97, 115, 109]).buffer,
      }),
      importImpl: async url => {
        if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
        if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFF = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
        return {};
      },
    });
    bStop.sandbox.__mbhost = { imageInfo: () => 1 };
    bStop.createdScripts.find(s => String(s.src).includes("host.")).onload();
    for (let i = 0; i < 6; i++) await turned();
    onFF(10);
    bStop.fireWin("invar:fatal", { defaultPrevented: false, detail: { error: new Error("runtime trap") } });
    for (let i = 0; i < 4; i++) await turned();
    assert.ok(bStop.getErr(), `invar:fatal surfaces #pg-err (${language})`);
    assert.strictEqual(bStop.getErr()._et.textContent, wantStopped, `stoppedTitle (${language})`);
    assert.strictEqual(bStop.getErr()._er.textContent, wantReload, `stopped Reload button (${language})`);
    assert.strictEqual(bStop.getErr()._em.textContent, "runtime trap", `stopped message (${language})`);
  }

  // 3) Y.__invarBootConfig overrides take priority over localized defaults (full and partial).
  const bOverrideErr = bootResilience({
    hash: "#/components",
    language: "zh-CN",
    bootConfig: { errorTitle: "Custom Boot Error" },
  });
  await turned();
  bOverrideErr.fireWin("error", { error: new Error("boom") });
  await turned();
  bOverrideErr.flushZero();
  await turned();
  assert.strictEqual(bOverrideErr.getErr()._et.textContent, "Custom Boot Error");
  assert.strictEqual(bOverrideErr.getErr()._er.textContent, "重新加载");

  let onFFPartial = null;
  const bOverridePartial = bootResilience({
    hash: "#/components",
    language: "ja-JP",
    bootConfig: { errorTitle: "Custom JA Error" },
    fetchImpl: async () => ({
      ok: true,
      headers: { get: () => "application/octet-stream" },
      arrayBuffer: async () => new Uint8Array([0, 97, 115, 109]).buffer,
    }),
    importImpl: async url => {
      if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
      if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFFPartial = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
      return {};
    },
  });
  bOverridePartial.sandbox.__mbhost = { imageInfo: () => 1 };
  bOverridePartial.createdScripts.find(s => String(s.src).includes("host.")).onload();
  for (let i = 0; i < 6; i++) await turned();
  onFFPartial(10);
  bOverridePartial.fireWin("invar:fatal", { defaultPrevented: false, detail: { error: new Error("trap") } });
  for (let i = 0; i < 4; i++) await turned();
  assert.strictEqual(bOverridePartial.getErr()._et.textContent, "エラーが発生したため、このページは停止しました。");

  let onFFStopped = null;
  const bOverrideStopped = bootResilience({
    hash: "#/components",
    language: "zh-CN",
    bootConfig: { stoppedTitle: "Custom Stopped Title" },
    fetchImpl: async () => ({
      ok: true,
      headers: { get: () => "application/octet-stream" },
      arrayBuffer: async () => new Uint8Array([0, 97, 115, 109]).buffer,
    }),
    importImpl: async url => {
      if (String(url).includes("rt")) return { createPionRuntime: () => ({ imports: {}, bindExports() {}, getMemory: () => null }) };
      if (String(url).includes("bridge")) return { attachHostBridge: (_rt, hooks) => { onFFStopped = hooks.onFirstFrame; return { enter(m0) { m0(); }, frameTimes: [] }; } };
      return {};
    },
  });
  bOverrideStopped.sandbox.__mbhost = { imageInfo: () => 1 };
  bOverrideStopped.createdScripts.find(s => String(s.src).includes("host.")).onload();
  for (let i = 0; i < 6; i++) await turned();
  onFFStopped(10);
  bOverrideStopped.fireWin("invar:fatal", { defaultPrevented: false, detail: { error: new Error("trap2") } });
  for (let i = 0; i < 4; i++) await turned();
  assert.strictEqual(bOverrideStopped.getErr()._et.textContent, "Custom Stopped Title");
});

fs.rmSync(root, { recursive: true, force: true });
console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
})();
