import { createElement as h, forwardRef, useId, type SVGProps } from "react";
import { renderColorIconData, type ColorIconData, type ColorIconOptions } from "./color-svg.js";
export type ColorIconProps = Omit<SVGProps<SVGSVGElement>, "fill" | "stroke" | "color" | "children" | "dangerouslySetInnerHTML"> &
  Omit<ColorIconOptions, "prefix">;
export function createColorIcon(icon: ColorIconData) {
  const component = forwardRef<SVGSVGElement, ColorIconProps>(function InvarColorIcon({ size, dark, tone, title, ...props }, ref) {
    const prefix = useId().replace(/\W/g, "") + "-";
    const { attributes, markup } = renderColorIconData(icon, { size, dark, tone, title, prefix });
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
  component.displayName = icon.name;
  return Object.assign(component, { iconName: icon.name });
}
export type ColorIconComponent = ReturnType<typeof createColorIcon>;
