#!/usr/bin/env node
// Browser E2E of the built site (`website/src/main.pion`'s dist):
//   1. the Invar app starts (`__invarReady`, no boot error) and draws a first frame neither blank nor an error, asking
//      for none of the products' pictures on its first screen, its words in the page's own faces and the components'
//      in theirs, where the page already had them before the app was there (1440 x 900, then 375 x 812, both languages);
//   2. the language switch answers a click, and a click on a look turns the wall; scrolled to the products, the
//      first product's picture is asked for;
//   3. with reduced motion the page is whole at once, and stands still;
//      the wall by itself (`?wall=`) is drawn, says so to the page that frames it, and leaves the wheel to it;
//   4. a runtime module that does not load fails into the page (its error shown, a Reload), not a stuck bar;
//   5. a browser without WebAssembly says so (its error shown, a Reload), not a stuck bar.
// The steps can be split into processes that share nothing but the dist: `desktop` (1-2), `phone` (the phone's first
// screen, 3) and `failures` (4-5); `all` (default): one browser runs every step in sequence.
//   node website/e2e/check_site.mjs <dist dir> [desktop|phone|failures|all]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { openBrowser, sleep } from './cdp.mjs';

const VALID_PARTS = ['desktop', 'phone', 'failures', 'all'];
const dist = process.argv[2] ? path.resolve(process.argv[2]) : '';
if (!dist || !fs.existsSync(path.join(dist, 'index.html'))) {
  console.error(`usage: node website/e2e/check_site.mjs <site dist> [${VALID_PARTS.join('|')}]`);
  process.exit(2);
}
const part = process.argv[3] || 'all';
if (!VALID_PARTS.includes(part)) {
  console.error(`usage: node website/e2e/check_site.mjs <site dist> [${VALID_PARTS.join('|')}] (not ${part})`);
  process.exit(2);
}
// (each step's time since the start, in the log: what a slow run spent where)
const T0 = Date.now();
const mark = (what) => console.log(`[site${part === 'all' ? '' : `-${part}`} +${((Date.now() - T0) / 1000).toFixed(1)}s] ${what}`);
const { origin, send, next, on, evaluate, fail, pass, waitAppSettled, progress } = await openBrowser({
  dist, name: part === 'all' ? 'site' : `site-${part}`, timeoutMs: Number(process.env.CHECK_SITE_TIMEOUT_MS || 110000),
  chromeArgs: ['--use-gl=angle', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
    '--enable-webgl', '--ignore-gpu-blocklist'],
});

// The products' pictures: never asked for by a page that has not scrolled.
const PRODUCTS = ['app-'];
// Every request the page sends, as it sends it (not only those that finished), since the last load.
let asked = [];
on('Network.requestWillBeSent', (p) => {
  const file = p.request.url.split('/').pop();
  asked.push(file);
  if (PRODUCTS.some(b => file.startsWith(b))) progress.media?.push(file);
});
const askedFor = (pre) => asked.some((r) => r.startsWith(pre));
// Requests refused (step 4).
let refuse = null;
on('Fetch.requestPaused', (p) => {
  const name = p.request.url.split('/').pop();
  if (refuse && refuse.test(name)) send('Fetch.failRequest', { requestId: p.requestId, errorReason: 'ConnectionRefused' });
  else send('Fetch.continueRequest', { requestId: p.requestId });
});

