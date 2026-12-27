import assert from "node:assert/strict";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Worker } from "node:worker_threads";
import { build as esbuild } from "esbuild";
import { pionDrawings, unpackRail } from "../../icons/src/rails.mjs";
import {
  CI_SLUGS,
  CLASSIC_SLUGS,
  RESERVED_EXPORTS,
  SCOPE,
  VARIANTS,
  defaultLabelFor,
  getVariantBySlug,
  iconSymbol,
} from "../src/variants.ts";
import { createDeterministicTgz } from "./tar.mjs";
import {
  renderAllIconFiles,
  renderAllInvarIconFiles,
  renderAllPackageJson,
  renderAllReadme,
  renderAllRootIndex,
  renderBaseDts,
  renderIconsIndexJson,
  renderSkillMd,
} from "./templates.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = resolve(HERE, "..");
const REPO_ROOT = resolve(PKG_ROOT, "../..");

function parsePionLiteral(source, fnName, kind) {
  const resultType = kind === "array" ? "Array\\s*\\[\\s*(?:String|Int)\\s*\\]" : "String";
  const re = new RegExp(`^\\s*(?:pub\\s+)?fn\\s+${fnName}\\s*\\(\\s*\\)\\s*->\\s*${resultType}\\s*\\{\\s*([\\s\\S]*?)\\s*\\}\\s*$`, "m");
  const m = source.match(re);
  if (!m) throw new Error(`Missing Pion accessor ${fnName}`);
  let body = m[1].replaceAll("\\u{40}", "@");
  if (kind === "array") body = body.replace(/,\s*\]$/, "]");
  return JSON.parse(body);
}

