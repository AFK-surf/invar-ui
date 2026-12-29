// What every part of the page draws with: by the build once, so it is there before any script runs, and by app.js after.
// Words stand in English, marked `data-t`; lang.js changes them. To change language is to change texts, not drawings.
import { renderLogoSvg } from "../dist/logo.js";
import { renderIconData, renderIconSvg, resolveVariant } from "../dist/svg.js";

export const manners = [["plain", "Default"], ["playful", "Playful"], ["athletic", "Athletic"], ["technical", "Technical"], ["soft", "Soft"], ["editorial", "Editorial"]];
export const words = {
  stroke: { 1: "1", 1.5: "1.5", 2: "2" },
  corner: {
    "r0-sharp": "Square", "r0-round": "Round ends", r1: "Round 1", r2: "Round 2",
    r3: "Round 3", c1: "Cut 1", c2: "Cut 2", c3: "Cut 3",
  },
  fill: { outlined: "Outline", toned: "Duotone", filled: "Filled" },
  stance: { upright: "Upright", leaning: "Slanted" },
};
export const axes = { stroke: "Stroke", corner: "Corner", fill: "Fill", stance: "Stance" };
export const strokes = [1, 1.5, 2];
export const corners = Object.keys(words.corner);
// (figures would come out of the list of words in an order of their own)
export const valuesOf = (axis) => (axis === "stroke" ? strokes : Object.keys(words[axis]));
export const code = (l) => [l.corner, l.stroke, l.fill, l.stance].join();
export const presets = new Map(manners.map(([id]) => [id, resolveVariant({ manner: id })]));
export const plain = presets.get("plain");
/** The look of what is chosen among icons of lines. */
export const solid = { ...plain, fill: "filled" };
export const mannerOf = (look) => manners.find(([id]) => code(presets.get(id)) === code(look))?.[0];
/** The marks of companies: in their own colours, or as the other icons are. */
export const isLogo = (name) => name.endsWith("-logo");
export const tints = { own: "Original colours", one: "One colour" };
export const install = "npm install @invar-ui/icons";
export const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** The icon each word of a language stands for, from its `dict` (words/): `icon:word,word|icon:word`. */
export const meanings = (dict = "") => new Map(dict.split("|").filter(Boolean).flatMap((row) => {
  const [name, words] = row.split(":");
  return words.split(",").map((word) => [word, name]);
}));
/** Words that change with the language. */
export const said = (en, tag = "span", more = "") => `<${tag}${more} data-t>${en}</${tag}>`;
/** How a chapter opens: what it says, and one sentence for it. */
export const opens = (title, lead) => `<header class="opens">${said(title, "h2")}${said(lead, "p")}</header>`;

export function views(iconOf, set) {
  const memo = new Map();
  /** An icon as SVG text; one asked for again is not drawn again. */
  function draw(name, size = 16, as = plain) {
    const key = `${name} ${size} ${code(as)}`;
    let svg = memo.get(key);
    if (svg === undefined) {
      svg = renderIconSvg(iconOf(name), { ...as, size }).trim().replace(' xmlns="http://www.w3.org/2000/svg"', "").replace(/>\s+</g, "><");
      if (memo.size > 8000) memo.clear();
      memo.set(key, svg);
    }
    return svg;
  }
  /** A mark in its own colours, as SVG text; `dark`: for a dark ground. (Each has ids of its own, for one may be hidden.) */
  let shown = 0;
  const mark = (logo, size, dark = false) => renderLogoSvg(logo, { size, dark, prefix: `m${++shown}-` }).trim().replace(' xmlns="http://www.w3.org/2000/svg"', "");
  /** What is drawn, as numbers: { strokeWidth, paths: [{ d, solid, evenOdd, opacity }] }. */
  const data = (name, size, as = plain) => renderIconData(iconOf(name), { ...as, size });
  /** The line itself, down the middle of the ink. */
  const line = (name, size) => data(name, size).paths.filter((p) => !p.solid).map((p) => p.d).join("");
  /** Paths as SVG, in the pen of the <g> or <svg> about them. */
  const inked = ({ paths }) => paths.map((p) => `<path d="${p.d}"${p.solid ? ` fill="currentColor" stroke="none"${p.evenOdd ? ' fill-rule="evenodd"' : ""}` : ""}${p.opacity && p.opacity < 0.998 ? ` opacity="${p.opacity}"` : ""}/>`).join("");
  return { draw, mark, data, line, inked, set };
}
