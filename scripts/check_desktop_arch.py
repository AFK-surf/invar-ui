#!/usr/bin/env python3
"""Architecture and design-language gate for invar-ui (zero tolerance, no waiver file).

Reuses `scripts/check_layers.py`'s comment/string stripper and its layer names (the direction of the layers itself is
`check_layers.py`'s). Every rule here is a fault the moment it appears:

  1. Dependencies: manifests (`pion.toml`) and `import`s point down only (`DEP_MANIFEST`, `DEP_IMPORT`), production
     and `*_test.pion` files said apart; a pure logic module imports no UI (`DEP_PURE_LOGIC`); the foundation atoms
     (`text.pion`, `base.pion`) read the core token files alone (`DEP_FOUNDATION_TOKEN`).
  2. Production/test isolation: no module-level mutable `Ref` / `Signal` (multiline bindings too) and no undocumented
     test hook in a production file (`TEST_ISO_GLOBAL_REF`, `TEST_ISO_HOOK`).
  3. One ladder per measure: no bare colour (`RAW_COLOR`: a `0x...L` past `desktop_tokens`, but the mask ink an atom
     draws a glyph's shape in), no bare corner (`RAW_RADIUS`), no bare spacing (`RAW_SPACING`), no local measure in
     `desktop_ui` (`UI_LOCAL_VALUE`), no weight as a number (`WEIGHT_LITERAL`), component tokens said by their ladder
     step (`TOKEN_LITERAL_SPACING`, `GLYPH_LADDER`, `RADIUS_LADDER`); a field told its size and its line through
     `field_size_of` / `field_line_of`, so it grows once with the size of words (`FIELD_TYPE_SCALED`), its weight the
     suite's running words' (`FIELD_WEIGHT`); what is measured by the size of words reads a subtree's with the system's
     (`WORDS_SCALE`: `type_scale()` alone); a control's height read as a step of the one control table, never by the
     ladder's own names, by measures written in place or, in the playground, as a mark's (`CONTROL_LADDER`), a row's
     through the suite's density (`ROW_FIXED`: any row's height held still by `Live::Is`); a shadow a step of the one
     shadow ladder, or one of the states that keep a token of their own (`SHADOW_LADDER`: a `Shadow` written in place).
  4. Glass in one place: only `desktop_ui/src/a_liquid_glass.pion` calls `View::glass` / `Glass::` (`GLASS_OUTSIDE_ATOM`),
     nothing imports Invar's `lg` or `glass` (`GLASS_PACKAGE`).
  5. Motion: the next step never waits for the one it leaves to be gone (`STEP_FADE_GAP`: a delay of `tray_out_ms`);
     every way set going goes through `go_way` / `go_way_from` / `put_way_at`, and what changes size, with what stands
     round it, through the reshape (`reshape_turns`), where its landing and the suite's feel are said (`WAY_BYPASS`).
  6. Curves drawn round, never in a fixed count of pieces (`POLYLINE_ARC`, `COARSE_CURVE_TOL`, `PEN_FIXED_TOL`,
     `FIXED_STEP_CURVE`), one line of words trimmed to cap and baseline (`NO_OPTICAL_INK`).
  7. Presses and pointers: a press shown reads `press_shown()` (`VISUAL_PRESSED`, `HELD_GATES_PRESS_SHOWN`), a hover's
     look shows under a finger too (`HOVER_WITHOUT_PRESS`) and is kept by no focus nobody sees (`HOVER_FOCUS_UNSEEN`:
     `focused()` or `focus_within()` asked beside the pointer), what a hover fades in takes presses only while it is seen
     (`HOVER_CLICK_THROUGH`: no transparent control that still catches the click), a hand pointer only on what presses
     (`CURSOR_ON_STATIC`); the focus goes into an overlay and back by `headless::overlay` alone, never handed over in an
     overlay's file (`OVERLAY_FOCUS`); the window's keymap is the app's: no component calls `View::keymap`, which
     replaces the whole of it (`WINDOW_KEYMAP`); what the pointer chooses is `on_pointer_moved`, never a reaction to
     `pointed()`, true too for what is scrolled under a pointer that stays still (`POINTER_STILL`); what takes a value
     leaves its name to the `Field` round it (`label?`, never a name by default) and is tried in one with every other:
     named, described, wrong and pressed with it (`FIELD_CONTROL`), and what may be off (`disabled~`) by its own say and by that of the form round it
     (`OFF_CONTROL`): each is in the list of the test that tries them all.
  8. Optical & multi-line alignment said once (`OPTICAL_LOCAL_FN`, `OPTICAL_LITERAL_DX`, `OPTICAL_DISC_MISSING`: a
     directional or asymmetric glyph alone in a disc or a square says its `optical=` decision, `OPTICAL_AUTO_STACKED`:
     an `Optical::Auto` glyph is never nudged by hand on top, `MULTILINE_MIDDLE_ALIGN`).
  9. Words: what is shown or said is given `() -> String`, data `() -> Array[T]`, and what a component says of its own is
     in `words.pion` in every language (`check_words.py`, held on mobile alike, each library with its own list of what
     follows nothing: `WORDS_FOLLOW`, `ARRAYS_FOLLOW`, `WORDS_NONE_ONCE`, `WORDS_TABLE`).

usage: python3 scripts/check_arch.py [--root DIR]
"""
import argparse
import os
import re
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_desktop_layers as cl
import check_words

TOKENS, UI, PAGES, AUDIT = "desktop_tokens", "desktop_ui", "desktop_pages", "desktop_audit"
UI_SRC, TOKENS_SRC, PAGES_SRC = cl.UI_SRC, cl.TOKENS_SRC, cl.PAGES_SRC

TOOL_PACKAGES = {"desktop_playground", "mobile_playground", "desktop_shots", "desktop_films", "desktop_bench"}

PROD_FORBIDDEN_DEPS = {
    TOKENS: {UI, PAGES, AUDIT} | TOOL_PACKAGES,
    UI: {PAGES, AUDIT} | TOOL_PACKAGES,
    PAGES: {AUDIT} | TOOL_PACKAGES,
    # (the audit reads screens through `ui::Tester`, never a component of ours: a gate that imports what it judges
    # grades its own homework)
    AUDIT: {UI, PAGES} | TOOL_PACKAGES,
}

TEST_FORBIDDEN_DEPS = {
    TOKENS: {UI, PAGES} | TOOL_PACKAGES,
    UI: {PAGES} | TOOL_PACKAGES,
    PAGES: TOOL_PACKAGES,
    AUDIT: {PAGES} | TOOL_PACKAGES,
}

PURE_LOGIC_FORBIDDEN_IMPORTS = {"view", "ui", "paint", "motion", "icons", "nav", "hostapi"}
PURE_LOGIC_NAME_RE = re.compile(r"^(?:calendar.*|.*_(?:edit|math|calc|core|logic|model))\.pion$")

FOUNDATION_FILES = ("text.pion", "base.pion")
# (the token files a foundation atom may read: the system's own values, never a component's)
CORE_TOKEN_FILES = {
    "theme.pion",
    "type.pion",
    "motion.pion",
    "platform.pion",
    "metrics.pion",
    "radius.pion",
    "shadow.pion",
    "spacing.pion",
    "material.pion",
    "scroll_edge.pion",
    "preset.pion",
    "icon_variant.pion",
    "face.pion",
    "optical.pion",
    "a_surface.pion",
    "a_pressable.pion",
    "elevation.pion",
    "controls.pion",
}

IMPORT_RE = cl.IMPORT_RE
TOP_DECL_RE = re.compile(
    r"^(?:pub\s+)?(fn|let|enum|struct|type)\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*\[[^\]]*\])?(?!\s*::)",
    re.S,
)
TOKEN_REF_RE = re.compile(r"\bdesktop_tokens::([A-Za-z_][A-Za-z0-9_]*)")
GLOBAL_MUT_RE = re.compile(r"\b(?:Ref\s*\[|ref_new\s*\(|signals::signal\s*\()")
TEST_HOOK_NAME_RE = re.compile(r"(?:_(?:test|probe|spy|mock|debug_count|measured)\b|^reset_.*_count\b)")


def parse_manifest_deps(toml_path):
    """Return `(prod_deps, dev_deps)` sets parsed from a `pion.toml` file."""
    prod = set()
    dev = set()
    if not os.path.exists(toml_path):
        return prod, dev
    section = None
    with open(toml_path, encoding="utf-8") as f:
        for raw in f:
            line = raw.split("#", 1)[0].strip()
            if not line:
                continue
            if line.startswith("[") and line.endswith("]"):
                section = line[1:-1].strip()
                continue
            if section in ("dependencies", "dev-dependencies") and "=" in line:
                dep = line.split("=", 1)[0].strip().strip('"')
                if dep:
                    (prod if section == "dependencies" else dev).add(dep)
    return prod, dev