/** Load all public icons & metadata directly from `packages/invar_icons/src/{data,list}.pion`. */
export function loadIconCatalog() {
  const dataSrc = readFileSync(resolve(REPO_ROOT, "packages/invar_icons/src/data.pion"), "utf8");
  const listSrc = readFileSync(resolve(REPO_ROOT, "packages/invar_icons/src/list.pion"), "utf8");
  const packSrc = readFileSync(resolve(REPO_ROOT, "packages/desktop_icon_pack/src/pack.pion"), "utf8");

  const ids = new Map();
  const rails = new Map();
  for (const row of pionDrawings(dataSrc)) {
    if (!row) continue;
    ids.set(row.name, row.id);
    rails.set(row.name, { rail: unpackRail(row.rail), solid: !!row.solid });
  }
  const sharedNames = parsePionLiteral(packSrc, "pack_names", "array");
  for (let i = 0; i < sharedNames.length; i++) {
    assert.equal(ids.get(sharedNames[i]), i, `Shared icon id mismatch for ${sharedNames[i]}`);
  }
  const recordFor = (name) => {
    const rec = rails.get(name);
    assert.ok(rec, `Missing rail data for ${name}`);
    return rec;
  };

  const names = parsePionLiteral(listSrc, "invar_names", "array");
  const groups = parsePionLiteral(listSrc, "invar_groups", "array");
  const groupOf = parsePionLiteral(listSrc, "invar_group_of", "array");
  const words = parsePionLiteral(listSrc, "invar_words", "array");

  assert.equal(names.length, ids.size, "Catalog and drawing ids disagree");

  const seenSymbols = new Set();
  const catalog = [];
  for (let i = 0; i < names.length; i++) {
    const name = names[i];
    if (name.endsWith("-filled")) continue;
    const symbol = iconSymbol(name);
    assert.match(symbol, /^Icon[A-Za-z0-9]+$/, `Invalid symbol ${symbol} for ${name}`);
    assert.ok(!seenSymbols.has(symbol), `Duplicate symbol ${symbol}`);
    assert.ok(!RESERVED_EXPORTS.has(symbol), `Reserved collision for ${symbol}`);
    assert.ok(!RESERVED_EXPORTS.has(`${symbol}Default`), `Reserved default collision for ${symbol}`);
    seenSymbols.add(symbol);

    const icon = { name, ...recordFor(name) };
    if (ids.has(`${name}-filled`)) {
      icon.filled = recordFor(`${name}-filled`);
    }
    const groupIndex = groupOf[i];
    const kwStr = words[i] ?? "";
    const keywords = kwStr
      .split(/\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    catalog.push({
      name,
      symbol,
      label: defaultLabelFor(name),
      groupIndex,
      category: groups[groupIndex] ?? "General",
      keywords,
      icon,
    });
  }

  return { catalog, categories: groups };
}

async function bundleFile(entryPoint, format, external = [], rewriteImports = null) {
  const res = await esbuild({
    entryPoints: [entryPoint],
    bundle: true,
    format,
    platform: "neutral",
    target: "es2022",
    external,
    write: false,
    mainFields: ["module", "main"],
  });
  let code = res.outputFiles[0].text;
  if (rewriteImports) code = rewriteImports(code);
  return code;
}

function writeEntriesToDir(destDir, entries) {
  const created = new Set();
  for (const entry of entries) {
    const full = join(destDir, entry.path);
    const dir = dirname(full);
    if (!created.has(dir)) {
      mkdirSync(dir, { recursive: true });
      created.add(dir);
    }
    writeFileSync(full, entry.content);
  }
}

function renderEngineSvgDts() {
  return `export interface RailDrawing {
  readonly rail: string;
  readonly solid: boolean;
}
export interface RailIconData extends RailDrawing {
  readonly name: string;
  readonly filled?: RailDrawing;
}
export interface IconPath {
  readonly d: string;
  readonly solid: boolean;
  readonly evenOdd: boolean;
  readonly opacity?: string;
}
export interface IconRenderResult {
  readonly strokeWidth: number;
  readonly paths: readonly IconPath[];
}
export declare function renderIconData(
  icon: RailIconData,
  options?: {
    corner?: string;
    stroke?: number;
    fill?: string;
    stance?: string;
    size?: number;
  },
): IconRenderResult;
`;
}

function renderAllRuntimeDts(ext) {
  return `import type { ForwardRefExoticComponent, MemoExoticComponent, ReactElement, RefAttributes } from "react";
import type { InvarIconBaseProps } from "../InvarIconBase/index${ext}";
import type { InvarIconFill, InvarIconJoin, InvarIconManner, InvarIconRadiusInput, InvarIconStance, InvarIconStrokeInput } from "./variants${ext}";
import type { RailIconData, IconRenderResult } from "./svg${ext}";

export type RoundManner = "plain" | "playful" | "soft" | "editorial";
export type CutManner = "technical" | "athletic";

export type SquareJoinStyleProps = {
  join: "square";
  radius?: 0 | "0";
  manner?: InvarIconManner;
};

export type CutJoinStyleProps = {
  join: "cut";
  radius?: 1 | 2 | 3 | "1" | "2" | "3";
  manner?: InvarIconManner;
};

export type RoundJoinStyleProps = {
  join: "round";
  radius?: InvarIconRadiusInput;
  manner?: InvarIconManner;
};

export type DynamicJoinOnlyStyleProps = {
  join?: InvarIconJoin;
  radius?: undefined;
  manner?: InvarIconManner;
};

export type DefaultRoundMannerStyleProps = {
  join?: undefined;
  manner?: RoundManner;
  radius?: InvarIconRadiusInput;
};

export type DefaultCutSafeMannerStyleProps = {
  join?: undefined;
  manner?: InvarIconManner;
  radius?: 1 | 2 | 3 | "1" | "2" | "3";
};

export type DynamicJoinRadiusProps =
  | SquareJoinStyleProps
  | CutJoinStyleProps
  | RoundJoinStyleProps
  | DynamicJoinOnlyStyleProps
  | DefaultRoundMannerStyleProps
  | DefaultCutSafeMannerStyleProps;

export type DynamicStyleCommonProps = {
  fill?: InvarIconFill;
  stroke?: InvarIconStrokeInput;
  stance?: InvarIconStance;
};

export type DynamicStyleProps = DynamicStyleCommonProps & DynamicJoinRadiusProps;

export type AllIconProps = Omit<InvarIconBaseProps, "fill" | "stroke" | "radius"> & DynamicStyleProps;

export type AllIconComponent = MemoExoticComponent<
  ForwardRefExoticComponent<AllIconProps & RefAttributes<SVGSVGElement>>
> & {
  iconName: string;
};

export type RenderIconDataFn = (
  icon: RailIconData,
  options?: {
    corner?: string;
    stroke?: number;
    fill?: string;
    stance?: string;
    size?: number;
  },
) => IconRenderResult;

export declare function renderDynamicIcon(
  icon: RailIconData,
  defaultLabel: string,
  renderIconData: RenderIconDataFn,
  props: AllIconProps,
  ref: React.ForwardedRef<SVGSVGElement>,
): ReactElement | null;

export declare function createDynamicIcon(
  displayName: string,
  defaultLabel: string,
  icon: RailIconData,
  renderIconData: RenderIconDataFn,
): AllIconComponent;
`;
}

function renderVariantsDts() {
  return `export type InvarIconJoin = "round" | "square" | "cut";
export type InvarIconRadius = 0 | 1 | 2 | 3;
export type InvarIconRadiusInput = InvarIconRadius | "0" | "1" | "2" | "3";
export type InvarIconFill = "outlined" | "filled" | "toned";
export type InvarIconStroke = 1 | 1.5 | 2;
export type InvarIconStrokeInput = InvarIconStroke | "1" | "1.5" | "2";
export type InvarIconStance = "upright" | "leaning";
export type InvarIconManner = "plain" | "playful" | "athletic" | "technical" | "soft" | "editorial";
export type InvarIconCorner = "r0-sharp" | "r0-round" | "r1" | "r2" | "r3" | "c1" | "c2" | "c3";

export interface VariantSpec {
  readonly index: number;
  readonly slug: string;
  readonly packageName: string;
  readonly corner: InvarIconCorner;
  readonly join: InvarIconJoin;
  readonly radius: InvarIconRadius;
  readonly fill: InvarIconFill;
  readonly stroke: InvarIconStroke;
  readonly stance: InvarIconStance;
  readonly classic: boolean;
}

export interface ResolvedStyle {
  readonly join: InvarIconJoin;
  readonly radius: InvarIconRadius;
  readonly corner: InvarIconCorner;
  readonly fill: InvarIconFill;
  readonly stroke: InvarIconStroke;
  readonly stance: InvarIconStance;
  readonly slug: string;
}

export interface StyleInput {
  readonly manner?: InvarIconManner;
  readonly join?: InvarIconJoin;
  readonly radius?: InvarIconRadiusInput;
  readonly fill?: InvarIconFill;
  readonly stroke?: InvarIconStrokeInput;
  readonly stance?: InvarIconStance;
}

export declare const VARIANTS: readonly VariantSpec[];
export declare const MANNERS: Readonly<Record<InvarIconManner, VariantSpec>>;
export declare function resolveStyle(input?: StyleInput): ResolvedStyle | null;
`;
}

function buildAllPackage({
  catalog,
  version,
  licenseText,
  baseMjs,
  baseCjs,
  engineMjs,
  engineCjs,
  variantsMjs,
  variantsCjs,
  allRuntimeMjs,
  allRuntimeCjs,
  emitDir,
  emitPack,
  packagesDir,
  tarballsDir,
}) {
  const t0 = performance.now();
  const entries = [];
  const symbols = catalog.map((c) => c.symbol);

  for (const item of catalog) {
    const iconJson = JSON.stringify(item.icon);
    entries.push(
      { path: `data/${item.name}.mjs`, content: `export const icon = ${iconJson};\n` },
      {
        path: `data/${item.name}.js`,
        content: `"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.icon = ${iconJson};\n`,
      },
    );
    const files = renderAllIconFiles(item.symbol, item.name, item.label);
    entries.push(
      { path: `${item.symbol}/index.mjs`, content: files.mjs },
      { path: `${item.symbol}/index.js`, content: files.cjs },
      { path: `${item.symbol}/index.d.ts`, content: files.dts },
      { path: `${item.symbol}/index.d.mts`, content: files.dmts },
    );
  }

  const rootIndex = renderAllRootIndex(symbols);
  const invarIcon = renderAllInvarIconFiles(catalog);
  const iconsIndexJson = renderIconsIndexJson({
    packageName: `${SCOPE}/all`,
    version,
    style: {
      mode: "parametric",
      variants: VARIANTS.length,
      manners: ["plain", "playful", "athletic", "technical", "soft", "editorial"],
    },
    catalog,
  });

  const baseDts = renderBaseDts();
  const svgDts = renderEngineSvgDts();
  const variantsDts = renderVariantsDts();

  entries.push(
    { path: "package.json", content: renderAllPackageJson(version) },
    { path: "LICENSE", content: licenseText },
    { path: "README.md", content: renderAllReadme(version, catalog.length) },
    { path: "icons-index.json", content: iconsIndexJson },
    {
      path: "skills/invar-icons-react/SKILL.md",
      content: renderSkillMd({
        packageName: `${SCOPE}/all`,
        styleSummary: `all ${VARIANTS.length} parametric styles`,
        totalIcons: catalog.length,
        isAll: true,
      }),
    },
    { path: "index.mjs", content: rootIndex.mjs },
    { path: "index.js", content: rootIndex.cjs },
    { path: "index.d.ts", content: rootIndex.dts },
    { path: "index.d.mts", content: rootIndex.dmts },
    { path: "InvarIconBase/index.mjs", content: baseMjs },
    { path: "InvarIconBase/index.js", content: baseCjs },
    { path: "InvarIconBase/index.d.ts", content: baseDts },
    { path: "InvarIconBase/index.d.mts", content: baseDts },
    { path: "InvarIcon/index.mjs", content: invarIcon.mjs },
    { path: "InvarIcon/index.js", content: invarIcon.cjs },
    { path: "InvarIcon/index.d.ts", content: invarIcon.dts },
    { path: "InvarIcon/index.d.mts", content: invarIcon.dmts },
    { path: "_internal/svg.mjs", content: engineMjs },
    { path: "_internal/svg.js", content: engineCjs },
    { path: "_internal/svg.d.ts", content: svgDts },
    { path: "_internal/svg.d.mts", content: svgDts },
    { path: "_internal/variants.mjs", content: variantsMjs },
    { path: "_internal/variants.js", content: variantsCjs },
    { path: "_internal/variants.d.ts", content: variantsDts },
    { path: "_internal/variants.d.mts", content: variantsDts },
    { path: "_internal/runtime.mjs", content: allRuntimeMjs },
    { path: "_internal/runtime.js", content: allRuntimeCjs },
    { path: "_internal/runtime.d.ts", content: renderAllRuntimeDts(".js") },
    { path: "_internal/runtime.d.mts", content: renderAllRuntimeDts(".mjs") },
  );

  if (emitDir) {
    writeEntriesToDir(join(packagesDir, "all"), entries);
  }

  let tgzBytes = 0;
  let unpackedBytes = 0;
  let tarballFile = null;
  if (emitPack) {
    const packed = createDeterministicTgz(entries);
    tarballFile = `invar-icons-react-all-${version}.tgz`;
    writeFileSync(join(tarballsDir, tarballFile), packed.tgz);
    tgzBytes = packed.tgz.length;
    unpackedBytes = packed.unpackedBytes;
  }

  return {
    name: `${SCOPE}/all`,
    slug: "all",
    tarballFile,
    tgzBytes,
    unpackedBytes,
    entryCount: entries.length,
    ms: Math.round(performance.now() - t0),
  };
}

function parseArgs(argv) {
  const opts = {
    preset: null,
    onlyAll: false,
    variants: [],
    emitDir: false,
    emitPack: false,
    jobs: Math.min(16, Math.max(1, os.availableParallelism() - 1)),
    outDir: resolve(PKG_ROOT, "dist"),
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--only") {
      const target = argv[++i];
      if (target !== "all") throw new Error(`Unsupported --only target: ${target}`);
      opts.onlyAll = true;
    } else if (a === "--variants") {
      const raw = argv[++i] ?? "";
      for (const s of raw.split(",").map((x) => x.trim()).filter(Boolean)) {
        opts.variants.push(s);
      }
    } else if (a === "--preset") {
      opts.preset = argv[++i];
    } else if (a === "--dir") {
      opts.emitDir = true;
    } else if (a === "--pack") {
      opts.emitPack = true;
    } else if (a === "--jobs") {
      opts.jobs = Math.max(1, Number(argv[++i]) || 1);
    } else if (a === "--out") {
      opts.outDir = resolve(argv[++i]);
    } else {
      throw new Error(`Unknown flag: ${a}`);
    }
  }
  if (!opts.emitDir && !opts.emitPack) {
    opts.emitDir = true;
    opts.emitPack = true;
  }
  if (!opts.preset && !opts.onlyAll && opts.variants.length === 0) {
    opts.preset = "ci";
  }
  return opts;
}

