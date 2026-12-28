#!/usr/bin/env node
// Draws again the pictures of "Made with Invar" (`website/web/assets/app-*.webp`): each product's window on its gray
// ground just as pion.run shows it, light, at twice the size it is laid out at; wide for a window with room, tall for a phone.
//   node website/e2e/draw_apps.mjs [<pion.run or another build of it>] [<out dir>]
import fs from 'node:fs';
import path from 'node:path';
import { openBrowser, sleep } from './cdp.mjs';

const from = process.argv[2] || 'https://pion.run/';
const out = path.resolve(process.argv[3] || path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'web', 'assets'));
fs.mkdirSync(out, { recursive: true });
const { send, next, evaluate, pass, fail } = await openBrowser({ dist: out, name: 'apps', timeoutMs: 300000, chromeArgs: ['--hide-scrollbars'] });
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
let n = 0, bytes = 0;
for (const [suffix, window, width, height] of [['', 1440, 1000, 625], ['-tall', 480, 470, 587.5]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: window, height: 900, deviceScaleFactor: 2, mobile: false });
  for (const zh of [false, true]) {
    const loaded = next('Page.loadEventFired');
    await send('Page.navigate', { url: from });
    await loaded;
    await evaluate(`(() => {
      const css = document.createElement('style');
      css.textContent = 'body > * { visibility: hidden } #work .stage, #work .stage * { visibility: visible } ' +
        '#work .stage { position: fixed; z-index: 999; left: 0; top: 0; width: ${width}px; height: ${height}px; aspect-ratio: auto; border-radius: 0 } #work .stage::after { display: none }';
      document.head.append(css);
      scrollTo(0, 0);
    })()`);
    // (named by the first picture in it: monoid-light.webp is Monoid's)
    const scenes = await evaluate(`[...document.querySelectorAll('#work .mock')].map((m) => ({
      name: m.querySelector('img').getAttribute('src').match(/([a-z0-9]+)[-.a-z0-9]*$/)[1], zh: !!m.querySelector('[data-zh]') }))`);
    if (!scenes.length) fail('no product at ' + from);
    for (const [i, scene] of scenes.entries()) {
      if (zh && !scene.zh) continue;
      await evaluate(`(async () => {
        const all = [...document.querySelectorAll('#work .mock')];
        all.forEach((m, k) => { m.hidden = k !== ${i}; });
        if (${zh}) for (const el of all[${i}].querySelectorAll('[data-zh]')) el.innerHTML = el.dataset.zh;
        await Promise.all([...all[${i}].querySelectorAll('img')].map((img) => { img.loading = 'eager'; return img.decode(); }));
      })()`);
      await sleep(150);
      const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 82, clip: { x: 0, y: 0, width, height, scale: 1 } });
      const file = path.join(out, `app-${scene.name}${suffix}${zh ? '-zh' : ''}.webp`);
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
      bytes += fs.statSync(file).size;
      n++;
    }
  }
}
pass(`${n} pictures of the apps, ${Math.round(bytes / 1024)} KB, in ${out}`);
