// The engine's motion (motion.wasm.gz, by motion.py), as the build and the page ask for it.
import { unpackRail } from "../src/rails.mjs";
import { corners, mannerOf, manners, strokes, valuesOf } from "./views.js";

const fills = valuesOf("fill");
const ids = manners.map(([id]) => id);

/** `(name, size, look) -> svg` that moves once by itself; "" for an icon that stands still. */
export async function motionOf(wasm, index, blob) {
  let told;
  const module = await WebAssembly.compile(wasm);
  const pion_rt = Object.fromEntries(WebAssembly.Module.imports(module).map(({ name }) => [name, Math[name] ?? (() => {})]));
  const engine = (await WebAssembly.instantiate(module, { pion_rt, page: { told: (at, n) => (told = new TextDecoder().decode(new Uint8Array(engine.memory.buffer, Number(at), Number(n)))) } })).exports;
  // Names and the index are ASCII. The blob contains arbitrary high bytes, one per code unit.
  const cString = (s) => {
    const at = engine.pion_plugin_alloc(s.length + 1);
    const bytes = new Uint8Array(engine.memory.buffer, at, s.length + 1);
    for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
    bytes[s.length] = 0;
    return BigInt(at);
  };
  engine.site_learn(cString(index), cString(blob));
  const names = new Map();
  return (name, size, look, manner = mannerOf(look) ?? "plain") => {
    if (!names.has(name)) names.set(name, cString(name));
    engine.site_draw(names.get(name), size, corners.indexOf(look.corner) + 8 * strokes.indexOf(look.stroke) + 24 * fills.indexOf(look.fill) + 72 * +(look.stance === "leaning") + 144 * ids.indexOf(manner));
    return told.replace(/ onmouseenter="[^"]*"/, "").replace(' xmlns="http://www.w3.org/2000/svg"', "").replace(/>\s+</g, "><").trim();
  };
}

/** Expand each drawing once for the static renderer. Filled variants share their base's offset. */
export function railsOf(index, blob) {
  const n = (i) => index.charCodeAt(i) - 35;
  const at = Array.from({ length: index.length / 4 }, (_, id) => ((n(id * 4 + 3) >> 1) * 89 + n(id * 4)) * 7921 + n(id * 4 + 1) * 89 + n(id * 4 + 2) - 1);
  const starts = [...new Set(at)].filter((p) => p >= 0).sort((a, b) => a - b);
  const rails = new Map(starts.map((p, i) => [p, unpackRail(blob.slice(p, starts[i + 1] ?? blob.length))]));
  return (id) => rails.get(at[id]);
}