function selectTargets(opts) {
  let includeAll = opts.onlyAll;
  const variantSlugs = new Set(opts.variants);

  if (opts.preset === "ci") {
    includeAll = true;
    for (const s of CI_SLUGS) variantSlugs.add(s);
  } else if (opts.preset === "classic") {
    includeAll = true;
    for (const s of CLASSIC_SLUGS) variantSlugs.add(s);
  } else if (opts.preset === "all") {
    includeAll = true;
    for (const v of VARIANTS) variantSlugs.add(v.slug);
  } else if (opts.preset !== null) {
    throw new Error(`Unknown --preset: ${opts.preset} (expected ci|classic|all)`);
  }

  const variants = [...variantSlugs].map((slug) => {
    const v = getVariantBySlug(slug);
    if (!v) throw new Error(`Unknown variant slug: ${slug}`);
    return v;
  });

  return { includeAll, variants };
}

function runWorkersStreaming(variants, shared, jobs, onPackageReady) {
  if (variants.length === 0) {
    return { promise: Promise.resolve([]), cancel() {} };
  }
  const workerCount = Math.min(jobs, variants.length);
  const buckets = Array.from({ length: workerCount }, () => []);
  for (let i = 0; i < variants.length; i++) {
    buckets[i % workerCount].push(variants[i]);
  }
  const workerFile = resolve(HERE, "worker.mjs");
  const activeWorkers = new Set();
  const collected = [];
  let cancelled = false;

  const promises = buckets.map(
    (bucket) =>
      new Promise((resolvePromise, rejectPromise) => {
        if (cancelled) {
          resolvePromise();
          return;
        }
        const w = new Worker(workerFile, {
          workerData: { ...shared, variants: bucket },
        });
        activeWorkers.add(w);
        w.on("message", (msg) => {
          if (msg && msg.type === "package" && msg.result) {
            collected.push(msg.result);
            if (!cancelled && onPackageReady) {
              onPackageReady(msg.result);
            }
          }
        });
        w.on("error", (err) => {
          activeWorkers.delete(w);
          if (cancelled) resolvePromise();
          else rejectPromise(err);
        });
        w.on("exit", (code) => {
          activeWorkers.delete(w);
          if (cancelled || code === 0) resolvePromise();
          else rejectPromise(new Error(`Worker exited with code ${code}`));
        });
      }),
  );

  return {
    promise: Promise.all(promises).then(() => collected),
    cancel() {
      if (cancelled) return;
      cancelled = true;
      for (const w of activeWorkers) {
        w.terminate().catch(() => {});
      }
      activeWorkers.clear();
    },
  };
}

