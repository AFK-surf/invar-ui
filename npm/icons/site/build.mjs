// Builds the page of the set: `npm run site` writes site/dist. index.html is the first screen, whole in itself, and the words
// of the rest; it asks for rest.css and the faces, app.js, the drawings (set.js), the engine (acts.js) once
// something is to move, the logos in their own colours (logos.js) where one is shown, and GSAP (gsap.js) near the part that follows the scroll. Every file but index.html is named by what is
// in it (`named`), and asked for by that name alone: a page that has stood open while the next one was published gets its own
// files or none, never those of the other.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { parse } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { build, transform } from "esbuild";
import { drawingsOf } from "./drawings.mjs";
import { motionOf, railsOf } from "./motion.js";
import { parts as sections } from "./parts/index.js";
import { reel } from "./parts/film.js";
import { turns } from "./parts/hero.js";
import { suisse } from "./suisse.mjs";
import { selectHtml } from "./ui.js";
import { axes, install, isLogo, manners, plain, solid, tints, valuesOf, views, words } from "./views.js";

const here = new URL("./", import.meta.url);
const packages = new URL("../../../packages/", here);
const read = (name, from = here) => readFileSync(new URL(name, from));
const base64 = (bytes) => Buffer.from(bytes).toString("base64");

const catalog = await import(new URL("../dist/generated/catalog.js", here));
const icons = await Promise.all(
  catalog.iconNames.map(async (name) => (await import(new URL(`../dist/generated/data/${name}.js`, here))).icon),
);
const logos = Object.fromEntries(await Promise.all(
  catalog.iconNames.filter(isLogo).map(async (name) => [name, (await import(new URL(`../dist/generated/logo-data/${name}.js`, here))).logo]),
));
const set = { groups: catalog.iconGroups, icons: catalog.iconNames.map((name, i) => [name, catalog.iconGroupOf[i], catalog.iconWords[i]]) };
// The drawings go once, as the engine has them: the still ones are cut out of them, and the motion is told them whole.
const source = read("invar_icons/src/data.pion", packages).toString();
const { index, blob, numbers } = drawingsOf(source);
if (numbers !== read("motion.numbers").toString().trim())
  throw new Error("the drawing format or numbering changed: rebuild the engine with npm/icons/site/motion.py (see README.md)");
const rail = railsOf(index, blob);
const idOf = new Map();
for (let id = 0; id < index.length / 4; id++) if (!idOf.has(rail(id))) idOf.set(rail(id), id);
const recordOf = (drawing) => {
  const id = idOf.get(drawing.rail);
  if (id === undefined) throw new Error("data.pion and dist/generated differ: run npm run build");
  return id;
};
// (by columns, which pack smaller than icon after icon)
const packed = {
  groups: set.groups,
  names: catalog.iconNames,
  group: catalog.iconGroupOf,
  words: catalog.iconWords,
  solid: icons.map((icon) => +icon.solid),
  at: icons.map(recordOf),
  filled: icons.map((icon) => (icon.filled ? [recordOf(icon.filled), +icon.filled.solid] : 0)),
  index,
  blob,
};
const acts = read("motion.wasm.gz");
const motion = await motionOf(gunzipSync(acts), index, blob);
const total = icons.length;
const acting = catalog.iconNames.filter((name) => motion(name, 16, plain));
// (those quick to work out, for the parts that play many at once: what turns in many small steps is not)
const quick = acting.filter((name) => !/^(status-|loader|radar|progress)/.test(name) && motion(name, 48, plain).length < 6000);
const facts = {
  total, moves: acting.length, moving: quick,
  covers: catalog.iconCovers, sizes: set.groups.map((_, g) => catalog.iconGroupOf.filter((own) => own === g).length),
};

/** What is served beside the page. `named` keeps `bytes` and says the name they are asked for by. */
const files = {};
const hashOf = (bytes) => createHash("sha256").update(bytes).digest("hex").slice(0, 12);
function named(name, bytes) {
  const { name: stem, ext } = parse(name);
  const own = `${stem}.${hashOf(bytes)}${ext}`;
  files[own] = bytes;
  return own;
}

