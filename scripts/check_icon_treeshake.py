#!/usr/bin/env python3
"""Icon tree-shaking gate: production library code never pulls the full icon table, and a 3-icon native or wasm32 app
contains only the 3 icons it uses and no 4th icon's rail data.

Checks:
  1. Static check (`check_static`):
     - `[ICON_FULL_TABLE]`: non-test `.pion` files in `desktop_tokens`, `desktop_icon_pack`, `desktop_ui`,
       `mobile_tokens`, `mobile_icon_pack`, `mobile_ui` must not call `icon_named`, `invar_all`, `invar_names`, or `invar_id`.
     - `[ICON_TOP_LEVEL_INIT]`: top-level `let` declarations in those packages must not invoke `invar_icons::<fn>()`
       at module init (type annotations such as `invar_icons::InvarCache` are allowed).
     - `[ICON_BULK_REF]`: no single production file in those packages may reference more than 50 distinct
       `invar_icons::<fn>()` calls (catches ad-hoc full-table switches without paying a full UI wasm32 codegen in CI).
  2. Content-level native and wasm32 probes:
     - Compiles temporary binaries using 3 icons (`home`, `search`, `check`) through `invar_icons::invar_draw`.
     - Parses every icon's encoded rail payload from `packages/invar_icons/src/data.pion` and checks the binary bytes:
       - All 3 used icons' payloads MUST be present (`[ICON_PROBE_MISSING]`).
       - None of the other icons' payloads may be present (`[ICON_PROBE_LEAK]`).
  3. Optional end-to-end `desktop_ui` wasm32 probe (`--with-ui-probe`):
     - Compiles a temporary wasm32 binary calling `desktop_ui::Glyph` with the same 3 icons.
     - Verifies the 3 used icons are present, none of the unrelated sentinel icons appear, and total icons present
       stay bounded (<= 20, proving `desktop_ui` does not pull the whole table).

usage: python3 scripts/check_icon_treeshake.py [--static-only] [--with-ui-probe] [--root DIR]
"""
import argparse
import os
import re
import shutil
import subprocess
import sys
import tempfile

import icon_codec

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CORE_PACKAGES = (
    "desktop_tokens",
    "desktop_icon_pack",
    "desktop_ui",
    "mobile_tokens",
    "mobile_icon_pack",
    "mobile_ui",
)
FULL_TABLE_RE = re.compile(r"\b(icon_named|invar_all|invar_names|invar_id)\b")
TOP_LET_RE = re.compile(r"^(?:pub(?:\([^)]*\))?\s+)?let\b")
ICON_CALL_RE = re.compile(r"\binvar_icons::([a-z][a-z0-9_]*)\s*\(")
MAX_DISTINCT_ICON_REFS = 50
DATA_ICON_RE = re.compile(
    r'^pub fn (\w+)\(\) -> Icon \{ icon_drawn\(\d+,\s*"([^"]+)",\s*"((?:\\.|[^"\\])*)"'
)
PROBE_USED = ("home", "search", "check")
PROBE_SENTINELS = (
    "abacus",
    "acorn",
    "air-fryer",
    "beach-umbrella",
    "binoculars",
    "bunsen-burner",
    "cactus",
    "saxophone",
    "umbrella",
    "xylophone",
)
DESKTOP_UI_MAX_ICONS = 20


def strip_comments_and_strings(text):
    """Blank comments and string/char literals while preserving line count and brace structure."""
    out = []
    n = len(text)
    i = 0
    while i < n:
        c = text[i]
        if text.startswith("//", i) or text.startswith("#|", i):
            j = text.find("\n", i)
            if j < 0:
                out.append(" " * (n - i))
                break
            out.append(" " * (j - i))
            i = j
            continue
        if text.startswith("/*", i):
            j = text.find("*/", i + 2)
            end = j + 2 if j >= 0 else n
            out.append("".join("\n" if ch == "\n" else " " for ch in text[i:end]))
            i = end
            continue
        if c == '"':
            j = i + 1
            deep = 0
            while j < n:
                if text.startswith("\\{", j):
                    deep += 1
                    j += 2
                elif text[j] == "\\":
                    j += 2
                elif deep and text[j] == '"':
                    j += 1
                    while j < n and text[j] != '"':
                        j += 2 if text[j] == "\\" else 1
                    j += 1
                elif deep and text[j] in "{}":
                    deep += 1 if text[j] == "{" else -1
                    j += 1
                elif text[j] == '"':
                    j += 1
                    break
                else:
                    j += 1
            out.append('"' + "".join("\n" if ch == "\n" else " " for ch in text[i + 1 : max(i + 1, j - 1)]) + '"')
            i = j
            continue
        if c == "'":
            m = re.match(r"'(\\u\{[^}]*\}|\\.|[^\\'])'", text[i:])
            if m:
                out.append(" " * len(m.group(0)))
                i += len(m.group(0))
                continue
        out.append(c)
        i += 1
    return "".join(out)