/**
 * Streamingly builds only the requested targets (`all` and/or variant slugs), calling
 * `onPackageReady(result)` immediately as each individual package finishes.
 * Returns `{ promise, cancel() }` so callers can abort remaining workers on deadline cutoff.
 */
export function buildPackagesStreaming(targets, opts = {}, onPackageReady = null) {
  const outDir = resolve(opts.outDir ?? resolve(PKG_ROOT, "dist"));
  const emitDir = Boolean(opts.emitDir);
  const emitPack = opts.emitPack !== undefined ? Boolean(opts.emitPack) : true;
  const jobs = Math.max(1, Number(opts.jobs) || Math.min(16, Math.max(1, os.availableParallelism() - 1)));

  let includeAll = false;
  const variantSlugs = [];
  for (const t of targets) {
    const slug = typeof t === "string" ? t : t.slug;
    if (slug === "all") includeAll = true;
    else variantSlugs.push(slug);
  }
  const variants = variantSlugs.map((slug) => {
    const v = getVariantBySlug(slug);
    if (!v) throw new Error(`Unknown variant slug: ${slug}`);
    return v;
  });

  let cancelled = false;
  let workerHandle = null;

  const promise = (async () => {
    const pkgMeta = JSON.parse(readFileSync(resolve(PKG_ROOT, "package.json"), "utf8"));
    const version = pkgMeta.version;
    const licenseText = readFileSync(resolve(REPO_ROOT, "LICENSE"), "utf8");

    const packagesDir = join(outDir, "packages");
    const tarballsDir = join(outDir, "tarballs");
    const cacheDir = join(outDir, `.build-cache-${process.pid}-${Date.now()}`);
    mkdirSync(outDir, { recursive: true });
    if (emitDir) mkdirSync(packagesDir, { recursive: true });
    if (emitPack) mkdirSync(tarballsDir, { recursive: true });
    mkdirSync(cacheDir, { recursive: true });

    try {
      const { catalog, categories } = loadIconCatalog();
      const [baseMjs, baseCjs, engineMjs, engineCjs, variantsMjs, variantsCjs, allRuntimeMjs, allRuntimeCjs] =
        await Promise.all([
          bundleFile(resolve(PKG_ROOT, "src/base.ts"), "esm", ["react"]),
          bundleFile(resolve(PKG_ROOT, "src/base.ts"), "cjs", ["react"]),
          bundleFile(resolve(REPO_ROOT, "npm/icons/src/svg.ts"), "esm", []),
          bundleFile(resolve(REPO_ROOT, "npm/icons/src/svg.ts"), "cjs", []),
          bundleFile(resolve(PKG_ROOT, "src/variants.ts"), "esm", []),
          bundleFile(resolve(PKG_ROOT, "src/variants.ts"), "cjs", []),
          bundleFile(
            resolve(PKG_ROOT, "src/all-runtime.ts"),
            "esm",
            ["react", "./base.js", "./variants.js"],
            (code) =>
              code
                .replaceAll('"./base.js"', '"../InvarIconBase/index.mjs"')
                .replaceAll('"./variants.js"', '"./variants.mjs"'),
          ),
          bundleFile(
            resolve(PKG_ROOT, "src/all-runtime.ts"),
            "cjs",
            ["react", "./base.js", "./variants.js"],
            (code) =>
              code
                .replaceAll('"./base.js"', '"../InvarIconBase/index.js"')
                .replaceAll('"./variants.js"', '"./variants.js"'),
          ),
        ]);

      if (cancelled) return { results: [], version, iconCount: catalog.length };

      const engineModulePath = join(cacheDir, "engine.mjs");
      writeFileSync(engineModulePath, engineMjs);

      const results = [];
      // Start variant workers immediately so they stream in parallel with building `@invar-icons-react/all`
      if (variants.length > 0) {
        workerHandle = runWorkersStreaming(
          variants,
          {
            catalog,
            categories,
            version,
            licenseText,
            baseMjs,
            baseCjs,
            engineModulePath,
            emitDir,
            emitPack,
            packagesDir,
            tarballsDir,
          },
          jobs,
          onPackageReady,
        );
      }

      if (includeAll && !cancelled) {
        const allResult = buildAllPackage({
          catalog,
          version,
          licenseText,
          baseMjs,
          baseCjs,
          engineMjs,
          engineCjs,
          variantsMjs,
          variantsCjs,
          allRuntimeMjs,
          allRuntimeCjs,
          emitDir,
          emitPack,
          packagesDir,
          tarballsDir,
        });
        results.push(allResult);
        if (!cancelled && onPackageReady) {
          onPackageReady(allResult);
        }
      }

      if (workerHandle) {
        const workerResults = await workerHandle.promise;
        results.push(...workerResults);
      }

      return { results, version, iconCount: catalog.length };
    } finally {
      rmSync(cacheDir, { recursive: true, force: true });
    }
  })();

  return {
    promise,
    cancel() {
      cancelled = true;
      if (workerHandle) workerHandle.cancel();
    },
  };
}