// How many distinct byte triples a screenshot's sampled rows hold (PNG filters left in: a blank or one-colour frame
// still has a handful; a drawn page, hundreds).
function colours(png) {
  const b = Buffer.from(png, 'base64');
  let o = 8, w = 0, h = 0, bpp = 4, idat = [];
  while (o < b.length) {
    const len = b.readUInt32BE(o), type = b.toString('ascii', o + 4, o + 8);
    if (type === 'IHDR') { w = b.readUInt32BE(o + 8); h = b.readUInt32BE(o + 12); bpp = b[o + 17] === 2 ? 3 : 4; }
    if (type === 'IDAT') idat.push(b.subarray(o + 8, o + 8 + len));
    o += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const seen = new Set();
  const stride = w * bpp + 1;
  for (let y = 0; y < h; y += 7) for (let x = 0; x < w; x += 5) {
    const i = y * stride + 1 + x * bpp;
    seen.add((raw[i] << 16) | (raw[i + 1] << 8) | raw[i + 2]);
  }
  return seen.size;
}

const size = (w, h, mobile) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
// (the page before let go first: about:blank, so that its `__invarReady` is never read for the new one's, its WebGL2
// context and players gone before the next starts, and the new one's navigation committed before it is read)
async function leave() {
  const committed = next('Page.frameNavigated');
  const { frameId } = await send('Page.navigate', { url: 'about:blank' });
  const { frame } = await committed;
  if (frame.parentId || frame.id !== frameId || frame.url !== 'about:blank') fail('expected the main frame to commit about:blank');
}
async function start(query = '') {
  await leave();
  asked = [];
  progress.media = [];
  progress.wheelY = 0;
  return waitAppSettled(`${origin}/index.html${query}`, 40000);
}
// The first screen the page shows before the app has drawn it gives way to the same words at the same places.
async function sameWords(what) {
  const was = await evaluate('window.__first');
  if (!was) fail(`${what}: the page showed no first screen before the app's`);
  let off = ['nothing'];
  await until(async () => {
    const is = await evaluate(`[...document.querySelectorAll('[role=link],[role=radio]')].map((e) => { const b = e.getBoundingClientRect(); return { name: e.getAttribute('aria-label'), x: b.x, y: b.y + b.height / 2, width: b.width }; })`);
    off = was.words.filter((a) => !is.some((b) => b.name === a.name && Math.abs(a.x - b.x) <= 1 && Math.abs(a.y - b.y) <= 1.5 && (a.row || Math.abs(a.width - b.width) <= 1)));
    return !off.length;
  }, 3000);
  if (off.length) fail(`${what}: the first screen's words are not where the app sets them: ${JSON.stringify(off)}`);
  if (was.words.length < 8) fail(`${what}: the first screen says only ${was.words.length} of its words`);
  if (!was.picture) fail(`${what}: the first screen came without its picture of the wall`);
}
async function firstScreen(w, h, mobile) {
  await size(w, h, mobile);
  await start('?lang=zh');
  await sameWords(`${w}x${h} in Chinese`);
  const { backendInfo, navToFirstFrameMs } = await start();
  // A desktop URL without an override requests WebGPU. Software adapters may fall back.
  if (!mobile && (backendInfo.requested !== 'webgpu' ||
      !(backendInfo.backend === 'webgpu' ? backendInfo.fallbackReason === null :
        backendInfo.backend === 'webgl2' && backendInfo.fallbackReason?.startsWith('wgpu-')) ||
      !Number.isFinite(navToFirstFrameMs) || navToFirstFrameMs <= 0 || navToFirstFrameMs > 40000)) {
    fail('invalid default desktop backend or first frame time');
  }
  await sameWords(`${w}x${h}`);
  // (looked at again until it is whole, for at most 6 s)
  let n = 0;
  await until(async () => (n = colours(await shoot())) >= 40, 6000);
  if (n < 40) fail(`${w}x${h}: the first frame is blank or flat (${n} colours)`);
  const families = await evaluate('[...window.__families]');
  for (const [f, what] of [['mbface1', 'the components'], ['mbface7', "the page's words"], ['mbface11', 'the title']]) {
    if (!families.includes(f)) fail(`${w}x${h}: ${what} are not in their own face (${f}; only ${families.join(', ')})`);
  }
  const early = asked.filter((r) => PRODUCTS.some((b) => r.startsWith(b)));
  if (early.length) fail(`${w}x${h}: the first screen asked for the products' pictures: ${early.join(', ')}`);
  return { colours: n, perf: await evaluate('window.__perf') };
}
const shoot = async () => (await send('Page.captureScreenshot', { format: 'png' })).data;
// The page as it is once two pictures of it in a row are the same.
async function atRest(what) {
  let last = await shoot();
  if (!await until(async () => { const now = await shoot(), same = now === last; last = now; return same; }, 15000)) fail(`${what}: the page never comes to rest`);
  return last;
}
const click = async (x, y) => {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await sleep(60);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
};
const wheel = async (n, dy = 400) => {
  // Keep the input cadence independent of software rendering. Wait for all
  // acknowledgements before inspecting the page or starting the next gesture.
  await Promise.all(Array.from({ length: n }, async (_, i) => {
    if (i) await sleep(i * 80);
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 600, deltaX: 0, deltaY: dy });
    progress.wheelY += dy;
  }));
  await sleep(80);
};
const until = async (cond, ms = 12000) => { for (let t = 0; t < ms; t += 150) { if (await cond()) return true; await sleep(150); } return false; };