def top_level_statements(stripped_text, include_bodies=False):
    """Yield `(start_line, statement_text)` for each top-level (brace-depth 0) statement.

    Accumulates multiline bindings (`let\\n  x : Ref[Int] =\\n  ref_new(0)`) and ignores `{...}` inside parameter lists
    (a default closure `on_laid~ = fn() { () }`). With `include_bodies=True` the body inside `{...}` is kept.
    """
    lines = stripped_text.splitlines()
    depth = 0
    paren_depth = 0
    buf = []
    start_line = 1
    top_starter = re.compile(r"^(?:pub\s+)?(?:fn|let|enum|struct|type|import|test)\b")

    def flush():
        nonlocal buf
        if buf:
            text = "\n".join(buf).strip()
            if text:
                yield start_line, text
            buf = []

    for lineno, line in enumerate(lines, 1):
        s = line.strip()
        if depth == 0 and paren_depth == 0:
            if not s or s.startswith("#"):
                continue
            if top_starter.match(s) and buf:
                yield from flush()
            if not buf:
                start_line = lineno
            buf.append(line)
        elif (include_bodies or paren_depth > 0) and buf:
            buf.append(line)
        for ch in line:
            if ch == "(":
                paren_depth += 1
            elif ch == ")":
                paren_depth = max(0, paren_depth - 1)
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth = max(0, depth - 1)
                if depth == 0 and paren_depth == 0 and buf:
                    yield from flush()
    if depth == 0 and paren_depth == 0:
        yield from flush()


def _line_at(text, i):
    return text[:i].count("\n") + 1


def _balanced_call(text, open_paren_idx):
    depth = 0
    for i in range(open_paren_idx, len(text)):
        ch = text[i]
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
            if depth == 0:
                return text[open_paren_idx : i + 1]
    return text[open_paren_idx:]


def _balanced_block(text, open_brace_idx):
    depth = 0
    for i in range(open_brace_idx, len(text)):
        ch = text[i]
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return text[open_brace_idx : i + 1]
    return text[open_brace_idx:]


CALL_NAME_RE = re.compile(r"([A-Za-z_][A-Za-z0-9_]*(?:::[A-Za-z_][A-Za-z0-9_]*)*)\s*$")


def _enclosing_calls(text, idx):
    """The calls still open at `idx`, innermost first, each `(name, open_paren_index)`."""
    out = []
    depth = 0
    for i in range(idx - 1, -1, -1):
        ch = text[i]
        if ch == ")":
            depth += 1
        elif ch == "(":
            if depth == 0:
                m = CALL_NAME_RE.search(text[max(0, i - 80) : i])
                out.append((m.group(1) if m else "", i))
            else:
                depth -= 1
    return out


def _visual_call(text, idx):
    """The outermost visual call (`way_on(`, `Live::By(`) `idx` stands in, as its text, or None."""
    found = None
    for name, at in _enclosing_calls(text, idx):
        if name.split("::")[-1] == "way_on" or name.endswith("Live::By"):
            found = _balanced_call(text, at)
    return found


def _library_sources(root, where=(UI_SRC, PAGES_SRC)):
    """`(name, rel, path)` of every source of the library a reader builds on: `desktop_ui` and `desktop_pages`. A rule that
    takes a `where` holds for an app's pages too: `check_arch.py` asks it of the apps `ui.py new` copies."""
    for rel_dir in where:
        yield from cl.sources(rel_dir, root=root)


# --- 1. Dependencies ---------------------------------------------------------------------------------------------
def check_package_deps(root):
    faults = []
    for pkg in (TOKENS, UI, PAGES, AUDIT):
        toml_path = os.path.join(root, "packages", pkg, "pion.toml")
        prod_deps, dev_deps = parse_manifest_deps(toml_path)
        for dep in sorted(prod_deps & PROD_FORBIDDEN_DEPS[pkg]):
            faults.append(f"[DEP_MANIFEST] packages/{pkg}/pion.toml: [dependencies] forbids {dep}")
        for dep in sorted(dev_deps & TEST_FORBIDDEN_DEPS[pkg]):
            faults.append(f"[DEP_MANIFEST] packages/{pkg}/pion.toml: [dev-dependencies] forbids {dep}")
        for name, rel, path in cl.sources(f"packages/{pkg}/src", root=root, include_tests=True):
            is_test = name.endswith("_test.pion")
            imports = IMPORT_RE.findall(cl.read_stripped(path, keep_strings=True))
            forbidden = TEST_FORBIDDEN_DEPS[pkg] if is_test else PROD_FORBIDDEN_DEPS[pkg]
            for imp in imports:
                if imp in forbidden:
                    faults.append(f"[DEP_IMPORT] {rel} ({'test' if is_test else 'prod'}): forbidden import \"{imp}\"")
            if not is_test and PURE_LOGIC_NAME_RE.match(name):
                for imp in imports:
                    if imp in PURE_LOGIC_FORBIDDEN_IMPORTS:
                        faults.append(f"[DEP_PURE_LOGIC] {rel}: pure logic module forbids import \"{imp}\"")
    return faults


def check_foundation_tokens(root):
    faults = []
    tok_defs = {}
    for name, _rel, path in cl.sources(TOKENS_SRC, root=root):
        for _ln, stmt in top_level_statements(cl.read_stripped(path)):
            if stmt.startswith("pub "):
                m = TOP_DECL_RE.match(stmt)
                if m:
                    tok_defs[m.group(2)] = name
    for fname in FOUNDATION_FILES:
        path = os.path.join(root, UI_SRC, fname)
        if not os.path.exists(path):
            continue
        for lineno, line in enumerate(cl.read_stripped(path).splitlines(), 1):
            for sym in TOKEN_REF_RE.findall(line):
                def_file = tok_defs.get(sym)
                if def_file and def_file not in CORE_TOKEN_FILES:
                    faults.append(
                        f"[DEP_FOUNDATION_TOKEN] {UI_SRC}/{fname}:{lineno}: foundation file reads component token "
                        f"desktop_tokens::{sym} (defined in {def_file})"
                    )
    return faults


# --- 2. Production/test isolation --------------------------------------------------------------------------------
def check_test_isolation(root):
    faults = []
    for pkg in (TOKENS, UI, PAGES):
        for _name, rel, path in cl.sources(f"packages/{pkg}/src", root=root):
            for lineno, stmt in top_level_statements(cl.read_stripped(path)):
                m = TOP_DECL_RE.match(stmt)
                if not m:
                    continue
                kind, sym = m.group(1), m.group(2)
                if kind == "let" and GLOBAL_MUT_RE.search(stmt):
                    faults.append(
                        f"[TEST_ISO_GLOBAL_REF] {rel}:{lineno}: production file declares module-level mutable ref/signal `{sym}`"
                    )
                if not stmt.startswith("pub ") and kind in ("fn", "let") and TEST_HOOK_NAME_RE.search(sym):
                    faults.append(f"[TEST_ISO_HOOK] {rel}:{lineno}: production file declares undocumented test hook `{sym}`")
    return faults


# --- 3. One ladder per measure ------------------------------------------------------------------------------------
RAW_COLOR_RE = re.compile(r"\b0x[0-9A-Fa-f]{6,8}L\b")
# (the opaque ink an atom draws a glyph's or a mark's shape in, tinted by the node that shows it: no colour of the
# look's)
MASK_INK = {"0x000000FFL", "0x000000ffL"}


def check_raw_colors(root, where=(UI_SRC, PAGES_SRC)):
    faults = []
    for name, rel, path in _library_sources(root, where):
        stripped = cl.read_stripped(path)
        for m in RAW_COLOR_RE.finditer(stripped):
            if cl.is_atom(name) and m.group(0) in MASK_INK:
                continue
            faults.append(
                f"[RAW_COLOR] {rel}:{_line_at(stripped, m.start())}: colour `{m.group(0)}` written in a component; "
                f"take it from `desktop_tokens::theme(v)` (a role) or name it in `desktop_tokens`"
            )
    return faults


RADIUS_CALL_RE = re.compile(r"\.(radius|corners|corners_circular)\s*\(|\b(?:radius|corner|corners)\s*[=~]\s*(?=-?[0-9])")
SPACING_CALL_RE = re.compile(r"\.(gap|gap_px|padding|padding_logical|pad|pad_all|pad_xy|margin|margin_logical)\s*\(")
JSX_RADIUS_ATTRS = {"radius", "corner", "corners"}
JSX_SPACING_ATTRS = {
    "gap",
    "gap_px",
    "line_gap",
    "padding",
    "padding_logical",
    "pad",
    "pad_x",
    "pad_y",
    "pad_all",
    "pad_xy",
    "margin",
    "margin_logical",
}
# (a number standing alone as the value said: `.gap(view::Live::Is(12.0))`, `.pad(8.0, 12.0)`, `pad={11.0}`; `0` is no measure)
BARE_NUMBER_RE = re.compile(r"(?:^|[(,=~{])\s*(-?[0-9]+(?:\.[0-9]+)?)\s*(?=[),}]|$)")


def _bare_numbers(call):
    return [n for n in BARE_NUMBER_RE.findall(call) if float(n) != 0.0]


def _unwrap_jsx_expr(val):
    s = val.strip()
    if s.startswith("{") and s.endswith("}"):
        return s[1:-1].strip()
    return s


