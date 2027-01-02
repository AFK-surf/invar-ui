import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { colorIconNames, iconNames } from "../dist/generated/catalog.js";
import { renderIconSvg } from "../dist/svg.js";
import { colorTones, renderColorIconSvg } from "../dist/color-svg.js";
import { drawingsOf } from "../site/drawings.mjs";
import { motionOf, railsOf } from "../site/motion.js";
import { plain } from "../site/views.js";

// Keep the order in glyph_svg_test.pion. Both sides hash the UTF-8 (ASCII) SVG files including newlines.
const stress =
  "arrow-right bell search square heart star tv-alert calendar-alert volume-low chats-alert battery-alert bell-off eye-off shield check-circle lock sparkles camera-off mic-off wifi-off sun moon globe map-pin home settings circle user play cloud folder mail trash check plus minus arrow-up-right pencil clock progress-ring".split(
    " ",
  );
const matrix = "arrow-right heart eye-off bell".split(" ");
const sizes = [10, 13.5, 16, 18, 20, 24, 32, 48];
const manners = ["plain", "playful", "athletic", "technical", "soft", "editorial"];
const digest = "240400378dd0af74";
// Of the icons in colour, in the order of packages/invar_icons_color/src/svg_test.pion.
const colorDigest = "e795f2715e7fba56";

function* variants() {
  for (const corner of ["r0-sharp", "r0-round", "r1", "r2", "r3", "c1", "c2", "c3"])
    for (const stroke of [1, 1.5, 2])
      for (const fill of ["outlined", "filled", "toned"])
        for (const stance of ["upright", "leaning"]) yield { corner, stroke, fill, stance };
}
const load = async (name) => (await import("../dist/generated/data/" + name + ".js")).icon;

async function checkDrawings() {
  const read = (path) => readFileSync(new URL(path, import.meta.url));
  const { byId, index, blob, numbers } = drawingsOf(read("../../../packages/invar_icons/src/data.pion").toString());
  assert.equal(numbers, read("../site/motion.numbers").toString().trim(), "rebuild the site engine with motion.py");
  // Compare the page's static drawings with the Python generator's independent decoder.
  const rail = railsOf(index, blob);
  const ids = new Map(byId.filter(Boolean).map((row) => [row.name, row.id]));
  let filled = 0;
  for (const name of iconNames) {
    const icon = await load(name);
    assert.equal(rail(ids.get(name)), icon.rail, name);
    if (icon.filled) {
      assert.equal(rail(ids.get(name + "-filled")), icon.filled.rail, name + "-filled");
      filled++;
    }
  }
  assert.equal(ids.size, iconNames.length + filled);
  // These adjacent drawings contain high bytes. UTF-8 encoding changes both the points and the second offset.
  const motion = await motionOf(gunzipSync(read("../site/motion.wasm.gz")), index, blob);
  for (const [name, expected] of [["arrow-down", "7f3e9129eb5dbc88"], ["arrow-left", "3683360c1bc2e72b"]]) {
    const actual = createHash("sha256").update(motion(name, 16, plain)).digest("hex").slice(0, 16);
    assert.equal(actual, expected, name);
  }
  console.log("Site drawings", iconNames.length, "filled", filled, "and motion OK");
}

if (process.argv[2] === "--pion-dump") {
  const dump = readFileSync(process.argv[3], "utf8");
  const expected = dump.match(/<svg [\s\S]*?<\/svg>\n/g);
  assert.equal(expected.join(""), dump);
  const spins = ["status-updating", "status-busy", "status-waiting", "progress-ring"];
  const withSpins = expected.length === iconNames.length * 9 + (10 + spins.length) * 144;
  const extended = withSpins || expected.length === iconNames.length * 9 + 1440;
  let index = 0,
    miss = 0;
  function compare(icon, options) {
    const svg = renderIconSvg(icon, options);
    const ref = expected[index++];
    if (svg !== ref && ++miss <= 20) {
      let i = 0;
      while (i < svg.length && svg[i] === ref[i]) i++;
      console.error(index, icon.name, options, i, svg.slice(i, i + 24), ref.slice(i, i + 24));
    }
  }
  for (const name of iconNames) {
    const icon = await load(name);
    compare(icon, {});
    compare(icon, { size: 16, fill: "filled" });
    compare(icon, { size: 20, corner: "c2", stroke: 1, fill: "toned", stance: "leaning" });
    if (extended) for (const manner of manners) compare(icon, { manner });
  }
  for (const name of "arrow-right bell bell-off heart shield check-circle eye-off lock sparkles star"
    .split(" ")
    .concat(withSpins ? spins : [])) {
    const icon = await load(name);
    for (const options of variants()) compare(icon, options);
  }
  console.log("Pion dump", index, "differences", miss);
  assert.equal(index, expected.length);
  assert.equal(miss, 0);
} else {
  await checkDrawings();
  let hash = 0xcbf29ce484222325n,
    count = 0;
  function add(icon, options, render = renderIconSvg) {
    const svg = render(icon, options);
    assert.ok(svg.length);
    for (let i = 0; i < svg.length; i++)
      hash = BigInt.asUintN(64, (hash ^ BigInt(svg.charCodeAt(i))) * 1099511628211n);
    count++;
  }
  for (const name of stress) {
    const icon = await load(name);
    for (const size of sizes) for (const manner of manners) add(icon, { size, manner });
  }
  for (const name of matrix) {
    const icon = await load(name);
    for (const options of variants()) add(icon, options);
  }
  const hex = hash.toString(16).padStart(16, "0");
  console.log("SVG contract", count, hex);
  assert.equal(hex, digest);
  [hash, count] = [0xcbf29ce484222325n, 0];
  for (const name of colorIconNames) {
    const { icon } = await import("../dist/generated/color-data/" + name + ".js");
    for (const options of [{ size: 16 }, { size: 32 }, { size: 45.5, dark: true }]) add(icon, options, renderColorIconSvg);
    if (icon.tones) for (const tone of colorTones) add(icon, { size: 24, tone }, renderColorIconSvg);
  }
  const colorHex = hash.toString(16).padStart(16, "0");
  console.log("SVG contract in colour", count, colorHex);
  assert.equal(colorHex, colorDigest);
}