def static_faults(root=ROOT):
    """Return static gate violations across non-test sources of the 6 core library packages."""
    faults = []
    for pkg in CORE_PACKAGES:
        src_dir = os.path.join(root, "packages", pkg, "src")
        if not os.path.isdir(src_dir):
            continue
        for name in sorted(os.listdir(src_dir)):
            if not name.endswith(".pion") or name.endswith("_test.pion"):
                continue
            full = os.path.join(src_dir, name)
            rel = os.path.relpath(full, root).replace(os.sep, "/")
            with open(full, encoding="utf-8") as f:
                raw = f.read()
            cleaned = strip_comments_and_strings(raw)
            lines = cleaned.split("\n")
            depth = 0
            in_top_let = False
            let_start_line = 0
            let_buf = []

            def flush_let():
                nonlocal in_top_let, let_buf
                if not in_top_let:
                    return
                stmt = "\n".join(let_buf)
                eq = stmt.find("=")
                if eq >= 0 and ICON_CALL_RE.search(stmt[eq + 1 :]):
                    faults.append(
                        f"[ICON_TOP_LEVEL_INIT] {rel}:{let_start_line}: top-level `let` invokes `invar_icons::*()`"
                    )
                in_top_let = False
                let_buf = []

            for lineno, line in enumerate(lines, 1):
                for m in FULL_TABLE_RE.finditer(line):
                    faults.append(
                        f"[ICON_FULL_TABLE] {rel}:{lineno}: `{m.group(1)}` pulls the full icon table into library code"
                    )
                stripped = line.strip()
                if depth == 0:
                    if TOP_LET_RE.match(stripped):
                        flush_let()
                        in_top_let = True
                        let_start_line = lineno
                        let_buf = [line]
                    elif in_top_let:
                        if re.match(r"^(?:pub(?:\([^)]*\))?\s+)?(?:fn|struct|enum|type|trait|const|import)\b|^#", stripped):
                            flush_let()
                        else:
                            let_buf.append(line)
                elif in_top_let:
                    let_buf.append(line)
                for ch in line:
                    if ch in "([{":
                        depth += 1
                    elif ch in ")]}" and depth > 0:
                        depth -= 1
                if in_top_let and depth == 0 and stripped == "":
                    flush_let()
            flush_let()
            distinct_refs = set(ICON_CALL_RE.findall(cleaned))
            if len(distinct_refs) > MAX_DISTINCT_ICON_REFS:
                faults.append(
                    f"[ICON_BULK_REF] {rel}: references {len(distinct_refs)} distinct `invar_icons::*()` calls "
                    f"(limit {MAX_DISTINCT_ICON_REFS})"
                )
    return faults


def load_icon_payloads(root=ROOT):
    """Return `{kebab_name: (fn_name, payload_bytes)}` parsed from `packages/invar_icons/src/data.pion`."""
    data_path = os.path.join(root, "packages", "invar_icons", "src", "data.pion")
    payloads = {}
    with open(data_path, encoding="utf-8") as f:
        for line in f:
            m = DATA_ICON_RE.match(line)
            if m:
                fn_name, kebab, raw_enc = m.group(1), m.group(2), m.group(3)
                payloads[kebab] = (fn_name, icon_codec.unquote(raw_enc))
    if len(payloads) < 2000:
        raise RuntimeError(f"Expected >= 2000 icons in {data_path}, parsed {len(payloads)}")
    return payloads