def check_raw_measures(root, where=(UI_SRC, PAGES_SRC)):
    faults = []
    for name, rel, path in _library_sources(root, where):
        stripped = cl.read_stripped(path)
        seen_radius = set()
        seen_spacing = set()
        for m in RADIUS_CALL_RE.finditer(stripped):
            if m.group(1):
                arg = _balanced_call(stripped, m.end() - 1)
            else:
                arg = "=" + re.match(r"-?[0-9]+(?:\.[0-9]+)?", stripped[m.end():]).group(0)
            nums = _bare_numbers(arg)
            if nums:
                line = _line_at(stripped, m.start())
                seen_radius.add((line, m.start()))
                faults.append(
                    f"[RAW_RADIUS] {rel}:{line}: a corner written as `{nums[0]}`; take an `r_*` "
                    f"step, a `Radius` step or `concentric(outer, inset)`"
                )
        for m in SPACING_CALL_RE.finditer(stripped):
            nums = _bare_numbers(_balanced_call(stripped, m.end() - 1))
            if nums:
                line = _line_at(stripped, m.start())
                seen_spacing.add((line, m.start()))
                faults.append(
                    f"[RAW_SPACING] {rel}:{line}: `.{m.group(1)}(` written as `{nums[0]}`; take an "
                    f"`sp_*` step or a `Spacing` step"
                )
        for _tag, _ts, _te, attrs in cl.iter_jsx_tags(stripped):
            for attr_name, attr_val, attr_start in attrs:
                if attr_val is None:
                    continue
                inner = _unwrap_jsx_expr(attr_val)
                nums = _bare_numbers(inner)
                if not nums:
                    continue
                line = _line_at(stripped, attr_start)
                if attr_name in JSX_RADIUS_ATTRS and (line, attr_start) not in seen_radius:
                    seen_radius.add((line, attr_start))
                    faults.append(
                        f"[RAW_RADIUS] {rel}:{line}: JSX `{attr_name}` written as `{nums[0]}`; take an `r_*` "
                        f"step, a `Radius` step or `concentric(outer, inset)`"
                    )
                elif attr_name in JSX_SPACING_ATTRS and (line, attr_start) not in seen_spacing:
                    seen_spacing.add((line, attr_start))
                    faults.append(
                        f"[RAW_SPACING] {rel}:{line}: JSX `{attr_name}` written as `{nums[0]}`; take an "
                        f"`sp_*` step or a `Spacing` step"
                    )
    return faults


UI_LOCAL_VALUE_RE = re.compile(r"^(?:pub\s+)?let\s+([a-z_0-9]+)\s*:\s*Double\s*=\s*-?[0-9][0-9.]*\s*$", re.M)
UI_LOCAL_VALUE_OK = re.compile(r"(^|_)(pi|tau)$")
# (the icon set's own drawing grid)
UI_LOCAL_VALUE_FILES_OK = {"text.pion"}


def check_ui_local_values(root):
    faults = []
    for name, rel, path in cl.sources(UI_SRC, root=root):
        if name in UI_LOCAL_VALUE_FILES_OK:
            continue
        stripped = cl.read_stripped(path)
        for m in UI_LOCAL_VALUE_RE.finditer(stripped):
            if UI_LOCAL_VALUE_OK.search(m.group(1)):
                continue
            faults.append(
                f"[UI_LOCAL_VALUE] {rel}:{_line_at(stripped, m.start())}: `{m.group(1)}` is a measure written in "
                f"`desktop_ui`; put it in `desktop_tokens`"
            )
    return faults


WEIGHT_LITERAL_RE = re.compile(r"(?<![\w.])[4-7]00(?![\w.])")


def check_weight_literals(root, where=(UI_SRC, PAGES_SRC, TOKENS_SRC)):
    faults = []
    for rel_dir in where:
        for name, rel, path in cl.sources(rel_dir, root=root):
            if name == "type.pion":
                continue
            for lineno, line in enumerate(cl.read_stripped(path).split("\n"), 1):
                if "weight" not in line or "=>" in line:
                    continue
                if WEIGHT_LITERAL_RE.search(line):
                    faults.append(f"[WEIGHT_LITERAL] {rel}:{lineno}: a weight written as a number; use `desktop_tokens::w_*`")
    return faults


# A component's token file says a spacing, a glyph or a corner by its ladder step's name (`sp_*`, `g_*`, `r_*`) or
# works it out from them. What a mark draws inside itself (a chart's stroke, a tick) is no step of a ladder: it is
# named here, one by one.
CORE_LADDER_FILES = CORE_TOKEN_FILES | {"liquid_glass.pion", "skeleton.pion", "step_crossfade.pion"}
LADDER_GAP_RE = re.compile(r"gap|pad|inset|_x$|_y$|side|edge|between|above|below|_in$|top|drop|_under|_end$|_start$|room|_out$|_step")
LADDER_GAP_NOT_RE = re.compile(r"share|scale|ring_pad|_w$|height|sigma|ref_w|soft|rise|pull|hold|_ms$|speed|least|most|min|max|thumb$|tile$|_h$|_d$|repeat|quicken|drop_to")
LADDER_GLYPH_RE = re.compile(r"glyph|_icon$|icon$|_tick$")
LADDER_GLYPH_NOT_RE = re.compile(r"gap|pad|_w$|_d$|room")
LADDER_RADIUS_RE = re.compile(r"_r$|radius")
LADDER_RADIUS_NOT_RE = re.compile(r"dot_r|mark_dot")
TOKEN_LITERAL_RE = re.compile(r"^pub\s+let\s+([a-z_0-9]+)\s*:\s*Double\s*=\s*(-?[0-9]+(?:\.[0-9]+)?)\s*$", re.M)
MARK_TOKENS = {
    # a badge's words in its 16pt corner capsule
    "badge_corner_pad",
}


def check_token_ladders(root):
    faults = []
    for name, rel, path in cl.sources(TOKENS_SRC, root=root):
        if name in CORE_LADDER_FILES:
            continue
        stripped = cl.read_stripped(path)
        for m in TOKEN_LITERAL_RE.finditer(stripped):
            sym, value = m.group(1), m.group(2)
            if sym in MARK_TOKENS:
                continue
            kind = None
            if LADDER_GLYPH_RE.search(sym) and not LADDER_GLYPH_NOT_RE.search(sym):
                kind = "GLYPH_LADDER", "a `g_*` step"
            elif LADDER_RADIUS_RE.search(sym) and not LADDER_RADIUS_NOT_RE.search(sym):
                kind = "RADIUS_LADDER", "an `r_*` step or `concentric(...)`"
            elif LADDER_GAP_RE.search(sym) and not LADDER_GAP_NOT_RE.search(sym):
                kind = "TOKEN_LITERAL_SPACING", "an `sp_*` step or a measure worked out from the ladder"
            if kind:
                faults.append(f"[{kind[0]}] {rel}:{_line_at(stripped, m.start())}: `{sym}` written as `{value}`; say it as {kind[1]}")
    return faults


# --- 3b. One control table --------------------------------------------------------------------------------------------
CONTROL_TABLE = "controls.pion"
CONTROL_STEP_RE = re.compile(r"\bctl_[a-z0-9]+\b")
ROW_TOKEN_RE = re.compile(r"^(?:pub\s+)?let\s+([a-z_0-9]+)\s*:\s*Double\s*=\s*row_(?:xs|s|m|l|xl)\s*$", re.M)
ROW_STEP_RE = re.compile(r"^row_(?:xs|s|m|l|xl)$")
# (a row's height read where it is held still is read once: `Is(Some(th.row_h(...)))` is as fixed as the token itself)
ROW_SAID_RE = re.compile(r"\b(row_h|row_now)\s*\(")
# (measures of a control written in place; one step's with a pad or a height changed says `..` of it)
CONTROL_LITERAL_RE = re.compile(r"\bControlMetrics::(\{)")
PLAYGROUND_SRC = "packages/playground/src"
MARK_REF_RE = re.compile(r"\bdesktop_tokens::(mark_[0-9]+)\b")
MARK_AS_CONTROL = {"height", "min_height"}


def _call_names(src, at):
    """The bare names of the calls round `at`, the innermost first."""
    return [name.split("::")[-1].split(".")[-1] for name, _at in _enclosing_calls(src, at)]


def _control_literals(rel, stripped):
    return [
        f"[CONTROL_LADDER] {rel}:{_line_at(stripped, m.start())}: a control's measures written in place; they are a row of "
        f"`{CONTROL_TABLE}`'s table (`Theme::control`)"
        for m in CONTROL_LITERAL_RE.finditer(stripped)
        if ".." not in _balanced_block(stripped, m.start(1))
    ]


def check_control_table(root):
    """A control's height is a step of `controls.pion`'s table and a row's moves with the suite's density."""
    faults = []
    rows = set()
    for name, rel, path in cl.sources(TOKENS_SRC, root=root):
        stripped = cl.read_stripped(path)
        rows.update(ROW_TOKEN_RE.findall(stripped))
        if name == CONTROL_TABLE:
            continue
        for m in CONTROL_STEP_RE.finditer(stripped):
            faults.append(f"[CONTROL_LADDER] {rel}:{_line_at(stripped, m.start())}: `{m.group(0)}` read outside `{CONTROL_TABLE}`; say a `ControlStep`, a `row_*` or a `mark_*`")
        faults.extend(_control_literals(rel, stripped))
    for _name, rel, path in _library_sources(root):
        stripped = cl.read_stripped(path)
        for m in CONTROL_STEP_RE.finditer(stripped):
            faults.append(f"[CONTROL_LADDER] {rel}:{_line_at(stripped, m.start())}: `{m.group(0)}`; a control's height is `Theme::control(ControlStep)`'s")
        faults.extend(_control_literals(rel, stripped))
        for m in TOKEN_REF_RE.finditer(stripped):
            if m.group(1) not in rows and not ROW_STEP_RE.match(m.group(1)):
                continue
            if "Is" in _call_names(stripped, m.start()):
                faults.append(f"[ROW_FIXED] {rel}:{_line_at(stripped, m.start())}: `{m.group(1)}` held still; a row stands as tall as the suite's density says (`row_h`, `row_now`)")
        for m in ROW_SAID_RE.finditer(stripped):
            if "Is" in _call_names(stripped, m.start()):
                faults.append(f"[ROW_FIXED] {rel}:{_line_at(stripped, m.start())}: `{m.group(1)}(...)` held still; a row stands as tall as the suite's density says (`row_h`, `row_now`)")
    # (the playground lays out what a product would: a mark's size is a mark's, a square on a surface of its own (an icon's
    # well) or an avatar's, never how tall a control or a row stands)
    for _name, rel, path in cl.sources(PLAYGROUND_SRC, root=root):
        stripped = cl.read_stripped(path)
        faults.extend(_control_literals(rel, stripped))
        for m in MARK_REF_RE.finditer(stripped):
            calls = _call_names(stripped, m.start())
            if MARK_AS_CONTROL.intersection(calls[:4]) or ("fixed" in calls[:1] and "Surface" not in calls):
                faults.append(f"[CONTROL_LADDER] {rel}:{_line_at(stripped, m.start())}: `{m.group(1)}` as how tall a control or a row stands; say its step (`control_h`, `control_square`) or its row (`row_h`)")
    return faults


