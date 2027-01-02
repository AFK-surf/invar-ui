// The icons in colour: each is drawn in paints of its own, so the options of an icon do not apply to it.
// The same file as `color_svg` of packages/invar_icons_color, which a test holds to the byte.
import { escapeXml, validSize } from "./svg.js";

/** The colour a device is had in: its metal and the picture on its screen together. */
export type ColorTone = "graphite" | "cobalt" | "tomato" | "butter" | "sage" | "lilac" | "rose";
/** Every tone, for a menu that offers them. */
export const colorTones: readonly ColorTone[] = ["graphite", "cobalt", "tomato", "butter", "sage", "lilac", "rose"];

export type ColorIconData = Readonly<{
  name: string;
  rail: string;
  /** Each paint's angle, and its light top, light foot, dark top and dark foot, `RRGGBBAA` each. */
  paints: readonly (readonly [number, string])[];
  /** What is painted otherwise in a tone: by its place in `paints`, the same four for each of `colorTones`. */
  tones?: Readonly<Record<number, string>>;
}>;
export type ColorIconOptions = {
  /** 24 unless said. Under 24 what is finer than a pixel is left out. */
  size?: number;
  /** For a dark ground. */
  dark?: boolean;
  /** The colour of a computer or a phone. An icon that has no tones is drawn as it is. */
  tone?: ColorTone;
  title?: string;
  /** Before the ids of its gradients. They are its own among the icons, but one icon drawn twice on a page, in two sizes,
   *  tones or grounds, has the same ids twice: say another for each. */
  prefix?: string;
};

/** Whether an icon is had in `colorTones`: computers and phones are. */
export const takesTone = (icon: ColorIconData): boolean => !!icon.tones;

type Loop = { from: [number, number]; pieces: [number, number, number][] };
type Layer = { paint: number; loops: Loop[] };

/** `x` with two decimals at most. */
function two(x: number) {
  const n = Math.trunc(Math.abs(x) * 100 + 0.5);
  return (x < 0 && n ? "-" : "") + n / 100;
}

/** The layers drawn at `size`, from the back to the front, a rim's bands each one. */
function layersOf(rail: string, size: number) {
  let at = 0;
  const char = () => rail.charCodeAt(at++) - 35;
  const word = () => char() * 89 + char();
  const place = () => word() / 256 - 6;
  function loops() {
    const out: Loop[] = [];
    for (let left = char(); left > 0; left--) {
      const n = word();
      const loop: Loop = { from: [place(), place()], pieces: [] };
      for (let i = 0; i < n; i++) {
        const round = char() !== 0;
        loop.pieces.push([place(), place(), round ? word() / 3960 - 1 : 0]);
      }
      out.push(loop);
    }
    return out;
  }
  const out: Layer[] = [];
  for (let left = word(); left > 0; left--) {
    const kind = char();
    const paint = word();
    const body = loops();
    // 0 at every size, 1 from 24 up, 2 only under it; 3 more, a rim.
    const when = kind % 3;
    const shown = when === 0 || (when === 1) === size >= 24;
    if (kind < 3) {
      if (shown) out.push({ paint, loops: body });
      continue;
    }
    for (let bands = char(); bands > 0; bands--) {
      const inner = loops();
      if (shown) out.push({ paint, loops: [...body, ...inner] });
    }
  }
  return out;
}

/** The loops as the `d` of one path, `k` times as large. The third of a piece is the tangent of a quarter of its sweep. */
function pathOf(loops: Loop[], k: number) {
  let d = "";
  for (const { from, pieces } of loops) {
    let [x, y] = from;
    d += "M" + two(x * k) + " " + two(y * k);
    for (const [u, v, t] of pieces) {
      const chord = Math.sqrt((u - x) * (u - x) + (v - y) * (v - y)) * k;
      const r = two((chord * (1 + t * t)) / (4 * Math.abs(t)));
      d +=
        t === 0 || chord < 0.005
          ? "L"
          : "A" + r + " " + r + " 0 " + (Math.abs(t) > 1 ? 1 : 0) + " " + (t > 0 ? 1 : 0) + " ";
      d += two(u * k) + " " + two(v * k);
      [x, y] = [u, v];
    }
    d += "Z";
  }
  return d;
}

