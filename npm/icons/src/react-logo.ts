import { createElement as h, forwardRef, useId, type SVGProps } from "react";
import { renderLogoData, type LogoData, type LogoOptions } from "./logo.js";
export type LogoProps = Omit<SVGProps<SVGSVGElement>, "fill" | "stroke" | "children" | "dangerouslySetInnerHTML"> &
  Omit<LogoOptions, "prefix">;
export function createLogo(logo: LogoData) {
  const component = forwardRef<SVGSVGElement, LogoProps>(function InvarLogo({ size, dark, title, ...props }, ref) {
    const prefix = useId().replace(/\W/g, "") + "-";
    const { attributes, markup } = renderLogoData(logo, { size, dark, title, prefix });
    const labelled = title || props["aria-label"] || props["aria-labelledby"];
    return h("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      ...attributes,
      role: labelled ? "img" : undefined,
      "aria-hidden": labelled ? undefined : true,
      ...props,
      ref,
      dangerouslySetInnerHTML: { __html: markup },
    });
  });
  component.displayName = logo.name;
  return Object.assign(component, { logoName: logo.name });
}
export type LogoComponent = ReturnType<typeof createLogo>;