# --- 3b. One shadow ladder --------------------------------------------------------------------------------------------
SHADOW_TABLE = "shadow.pion"
# (off the ladder, by file: a shadow that is a state of one thing, who gives a node its shadow, a phone's page)
SHADOW_ALLOWED = {
    f"{TOKENS_SRC}/a_surface.pion": "shadow_switch",
    f"{TOKENS_SRC}/kbd.pion": "kbd_lip",
    f"{TOKENS_SRC}/buttons.pion": "shimmer_light",
    f"{TOKENS_SRC}/slider.pion": "slider_knob_shadow",
    f"{TOKENS_SRC}/liquid_glass.pion": "liquid_shadow liquid_lens_shadow",
    f"{UI_SRC}/base.pion": "lift",
    f"{UI_SRC}/a_liquid_glass.pion": "liquid_lens_over",
    f"{PLAYGROUND_SRC}/affect_overlays.pion": "hover_preview_layer",
}
# (a record that says a blur or a drop and nothing a `Shadow` has not, whether it names its type or not)
SHADOW_RECORD_RE = re.compile(r"(struct\s+\w+\s*|(?:\w+::)*\w+::)?(\{)(?=\s*(?:\.\.|(?:blur|dy|ink)\s*[:,]))")
SHADOW_PAINT_RE = re.compile(r"(?:\.|::)shadow(\()(?=\s*(?:\w+\s*,\s*)?(?:view::)?Live::)")
SHADOW_NUMBERS_RE = re.compile(r"\((?:(?:[^(),]|\([^()]*\))+,)?\s*-?\d[\d.]*\s*,")
NESTED_RE = re.compile(r"\{[^{}]*\}|\([^()]*\)|\[[^\[\]]*\]")
TOP_NAME_RE = re.compile(r"^(?:pub\s+)?(?:let|fn)\s+([A-Za-z0-9_:]+)", re.M)


def check_shadow_ladder(root):
    """A lift is a step of `shadow.pion`'s table or a named state's own token, given to a node by `lift` alone."""
    faults = []
    files = [*cl.sources(TOKENS_SRC, root=root), *_library_sources(root), *cl.sources(PLAYGROUND_SRC, root=root)]
    for name, rel, path in files:
        stripped = cl.read_stripped(path)
        found = []
        for m in SHADOW_RECORD_RE.finditer(stripped):
            body, n = _balanced_block(stripped, m.start(2))[1:-1], 1
            while n:
                body, n = NESTED_RE.subn("", body)
            fields = {f.split(":")[0].strip() for f in body.split(",") if ".." not in f} - {""}
            own = m.group(1) in (None, "Shadow::", "desktop_tokens::Shadow::")
            if own and fields <= {"blur", "dy", "ink"} and fields & {"blur", "dy"}:
                found.append((m.start(), "a shadow written in place"))
        for m in SHADOW_PAINT_RE.finditer(stripped):
            # (a page of the playground may draw the phone library's, never numbers of its own)
            if not rel.startswith(PLAYGROUND_SRC) or SHADOW_NUMBERS_RE.search(_balanced_call(stripped, m.start(1))):
                found.append((m.start(), "a node's shadow said past `lift`"))
        for at, what in found:
            top = [n.group(1) for n in TOP_NAME_RE.finditer(stripped, 0, at)][-1:]
            if name != SHADOW_TABLE and not set(top) & set(SHADOW_ALLOWED.get(rel, "").split()):
                faults.append(f"[SHADOW_LADDER] {rel}:{_line_at(stripped, at)}: {what}; it is a step of `{SHADOW_TABLE}`'s ladder (`Theme::shadow(ShadowStep)`) or `Shadow::none()`")
    return faults


# --- 4. Glass in one place ------------------------------------------------------------------------------------------
GLASS_ATOM = f"{UI_SRC}/a_liquid_glass.pion"
GLASS_CALL_RE = re.compile(r"\bGlass::|\.glass\s*\(|\bView::glass\b")
GLASS_IMPORT_RE = re.compile(r'^\s*import\s+"(lg|glass)"', re.M)


def check_glass(root):
    faults = []
    pkgs = os.path.join(root, "packages")
    if not os.path.isdir(pkgs):
        return faults
    for pkg in sorted(os.listdir(pkgs)):
        if pkg.startswith("mobile_"):
            continue
        for _name, rel, path in cl.sources(f"packages/{pkg}/src", root=root, include_tests=True):
            stripped = cl.read_stripped(path, keep_strings=True)
            for m in GLASS_IMPORT_RE.finditer(stripped):
                faults.append(f"[GLASS_PACKAGE] {rel}:{_line_at(stripped, m.start())}: imports Invar's \"{m.group(1)}\"; glass is drawn by `{GLASS_ATOM}` alone")
            if rel == GLASS_ATOM or rel.endswith("_test.pion"):
                continue
            code = cl.read_stripped(path)
            for m in GLASS_CALL_RE.finditer(code):
                faults.append(f"[GLASS_OUTSIDE_ATOM] {rel}:{_line_at(code, m.start())}: glass drawn outside `{GLASS_ATOM}`")
            for _tag, _ts, _te, attrs in cl.iter_jsx_tags(code):
                for attr_name, _attr_val, attr_start in attrs:
                    if attr_name == "glass":
                        faults.append(f"[GLASS_OUTSIDE_ATOM] {rel}:{_line_at(code, attr_start)}: JSX `glass` drawn outside `{GLASS_ATOM}`")
    return faults


# --- 5. Motion --------------------------------------------------------------------------------------------------------
STEP_FADE_GAP_RE = re.compile(r"\bdelay\s*=[^\n]*\btray_out_ms\b")


def check_step_fade_gaps(root):
    faults = []
    for _name, rel, path in cl.sources(UI_SRC, root=root):
        stripped = cl.read_stripped(path)
        for m in STEP_FADE_GAP_RE.finditer(stripped):
            faults.append(
                f"[STEP_FADE_GAP] {rel}:{_line_at(stripped, m.start())}: the next step fades in only once the one it leaves "
                f"is gone (`tray_out_ms` delay), an empty frame between them; use `step_crossfade`"
            )
    return faults


# (every way set going goes through the one place its landing and its feel are said: `go_way`, `go_way_from`,
# `put_way_at` in `desktop_tokens/src/motion.pion`; a `NodeWay::go` takes `(node, to, spec)`, three said in place, a
# `NodeWay::go_from` / `put_at` more: a method of two (a mark's, a page stack's) is another's own)
WAY_GO_RE = re.compile(r"\.(go|go_from|put_at)\s*\(")
WAY_HOME = os.path.join(TOKENS_SRC, "motion.pion")
# (`motion::moves_for` asks no feel: what changes size, and what stands round it, goes by the reshape, which does)
MOVES_FOR_RE = re.compile(r"\bmotion::moves_for\s*(?:\[[^\]]*\])?\s*\(")


def _positional_args(call):
    """How many arguments a call (its text from `(` to `)`) says in place, none named (`x=`, `x~`, `x?=`)."""
    inner = call[1:-1]
    depth = 0
    parts, cur = [], []
    for ch in inner:
        if ch in "([{":
            depth += 1
        elif ch in ")]}":
            depth -= 1
        if ch == "," and depth == 0:
            parts.append("".join(cur))
            cur = []
        else:
            cur.append(ch)
    if "".join(cur).strip():
        parts.append("".join(cur))
    return sum(1 for a in parts if not re.match(r"^\s*[A-Za-z_][A-Za-z0-9_]*\s*(=|~|\?=)", a) and a.strip())


def check_way_bypass(root, where=(UI_SRC, TOKENS_SRC, PAGES_SRC)):
    faults = []
    for src in where:
        for _name, rel, path in cl.sources(src, root=root):
            if rel == WAY_HOME:
                continue
            stripped = cl.read_stripped(path)
            for m in WAY_GO_RE.finditer(stripped):
                call = _balanced_call(stripped, m.end() - 1)
                least = 3 if m.group(1) == "go" else 4
                if _positional_args(call) >= least:
                    faults.append(
                        f"[WAY_BYPASS] {rel}:{_line_at(stripped, m.start())}: a way set going straight on `NodeWay::{m.group(1)}`; "
                        f"go through `desktop_tokens::go_way` / `go_way_from` / `put_way_at`, where its landing and the suite's "
                        f"motion feel are said"
                    )
            for m in MOVES_FOR_RE.finditer(stripped):
                faults.append(
                    f"[WAY_BYPASS] {rel}:{_line_at(stripped, m.start())}: `motion::moves_for` asks no feel; go through "
                    f"the reshape (`reshape_turns`)"
                )
    return faults