await send('Page.enable');
await send('Runtime.enable');
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: 'window.__fatal = 0; addEventListener("invar:fatal", () => { window.__fatal = 1 });',
});
// (the families words are measured and drawn in, as the canvas is told them)
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `window.__families = new Set();
for (const C of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D]) {
  const d = C && Object.getOwnPropertyDescriptor(C.prototype, 'font');
  if (d) Object.defineProperty(C.prototype, 'font', { ...d, set(v) { for (const f of String(v).match(/mbface\\d+/g) ?? []) __families.add(f); d.set.call(this, v); } });
}`,
});
// (the page's own first screen, as it lets go of it)
await send('Page.addScriptToEvaluateOnNewDocument', { source: `const go = Element.prototype.remove;
Element.prototype.remove = function () {
  if (this.id === 'first') {
    const words = [...this.querySelectorAll('a, li')].map((e) => {
      const row = e.tagName === 'LI', of = row ? e.firstElementChild : e, r = document.createRange();
      r.selectNodeContents(of);
      const b = r.getBoundingClientRect();
      return { name: of.innerText.trim(), row, x: b.x, y: b.y + b.height / 2, width: of.className === 'go' ? of.firstElementChild.getBoundingClientRect().width + 22 : b.width };
    }).filter((a) => a.width);
    window.__first = { words, picture: document.querySelector('#wall img')?.naturalWidth > 0 };
  }
  go.call(this);
};` });
await send('Network.enable');
// (each load from the server: what a step refuses is never served from a cache)
await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Fetch.enable', { patterns: [{ urlPattern: '*.mjs' }] });

// 1-2. desktop: first screen, the language, a look, the products near
async function desktopPart() {
  const desk = await firstScreen(1440, 900, false);
  mark('1. the desktop\'s first screen');
  const english = await atRest('the first screen');
  await click(435, 44); // "中文", at the end of the first column's top line at 1440 wide (site_test pins it)
  if (await atRest('the language') === english) fail('a click on the language switch changed nothing');
  const before = await atRest('the language');
  await click(120, 824); // "Midnight", the fourth look at 1440 x 900 (site_test pins it)
  if (await atRest('a look') === before) fail('a click on a look changed nothing');
  mark('2. the language and a look');
  await wheel(4);
  if (!await until(async () => askedFor('app-monoid'), 30000)) fail('the products did not ask for the first of their pictures (app-monoid)');
  if (await evaluate('window.__fatal')) fail('invar:fatal on the desktop page');
  mark('1-2. desktop');
  return `first frame ${desk.perf.navToFirstFrameMs} ms (1440x900, ${desk.colours} colours), no picture before scrolling, the first product's after`;
}

// 3. reduced motion: whole at once, and still
async function reducedMotionCheck() {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await size(1440, 900, false);
  await start('?reduced=1');
  progress.phase = 'reduced motion';
  const first = await shoot();
  if (colours(first) < 40) fail('with reduced motion the first screen is not whole at once');
  await sleep(600);
  if (await shoot() !== first) fail('with reduced motion the first screen still moves');
  mark('3. reduced motion');
  await leave();
  await send('Emulation.setEmulatedMedia', { features: [] });
  return 'whole and still under reduced motion';
}

