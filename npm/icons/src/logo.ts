// The marks of companies in their own colours: each is its drawing as it is, not made from lines, so an icon's options do not
// apply to it.
import { num } from "./path.js";
import { escapeXml, validSize } from "./svg.js";

export type LogoData = Readonly<{
  name: string;
  viewBox: string;
  /** What is in the `<svg>`, and the `fill` it has. */
  body: string;
  fill?: string;
  /** The colour of a mark its owner shows in black or in white: on a light ground, and on a dark one. */
  ink?: string;
  pale?: string;
}>;
export type LogoOptions = {
  size?: number;
  /** For a dark ground, where a black mark is white. */
  dark?: boolean;
  title?: string;
  /** Before the ids of its gradients. They are its own among the logos, but a browser finds none in the first of two
   *  drawings on a page while that one is hidden: say another for each. */
  prefix?: string;
};

/** The attributes of its `<svg>`, and what is in it. */
export function renderLogoData(logo: LogoData, options: LogoOptions = {}) {
  const { size, dark, title, prefix } = options ?? {};
  const body = prefix ? logo.body.replace(/( id="|url\(#| href="#)/g, (at) => at + escapeXml(prefix)) : logo.body;
  const side = num(validSize(size) ? size : 24);
  return {
    attributes: {
      width: side,
      height: side,
      viewBox: logo.viewBox,
      ...(logo.fill && { fill: logo.fill }),
      ...(logo.ink && { color: dark ? logo.pale : logo.ink }),
    },
    markup: (typeof title === "string" && title ? "<title>" + escapeXml(title) + "</title>" : "") + body,
  };
}

export function renderLogoSvg(logo: LogoData, options: LogoOptions = {}): string {
  const { attributes, markup } = renderLogoData(logo, options);
  const said = Object.entries(attributes).map(([name, value]) => " " + name + '="' + value + '"');
  return '<svg xmlns="http://www.w3.org/2000/svg"' + said.join("") + ">" + markup + "</svg>\n";
}