# (what makes a file an overlay's: the framework's overlay, or the layer over the window one stands in)
OVERLAY_RE = re.compile(r"\b(?:headless::overlay|base_overlay_modal|dialog_layer|dialog_host_layer|overlay_layer|menu_card|float_host)\s*\(")
FOCUS_BY_HAND_RE = re.compile(r"\.(ask_focus\s*\(|focused_now\s*\(|focus\s*\(\s*\))")


def check_overlay_focus(root):
    faults = cl.overlay_release_rows(root, UI_SRC, extra=(("MenuCard", "m_menu_card.pion"), ("SonnerHost", "sonner.pion")))
    for _name, rel, path in cl.sources(UI_SRC, root=root):
        stripped = cl.read_stripped(path)
        if not OVERLAY_RE.search(stripped):
            continue
        for m in FOCUS_BY_HAND_RE.finditer(stripped):
            call = m.group(1).split("(")[0].strip()
            faults.append(
                f"[OVERLAY_FOCUS] {rel}:{_line_at(stripped, m.start())}: `.{call}(` in an overlay's file; `headless::overlay` hands "
                f"the focus in and back on every opening (`auto_focus`, `return_focus`); where it is to go is said with "
                f"`focus_opens` / `focus_opens_first`, whom it goes back to with `focus_returns(...).opened_by(...)`"
            )
    return faults


WINDOW_KEYMAP_RE = re.compile(r"\.keymap\s*\(")


def check_window_keymap(root):
    """A window has one keymap and `View::keymap` replaces the whole of it: it is the app's to say."""
    faults = []
    for _name, rel, path in _library_sources(root):
        stripped = cl.read_stripped(path)
        for m in WINDOW_KEYMAP_RE.finditer(stripped):
            faults.append(
                f"[WINDOW_KEYMAP] {rel}:{_line_at(stripped, m.start())}: `.keymap(` replaces the app's own keys; a control's keys are "
                f"`on_focused_key`, an overlay's Escape `on_key_first` on its own node while it shows"
            )
    return faults


COMPONENT_RE = re.compile(r"^pub fn ([A-Z]\w*)\s*(\()", re.M)
IN_A_VIEW_RE = re.compile(r"\(\s*\w+\s*:\s*view::View\b")
MAY_BE_NAMED_RE = re.compile(r"\blabel\?\s*:")
TAKES_VALUE_RE = re.compile(r"\b(?:on_change|on_select|on_files|field)~\s*:")
# A value's control with a name of its own by default: the field round it would not name it.
NAMES_ITSELF_RE = re.compile(r"\blabel~\s*:\s*\(\)\s*->\s*String\s*=")
CHANGES_VALUE_RE = re.compile(r"\bon_change~\s*:")
# What is several controls, each named by itself.
NAMES_ITSELF = {"AmountPair", "PollComposer", "ScheduleSend"}
MAY_BE_OFF_RE = re.compile(r"\bdisabled~\s*:")
# What says `disabled` and is no control of its own, by name.
OFF_NO_CONTROL = {
    "Field",  # what holds controls: every one of them is tried in a field and in a form that are off
    "FieldFrame",  # a box, no press of its own
    "Form",
    "ImageWell",  # what it does it asks the system for: `image_well_test.pion`
    "Tooltip",  # whether its tip shows
}


def _tried(root, name, listed):
    """The components called in the test file `name` in the functions `listed` finds, and those a row of it is named by (one
    whose call another file's helper writes out): its list of what it tries."""
    path = os.path.join(root, UI_SRC, name)
    if not os.path.exists(path):
        return set()
    called = {c for f in re.finditer(rf"^fn {listed}\b.*?^}}", cl.read_stripped(path), re.M | re.S) for c in re.findall(r"\b([A-Z]\w*)\(", f.group(0))}
    with open(path, encoding="utf-8") as f:
        return called | set(re.findall(r'_row\("([A-Z]\w*)", fn\(', f.read()))


def check_control_tried(root):
    """A control that may be named by the `Field` round it, or be off, is in the list of the test that holds every one to it."""
    named, off = _tried(root, "field_test.pion", "field_test_controls"), _tried(root, "turned_off_test.pion", r"turned_off_\w+")
    faults = []
    for _name, rel, path in cl.sources(UI_SRC, root=root):
        stripped = cl.read_stripped(path)
        for m in COMPONENT_RE.finditer(stripped):
            name, said = m.group(1), _balanced_call(stripped, m.start(2))
            if not IN_A_VIEW_RE.match(said):
                continue
            at = f"{rel}:{_line_at(stripped, m.start())}: `{name}`"
            if NAMES_ITSELF_RE.search(said) and CHANGES_VALUE_RE.search(said) and name not in NAMES_ITSELF:
                faults.append(
                    f"[FIELD_CONTROL] {at} has a name of its own where its caller says none, so the `Field` round it does not name it; "
                    f"say `label? : () -> String` and `field_name_of(parent, label, otherwise=…)`"
                )
            if MAY_BE_NAMED_RE.search(said) and TAKES_VALUE_RE.search(said) and name not in named:
                faults.append(
                    f"[FIELD_CONTROL] {at} may be given no `label` and is tried in no `Field`; put it in `field_test_controls` "
                    f"(`field_test.pion`), which asks that the field names it (`field_name_of`) and has it (`field_control`)"
                )
            if MAY_BE_OFF_RE.search(said) and name not in off and name not in OFF_NO_CONTROL:
                faults.append(
                    f"[OFF_CONTROL] {at} may be off and is never tried so; put it in a list of `turned_off_test.pion`, which asks that "
                    f"it goes by `pressable_off(parent, disabled)`: off by its own say and by that of what holds it"
                )
    return faults


REACTS_RE = re.compile(r"\breacts\s*(\()")
REACTS_POINTED_RE = re.compile(r"\(\s*fn\s*\(\s*\)\s*\{[^{}]*(?:\bpointed\s*\(\s*\)|\bpressable_hovered\s*\()")
# (what only lets go as the pointer leaves: `fn(over) { if !over ...`)
REACTS_LEAVING_RE = re.compile(r"fn\s*\(\s*(\w+)[^)]*\)\s*(?:->\s*Unit\s*)?\{\s*if\s*!\s*\1\b")
# What a hover alone lights or tells, choosing nothing, by file.
POINTER_STILL_LIT = {
    "a_pressable.pion",  # the hover's own wash
    "ai_answer.pion",  # a source lit with its words
    "m_label_value.pion",  # whether the words are cut, for their tip
    "sidebar_row.pion",  # `on_hover`: the app is told
}


def check_pointer_still(root, where=(UI_SRC, PAGES_SRC)):
    """`pointed()` turns true as a row is scrolled under a pointer that stays still: nothing is chosen by it."""
    faults = []
    for name, rel, path in _library_sources(root, where):
        if name in POINTER_STILL_LIT:
            continue
        stripped = cl.read_stripped(path)
        for m in REACTS_RE.finditer(stripped):
            call = _balanced_call(stripped, m.start(1))
            if REACTS_POINTED_RE.match(call) and not REACTS_LEAVING_RE.search(call):
                faults.append(
                    f"[POINTER_STILL] {rel}:{_line_at(stripped, m.start())}: a reaction to `pointed()` runs too as the layout puts the "
                    f"thing under a pointer that stays still; what the pointer chooses is `on_pointer_moved` (a look alone: "
                    f"`POINTER_STILL_LIT`)"
                )
    return faults


# Where a side is said as the left or the right by hand though the two differ, by file.
LOGICAL_SIDES_SCREEN = {
    "a_control.pion",  # the rings' layer: a part's ring drawn where the part is measured on the screen
    "a_figure_roll.pion",  # inside a figure, which reads left to right (`reads_ltr`)
    "a_outgoing_flight.pion",  # a flight between two places measured on the screen
    "a_steady_words.pion",  # inside a line of marks, which reads left to right
    "chart.pion",  # inside a plot, which reads left to right
    "m_words_turn.pion",  # what leaves, where it was measured
    "photo_loupe.pion",  # the photo under the pointer
    "video_float.pion",  # where a hand put the small picture in its window
}
LOGICAL_SIDES_RE = re.compile(r"\.\s*(margin|padding|over_at|over)\s*(\()")


def _split_top(text):
    """`text` cut at the commas that stand in no bracket of it."""
    parts, depth, at = [], 0, 0
    for i, ch in enumerate(text):
        if ch in "([{":
            depth += 1
        elif ch in ")]}":
            depth -= 1
        elif ch == "," and depth == 0:
            parts.append(text[at:i].strip())
            at = i + 1
    parts.append(text[at:].strip())
    return [p for p in parts if p]


def check_logical_sides(root, where=(UI_SRC, PAGES_SRC)):
    """Sides that differ left and right are a start and an end: said as those, the direction turns them."""
    faults = []
    for name, rel, path in _library_sources(root, where):
        if name in LOGICAL_SIDES_SCREEN:
            continue
        stripped = cl.read_stripped(path)
        for m in LOGICAL_SIDES_RE.finditer(stripped):
            call = _balanced_call(stripped, m.start(2))
            for at in re.finditer(r"(?<![\w\])])\(", call[1:]):
                sides = _split_top(_balanced_call(call, at.start() + 1)[1:-1])
                if len(sides) == 4 and sides[0] != sides[2]:
                    faults.append(
                        f"[LOGICAL_SIDES] {rel}:{_line_at(stripped, m.start())}: `{m.group(1)}` says a left and a right that differ; say "
                        f"its start and its end (`{'over' if m.group(1) == 'over_at' else m.group(1)}_logical`: top, end, bottom, start), "
                        f"or, measured on the screen, `LOGICAL_SIDES_SCREEN` with why"
                    )
                    break
    return faults