const face = (family, src, weight) => `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(${src})}`;
const small = async (css) => (await transform(css, { loader: "css", minify: true, charset: "utf8" })).code.trim();
const css = (id) => read(`parts/${id}.css`).toString();
const faces = "playground/assets/faces/";
// (what the first screen is not made of comes with the rest)
const sheets = ["style.css", "ui.css"].map((file) => read(file).toString().split("/* ---- not of the first screen ---- */"));
const style = await small([
  ...suisse.map(([file, weight]) => face("Suisse Site", file, weight).replace("}", ";ascent-override:96.75%;descent-override:24.25%;line-gap-override:0%}")),
  ...sheets.map(([first]) => first), css("hero"),
].join("\n"));
const rest = await small([
  face("Geist Mono", named("mono.woff2", read(faces + "geistmono.woff2", packages)), "100 900"),
  ...sheets.map(([, after]) => after),
  ...Object.keys(sections).filter((id) => id !== "hero").map(css),
].join("\n"));

// (the face goes out with its licence, as the OFL asks)
const licences = read(`${faces}OFL-geistmono.txt`, packages).toString();

const parts = {
  style,
};
let page = read("index.html")
  .toString()
  .replace("<!--faces-->", () => suisse.map(([file]) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${file}">`).join("\n"))
  .replace("<!--licences-->", () => `<script type="text/plain" id="licences">\nInvar Icons: ${read("../LICENSE")}\nThe code face of this page:\n${licences}</script>`);
for (const [name, text] of Object.entries(parts)) page = page.replace(`/*${name}*/`, () => text);
const byName = new Map(icons.map((icon, i) => [icon.name, { ...icon, group: catalog.iconGroupOf[i], words: catalog.iconWords[i] }]));
const see = views((name) => byName.get(name), set);
// The page in other languages: each is a file, with everything the page says in English and what it is there.
const tongues = {};
for (const to of ["zh-CN", "zh-TW", "ja", "ko", "es", "fr", "de"]) tongues[to] = await import(new URL(`words/${to}.js`, here));
const filled = (text, to) => text.replace(/\{(total|moves|groups|install)\}/g, (_, fact) => (fact === "install" ? install : (fact === "groups" ? set.groups.length : facts[fact]).toLocaleString(to)));
const select = (id, label, options, value) => `<div class="${id}">${selectHtml({ id: `d-${id}`, label, options, value })}</div>`;
const start = {
  ...Object.fromEntries(Object.entries(sections).map(([id, part]) => [id, part.html(see, facts)])),
  // (at the top of the page, and at its foot)
  ...Object.fromEntries(["lang", "tongue"].map((id) => [id, selectHtml({ id, label: "Language", value: "en", size: "small", options: [["en", "English", undefined, "en"], ...Object.entries(tongues).map(([to, { name }]) => [to, name, undefined, to])] })])),
  dock:
    select("manner", "Style", [...manners.map(([id, ...both]) => [id, both]), ["", "Custom"]], "plain") + select("tint", "Colour", Object.entries(tints), "own"),
  four: `<div class="d-four" id="d-four">${["corner", "stroke", "fill", "stance"].map((id) => select(id, axes[id], valuesOf(id).map((v) => [v, words[id][v]]), plain[id])).join("")}</div>`,
};
for (const [id, html] of Object.entries(start)) {
  if (!page.includes(`<!--${id}-->`)) throw new Error(`index.html has no place for ${id}`);
  page = page.replace(`<!--${id}-->`, () => html);
}
page = page.replace(/<b([^>]*) data-i="([^"]+)"(?: data-s="(\d+)")?([^>]*)><\/b>/g, (tag, before, name, size, after) => tag.replace("></b>", () => `>${see.draw(name, +(size ?? 16), after.includes("data-f") ? solid : plain)}</b>`));
page = filled(page, "en");

// Every word the page says is there in every language, and none that it does not say.
const marked = [...page.matchAll(/<\w+[^>]* data-t(?=[ >])[^>]*>([^<]*)</g)].map(([, text]) => text);
const labels = [...page.matchAll(/<[^>]* data-t-label[^>]*>/g)].map(([tag]) => tag.match(/aria-label="([^"]*)"/)[1]);
const holds = [...page.matchAll(/<[^>]* data-t-hold[^>]*>/g)].map(([tag]) => tag.match(/placeholder="([^"]*)"/)[1]);
const spoken = ["app.js", ...Object.keys(sections).map((id) => `parts/${id}.js`)].flatMap((file) => [...read(file).toString().matchAll(/page\.t\("([^"]+)"/g), ...read(file).toString().matchAll(/\? page\.t\("[^"]+"\) : page\.t\("([^"]+)"/g)].map(([, text]) => text));
const says = new Set([...marked, ...labels, ...holds, ...spoken].filter((text) => /[a-z]/i.test(text)));
const uiOf = Object.fromEntries(Object.entries(tongues).map(([to, { ui }]) => [to, Object.fromEntries(Object.entries(ui).map(([en, there]) => [filled(en, "en"), filled(there, to)]))]));
for (const [to, ui] of Object.entries(uiOf)) {
  const [lost, idle] = [[...says].filter((en) => !(en in ui)), Object.keys(ui).filter((en) => !says.has(en))];
  if (lost.length || idle.length) throw new Error(`words/${to}.js: not there: ${JSON.stringify(lost)}; not said by the page: ${JSON.stringify(idle)}`);
}
const spokenFiles = Object.fromEntries(Object.entries(tongues).map(([to, { ready, dict }]) => [to, named(`${to}.js`, `(self.sent??={})["${to}"]=${JSON.stringify({ ui: uiOf[to], ready, dict })}`)]));
// (what the first screen says comes with it, in each language)
const early = page.slice(page.indexOf("<body>"), page.indexOf("/*lang*/"));
const soon = [...says].filter((en) => early.includes(`>${en}<`) || early.includes(`"${en}"`));

// (what the page is made of before the set is there: every icon in its words and controls, those of the first screen, which are
// drawn anew after each act, and the acts of the film)
const few = [...new Set([...page.matchAll(/data-i="([^"]+)"/g)].map(([, name]) => name).concat(turns, "camera", "check", "chevron-down", "chevron-up", reel))].map((name) => {
  const { rail, solid, filled, group, words } = byName.get(name);
  return [name, { name, rail, solid, filled, group, words }];
});
// (as scripts, which load from anywhere, a folder on disk included)
const sent = (name, bytes) => `(self.sent??={}).${name}="${base64(bytes)}"`;
const setFile = named("set.js", sent("set", gzipSync(JSON.stringify(packed), { level: 9 })));
const actsFile = named("acts.js", sent("acts", acts));
const logosFile = named("logos.js", sent("logos", gzipSync(JSON.stringify(logos), { level: 9 })));
const gsapFile = named("gsap.js", (await build({ entryPoints: [new URL("gsap.js", here).pathname], bundle: true, format: "iife", target: "es2022", charset: "utf8", minify: true, legalComments: "eof", write: false })).outputFiles[0].text);
// (what the first screen shows after its first icon)
const turnsFile = named("turns.js", `(self.sent??={}).turns=${JSON.stringify(Object.fromEntries(turns.slice(1).map((name) => [name, motion(name, 48, plain)])))}`);
const script = await build({
  entryPoints: [new URL("app.js", here).pathname],
  bundle: true,
  format: "esm",
  target: "es2022",
  charset: "utf8",
  minify: true,
  write: false,
  define: { FEW: JSON.stringify(few), READY: JSON.stringify({ [turns[0]]: motion(turns[0], 48, plain) }), FILES: JSON.stringify({ set: setFile, acts: actsFile, logos: logosFile, gsap: gsapFile, turns: turnsFile }) },
});

const lang = await transform(read("lang.js").toString(), {
  minify: true,
  charset: "utf8",
  define: {
    FIRST: JSON.stringify(Object.fromEntries(Object.entries(uiOf).map(([to, ui]) => [to, Object.fromEntries(soon.map((en) => [en, ui[en]]))]))),
    FILES: JSON.stringify(spokenFiles),
  },
});
page = page.replace("/*lang*/", () => lang.code);
for (const [name, text] of [["app.js", `(async()=>{${script.outputFiles[0].text}})()`], ["rest.css", rest]]) page = page.replace(`="${name}"`, () => `="${named(name, text)}"`);
// (what a link to the page is shown with, by og.mjs: other sites keep its address, so the name stays and the query says it is new)
const picture = read("og.png");
page = page.replace('/og.png"', () => `/og.png?v=${hashOf(picture)}"`);
// (what this version of the page is made of, for the next to be published beside it: deploy.py --keep-published)
const manifest = JSON.stringify(Object.fromEntries(Object.keys(files).map((own) => [own, { u: `./${own}` }])));
Object.assign(files, { "index.html": page, "og.png": picture, "manifest.json": manifest });
rmSync(new URL("dist/", here), { recursive: true, force: true });
mkdirSync(new URL("dist/", here));
for (const [name, text] of Object.entries(files)) writeFileSync(new URL(`dist/${name}`, here), text);
const kb = (text) => (gzipSync(text, { level: 9 }).length / 1024).toFixed(1);
console.log(`site/dist: ${icons.length} icons; first screen ${kb(page.slice(0, page.indexOf('<link rel="stylesheet"')))} KB gz; ${Object.entries(files).map(([name, text]) => `${name} ${kb(text)}`).join(", ")}`);