def read_invar_git_dep(root):
    """Extract the pinned `AFK-surf/invar.git` revision from root `pion.toml`."""
    with open(os.path.join(root, "pion.toml"), encoding="utf-8") as f:
        m = re.search(r'AFK-surf/invar\.git",\s*rev\s*=\s*"([0-9a-f]{40})"', f.read())
    if not m:
        raise RuntimeError("Could not find pinned AFK-surf/invar.git rev in root pion.toml")
    return m.group(1)


def read_native_block(root):
    """Extract the `[native]` section from root `pion.toml` (if any) so probes authorize pinned native deps."""
    with open(os.path.join(root, "pion.toml"), encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"(?ms)^\[native\]\n.*?(?=^\[|\Z)", text)
    return "\n" + m.group(0).strip() + "\n" if m else ""


def build_probe(root, deps, main_src, invar_deps=(), pionc=None, native=False):
    """Compile `main_src` with `deps` and return the raw binary."""
    compiler = pionc or os.environ.get("PIONC", "pionc")
    with tempfile.TemporaryDirectory(prefix="icon_treeshake_") as tmp:
        os.mkdir(os.path.join(tmp, "src"))
        lines = [
            f'{pkg} = {{ path = "{os.path.join(root, "packages", pkg)}" }}' for pkg in deps
        ]
        native_block = ""
        if invar_deps:
            rev = read_invar_git_dep(root)
            for pkg in invar_deps:
                lines.append(
                    f'{pkg} = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{rev}", subdir = "packages/{pkg}" }}'
                )
            native_block = read_native_block(root)
        dep_lines = "\n".join(lines)
        manifest = (
            '[package]\nname = "icon_probe"\nversion = "0.1.0"\nlicense = "MIT"\n\n'
            f"[dependencies]\n{dep_lines}\n{native_block}"
        )
        with open(os.path.join(tmp, "pion.toml"), "w", encoding="utf-8") as f:
            f.write(manifest)
        lock = os.path.join(root, "pion.lock")
        if os.path.isfile(lock):
            shutil.copy2(lock, os.path.join(tmp, "pion.lock"))
        with open(os.path.join(tmp, "src", "main.pion"), "w", encoding="utf-8") as f:
            f.write(main_src)
        target = [] if native else ["--target", "wasm32"]
        out = os.path.join(tmp, "probe" if native else "probe.wasm")
        built = subprocess.run(
            [compiler, "build", *target, ".", "-o", out],
            cwd=tmp,
            capture_output=True,
            text=True,
        )
        if built.returncode != 0 or not os.path.exists(out):
            raise RuntimeError(
                f"{os.path.basename(out)} failed to build:\n" + (built.stdout + built.stderr)[-3000:]
            )
        with open(out, "rb") as f:
            return f.read()


def probe_faults(root=ROOT, extra_body="", pionc=None, native=False, payloads=None):
    """Build a 3-icon `invar_icons` probe and verify only those 3 icons appear in the binary."""
    if payloads is None:
        payloads = load_icon_payloads(root)
    main_src = (
        'import "invar_icons"\n\n'
        "fn draw_one(ic : invar_icons::Icon) -> Int {\n"
        "  let look = invar_icons::InvarLook::usual()\n"
        "  let shapes = invar_icons::invar_draw(ic, 1.0, 255L, 1.5, look)\n"
        "  shapes.length() + ic.name.length()\n"
        "}\n\n"
        "fn main() -> Int {\n"
        "  let mut total = draw_one(invar_icons::home()) + draw_one(invar_icons::search()) + draw_one(invar_icons::check())\n"
        f"  {extra_body}\n"
        "  total\n"
        "}\n"
    )
    target = "native" if native else "wasm32"
    binary = build_probe(root, ("invar_icons",), main_src, pionc=pionc, native=native)
    faults = []
    used_payloads = []
    for name in PROBE_USED:
        _, enc = payloads[name]
        used_payloads.append(enc)
        if enc not in binary:
            faults.append(f"[ICON_PROBE_MISSING] used icon `{name}` payload missing from {target} probe ({len(binary)} bytes)")
    leaked = []
    for name, (_, enc) in payloads.items():
        if name in PROBE_USED:
            continue
        if any(enc in u for u in used_payloads):
            continue
        if enc in binary:
            leaked.append(name)
    if leaked:
        sample = ", ".join(sorted(leaked)[:10])
        faults.append(
            f"[ICON_PROBE_LEAK] {len(leaked)} unused icon(s) leaked into 3-icon {target} probe "
            f"({len(binary)} bytes): {sample}"
        )
    return faults, len(binary)