ONE_DIRECTION_RE = re.compile(r"\b(dir_is_rtl|dir_now|dirs?_said|runs_rtl|direction_of)\s*\(")
# Where the direction itself may be asked, and why: everything else says how far along the reading a thing goes.
ONE_DIRECTION_FILES = {
    "direction.pion": "the one place it is asked, and what is worked out from it",
    "text.pion": "`Glyph`: a glyph that points along the reading is turned round there, once",
    "base.pion": "`overlay_look`: an overlay reads as what opened it does",
    "a_tree_guide.pion": "a disclosure triangle points along the reading, as a chevron `Glyph` does",
    "a_shape.pion": "a bubble's outline is drawn point by point, its tail at one end",
    "a_control.pion": "a joined group's rings are placed again as its parts change places and none its size",
}


def check_one_direction(root, where=(UI_SRC, PAGES_SRC)):
    """Which way a page reads is asked in a few places alone; a component says how far along the reading it goes."""
    faults = []
    for name, rel, path in _library_sources(root, where):
        if name == "direction.pion":
            continue
        stripped = cl.read_stripped(path)
        for m in ONE_DIRECTION_RE.finditer(stripped):
            raw = m.group(1) in ("dir_is_rtl", "dir_now")
            if name in ONE_DIRECTION_FILES and not raw:
                continue
            faults.append(
                f"[ONE_DIRECTION] {rel}:{_line_at(stripped, m.start())}: `{m.group(1)}` asks which way it reads; "
                + (
                    "ask `runs_rtl`, which follows nothing where nobody said a direction"
                    if name in ONE_DIRECTION_FILES
                    else "say it along the reading (`slid_along`, `span_from_start`, `along_reading`, `start_side`, `direction_step`, `*_logical`, `reads_ltr`)"
                )
            )
    return faults


FIELD_CALL_RE = re.compile(r"\bui::field\s*(\()")
FIELD_TYPE_ARGS = (("size_by", "field_size_of"), ("line_by", "field_line_of"))
# (the system's size of words alone, a subtree's own unread: what is measured by it stands still as `WordSize` turns)
SYSTEM_SCALE_RE = re.compile(r"\btype_scale\b")


def _field_told(call, arg, told):
    """Whether a field's `arg` is followed by `desktop_tokens::told`."""
    said = re.search(r"\b" + arg + r"\s*=\s*fn\s*\(\s*\)\s*(\{)", call)
    return bool(said) and f"desktop_tokens::{told}(" in _balanced_block(call, said.start(1))


def check_field_type(root):
    """A field reads the host's size of words itself: told what a `Label` is drawn at, its words grow twice."""
    faults = []
    for _name, rel, path in _library_sources(root):
        stripped = cl.read_stripped(path)
        for lineno, line in enumerate(stripped.split("\n"), 1):
            if SYSTEM_SCALE_RE.search(line) and "type_scale_here" not in line:
                faults.append(
                    f"[WORDS_SCALE] {rel}:{lineno}: `type_scale()` alone is the system's size of words, never a subtree's "
                    f"(`WordSize`); say `type_scale_of(v)`, `style_size_of(v, style)` or `style_line_of(v, style)`"
                )
        for m in FIELD_CALL_RE.finditer(stripped):
            call = _balanced_call(stripped, m.start(1))
            for arg, told in FIELD_TYPE_ARGS:
                if not _field_told(call, arg, told):
                    faults.append(
                        f"[FIELD_TYPE_SCALED] {rel}:{_line_at(stripped, m.start())}: `ui::field(...)` not told its `{arg}` by "
                        f"`desktop_tokens::{told}`; it grows its words by the size of words itself, so any other size grows twice"
                    )
            if not _field_told(call, "weight_by", "field_weight_of"):
                faults.append(
                    f"[FIELD_WEIGHT] {rel}:{_line_at(stripped, m.start())}: `ui::field(...)` not told its weight; say "
                    f"`weight_by=fn() {{ desktop_tokens::field_weight_of(v) }}`, the suite's running words'"
                )
    return faults


# --- 6/7. Curves, presses, pointers ------------------------------------------------------------------------------------
CURVE_HELPER_FILE = "a_curve.pion"
# (what may lay a curve in a fixed count of pieces, and why: the eye morph lays its outlines point to point on one
# another, so their counts are its own, each dense enough at 4x)
FIXED_STEP_ALLOW = {"a_icon_morph.pion"}
POLYLINE_ARC_RE = re.compile(r"\bpaint::line\s*\(")
ARC_CALL_RE = re.compile(r"\bpaint::arc\s*\(")
TOL_CALL_RE = re.compile(r"\b(?:ring_piece|polar_arc|paint::circle|paint::arc)\s*\(")
TOL_LITERAL_RE = re.compile(r"\btol\s*[=~:]\s*(?:Double\s*=\s*)?-?[0-9]")
PEN_RE = re.compile(r"\bPen::new\s*\(")
FOR_RE = re.compile(r"\bfor\b[^{\n]*\{")
TRIG_RE = re.compile(r"\.(?:cos|sin)\s*\(\s*\)|\bdmath::(?:cos|sin)\s*\(")
BEZIER_RE = re.compile(r"\bu\s*\*\s*u\s*\*|\(1\.0\s*-\s*t\)\s*\*\s*\(1\.0\s*-\s*t\)")
OPTICAL_INK_RE = re.compile(r"\bwords_optical_ink\s*\(")
PRESSED_RE = re.compile(r"\.pressed\s*\(\s*\)")
HOVERED_RE = re.compile(r"\.(?:hovered|pointed|pointed_in|pointer_within)\s*\(\s*\)")
# (the pointer asked for, and the keyboard's focus asked for whether or not it is seen)
POINTER_ASKED_RE = re.compile(r"\.(?:hovered|pointed|pointed_in|pointer_within)\s*\(\s*\)|\bpressable_(?:hovered|lit)\s*\(")
FOCUS_RAW_RE = re.compile(r"\.(?:focused|focus_within|has_focus_within)\s*\(\s*\)")
CLOSURE_RE = re.compile(r"\bfn\s*\(")
# (what lifts a thing under the pointer on its own, `also` while what is said here is true)
LIFT_CALL_RE = re.compile(r"\b(?:pressable_lift|ink_lift)\s*\(")
ALSO_RE = re.compile(r"\balso\s*=\s*(?=fn\b)")
HELD_RE = re.compile(r"\bwindow_held\s*\(\s*\)")
FADE_CALL_RE = re.compile(r"\.(alpha|alpha_is|group_alpha|group_alpha_is)\s*\(")
GATE_CALL_RE = re.compile(r"\.(presses|show|shows|shown_is|shown_by|takes|in_use)\s*\(")
CURSOR_CALL_RE = re.compile(r"\.cursor\s*\(")
HAND_WORD_RE = re.compile(r"\bHand\b")
PRESS_SOURCE_RE = re.compile(
    r"\.(presses|on_press|on_tap|on_click|gesture|on_down|says)\s*\(|\b(?:on_press|on_tap|on_click|on_drag|on_scrub)\s*=|\bheadless::(?:button|link|menu_item|tab|switch|checkbox)\b|\bPressable\s*\(|\bpressable\w*\s*\("
)


def _said_apart(text):
    """`{start: what is asked there}` of each closure and each JSX attribute's expression in `text`, `start` its open
    brace: what one held in it asks is that one's own, blanked out of it."""
    spans = []
    for m in CLOSURE_RE.finditer(text):
        i = m.end() - 1 + len(_balanced_call(text, m.end() - 1))
        # (past what it returns, a pair's parentheses too, to its body)
        ret = re.compile(r"\s*(?:->[^{;=]*)?\{").match(text, i)
        if ret:
            spans.append((ret.end() - 1, ret.end() - 1 + len(_balanced_block(text, ret.end() - 1))))
    for _tag, _ts, _te, attrs in cl.iter_jsx_tags(text):
        for _name, val, start in attrs:
            if val is not None and val.startswith("{"):
                at = text.index(val, start)
                spans.append((at, at + len(val)))
    out = {}
    held = []
    for a, b in sorted(set(spans), key=lambda s: (s[0], -s[1])):
        while held and held[-1][1] <= a:
            held.pop()
        if held:
            top = held[-1][0]
            own = out[top]
            out[top] = own[: a - top] + " " * (b - a) + own[b - top :]
        out[a] = text[a:b]
        held.append((a, b))
    return out


