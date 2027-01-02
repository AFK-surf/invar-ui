"""Generate per-icon data and React entry points from the same rails as desktop_ui."""
import argparse
import json
import re
from pathlib import Path

import gen_color_icons
import gen_invar_logos
import icon_codec
from color_icons.kit import record as color_record
from color_icons.paints import PAINTS, TONES, in_tone

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "packages/invar_icons/src"
OUT = ROOT / "npm/icons/src"


def component(name):
    if not re.fullmatch("[a-z0-9]+(?:-[a-z0-9]+)*", name):
        raise ValueError(name)
    value = "".join(part.capitalize() for part in name.split("-"))
    return "Icon" + value if value[0].isdigit() else value


def literal(source, name, kind):
    """Decode the single literal in a Pion accessor, allowing layout changes."""
    result = r"Array\s*\[\s*(?:String|Int)\s*\]" if kind is list else "String"
    pattern = (rf"(?m)^\s*(?:pub\s+)?fn\s+{name}\s*\(\s*\)\s*->\s*{result}"
               r"\s*\{\s*(.*?)\s*\}\s*$")
    match = re.search(pattern, source, re.S)
    if not match:
        raise ValueError(f"{name}: expected a {kind.__name__} accessor")
    body = match[1].replace(r"\u{40}", "@")
    if kind is list:
        body = re.sub(r",\s*\]$", "]", body)
    try:
        value = json.loads(body)
    except json.JSONDecodeError as exc:
        raise ValueError(f"{name}: expected one Pion literal ({exc})") from exc
    if not isinstance(value, kind):
        raise ValueError(f"{name}: expected {kind.__name__}")
    return value


def color_icons():
    """Each icon in colour by its name: its record, with the paints it takes and no others, and what a tone turns of them."""
    tones = [in_tone(tone) for tone in TONES]
    for name, layers in gen_color_icons.drawings().items():
        taken = list(dict.fromkeys(layer.paint for layer in layers))
        icon = dict(name=name, rail=color_record(layers, taken),
                    paints=[[PAINTS[paint][0], "".join(PAINTS[paint][1:])] for paint in taken])
        if gen_color_icons.takes_tone(name):
            icon["tones"] = {at: "".join("".join(tone[paint][1:]) for tone in tones)
                             for at, paint in enumerate(taken) if paint in tones[0]}
        yield name, icon


def check_contract():
    pion = (ROOT / "packages/desktop_ui/src/glyph_svg_test.pion").read_text()
    js = (ROOT / "npm/icons/test/parity.mjs").read_text()
    variant = (ROOT / "packages/desktop_tokens/src/icon_variant.pion").read_text()

    def capture(source, pattern):
        match = re.search(pattern, source)
        if not match:
            raise ValueError(f"missing SVG contract field: {pattern}")
        return match[1]

    def same(key, a, b):
        if a != b:
            raise ValueError(f"SVG contract mismatch for {key}: {a} != {b}")

    motion = (ROOT / "packages/desktop_tokens/src/icon_motion.pion").read_text()
    svg = (ROOT / "npm/icons/src/svg.ts").read_text()
    names = capture(motion, r'fn icon_spins\([^)]*\)\s*-> Bool\s*\{\s*match (?:name|icon\.name)\s*\{\s*([^=]+)=>\s*true\s*_\s*=>\s*false')
    same("icon_spins", [json.loads(name) for name in names.split("|")],
         json.loads(capture(svg, r"const spinning = new Set\((\[[^]]+\])\)")))
    same("digest", capture(pion, r"hash\s*==\s*0x([\da-f]{16})L"),
         capture(js, r'digest\s*=\s*"([\da-f]{16})"'))
    color = (ROOT / "packages/invar_icons_color/src/svg_test.pion").read_text()
    same("colour digest", capture(color, r"hash\s*==\s*0x([\da-f]{16})L"),
         capture(js, r'colorDigest\s*=\s*"([\da-f]{16})"'))
    same("colour tones", list(TONES),
         json.loads(capture((ROOT / "npm/icons/src/color-svg.ts").read_text(), r"colorTones[^=]*=\s*(\[[^]]+\])")))
    for key in ("stress", "matrix"):
        pattern = rf'{key}\s*=\s*"([^"]+)"'
        same(key, capture(pion, pattern), capture(js, pattern))
    for key in ("sizes", "manners", "corner", "stroke", "fill", "stance"):
        if key == "sizes":
            native = json.loads(capture(pion, r"let sizes\s*=\s*(\[[^]]+\])"))
        else:
            values = (capture(variant, r"let icon_manners[^=]*=\s*\[([^]]+)\]")
                      if key == "manners" else
                      capture(pion, rf"for {key} in\s*\[([^]]+)\]"))
            native = [part.split("::")[-1].strip().lower().replace("r0", "r0-")
                      for part in values.rstrip().rstrip(",").split(",")]
            if key == "stroke":
                native = [float(v[1:].replace("_", ".")) for v in native]
        pattern = rf"const {key}\s*(?:=|of)\s*(\[[^]]+\])"
        same(key, native, json.loads(capture(js, pattern)))