def desktop_ui_probe_faults(root=ROOT, pionc=None):
    """Build a 3-icon `desktop_ui::Glyph` wasm32 probe and verify the full icon table is not pulled."""
    payloads = load_icon_payloads(root)
    main_src = (
        'import "desktop_ui"\n'
        'import "invar_icons"\n'
        'import "ui"\n'
        'import "view"\n\n'
        "fn main() -> Int {\n"
        "  let t = ui::Tester::tree(fn(p : view::View) {\n"
        "    let _ = desktop_ui::Glyph(p, name=invar_icons::home())\n"
        "    let _ = desktop_ui::Glyph(p, name=invar_icons::search())\n"
        "    let _ = desktop_ui::Glyph(p, name=invar_icons::check())\n"
        "  }, w=200.0, h=100.0)\n"
        "  let n = t.drawn().length()\n"
        "  t.dispose()\n"
        "  n\n"
        "}\n"
    )
    wasm = build_probe(root, ("desktop_ui", "invar_icons"), main_src, invar_deps=("ui", "view"), pionc=pionc)
    faults = []
    for name in PROBE_USED:
        _, enc = payloads[name]
        if enc not in wasm:
            faults.append(f"[ICON_UI_MISSING] used icon `{name}` payload missing from desktop_ui probe.wasm")
    present = []
    for name, (_, enc) in payloads.items():
        if enc in wasm:
            present.append(name)
    sentinel_leaks = [s for s in PROBE_SENTINELS if s in present]
    if sentinel_leaks:
        faults.append(
            f"[ICON_UI_LEAK] sentinel unused icon(s) leaked into desktop_ui probe.wasm: {', '.join(sentinel_leaks)}"
        )
    if len(present) > DESKTOP_UI_MAX_ICONS:
        faults.append(
            f"[ICON_UI_LEAK] desktop_ui 3-icon probe retained {len(present)}/{len(payloads)} icons "
            f"(limit {DESKTOP_UI_MAX_ICONS}): {', '.join(sorted(present)[:15])}"
        )
    return faults, len(present), len(wasm)


def check_icon_treeshake(root=ROOT, static_only=False, with_ui_probe=False, pionc=None):
    faults = static_faults(root)
    summary = []
    if not static_only:
        for target in ("wasm32", "native"):
            problems, size = probe_faults(root, pionc=pionc, native=target == "native")
            faults.extend(problems)
            summary.append(f"3-icon {target} probe={size / 1024:.1f} KB")
        if with_ui_probe:
            ui_faults, ui_count, ui_bytes = desktop_ui_probe_faults(root, pionc=pionc)
            faults.extend(ui_faults)
            summary.append(f"desktop_ui probe={ui_count} icons ({ui_bytes / 1024:.1f} KB)")
    if faults:
        for f in faults:
            print(f"check_icon_treeshake: {f}")
        print(f"check_icon_treeshake: {len(faults)} violation(s) (FAILED)")
        return 1
    extra = f" ({', '.join(summary)})" if summary else " (static)"
    print(f"check_icon_treeshake: passed (0 violations){extra}")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--static-only", action="store_true", help="Run only static source checks (skip binary probes).")
    ap.add_argument(
        "--with-ui-probe",
        action="store_true",
        help="Also compile and scan an end-to-end desktop_ui::Glyph wasm32 probe.",
    )
    ap.add_argument("--root", default=ROOT, help="Repository root (default: parent of scripts/).")
    args = ap.parse_args()
    return check_icon_treeshake(
        root=args.root, static_only=args.static_only, with_ui_probe=args.with_ui_probe
    )


if __name__ == "__main__":
    raise SystemExit(main())