def check_curves_and_presses(root, where=(UI_SRC, PAGES_SRC)):
    faults = []
    for name, rel, path in _library_sources(root, where):
        stripped = cl.read_stripped(path)

        def at(i):
            return _line_at(stripped, i)

        if rel.startswith(UI_SRC):
            for m in POLYLINE_ARC_RE.finditer(stripped):
                if ARC_CALL_RE.search(_balanced_call(stripped, m.end() - 1)):
                    faults.append(
                        f"[POLYLINE_ARC] {rel}:{at(m.start())}: an arc stroked through its points (`paint::line(paint::arc(...))`) "
                        f"shows its pieces; draw it with `paint::arc_line(...)`"
                    )
            for m in TOL_CALL_RE.finditer(stripped):
                call = _balanced_call(stripped, m.end() - 1)
                if name == CURVE_HELPER_FILE and "tol~" in call:
                    continue
                if "curve_tol" not in call and not re.search(r"\btol~", call):
                    faults.append(
                        f"[COARSE_CURVE_TOL] {rel}:{at(m.start())}: `{m.group(0).rstrip('( ')}(` cut into pieces by a default "
                        f"tolerance; pass `tol=paint::curve_tol(v.pixel_scale())`"
                    )
            for m in TOL_LITERAL_RE.finditer(stripped):
                faults.append(f"[COARSE_CURVE_TOL] {rel}:{at(m.start())}: a curve's tolerance written as a number; take it from `paint::curve_tol(v.pixel_scale())`")
            for m in PEN_RE.finditer(stripped):
                faults.append(
                    f"[PEN_FIXED_TOL] {rel}:{at(m.start())}: `paint::Pen` cuts its curves at a fixed tolerance whatever the "
                    f"screen; use a node's `radius`, `paint::arc_line` or `a_curve.pion`"
                )
            if name != CURVE_HELPER_FILE and name not in FIXED_STEP_ALLOW:
                seen = set()
                for m in FOR_RE.finditer(stripped):
                    body = _balanced_block(stripped, m.end() - 1)
                    if TRIG_RE.search(body) or BEZIER_RE.search(body):
                        line = at(m.start())
                        if line not in seen:
                            seen.add(line)
                            faults.append(
                                f"[FIXED_STEP_CURVE] {rel}:{line}: a curve walked in a fixed count of pieces shows its corners "
                                f"on a larger glyph or a denser screen; use `paint::arc_line`, `tol=` or `a_curve.pion`"
                            )
        for m in OPTICAL_INK_RE.finditer(stripped):
            faults.append(f"[NO_OPTICAL_INK] {rel}:{at(m.start())}: `words_optical_ink(` trims to a glyph's antialiased ink; use `words_trim(view::Live::Is(true))`")
        for m in PRESSED_RE.finditer(stripped):
            if _visual_call(stripped, m.start()) is not None:
                faults.append(f"[VISUAL_PRESSED] {rel}:{at(m.start())}: a press shown reads `.press_shown()`, not `.pressed()`")
        for m in HOVERED_RE.finditer(stripped):
            call = _visual_call(stripped, m.start())
            if call is not None and not re.search(r"\.(?:press_shown|pressed|focus_shown)\s*\(|\bfocus_seen_in\s*\(", call):
                faults.append(
                    f"[HOVER_WITHOUT_PRESS] {rel}:{at(m.start())}: a look only a pointer's hover reaches; show it under a "
                    f"finger and to the keyboard too (`press_shown()`, `focus_shown()`, `focus_seen_in(v)`)"
                )
        # (asked beside the pointer, a focus nobody sees, as a closed menu gives it back, keeps what the pointer brought in)
        said = _said_apart(stripped)
        lifted = set()
        for m in LIFT_CALL_RE.finditer(stripped):
            call = _balanced_call(stripped, m.end() - 1)
            for a in ALSO_RE.finditer(call):
                lifted.add(stripped.index("{", m.end() - 1 + a.end()))
        for start, body in said.items():
            f = FOCUS_RAW_RE.search(body)
            if f and (start in lifted or POINTER_ASKED_RE.search(body)):
                faults.append(
                    f"[HOVER_FOCUS_UNSEEN] {rel}:{at(start + f.start())}: `{f.group(0)}` beside the pointer is true too of a "
                    f"focus nobody sees, so what the pointer brought in stays as it goes; ask `focus_seen_in(v)` (or "
                    f"`v.focus_shown()` of the thing alone)"
                )
        for m in HELD_RE.finditer(stripped):
            call = _visual_call(stripped, m.start())
            if call is not None and re.search(r"\.press_shown\s*\(", call):
                faults.append(f"[HELD_GATES_PRESS_SHOWN] {rel}:{at(m.start())}: `window_held()` gating `press_shown()` swallows a quick tap's pulse")
        # (a control a hover fades in: while it is not seen it must not take the press either)
        for start, stmt in top_level_statements(stripped, include_bodies=True):
            gated = [
                _balanced_call(stmt, g.end() - 1)
                for g in GATE_CALL_RE.finditer(stmt)
            ]
            gated_by_hover = any(HOVERED_RE.search(g) for g in gated)
            for f in FADE_CALL_RE.finditer(stmt):
                if HOVERED_RE.search(_balanced_call(stmt, f.end() - 1)) and not gated_by_hover:
                    faults.append(
                        f"[HOVER_CLICK_THROUGH] {rel}:{start + stmt[: f.start()].count(chr(10))}: `.{f.group(1)}(` fades a "
                        f"control in on hover but nothing takes its press away while it is unseen; gate `.presses(` / "
                        f"`.show(` by the same `hovered()` (and show it to a finger and the keyboard)"
                    )
            for c in CURSOR_CALL_RE.finditer(stmt):
                if HAND_WORD_RE.search(_balanced_call(stmt, c.end() - 1)) and not PRESS_SOURCE_RE.search(stmt):
                    faults.append(
                        f"[CURSOR_ON_STATIC] {rel}:{start + stmt[: c.start()].count(chr(10))}: a hand pointer on what takes no "
                        f"press; only a control that presses shows `Cursor::Hand`"
                    )
            for _tag, _ts, _te, attrs in cl.iter_jsx_tags(stmt):
                jsx_gated_hover = any(
                    a in ("shown", "shown_by", "presses") and v is not None and HOVERED_RE.search(v)
                    for a, v, _ in attrs
                )
                for attr_name, attr_val, attr_start in attrs:
                    if attr_val is None:
                        continue
                    if attr_name in ("alpha", "group_alpha") and HOVERED_RE.search(attr_val) and not gated_by_hover and not jsx_gated_hover:
                        faults.append(
                            f"[HOVER_CLICK_THROUGH] {rel}:{start + stmt[:attr_start].count(chr(10))}: JSX `{attr_name}` fades a "
                            f"control in on hover without gating `shown`/`shown_by`/`presses` by the same hover state"
                        )
                    if attr_name == "cursor" and HAND_WORD_RE.search(attr_val) and not PRESS_SOURCE_RE.search(stmt):
                        faults.append(
                            f"[CURSOR_ON_STATIC] {rel}:{start + stmt[:attr_start].count(chr(10))}: a JSX hand pointer on what takes no "
                            f"press; only a control that presses shows `Cursor::Hand`"
                        )
    return faults


# --- 8. Optical & multi-line alignment --------------------------------------------------------------------------------
OPTICAL_LOCAL_FN_RE = re.compile(r"^\s*(?:pub\s+)?fn\s+optical_(?:dx|dy|offset)\b", re.M)
GLYPH_CALL_RE = re.compile(r"\bGlyph\s*\(")
GLYPH_LITERAL_DXY_RE = re.compile(r"\b(?:dx|dy)\s*=\s*-?[0-9]+(?:\.[0-9]+)?\b")
DISC_HELPER_RE = re.compile(r"\b(?:dark_disc|ink_disc|round_disc)\s*\(")
SQUARE_DISC_BLOCK_RE = re.compile(r"\bfn\s*\(\s*([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*view::View)?\s*\)\s*(?:->\s*Unit\s*)?\{")
FIXED_SQUARE_RE = re.compile(r"\.fixed\s*\(\s*([A-Za-z0-9_:.()]+)\s*,\s*\1\s*\)")
ROW_MIDDLE_RE = re.compile(r"\.row\s*\(\s*view::Live::Is\s*\(\s*true\s*\)\s*\)")
ALONG_MIDDLE_RE = re.compile(r"\.lines_up\s*\(\s*view::Live::Is\s*\(\s*Some\s*\(\s*view::Along::Middle\s*\)\s*\)\s*\)")
# Glyphs whose geometric middle is not where they read centred: alone in a disc or a square, each says its decision
# (`optical=.Auto`, `.Off` or `.Measured(...)`); a symmetric glyph (`plus`, `close`, `search`, `check`) needs none.
ASYMMETRIC_GLYPHS_RE = re.compile(
    r"^(?:play(?:-filled)?|chevron-[a-z-]+|arrow-(?:left|right|up|down|up-right|up-left|down-right|down-left)(?:-circle)?|send|delete-left(?:-filled)?|reply"
    r"|log-in|log-out|alert-triangle(?:-filled)?|volume(?:-[a-z0-9]+)?|skip-(?:back|forward)(?:-filled)?)$"
)
# (the name said `name="…"` / `name=invar_icons::…()`, or as the second positional argument)
GLYPH_NAME_LITERAL_RE = re.compile(r'(?:\bname\s*=\s*|\A\(\s*[^,()"]+,\s*)(?:"([^"]*)"|invar_icons::([a-z0-9_]+)\s*\(\s*\))')
OPTICAL_SAID_RE = re.compile(r"\boptical\s*=")
OPTICAL_AUTO_RE = re.compile(r"\boptical\s*=\s*(?:desktop_tokens::Optical::|Optical::|\.)Auto\b")
GLYPH_DXY_ARG_RE = re.compile(r"\b(?:dx|dy)\s*=")
CHAINED_NUDGE_RE = re.compile(r"\A\s*\.(?:margin|drawn_off|offset)\s*\(")
LEAD_MARK_RE = re.compile(r"\b(?:Glyph|Spinner|check_box|radio_mark)\s*\(")
MULTILINE_TEXT_RE = re.compile(r"\b(?:lines\s*=\s*Lines::(?:Wrap|Max\s*\()|wrap\s*=\s*true)\b")