def generate():
    data = (SOURCE / "data.pion").read_text()
    listing = (SOURCE / "list.pion").read_text()
    pack = (ROOT / "packages/desktop_icon_pack/src/pack.pion").read_text()

    def array(key):
        return literal(listing, f"invar_{key}", list)

    ids = {}
    rails = {}
    drawn_re = re.compile(
        r'^pub fn (\w+)\(\) -> Icon \{ icon_drawn\((\d+), "([a-z0-9-]+)", ("(?:[^"\\]|\\.)*")(?:\s*,\s*mass=(\d+))?\) \}$',
        re.M,
    )
    solid_re = re.compile(
        r'^pub fn (\w+)\(\) -> Icon \{ icon_solid\((\w+)\(\), (\d+), "([a-z0-9-]+)"\) \}$',
        re.M,
    )
    by_fn = {}
    for m in drawn_re.finditer(data):
        fn_name, icon_id, icon_name, rail_lit, _mass = m.groups()
        rail = icon_codec.unpack(icon_codec.unquote(rail_lit[1:-1]))
        ids[icon_name] = icon_id
        rails[icon_name] = (rail, False)
        by_fn[fn_name] = rail
    for m in solid_re.finditer(data):
        _fn_name, base_fn, icon_id, icon_name = m.groups()
        if base_fn not in by_fn:
            raise ValueError(f"orphan filled drawing: {icon_name}")
        ids[icon_name] = icon_id
        rails[icon_name] = (by_fn[base_fn], True)
    if not ids:
        raise ValueError("missing icon_drawn entries in data.pion")
    shared_names = literal(pack, "pack_names", list)
    if not shared_names:
        raise ValueError("missing shared icon names")
    for index, name in enumerate(shared_names):
        if ids.get(name) != str(index):
            raise ValueError(f"shared id mismatch for {name}")

    def record(name):
        rail, solid = rails[name]
        return dict(rail=rail, solid=solid)

    names = array("names")
    if set(names) != set(ids):
        raise ValueError("catalog and drawing ids disagree")
    for name in names:
        if name.endswith("-filled") and name[:-7] not in ids:
            raise ValueError(f"orphan filled drawing: {name}")
    public = [i for i, n in enumerate(names) if not n.endswith("-filled")]
    exports = {}
    for i in public:
        name = names[i]
        symbol = component(name)
        if not re.fullmatch("[A-Z][a-zA-Z0-9]*", symbol) or symbol in exports:
            raise ValueError(f"invalid or duplicate export {symbol}")
        icon = dict(name=name, **record(name))
        if name + "-filled" in ids:
            icon["filled"] = record(name + "-filled")
        yield f"generated/data/{name}.ts", (
            'import type { IconData } from "../../svg.js";\n'
            f'export const icon: IconData = {json.dumps(icon)};\n')
        yield f"icons/{name}.ts", (
            'import { createIcon, type IconComponent } from "../react.js";\n'
            f'import {{ icon }} from "../generated/data/{name}.js";\n'
            'export { icon };\n'
            f'export const {symbol}: IconComponent = /* @__PURE__ */ createIcon(icon);\n')
        yield f"vue/{name}.ts", (
            'import { createVueIcon, type VueIconComponent } from "../vue.js";\n'
            f'import {{ icon }} from "../generated/data/{name}.js";\n'
            'export { icon };\n'
            f'export const {symbol}: VueIconComponent = /* @__PURE__ */ createVueIcon(icon);\n')
        exports[symbol] = name
    yield "generated/index.ts", (
        'export type { IconProps, IconComponent } from "../react.js";\n'
        'export type { Variant, IconOptions, IconData, IconPath, IconRenderResult } from "../svg.js";\n' +
        "".join(f'export {{ {sym} }} from "../icons/{name}.js";\n'
                for sym, name in exports.items()))
    yield "generated/vue-index.ts", (
        'export { createVueIcon, type VueIconProps, type VueIconComponent } from "../vue.js";\n'
        'export type { Variant, IconOptions, IconData, IconPath, IconRenderResult } from "../svg.js";\n' +
        "".join(f'export {{ {sym} }} from "../vue/{name}.js";\n'
                for sym, name in exports.items()))
    logos = {}
    for name, ink, pale, rest in gen_invar_logos.drawings():
        if name not in exports.values():
            raise ValueError(f"a logo in colour without its icon: {name}")
        root, body = re.fullmatch(r"((?: [a-zA-Z]+=\"[^\"]*\")*)>(.*)</svg>", rest, re.S).groups()
        root = dict(re.findall(r' ([a-zA-Z]+)="([^"]*)"', root))
        if not {"viewBox"} <= set(root) <= {"viewBox", "fill"}:
            raise ValueError(f"{name}: its root has {sorted(root)}")
        logo = dict(name=name, **root, **(dict(ink=ink, pale=pale) if ink else {}), body=body)
        symbol = component(name)
        yield f"generated/logo-data/{name}.ts", (
            'import type { LogoData } from "../../logo.js";\n'
            f'export const logo: LogoData = {json.dumps(logo)};\n')
        yield f"logos/{name}.ts", (
            'import { createLogo, type LogoComponent } from "../react-logo.js";\n'
            f'import {{ logo }} from "../generated/logo-data/{name}.js";\n'
            'export { logo };\n'
            f'export const {symbol}: LogoComponent = /* @__PURE__ */ createLogo(logo);\n')
        logos[symbol] = name
    if len(logos) != sum(name.endswith("-logo") for name in exports.values()):
        raise ValueError("a logo without its drawing in colour")
    yield "generated/logos.ts", (
        'export type { LogoProps, LogoComponent } from "../react-logo.js";\n'
        'export type { LogoData, LogoOptions } from "../logo.js";\n' +
        "".join(f'export {{ {sym} }} from "../logos/{name}.js";\n' for sym, name in logos.items()))
    colors = {}
    for name, icon in color_icons():
        symbol = component(name)
        if symbol in colors:
            raise ValueError(f"duplicate export {symbol} in colour")
        yield f"generated/color-data/{name}.ts", (
            'import type { ColorIconData } from "../../color-svg.js";\n'
            f'export const icon: ColorIconData = {json.dumps(icon)};\n')
        yield f"color/{name}.ts", (
            'import { createColorIcon, type ColorIconComponent } from "../react-color.js";\n'
            f'import {{ icon }} from "../generated/color-data/{name}.js";\n'
            'export { icon };\n'
            f'export const {symbol}: ColorIconComponent = /* @__PURE__ */ createColorIcon(icon);\n')
        colors[symbol] = name
    yield "generated/color.ts", (
        'export type { ColorIconProps, ColorIconComponent } from "../react-color.js";\n'
        'export type { ColorIconData, ColorIconOptions, ColorTone } from "../color-svg.js";\n' +
        "".join(f'export {{ {sym} }} from "../color/{name}.js";\n' for sym, name in colors.items()))
    words, groups = array("words"), array("group_of")
    catalog = dict(iconNames=list(exports.values()), iconGroups=array("groups"),
                   iconCovers=array("covers"), iconGroupOf=[groups[i] for i in public],
                   iconWords=[words[i] for i in public], colorIconNames=list(colors.values()))
    yield "generated/catalog.ts", "".join(
        f"export const {key} = {json.dumps(values)};\n" for key, values in catalog.items())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    check = parser.parse_args().check
    if check:
        check_contract()
    expected = {OUT / path: content for path, content in generate()}
    for path, content in expected.items():
        if path.exists() and path.read_text() == content:
            continue
        if check:
            raise SystemExit(f"missing or stale: {path}")
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content)
    for folder in ("icons", "vue", "logos", "color", "generated"):
        for path in (OUT / folder).rglob("*.ts"):
            if path not in expected:
                if check:
                    raise SystemExit(f"obsolete: {path}")
                path.unlink()


if __name__ == "__main__":
    main()