/** Each point of the loops as they are drawn: an arc in chords that lie within .03 of it. */
function eachPoint(loops: Loop[], k: number, put: (x: number, y: number) => void) {
  for (const { from, pieces } of loops) {
    let x = from[0] * k,
      y = from[1] * k;
    put(x, y);
    for (const piece of pieces) {
      const u = piece[0] * k,
        v = piece[1] * k;
      const sweep = 4 * Math.atan2(piece[2], 1);
      const chord = Math.sqrt((u - x) * (u - x) + (v - y) * (v - y));
      const sine = Math.sin(sweep / 2);
      if (piece[2] !== 0 && chord >= 1e-6 && Math.abs(sine) >= 1e-6) {
        const r = chord / 2 / sine;
        const h = r * Math.cos(sweep / 2);
        const cx = (x + u) / 2 + (-(v - y) / chord) * h,
          cy = (y + v) / 2 + ((u - x) / chord) * h;
        const far = Math.abs(r);
        const n = far > 0.03 ? Math.max(1, Math.ceil(Math.abs(sweep) / (2 * Math.acos(1 - 0.03 / far)))) : 1;
        const a = Math.atan2(y - cy, x - cx);
        for (let i = 1; i < n; i++) {
          const q = a + (sweep * i) / n;
          put(cx + far * Math.cos(q), cy + far * Math.sin(q));
        }
      }
      put(u, v);
      [x, y] = [u, v];
    }
  }
}

/** Where a gradient at `angle` over what the loops cover begins and ends. */
function spanOf(loops: Loop[], angle: number, k: number) {
  let l = Infinity,
    t = Infinity,
    r = -Infinity,
    b = -Infinity;
  eachPoint(loops, k, (x, y) => {
    l = Math.min(l, x);
    r = Math.max(r, x);
    t = Math.min(t, y);
    b = Math.max(b, y);
  });
  const a = (angle * Math.PI) / 180;
  const dx = Math.sin(a),
    dy = -Math.cos(a);
  const half = ((r - l) * Math.abs(dx) + (b - t) * Math.abs(dy)) / 2;
  const x = (l + r) / 2,
    y = (t + b) / 2;
  return `x1="${two(x - dx * half)}" y1="${two(y - dy * half)}" x2="${two(x + dx * half)}" y2="${two(y + dy * half)}"`;
}

/** A colour as the value of `name`, and how much of it is there where it is not whole. */
function inkOf(name: string, ink: string, share: string) {
  const alpha = parseInt(ink.slice(6), 16) / 255;
  return `${name}="#${ink.slice(0, 6)}"` + (alpha < 0.998 ? ` ${share}="${two(alpha)}"` : "");
}

/** The attributes of its `<svg>`, and what is in it. */
export function renderColorIconData(icon: ColorIconData, options: ColorIconOptions = {}) {
  const { size: asked, dark, tone, title, prefix } = options ?? {};
  const size = validSize(asked) ? asked : 24;
  const k = size / 16;
  const column = tone ? colorTones.indexOf(tone) : -1;
  const named = escapeXml((typeof prefix === "string" ? prefix : "") + icon.name) + "-";
  const made = new Map<string, number>();
  let paints = "",
    body = "";
  for (const { paint, loops } of layersOf(icon.rail, size)) {
    const [angle, own] = icon.paints[paint];
    const toned = column < 0 ? undefined : icon.tones?.[paint];
    const at = (toned ? column * 32 : 0) + (dark ? 16 : 0);
    const four = toned ?? own;
    const from = four.slice(at, at + 8),
      to = four.slice(at + 8, at + 16);
    let fill = inkOf("fill", from, "fill-opacity");
    if (from !== to) {
      const stop = (offset: number, ink: string) => `<stop offset="${offset}" ${inkOf("stop-color", ink, "stop-opacity")}/>`;
      const said = `gradientUnits="userSpaceOnUse" ${spanOf(loops, angle, k)}>${stop(0, from)}${stop(1, to)}</linearGradient>`;
      let id = made.get(said);
      if (!id) {
        made.set(said, (id = made.size + 1));
        paints += `    <linearGradient id="${named}${id}" ${said}\n`;
      }
      fill = `fill="url(#${named}${id})"`;
    }
    body += `  <path ${fill} d="${pathOf(loops, k)}"/>\n`;
  }
  const side = two(size);
  return {
    attributes: { width: side, height: side, viewBox: `0 0 ${side} ${side}`, fill: "none" },
    markup:
      (typeof title === "string" && title ? "<title>" + escapeXml(title) + "</title>" : "") +
      `\n  <defs>\n${paints}  </defs>\n${body}`,
  };
}

export function renderColorIconSvg(icon: ColorIconData, options: ColorIconOptions = {}): string {
  const { attributes, markup } = renderColorIconData(icon, options);
  const said = Object.entries(attributes).map(([name, value]) => " " + name + '="' + value + '"');
  return '<svg xmlns="http://www.w3.org/2000/svg"' + said.join("") + ">" + markup + "</svg>\n";
}