def _glyph_said(call):
    """Whether a `Glyph(...)` call needs no `optical=` said: one that says it, one turned (its middle the turn's), or
    one of a symmetric or unknown-at-compile-time name (a component's own `name` parameter is said where it calls)."""
    if OPTICAL_SAID_RE.search(call) or re.search(r"\bturn\s*=", call):
        return True
    m = GLYPH_NAME_LITERAL_RE.search(call)
    if not m:
        return True
    name = m.group(1) if m.group(1) is not None else m.group(2).removeprefix("icon_").replace("_", "-")
    return not ASYMMETRIC_GLYPHS_RE.match(name)


def check_optical_governance(root):
    faults = []
    for name, rel, path in cl.sources(UI_SRC, root=root):
        if name == "text.pion":
            continue
        with open(path, encoding="utf-8") as f:
            raw = f.read()
        stripped = cl.strip_pion_source(raw, keep_strings=True)
        for m in OPTICAL_LOCAL_FN_RE.finditer(stripped):
            faults.append(f"[OPTICAL_LOCAL_FN] {rel}:{_line_at(stripped, m.start())}: local optical helper outside `text.pion`; use `Glyph(..., optical=.Auto)`")
        for m in GLYPH_CALL_RE.finditer(stripped):
            call = _balanced_call(stripped, m.end() - 1)
            if "parent : view::View" in call:
                continue
            if GLYPH_LITERAL_DXY_RE.search(call):
                faults.append(f"[OPTICAL_LITERAL_DX] {rel}:{_line_at(stripped, m.start())}: literal `dx`/`dy` in `Glyph(...)`; say `optical=.Auto` or `optical=.Measured(...)` (shares in `desktop_tokens/src/optical.pion`)")
            if OPTICAL_AUTO_RE.search(call):
                after = stripped[m.end() - 1 + len(call):]
                if GLYPH_DXY_ARG_RE.search(call) or CHAINED_NUDGE_RE.match(after):
                    faults.append(
                        f"[OPTICAL_AUTO_STACKED] {rel}:{_line_at(stripped, m.start())}: an `Optical::Auto` glyph nudged by hand on top "
                        f"(`dx`/`dy`, `.margin`, `.drawn_off`); one decision: `Auto`, or `Measured(dx, dy)` alone"
                    )
        raw_lines = raw.splitlines()
        seen_disc = set()
        for start_line, stmt in top_level_statements(stripped, include_bodies=True):
            if DISC_HELPER_RE.search(stmt):
                for m in GLYPH_CALL_RE.finditer(stmt):
                    call = _balanced_call(stmt, m.end() - 1)
                    if _glyph_said(call):
                        continue
                    lineno = start_line + stmt[: m.start()].count("\n")
                    if 0 < lineno <= len(raw_lines) and "optical-exempt" in raw_lines[lineno - 1]:
                        continue
                    seen_disc.add(lineno)
                    faults.append(f"[OPTICAL_DISC_MISSING] {rel}:{lineno}: an asymmetric `Glyph(...)` inside a round disc says no `optical=` (`.Auto`, `.Off` or `.Measured`)")
        # Also catch desktop fixed-square centred containers (`.fixed(d, d)` + `.center()`) holding a `Glyph(...)`
        for bm in SQUARE_DISC_BLOCK_RE.finditer(stripped):
            vname = bm.group(1)
            body = _balanced_block(stripped, bm.end() - 1)
            if FIXED_SQUARE_RE.search(body) and ".center()" in body:
                direct_glyph = re.compile(rf"\bGlyph\s*\(\s*{re.escape(vname)}\b")
                for gm in direct_glyph.finditer(body):
                    call = _balanced_call(body, gm.end() - len(vname) - 1)
                    # re-slice from the actual '(' of Glyph(
                    open_p = body.find("(", gm.start())
                    call = _balanced_call(body, open_p)
                    if _glyph_said(call):
                        continue
                    lineno = _line_at(stripped, bm.end() - 1 + gm.start())
                    if lineno in seen_disc:
                        continue
                    if 0 < lineno <= len(raw_lines) and "optical-exempt" in raw_lines[lineno - 1]:
                        continue
                    seen_disc.add(lineno)
                    faults.append(
                        f"[OPTICAL_DISC_MISSING] {rel}:{lineno}: an asymmetric `Glyph({vname}, ...)` inside a centred square/round icon container says no `optical=` (`.Auto`, `.Off` or `.Measured`)"
                    )
            # Multi-line prose row check: a single row block using `Along::Middle` directly pairing a leading mark with
            # a wrapping / multi-line `Label` must use `lines_up_first_line(view::Live::Is(true))` instead.
            if ROW_MIDDLE_RE.search(body) and ALONG_MIDDLE_RE.search(body) and "lines_up_first_line" not in body:
                # Inspect only statements owned directly by this row closure (shallow brace depth <= 2)
                if LEAD_MARK_RE.search(body) and MULTILINE_TEXT_RE.search(body):
                    # Verify the multiline Label is directly inside this row (no nested `.row(` separator between them)
                    ml = MULTILINE_TEXT_RE.search(body)
                    lm = LEAD_MARK_RE.search(body)
                    # Check that the row's own `vname` is passed to the `lines_up(Middle)` call
                    if re.search(rf"\b{re.escape(vname)}\b[^;{{}}]*\.lines_up\s*\(\s*view::Live::Is\s*\(\s*Some\s*\(\s*view::Along::Middle\s*\)\s*\)\s*\)", body):
                        lineno = _line_at(stripped, bm.end() - 1 + ml.start())
                        mid_line = _line_at(stripped, bm.end() - 1 + ALONG_MIDDLE_RE.search(body).start())
                        if not (
                            (0 < mid_line <= len(raw_lines) and "multiline-middle-exempt" in raw_lines[mid_line - 1])
                            or (0 < lineno <= len(raw_lines) and "multiline-middle-exempt" in raw_lines[lineno - 1])
                        ):
                            # Only flag when the leading mark and multiline label share this row (not a nested column with sibling rows)
                            if re.search(rf"\b(?:Glyph|Spinner|check_box|radio_mark)\s*\(\s*{re.escape(vname)}\b", body) or re.search(
                                rf"\b{re.escape(vname)}\.show\([^)]*,\s*fn\s*\([^)]*\)[^{{]*\{{[^}}]*\b(?:Glyph|Spinner)\s*\(", body
                            ):
                                faults.append(
                                    f"[MULTILINE_MIDDLE_ALIGN] {rel}:{mid_line}: row `{vname}` pairs a leading mark with multi-line text using `Along::Middle`; use `lines_up_first_line(view::Live::Is(true))`"
                                )
    return faults


DESKTOP_MEASURE_WIDTH_ALLOWED = frozenset(
    {
        "text.pion",
        "a_steady_words.pion",
        "a_code.pion",
        "a_canvas_words.pion",
        "a_figure_ink.pion",
    }
)
DESKTOP_MEASURE_WIDTH_RE = re.compile(r"\bmeasure_text_width\s*\(")


def check_measure_text_width(root):
    faults = []
    for name, rel, path in cl.sources("packages/desktop_ui/src", root=root):
        if name.endswith("_test.pion"):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in DESKTOP_MEASURE_WIDTH_RE.finditer(stripped):
            lineno = stripped[: m.start()].count("\n") + 1
            if name not in DESKTOP_MEASURE_WIDTH_ALLOWED:
                faults.append(
                    f"[MEASURE_WIDTH_UNWRAPPED] {rel}:{lineno}: call `words_width` (or an approved measure helper) "
                    f"instead of `ui::measure_text_width` directly so `style_face` stays aligned"
                )
                continue
            args = _balanced_call(stripped, m.end() - 1)
            if "style_bits=" not in args:
                faults.append(
                    f"[MEASURE_WIDTH_NO_STYLE] {rel}:{lineno}: `ui::measure_text_width` must pass `style_bits=`"
                )
    return faults


CHECKS = (
    check_package_deps,
    check_foundation_tokens,
    check_test_isolation,
    check_raw_colors,
    check_raw_measures,
    check_ui_local_values,
    check_weight_literals,
    check_token_ladders,
    check_control_table,
    check_shadow_ladder,
    check_glass,
    check_step_fade_gaps,
    check_way_bypass,
    check_overlay_focus,
    check_window_keymap,
    check_control_tried,
    check_pointer_still,
    check_one_direction,
    check_logical_sides,
    lambda root: check_words.words_faults(root, "desktop"),
    check_field_type,
    check_curves_and_presses,
    check_optical_governance,
    check_measure_text_width,
)


def arch_faults(root=cl.ROOT):
    faults = []
    for check in CHECKS:
        faults.extend(check(root))
    return faults


def check_arch(root=cl.ROOT):
    faults = arch_faults(root)
    for f in faults:
        print("check_arch: " + f)
    if faults:
        print(f"check_arch: {len(faults)} violation(s) (FAILED)")
        return 1
    print("check_arch: passed (0 violations)")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=cl.ROOT)
    args = parser.parse_args()
    return check_arch(root=os.path.abspath(args.root))


if __name__ == "__main__":
    sys.exit(main())
