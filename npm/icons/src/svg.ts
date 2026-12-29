import { invar_draw, invar_finish, type InvarLook, invar_pen } from "./draw.js";
import { outline, num } from "./path.js";
export { invar_pen as invarPen };
type Drawing = { readonly rail: string; readonly solid: boolean };
export type IconData = Drawing & { readonly name: string; readonly filled?: Drawing };
export type Variant = {
  corner: "r0-sharp" | "r0-round" | "r1" | "r2" | "r3" | "c1" | "c2" | "c3";
  stroke: 1 | 1.5 | 2;
  fill: "outlined" | "filled" | "toned";
  stance: "upright" | "leaning";
};
const spinning = new Set(["status-updating", "status-busy", "status-waiting", "progress-ring"]);
const plain: Variant = { corner: "r3", stroke: 1.5, fill: "outlined", stance: "upright" };
const manners = {
  plain,
  playful: { ...plain, stroke: 2, fill: "toned" },
  athletic: { corner: "c3", stroke: 2, fill: "filled", stance: "leaning" },
  technical: { ...plain, corner: "c2", stroke: 1, fill: "toned" },
  soft: { ...plain, stroke: 2 },
  editorial: { ...plain, corner: "r1", stroke: 1 },
} satisfies Record<string, Variant>;
export type IconOptions = Partial<Omit<Variant, "stroke">> & {
  stroke?: Variant["stroke"] | "1" | "1.5" | "2";
  manner?: keyof typeof manners;
  size?: number;
  color?: string;
};
export function resolveVariant(options: IconOptions = {}): Variant {
  const { manner, corner, stroke, fill, stance } = options ?? {};
  const base = typeof manner === "string" && Object.hasOwn(manners, manner) ? manners[manner] : plain;
  return {
    corner:
      corner !== undefined && ["r0-sharp", "r0-round", "r1", "r2", "r3", "c1", "c2", "c3"].includes(corner)
        ? corner
        : base.corner,
    stroke:
      stroke !== undefined && [1, 1.5, 2, "1", "1.5", "2"].includes(stroke)
        ? (Number(stroke) as Variant["stroke"])
        : base.stroke,
    fill: fill === "outlined" || fill === "filled" || fill === "toned" ? fill : base.fill,
    stance: stance === "upright" || stance === "leaning" ? stance : base.stance,
  };
}
export type IconPath = Readonly<{ d: string; solid: boolean; evenOdd: boolean; opacity?: string }>;
export type IconRenderResult = Readonly<{ strokeWidth: number; paths: readonly IconPath[] }>;
const empty = Object.freeze({ strokeWidth: 0, paths: Object.freeze([]) });
export function validSize(size: unknown): size is number {
  return typeof size === "number" && Number.isFinite(size) && size > 0 && Number(num(size)) > 0;
}
const cache = new Map<string, IconRenderResult>();
export function renderIconData(icon: IconData, options: IconOptions = {}): IconRenderResult {
  if (!icon || typeof icon.rail !== "string" || !icon.rail) return empty;
  options ??= {};
  const size = options.size === undefined ? 24 : options.size;
  if (!validSize(size)) return empty;
  const { corner, stroke, fill, stance: requested } = resolveVariant(options);
  const stance = spinning.has(icon.name) ? "upright" : requested;
  const key = JSON.stringify([
    icon.rail,
    icon.solid,
    icon.filled?.rail ?? "",
    icon.filled?.solid ?? false,
    size,
    corner,
    stroke,
    fill,
    stance,
  ]);
  const cached = cache.get(key);
  if (cached) {
    cache.delete(key);
    cache.set(key, cached);
    return cached;
  }
  const drawing = fill === "filled" && icon.filled ? icon.filled : icon;
  // Medium glyph stroke, pack ratio, then the variant's weight.
  const ratio = (2.25 / 1.5) * (1 + (stroke / 1.5 - 1));
  const width = invar_pen(1.5 * ratio, size);
  const look: InvarLook = {
    level: Number(corner[1]),
    edge: corner === "r0-sharp" ? "hard" : corner[0] === "c" ? "bevel" : "round",
    mass: fill,
    lean: stance === "leaning" ? 0.14 : 0,
  };
  const lines = invar_draw(
    drawing.rail,
    drawing.solid,
    size / 24,
    255,
    width,
    drawing === icon ? look : { ...look, mass: "outlined" },
  );
  const shapes = invar_finish(lines, size, look);
  const paths = shapes.map((sh) => {
    const alpha = ((sh.stroke || sh.fill) & 255) / 255;
    return Object.freeze({
      d: sh.outlines.map(outline).join(""),
      solid: !sh.stroke,
      evenOdd: sh.even_odd,
      opacity: alpha < 0.998 ? num(alpha) : undefined,
    });
  });
  const result = Object.freeze({ strokeWidth: Number(num(width)), paths: Object.freeze(paths) });
  if (cache.size >= 256) cache.delete(cache.keys().next().value!);
  cache.set(key, result);
  return result;
}
export function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&apos;");
}

function pathMarkup(paths: readonly IconPath[], color: string, indent: string) {
  let out = "";
  for (const path of paths) {
    out += indent + "<path";
    if (path.solid)
      out += ' fill="' + color + '" stroke="none"' + (path.evenOdd ? ' fill-rule="evenodd"' : "");
    if (path.opacity) out += ' opacity="' + path.opacity + '"';
    out += ' d="' + path.d + '"/>\n';
  }
  return out;
}

export function renderIconSvg(icon: IconData, options: IconOptions = {}) {
  options ??= {};
  const { strokeWidth, paths } = renderIconData(icon, options);
  if (!paths.length) return "";
  const side = num(options.size ?? 24);
  if (Number(side) <= 0) return "";
  const color = escapeXml(typeof options.color === "string" ? options.color : "currentColor");
  const out =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    side +
    '" height="' +
    side +
    '" viewBox="0 0 ' +
    side +
    " " +
    side +
    '" fill="none" stroke="' +
    color +
    '" stroke-width="' +
    num(strokeWidth) +
    '" stroke-linecap="round" stroke-linejoin="round">\n';
  return out + pathMarkup(paths, color, "  ") + "</svg>\n";
}

export type IconSpriteOptions = Omit<IconOptions, "color"> & { prefix?: string };

export function renderIconSprite(icons: readonly IconData[], options: IconSpriteOptions = {}): string {
  if (!Array.isArray(icons)) return "";
  options ??= {};
  const size = options.size === undefined ? 24 : options.size;
  if (!validSize(size)) return "";
  const side = num(size);
  const prefix = typeof options.prefix === "string" ? options.prefix : "invar-icon-";
  const seen = new Set<string>();
  let symbols = "";
  for (const icon of icons) {
    if (!icon || typeof icon.name !== "string" || !icon.name || typeof icon.rail !== "string" || !icon.rail)
      continue;
    const id = prefix + icon.name;
    if (seen.has(id)) continue;
    const { paths, strokeWidth } = renderIconData(icon, options);
    if (!paths.length) continue;
    seen.add(id);
    symbols += `  <symbol id="${escapeXml(id)}" viewBox="0 0 ${side} ${side}" fill="none" stroke="currentColor" stroke-width="${num(strokeWidth)}" stroke-linecap="round" stroke-linejoin="round">\n`;
    symbols += pathMarkup(paths, "currentColor", "    ") + "  </symbol>\n";
  }
  return symbols
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="display:none" aria-hidden="true">\n' +
        symbols +
        "</svg>\n"
    : "";
}