function fmtBytes(n) {
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  return `${(n / 1024).toFixed(1)} KB`;
}

async function main() {
  const tStart = performance.now();
  const opts = parseArgs(process.argv.slice(2));
  const { includeAll, variants } = selectTargets(opts);
  const targets = [...(includeAll ? [{ slug: "all" }] : []), ...variants.map((v) => ({ slug: v.slug }))];

  const { results, version, iconCount } = await buildPackagesStreaming(targets, {
    outDir: opts.outDir,
    emitDir: opts.emitDir,
    emitPack: opts.emitPack,
    jobs: opts.jobs,
  }).promise;

  results.sort((a, b) => (a.slug === "all" ? -1 : b.slug === "all" ? 1 : a.slug.localeCompare(b.slug)));
  const totalMs = Math.round(performance.now() - tStart);

  const manifest = {
    version,
    totalPackages: results.length,
    iconCount,
    elapsedMs: totalMs,
    packages: results,
  };
  writeFileSync(join(opts.outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

  const tgzSizes = results.map((r) => r.tgzBytes).filter((b) => b > 0);
  if (tgzSizes.length > 0) {
    const min = Math.min(...tgzSizes);
    const max = Math.max(...tgzSizes);
    const total = tgzSizes.reduce((s, x) => s + x, 0);
    const avg = Math.round(total / tgzSizes.length);
    const allPkg = results.find((r) => r.slug === "all");
    console.log(
      `Built ${results.length} package(s) (${iconCount} icons each) in ${(totalMs / 1000).toFixed(2)}s (jobs=${opts.jobs})`,
    );
    console.log(
      `Tarballs: min=${fmtBytes(min)} avg=${fmtBytes(avg)} max=${fmtBytes(max)} total=${fmtBytes(total)}`,
    );
    if (allPkg) {
      console.log(
        `@invar-icons-react/all: tgz=${fmtBytes(allPkg.tgzBytes)} unpacked=${fmtBytes(allPkg.unpackedBytes)} entries=${allPkg.entryCount}`,
      );
    }
  } else {
    console.log(
      `Built ${results.length} package dir(s) (${iconCount} icons each) in ${(totalMs / 1000).toFixed(2)}s (jobs=${opts.jobs})`,
    );
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