// the wall by itself, as another page frames it
async function wallAlone() {
  await size(1240, 775, false);
  const told = await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__told = []; addEventListener('message', (e) => e.data?.invar && __told.push(e.data.invar));
for (const w of ['wheel', 'keydown']) addEventListener(w, (e) => setTimeout(() => { window.__kept = e.defaultPrevented; }), { capture: true, passive: true });` });
  await start('?wall=warm-paper');
  progress.phase = 'the wall by itself';
  if (!await until(() => evaluate('window.__told.includes("drawn")'), 8000)) fail('the wall by itself does not say that it is drawn');
  const first = await atRest('the wall by itself');
  if (colours(first) < 40) fail('the wall by itself is blank');
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 620, y: 400, deltaX: 0, deltaY: 200 });
  if (!await until(async () => (await evaluate('window.__kept')) === false, 4000)) fail('the wall by itself keeps the wheel');
  // (pressed in, as a reader would: Tab is still the way out)
  for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: 620, y: 700, button: 'left', clickCount: 1 });
  await evaluate('window.__kept = undefined');
  for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  if (!await until(async () => (await evaluate('window.__kept')) === false, 4000)) fail('the wall by itself keeps Tab: who pressed in it cannot leave');
  // (and from a control that has the keys, one Tab is out, not on to the next control)
  const at = '(document.activeElement?.getAttribute("aria-label") || document.activeElement?.tagName)';
  const take = '[...document.querySelectorAll("*")].find((e) => e.tabIndex >= 0)?.focus()';
  await evaluate(`dispatchEvent(new PointerEvent('pointerdown')); ${take}`);
  if (await evaluate(at) === 'BODY') fail('the wall by itself has no control the keys can be on');
  for (const type of ['rawKeyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  if (!await until(async () => (await evaluate(`${at} === 'BODY' && !document.body.inert`)), 4000)) fail(`the wall by itself keeps Tab going round in it: at ${await evaluate(at)}`);
  // (nor does a frame that comes late, asking for them again for that control)
  await evaluate(take);
  if (await evaluate(at) !== 'BODY') fail('the wall by itself takes the keys back after Tab has left it');
  await evaluate('postMessage({ invarLang: "zh" }, "*")');
  if (!await until(async () => (await shoot()) !== first, 8000)) fail('the wall by itself does not turn its language');
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: told.identifier });
  mark('the wall by itself');
  // `?wall=` with no look is the page, whole.
  await start('?wall=');
  if (await evaluate('document.documentElement.classList.contains("wall")')) fail('?wall= with no look is taken for the wall by itself');
  return 'the wall by itself drawn, its wheel and Tab left to the page';
}

// 4-5. the two ways the start fails
async function loadFailuresCheck() {
  // 4. a runtime module that does not load: its error and a Reload, not a stuck bar
  refuse = /^pion_host_bridge\.[0-9a-f]{8}\.mjs$/;
  await leave();
  asked = [];
  progress.phase = 'broken';
  await send('Page.navigate', { url: `${origin}/index.html?broken=1` });
  const shown = await until(() => evaluate(`(() => { const b = document.getElementById("boot"), e = document.getElementById("boot-e"), r = b && b.querySelector("button");
  return !!(b && b.classList.contains("err") && e && e.textContent.trim().length > 10 && r && getComputedStyle(r).display !== "none"); })()`), 10000);
  if (!shown) fail('a runtime module that did not load left no error and no Reload on the page');
  refuse = null;

  mark('4. a module that does not load');

  // 5. no WebAssembly in the browser: said, with a Reload, not a stuck bar
  const noWasm = await send('Page.addScriptToEvaluateOnNewDocument', { source: 'try { Object.defineProperty(window, "WebAssembly", { value: undefined, configurable: true }) } catch (e) {}' });
  await leave();
  asked = [];
  progress.phase = 'nowasm';
  await send('Page.navigate', { url: `${origin}/index.html?nowasm=1` });
  const shownNoWasm = await until(() => evaluate(`(() => { const b = document.getElementById("boot"), e = document.getElementById("boot-e"), r = b && b.querySelector("button");
  return !!(b && b.classList.contains("err") && e && /WebAssembly/.test(e.textContent) && r && getComputedStyle(r).display !== "none"); })()`), 10000);
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: noWasm.identifier });
  if (!shownNoWasm) fail('a browser without WebAssembly left no error and no Reload on the page');
  mark('5. no WebAssembly');
  return 'a failed module and a browser without WebAssembly shown with a Reload';
}

// the phone's first screen (a clean load)
async function phoneScreen() {
  const phone = await firstScreen(375, 812, true);
  if (await evaluate('window.__fatal')) fail('invar:fatal on the phone page');
  mark('1. the phone\'s first screen');
  return `first frame ${phone.perf.navToFirstFrameMs} ms (375x812)`;
}

const said = [];
if (part === 'all' || part === 'desktop') said.push(await desktopPart());
if (part === 'all' || part === 'phone') said.push(await phoneScreen(), await reducedMotionCheck(), await wallAlone());
if (part === 'all' || part === 'failures') said.push(await loadFailuresCheck());
pass(`site in a browser${part === 'all' ? '' : ` (part ${part})`}: ${said.join('; ')}`);
