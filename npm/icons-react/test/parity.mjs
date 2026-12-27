import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CI_SLUGS, MANNERS, VARIANTS, getVariantBySlug } from "../src/variants.ts";
import { loadIconCatalog } from "../scripts/build.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = resolve(HERE, "..");
const DIST_PKGS = resolve(PKG_ROOT, "dist/packages");

const allDir = resolve(DIST_PKGS, "all");
assert.ok(existsSync(allDir), "Run `npm run build` before `test/parity.mjs`");

const engineMod = await import(pathToFileURL(resolve(allDir, "_internal/svg.mjs")).href);
const { renderIconData } = engineMod;
const allPkg = await import(pathToFileURL(resolve(allDir, "index.mjs")).href);

const { catalog } = loadIconCatalog();
const byName = new Map(catalog.map((c) => [c.name, c]));

// A printable reference independent of the catalog used to build the packages. The packed
// record has high bytes, and its solid variant shares the drawing.
const circle = "%%%##A5&N0N0N0N0&/#%##EQEQA5##C%$&##:4F(B<MYOg>P";
assert.deepEqual(byName.get("check-circle").icon, {
  name: "check-circle", rail: circle, solid: false, filled: { rail: circle, solid: true },
});

function extractPathsFromSvg(markup) {
  const paths = [];
  for (const m of markup.matchAll(/<path\s+([^>]+?)\/?\s*>/g)) {
    const attrs = m[1];
    const get = (k) => {
      const mm = attrs.match(new RegExp(`${k}="([^"]*)"`));
      return mm ? mm[1] : undefined;
    };
    const d = get("d");
    const fillAttr = get("fill");
    const solid = fillAttr === "currentColor" || fillAttr === "#fff";
    const evenOdd = get("fill-rule") === "evenodd";
    const opacity = get("opacity");
    const strokeWidth = get("stroke-width") ? Number(get("stroke-width")) : undefined;
    paths.push({ d, solid, evenOdd, opacity, strokeWidth });
  }
  return paths;
}

function assertGeometryMatches(markup, expected, label) {
  const actual = extractPathsFromSvg(markup);
  assert.equal(actual.length, expected.paths.length, `${label}: path count mismatch`);
  for (let i = 0; i < expected.paths.length; i++) {
    const a = actual[i];
    const e = expected.paths[i];
    assert.equal(a.d, e.d, `${label}[${i}]: path d mismatch`);
    assert.equal(a.solid, e.solid, `${label}[${i}]: solid mismatch`);
    assert.equal(a.evenOdd, e.solid && e.evenOdd, `${label}[${i}]: evenOdd mismatch`);
    assert.equal(a.opacity, e.opacity, `${label}[${i}]: opacity mismatch`);
    if (!e.solid) {
      assert.equal(a.strokeWidth, expected.strokeWidth, `${label}[${i}]: strokeWidth mismatch`);
    }
  }
}

let comparisons = 0;

// 1. Compare every icon in all seven CI static variant packages against renderIconData.
const spotCheckIcons = [
  "home",
  "arrow-right",
  "bell",
  "heart",
  "shield",
  "eye-off",
  "progress-ring",
  "status-updating",
  "sparkles",
  "scale-3d",
  "clock-24",
];

for (const slug of CI_SLUGS) {
  const vDir = resolve(DIST_PKGS, slug);
  assert.ok(existsSync(vDir), `Missing built CI variant directory: ${vDir}`);
  const variant = getVariantBySlug(slug);
  assert.ok(variant, `Unknown CI variant slug: ${slug}`);
  const { invarIcons } = await import(pathToFileURL(resolve(vDir, "icons/index.mjs")).href);
  for (const item of catalog) {
    const expected = renderIconData(item.icon, {
      size: 24,
      corner: variant.corner,
      stroke: variant.stroke,
      fill: variant.fill,
      stance: variant.stance,
    });
    const entry = invarIcons[item.symbol];
    assert.ok(entry, `Missing ${item.symbol} in ${slug}`);
    assertGeometryMatches(entry.svg, expected, `${slug}/${item.symbol}`);
    comparisons++;
  }
  const vIndex = await import(pathToFileURL(resolve(vDir, "index.mjs")).href);
  for (const name of spotCheckIcons) {
    const item = byName.get(name);
    assert.ok(item, `Missing spot-check icon in catalog: ${name}`);
    const expected = renderIconData(item.icon, {
      size: 24,
      corner: variant.corner,
      stroke: variant.stroke,
      fill: variant.fill,
      stance: variant.stance,
    });
    const Comp = vIndex[item.symbol];
    const html = renderToStaticMarkup(React.createElement(Comp));
    assertGeometryMatches(html, expected, `${slug}/React/${item.symbol}`);
    comparisons++;
  }
}

// 2. Compare @invar-icons-react/all across ALL 144 variants for stress + spinning icons
const matrixIcons = ["arrow-right", "heart", "eye-off", "bell", "progress-ring", "status-updating"];
for (const name of matrixIcons) {
  const item = byName.get(name);
  assert.ok(item, `Missing matrix icon ${name}`);
  const Comp = allPkg[item.symbol];
  for (const v of VARIANTS) {
    const expected = renderIconData(item.icon, {
      size: 24,
      corner: v.corner,
      stroke: v.stroke,
      fill: v.fill,
      stance: v.stance,
    });
    const html = renderToStaticMarkup(
      React.createElement(Comp, {
        join: v.join,
        radius: v.radius,
        fill: v.fill,
        stroke: v.stroke,
        stance: v.stance,
      }),
    );
    assertGeometryMatches(html, expected, `all/${item.symbol}/${v.slug}`);
    comparisons++;
  }
}

// 3. Verify spinning icons stay upright even when stance="leaning"
for (const spinName of ["status-updating", "status-busy", "status-waiting", "progress-ring"]) {
  const item = byName.get(spinName);
  assert.ok(item, `Missing spinning icon ${spinName}`);
  const Comp = allPkg[item.symbol];
  const uprightHtml = renderToStaticMarkup(React.createElement(Comp, { stance: "upright", mode: "raw" }));
  const leaningHtml = renderToStaticMarkup(React.createElement(Comp, { stance: "leaning", mode: "raw" }));
  assert.equal(leaningHtml, uprightHtml, `Spinning icon ${spinName} must stay upright under stance="leaning"`);
  comparisons++;
}

// 4. Verify all 6 manners + optical stroke scaling across multiple numeric sizes in @invar-icons-react/all
for (const manner of Object.keys(MANNERS)) {
  const v = MANNERS[manner];
  for (const size of [16, 20, 24, 32]) {
    const item = byName.get("arrow-right");
    assert.ok(item);
    const expected = renderIconData(item.icon, {
      size,
      corner: v.corner,
      stroke: v.stroke,
      fill: v.fill,
      stance: v.stance,
    });
    const html = renderToStaticMarkup(React.createElement(allPkg[item.symbol], { manner, size }));
    assert.ok(html.includes(`viewBox="0 0 ${size} ${size}"`), `Expected optical viewBox ${size} for ${manner}`);
    assertGeometryMatches(html, expected, `all/arrow-right/${manner}/${size}`);
    comparisons++;
  }
}

console.log(`test/parity.mjs OK (${comparisons} exact geometry comparisons, 0 differences)`);
