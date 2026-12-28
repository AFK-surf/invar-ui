#!/usr/bin/env python3
"""Architecture dependency and isolation gate for invar-mobile.

Reuses `scripts/check_layers.py`'s lexical comment/string stripper and atom classification.
Enforces zero-tolerance rules (no baseline waiver file):
  1. Package manifest (`pion.toml`) and source `import` dependency direction, checking production and `*_test.pion`
     files separately; plus pure-logic modules forbidden from importing UI/view/host packages.
  2. Shared foundation files (`text.pion`, `base.pion`) forbidden from reading component/business token files.
  3. Atoms (`a_*.pion`, `base.pion`, `text.pion`) forbidden from calling higher-layer `mobile_ui` functions or
     generic constructors (e.g. `pub fn SnapCarousel[T : Eq](`).
  5. Design ladders: component tokens say spacing, glyphs and corners by their ladder step (`TOKEN_LITERAL_SPACING`,
     `GLYPH_LADDER`, `RADIUS_LADDER`), `mobile_ui` keeps no local measure (`UI_LOCAL_VALUE`), a round button is one of
     two tiers (`ROUND_TIER`), words are set in named weights (`WEIGHT_LITERAL`),
     and how large they are drawn is never worked out by hand (`TYPE_BY_HAND`).
  7. Corners in the look: a role corner of the ladder (`r_xs` … `r_l`, or a token said as one) is never set static in
     `mobile_ui` (`RADIUS_STATIC`: `.radius(view::Live::Is(<role corner>))`), so a preset's `Roundness` moves it
     (`surface_corner_by`, a `SurfaceRadius`); round ends said by a height are `SurfaceRadius::Half(h)`, never an `R`
     of half of it (`RADIUS_CAPSULE_AS_R`), so a crisper look never squares a capsule. `r_sheet`, `r_display` and
     capsules stay as they are.
  6. Motion: one step of a card never fades in only once the one it leaves is gone (`STEP_FADE_GAP`: a delay of
     `tray_out_ms` in `mobile_ui`); the two cross over one another (`step_crossfade`). What changes size, and what
     stands round it, goes by `reshape_go`, in the subtree's feel (`WAY_BYPASS`: a `motion::moves_for` of its own).
  8. Keys: a component's own keys are `View::on_focused_key`; `View::on_key`, the whole window's, only in the files of
     `WINDOW_KEY_WHITELIST` (`WINDOW_KEY`). The window's keymap is the app's: no component calls `View::keymap`, which
     replaces the whole of it (`WINDOW_KEYMAP`). What a pointer chooses is `on_pointer_moved`, never a reaction to
     `pointed()`, true too for what is scrolled under a pointer that stays still (`POINTER_STILL`).
     What the system draws of the app's bars is handed to it in one place, `system_chrome.pion`: no other component and
     no page calls `hostapi::nav_bar`, `nav_bar_none` or `nav_bar_again` (`NAV_BAR_ONE_PLACE`), else two would hand over
     different bars and what is shown would be whose came last.
  9. Modal: one way to be it, `base_overlay_up` (`base_overlay_modal`) in `base.pion`, which asks where the focus goes as
     it opens and is told how it is put away; no `.modal(` anywhere else (`MODAL_ONE_PLACE`).
  11. Turned off: what is public and can be turned off (`disabled`, or an `x_disabled`, followed or not) has a row in
     `turned_off_test.pion`, which holds each to telling nothing, keeping the keys and being read out off
     (`TURNED_OFF_ROW`), or its reason in `TURNED_OFF_NO_ROW`.
  10. Words: what is shown or said is given `() -> String`, data `() -> Array[T]`, and what a component says of its own is
     in `words.pion` in every language (`check_words.py`, held on the desktop alike, each library with its own list of
     what follows nothing: `WORDS_FOLLOW`, `ARRAYS_FOLLOW`, `WORDS_NONE_ONCE`, `WORDS_TABLE`).
  4. Production/test isolation: zero module-level mutable `Ref`/`Signal` state (including multiline bindings) or
     undocumented test-only hooks in non-test `.pion` files.

usage: python3 scripts/check_arch.py [--root DIR]
"""
import argparse
import os
import re
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_mobile_layers as cl
import check_words
from check_desktop_layers import overlay_release_rows

TOOL_PACKAGES = {
    "mobile_playground",
    "mobile_shots",
    "mobile_films",
    "mobile_bench",
}

PROD_FORBIDDEN_DEPS = {
    "mobile_tokens": {"mobile_ui", "mobile_pages", "mobile_audit"} | TOOL_PACKAGES,
    "mobile_ui": {"mobile_pages", "mobile_audit"} | TOOL_PACKAGES,
    "mobile_pages": {"mobile_audit"} | TOOL_PACKAGES,
}

TEST_FORBIDDEN_DEPS = {
    "mobile_tokens": {"mobile_ui", "mobile_pages"} | TOOL_PACKAGES,
    "mobile_ui": {"mobile_pages"} | TOOL_PACKAGES,
    "mobile_pages": TOOL_PACKAGES,
}

PURE_LOGIC_FORBIDDEN_IMPORTS = {
    "view",
    "ui",
    "paint",
    "motion",
    "icons",
    "nav",
    "hostapi",
}

PURE_LOGIC_NAME_RE = re.compile(
    r"^(?:amount_edit|calendar.*|.*_(?:edit|math|calc|core|logic|model))\.pion$"
)

FOUNDATION_FILES = ("text.pion", "base.pion")

CORE_TOKEN_FILES = {
    "theme.pion",
    "shadow.pion",
    "type.pion",
    "motion.pion",
    "platform.pion",
    "metrics.pion",
    "page.pion",
    "scroll_edge.pion",
    "title_fold.pion",
    "a_surface.pion",
    # (the look a theme is worked out of: its preset, how its icons are drawn, its colour science, its role-styled controls)
    "preset.pion",
    "icon_variant.pion",
    "color.pion",
    "control.pion",
    "look.pion",
}

IMPORT_RE = re.compile(r'^\s*import\s+"([^"]+)"', re.M)
TOP_DECL_RE = re.compile(
    r"^(?:pub\s+)?(fn|let|enum|struct|type)\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*\[[^\]]*\])?(?!\s*::)",
    re.S,
)
TOP_FN_RE = re.compile(
    r"^(?:pub\s+)?fn\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:\[[^\]]*\])?\s*\(",
    re.S,
)
CALL_RE = re.compile(r"(?<![:\w.])([A-Za-z_][A-Za-z0-9_]*)\s*(?:\[[^\]]*\])?\s*\(", re.S)
TOKEN_REF_RE = re.compile(r"\bmobile_tokens::([A-Za-z_][A-Za-z0-9_]*)")
LOCAL_BIND_RE = re.compile(r"\blet\s+(?:mut\s+)?([A-Za-z_][A-Za-z0-9_]*)\b")
LOCAL_TUPLE_BIND_RE = re.compile(r"\blet\s+\(([^)]+)\)")
PARAM_BIND_RE = re.compile(r"\b([a-z_][A-Za-z0-9_]*)\s*[~?]?\s*:")
GLOBAL_MUT_RE = re.compile(r"\b(?:Ref\s*\[|ref_new\s*\(|signals::signal\s*\()")
TEST_HOOK_NAME_RE = re.compile(
    r"(?:_(?:test|probe|spy|mock|debug_count|measured)\b|^reset_.*_count\b)"
)
WINDOW_SIZE_RE = re.compile(r"\.window_[wh]\s*\(")
# Explicit allowlist of non-overlay files permitted to read raw window dimensions.
# Every overlay (Sheet, ShareSheet, DateSheet, Dialog, Alert, ColorPicker, Menu,
# Popover, EditMenu, ImageViewer, Toast, FAB, Toolbar) must use `base_overlay_room`
# / `base_overlay_size` so embedded phone frames inside wide windows stay bounded.
WINDOW_SIZE_WHITELIST = {
    "base.pion",
    "page_inset.pion",
    "nav_stack.pion",
    "list.pion",
    "list_reorder.pion",
    "m_section.pion",
    "m_media_strip.pion",
    # (a strip scrolled across makes a window's width each side of what shows, as m_media_strip's)
    "a_row_slide.pion",
    "media_picker_field.pion",
    "composer.pion",
    "swipe_tabs.pion",
    # (insets that follow the window's width, as page_inset's: what a PageInset laid in, a grey group's group_x)
    "a_surface.pion",
    "mood_pad.pion",
    # (whether a focus ring would run past the window's edge)
    "a_focus_ring.pion",
}

# A component's own keys are `View::on_focused_key`, its keys only while the focus is in it; `View::on_key` hears every
# key of the window: an overlay's Escape, a showing tip's and a photograph's that is over the whole window, Up and Down
# from row to row and a stack's way back a page, no other.
WINDOW_KEY_RE = re.compile(r"\.on_key(?:_first|_removable)?\s*\(")
WINDOW_KEY_WHITELIST = {"a_rows.pion", "base.pion", "image_viewer.pion", "nav_stack.pion", "tooltip.pion"}

# A window has one keymap and `View::keymap` replaces the whole of it: it is the app's to say, in no file of ours.
WINDOW_KEYMAP_RE = re.compile(r"\.keymap\s*\(")

# The bars a system draws for the app are one thing, handed over whole: `SystemChrome` alone knows what the page in front
# has and what the app draws no more.
NAV_BAR_RE = re.compile(r"\bhostapi::nav_bar(?:_none|_again)?\s*\(")
NAV_BAR_ONE_PLACE = {"system_chrome.pion"}

# `motion::moves_for` asks no feel: what changes size, and what stands round it, goes by `reshape_go`, which does.
WAY_BYPASS_RE = re.compile(r"\bmotion::moves_for\s*(?:\[[^\]]*\])?\s*\(")

# `pointed()` turns true too as a row is scrolled under a pointer that stays still: nothing is chosen by it.
POINTER_STILL_RE = re.compile(r"\breacts\s*\(\s*fn\s*\(\s*\)\s*\{[^{}]*\bpointed\s*\(\s*\)")
# What is modal is so by `base_overlay_up`, which asks where the keyboard's focus goes as it opens, and by which a
# `SystemChrome` puts it away: one modal on its own would keep the place gone to from every press.
MODAL_RE = re.compile(r"\.modal\s*\(")
MODAL_ONE_PLACE = frozenset({"base.pion"})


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
                    if section == "dependencies":
                        prod.add(dep)
                    else:
                        dev.add(dep)
    return prod, dev


def top_level_statements(stripped_text, include_bodies=False):
    """Yield `(start_line, statement_text)` for each top-level (brace-depth 0) statement.

    Properly accumulates multiline bindings (e.g. `let\\n  x : Ref[Int] =\\n  ref_new(0)`) and ignores `{...}` inside
    parameter lists (e.g. default closure `on_laid~ = fn() { () }`). When `include_bodies=True`, retains the full body
    inside `{...}` so callers can scope local bindings and multiline calls per top-level function.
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
        # Update paren and brace depth across the line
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


def check_package_deps(root):
    faults = []
    for pkg in ("mobile_tokens", "mobile_ui", "mobile_pages"):
        toml_path = os.path.join(root, "packages", pkg, "pion.toml")
        prod_deps, dev_deps = parse_manifest_deps(toml_path)
        for dep in sorted(prod_deps & PROD_FORBIDDEN_DEPS[pkg]):
            faults.append(f"[DEP_MANIFEST] packages/{pkg}/pion.toml: [dependencies] forbids {dep}")
        for dep in sorted(dev_deps & TEST_FORBIDDEN_DEPS[pkg]):
            faults.append(f"[DEP_MANIFEST] packages/{pkg}/pion.toml: [dev-dependencies] forbids {dep}")

        rel_dir = f"packages/{pkg}/src"
        for name, rel, path in cl.sources(rel_dir, root=root, include_tests=True):
            is_test = name.endswith("_test.pion")
            with open(path, encoding="utf-8") as f:
                no_comments = cl.strip_pion_source(f.read(), keep_strings=True)
            imports = IMPORT_RE.findall(no_comments)
            forbidden = TEST_FORBIDDEN_DEPS[pkg] if is_test else PROD_FORBIDDEN_DEPS[pkg]
            for imp in imports:
                if imp in forbidden:
                    kind = "test" if is_test else "prod"
                    faults.append(f"[DEP_IMPORT] {rel} ({kind}): forbidden import \"{imp}\"")
            if not is_test and PURE_LOGIC_NAME_RE.match(name):
                for imp in imports:
                    if imp in PURE_LOGIC_FORBIDDEN_IMPORTS:
                        faults.append(f"[DEP_PURE_LOGIC] {rel}: pure logic module forbids import \"{imp}\"")
    return faults


def check_foundation_tokens(root):
    faults = []
    tok_defs = {}
    for name, _rel, path in cl.sources("packages/mobile_tokens/src", root=root):
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for _ln, stmt in top_level_statements(stripped):
            if stmt.startswith("pub "):
                m = TOP_DECL_RE.match(stmt)
                if m:
                    tok_defs[m.group(2)] = name

    for fname in FOUNDATION_FILES:
        path = os.path.join(root, "packages", "mobile_ui", "src", fname)
        if not os.path.exists(path):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for lineno, line in enumerate(stripped.splitlines(), 1):
            for sym in TOKEN_REF_RE.findall(line):
                def_file = tok_defs.get(sym)
                if def_file and def_file not in CORE_TOKEN_FILES:
                    faults.append(
                        f"[DEP_FOUNDATION_TOKEN] packages/mobile_ui/src/{fname}:{lineno}: "
                        f"foundation file reads business token mobile_tokens::{sym} (defined in {def_file})"
                    )
    return faults


def check_atom_ui_calls(root):
    faults = []
    non_atom_fns = {}
    for name, _rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if cl.is_atom(name):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for _ln, stmt in top_level_statements(stripped):
            m = TOP_FN_RE.match(stmt)
            if m:
                non_atom_fns[m.group(1)] = name

    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if not cl.is_atom(name):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        own_syms = set()
        stmts = list(top_level_statements(stripped, include_bodies=True))
        for _ln, stmt in stmts:
            m = TOP_DECL_RE.match(stmt)
            if m:
                own_syms.add(m.group(2))
        for start_line, stmt in stmts:
            local_syms = set(LOCAL_BIND_RE.findall(stmt)) | set(PARAM_BIND_RE.findall(stmt))
            for grp in LOCAL_TUPLE_BIND_RE.findall(stmt):
                local_syms.update(re.findall(r"\b([a-z_][A-Za-z0-9_]*)\b", grp))
            for m in CALL_RE.finditer(stmt):
                sym = m.group(1)
                if sym in own_syms or sym in local_syms:
                    continue
                src_file = non_atom_fns.get(sym)
                if src_file:
                    lineno = start_line + stmt[: m.start()].count("\n")
                    faults.append(
                        f"[DEP_ATOM_UI_CALL] {rel}:{lineno}: atom calls higher-layer UI symbol {sym} (defined in {src_file})"
                    )
    return faults


def check_test_isolation(root):
    faults = []
    for pkg in ("mobile_tokens", "mobile_ui", "mobile_pages"):
        for _name, rel, path in cl.sources(f"packages/{pkg}/src", root=root):
            with open(path, encoding="utf-8") as f:
                stripped = cl.strip_pion_source(f.read())
            for lineno, stmt in top_level_statements(stripped):
                m = TOP_DECL_RE.match(stmt)
                if not m:
                    continue
                kind, sym = m.group(1), m.group(2)
                if kind == "let" and GLOBAL_MUT_RE.search(stmt):
                    faults.append(
                        f"[TEST_ISO_GLOBAL_REF] {rel}:{lineno}: production file declares module-level mutable ref/signal `{sym}`"
                    )
                if not stmt.startswith("pub ") and kind in ("fn", "let") and TEST_HOOK_NAME_RE.search(sym):
                    faults.append(
                        f"[TEST_ISO_HOOK] {rel}:{lineno}: production file declares undocumented test hook `{sym}`"
                    )
    return faults


def check_window_usage(root):
    """What reads the whole window, its size or its keys, outside the few files that may."""
    # (a page may read its window; what is modal, how it moves and the app's keys are no more its own than a component's)
    page_rules = [
        (MODAL_RE, MODAL_ONE_PLACE, "MODAL_ONE_PLACE", "is modal past `base_overlay_up` (`base_overlay_modal`), which says where the focus goes and how it is put away"),
        (WAY_BYPASS_RE, frozenset(), "WAY_BYPASS", "asks no feel: go through `reshape_go`"),
        (WINDOW_KEYMAP_RE, frozenset(), "WINDOW_KEYMAP", "replaces the app's own keys: `on_focused_key`, or an overlay's `on_key_first` on its own node"),
    ]
    rules = page_rules + [
        (WINDOW_SIZE_RE, WINDOW_SIZE_WHITELIST, "OVERLAY_WINDOW_SIZE", "outside WINDOW_SIZE_WHITELIST (use `base_overlay_room` / `base_overlay_size`)"),
        (WINDOW_KEY_RE, WINDOW_KEY_WHITELIST, "WINDOW_KEY", "outside WINDOW_KEY_WHITELIST: a component's own keys are `on_focused_key`"),
        (POINTER_STILL_RE, frozenset(), "POINTER_STILL", "runs as the layout moves a thing under a still pointer: what the pointer chooses is `on_pointer_moved`"),
    ]
    nav_bar = "hands the system the app's bars past `SystemChrome`: say them as its `places` and a page's `NavBar(actions=, back=)`"
    faults = overlay_release_rows(root, "packages/mobile_ui/src")
    held_ui = rules + [(NAV_BAR_RE, NAV_BAR_ONE_PLACE, "NAV_BAR_ONE_PLACE", nav_bar)]
    # (`base.pion` is a component's file: a page of that name is let past nothing)
    held_pages = [(pattern, frozenset(), code, why) for pattern, _, code, why in page_rules] + [(NAV_BAR_RE, frozenset(), "NAV_BAR_ONE_PLACE", nav_bar)]
    sources = [(held_ui, s) for s in cl.sources("packages/mobile_ui/src", root=root)]
    sources += [(held_pages, s) for s in cl.sources("packages/mobile_pages/src", root=root)]
    for held, (name, rel, path) in sources:
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for pattern, allowed, code, why in held:
            if name in allowed:
                continue
            for m in pattern.finditer(stripped):
                lineno = stripped[: m.start()].count("\n") + 1
                faults.append(f"[{code}] {rel}:{lineno}: direct `{m.group(0).strip()}` call {why}")
    return faults


# --- Design-system ladders (one ladder per kind of measure; README "Design rules") ----------------------------------
# A component's token file names what it measures; a spacing, a glyph or a corner is said by its ladder step's name
# (`sp_*`, `g_*`, `r_*`, `round_*`, `cap_*`, `btn_*`) or worked out from them, never written as a number. What a mark
# draws inside itself (a chart's stroke, a priority mark's ticks, an optical nudge) is no step of a ladder: it is named
# here, one by one.
CORE_LADDER_FILES = {"metrics.pion", "type.pion", "theme.pion", "a_surface.pion", "platform.pion", "motion.pion", "a_pressable.pion"}
LADDER_GAP_RE = re.compile(r"gap|pad|inset|_x$|_y$|side|edge|between|above|below|_in$|top|drop|_under|_end$|_start$|room|_out$|_step")
LADDER_GAP_NOT_RE = re.compile(r"share|scale|ring_pad|_w$|height|sigma|ref_w|soft|rise|pull|hold|_ms$|speed|least|most|min|max|thumb$|tile$|_h$|_d$|repeat|quicken|drop_to")
LADDER_GLYPH_RE = re.compile(r"glyph|_icon$|icon$|_tick$|_eye$|star$|star_small$|^acc_(chevron|updown|external|check|plus|danger|clear)$|token_x$")
LADDER_GLYPH_NOT_RE = re.compile(r"gap|pad|_w$|_d$|room")
LADDER_RADIUS_RE = re.compile(r"_r$|radius")
LADDER_RADIUS_NOT_RE = re.compile(r"dot_r|mark_dot")
TOKEN_LITERAL_RE = re.compile(r"^pub\s+let\s+([a-z_0-9]+)\s*:\s*Double\s*=\s*(-?[0-9]+(?:\.[0-9]+)?)\s*$", re.M)
MARK_TOKENS = {
    # a badge's words in its 16pt corner capsule; a dialog's hero mark (as wide as the compact disc)
    "badge_corner_pad", "dialog_icon",
    # a priority mark's ticks and bars
    "priority_bar_gap", "priority_bar_r", "priority_inset", "priority_urgent_r", "priority_bang_gap", "priority_dash_gap",
    # swatches, rings and stacked cards: a ring's own gap
    "color_well_gap", "color_swatch_gap", "story_ring_gap", "send_later_edge", "inspector_tool_in",
    # a plain section head's optical drop toward its rows; a swipe's step; the mood pad's drawn field
    "section_drop", "md_editor_swipe_step", "mood_pad_inset_x", "mood_pad_inset_y",
    "mood_dot_axis_r", "mood_dot_center_r", "mood_dot_max_r",
    # a chart's bars and swatches
    "share_chart_bar_r", "share_chart_bar_inner_r", "share_chart_swatch_r",
    # the icon button's badge dot, nudged onto the glyph's corner
    "icon_button_badge_in",
}


def check_token_ladders(root):
    faults = []
    for name, rel, path in cl.sources("packages/mobile_tokens/src", root=root):
        if name in CORE_LADDER_FILES:
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in TOKEN_LITERAL_RE.finditer(stripped):
            sym, value = m.group(1), m.group(2)
            if sym in MARK_TOKENS:
                continue
            kind = None
            if LADDER_GLYPH_RE.search(sym) and not LADDER_GLYPH_NOT_RE.search(sym):
                kind = "GLYPH_LADDER", "a `g_*` step or `round_*_glyph`"
            elif LADDER_RADIUS_RE.search(sym) and not LADDER_RADIUS_NOT_RE.search(sym):
                kind = "RADIUS_LADDER", "an `r_*` step or `concentric(...)`"
            elif LADDER_GAP_RE.search(sym) and not LADDER_GAP_NOT_RE.search(sym):
                kind = "TOKEN_LITERAL_SPACING", "an `sp_*` step or a measure worked out from the ladder"
            if kind:
                lineno = stripped[: m.start()].count("\n") + 1
                faults.append(f"[{kind[0]}] {rel}:{lineno}: `{sym}` written as `{value}`; say it as {kind[1]}")
    return faults


# `mobile_ui` takes its values from tokens: no local measure written as a number (a circle's constant aside, and the
# icon set's own drawing grid in `text.pion`).
UI_LOCAL_VALUE_RE = re.compile(r"^(?:pub\s+)?let\s+([a-z_0-9]+)\s*:\s*Double\s*=\s*-?[0-9][0-9.]*\s*$", re.M)
UI_LOCAL_VALUE_OK = re.compile(r"(^|_)(pi|tau)$")
UI_LOCAL_VALUE_FILES_OK = {"text.pion"}


def check_ui_local_values(root):
    faults = []
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if name in UI_LOCAL_VALUE_FILES_OK:
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in UI_LOCAL_VALUE_RE.finditer(stripped):
            if UI_LOCAL_VALUE_OK.search(m.group(1)):
                continue
            lineno = stripped[: m.start()].count("\n") + 1
            faults.append(f"[UI_LOCAL_VALUE] {rel}:{lineno}: `{m.group(1)}` is a measure written in `mobile_ui`; put it in `mobile_tokens`")
    return faults


# A round button is one of two sizes (`IconButton(tier=...)`): `size=` / `glyph=` only for the main actions and tabs
# that stand apart (a FAB, a toolbar's main disc, a tab, the remove badge on a picture).
# (the composer card's floating `+` stands as tall as the one-line card beside it, `composer_h`: the card's main action)
ROUND_TIER_SIZE_OK = {"mobile_tokens::tab_h", "mobile_tokens::toolbar_primary_d", "mobile_tokens::remove_badge_d", "mobile_tokens::fab_d", "mobile_tokens::addon_add_d"}
ICON_BUTTON_CALL_RE = re.compile(r"\bIconButton\(")


def check_round_tiers(root):
    faults = []
    for rel_dir in ("packages/mobile_ui/src", "packages/mobile_pages/src", "packages/mobile_ui/start/src"):
        for name, rel, path in cl.sources(rel_dir, root=root):
            with open(path, encoding="utf-8") as f:
                text = cl.strip_pion_source(f.read(), keep_strings=True)
            for m in ICON_BUTTON_CALL_RE.finditer(text):
                i, depth = m.end(), 1
                while depth and i < len(text):
                    depth += {"(": 1, ")": -1}.get(text[i], 0)
                    i += 1
                call = text[m.end(): i - 1]
                if "parent : view::View" in call:
                    continue
                size = re.search(r"\bsize=([^,\n)]+)", call)
                glyph = re.search(r"\bglyph=([^,\n)]+)", call)
                if (size and size.group(1).strip() not in ROUND_TIER_SIZE_OK) or (glyph and not size):
                    lineno = text[: m.start()].count("\n") + 1
                    faults.append(f"[ROUND_TIER] {rel}:{lineno}: a round button sized by hand; use `tier=RoundTier::Regular|Compact`")
    return faults


# Words are set in a named weight (`w_*`, a role's), never a number.
WEIGHT_LITERAL_RE = re.compile(r"(?<![\w.])[4-7]00(?![\w.])")

# How large and how tall words are drawn is asked of `style_size_of` / `style_line_of`: the host's curve grows large words
# less, and a subtree has a scale of its own, so a style's measure times `type_scale()` is neither.
TYPE_BY_HAND_RE = re.compile(r"\.(?:line|size)\(\)\s*\*\s*(?:mobile_tokens::)?type_scale\(\)|\btype_scale\(\)\s*\*\s*[\w:]+\.(?:line|size)\(\)")


def check_type_by_hand(root):
    faults = []
    for rel_dir in ("packages/mobile_ui/src", "packages/mobile_pages/src", "packages/mobile_tokens/src"):
        for _, rel, path in cl.sources(rel_dir, root=root):
            with open(path, encoding="utf-8") as f:
                stripped = cl.strip_pion_source(f.read())
            for m in TYPE_BY_HAND_RE.finditer(stripped):
                lineno = stripped.count("\n", 0, m.start()) + 1
                faults.append(f"[TYPE_BY_HAND] {rel}:{lineno}: a style's measure times `type_scale()`; as drawn it is `style_size_of(v, style)`, `style_line_of(v, style)`")
    return faults


def check_weight_literals(root):
    faults = []
    for rel_dir in ("packages/mobile_ui/src", "packages/mobile_pages/src", "packages/mobile_tokens/src"):
        for name, rel, path in cl.sources(rel_dir, root=root):
            if name == "type.pion":
                continue
            with open(path, encoding="utf-8") as f:
                stripped = cl.strip_pion_source(f.read())
            for lineno, line in enumerate(stripped.split("\n"), 1):
                if "weight" not in line or "=>" in line:
                    continue
                if WEIGHT_LITERAL_RE.search(line):
                    faults.append(f"[WEIGHT_LITERAL] {rel}:{lineno}: a weight written as a number; use `mobile_tokens::w_*`")
    return faults


# One step of a card going to the next crosses over it (`step_crossfade`): the next never waits for the one it leaves to
# be gone (a delay of `tray_out_ms`), which leaves the card empty between them.
STEP_FADE_GAP_RE = re.compile(r"\bdelay\s*=[^\n]*\btray_out_ms\b")


def check_step_fade_gaps(root):
    faults = []
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if name.endswith("_test.pion"):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in STEP_FADE_GAP_RE.finditer(stripped):
            lineno = stripped[: m.start()].count("\n") + 1
            faults.append(
                f"[STEP_FADE_GAP] {rel}:{lineno}: the next step fades in only once the one it leaves is gone (`tray_out_ms` delay), an empty card between them; use `step_crossfade`"
            )
    return faults


# Curves and presses every component draws the one way (`a_curve.pion`, AGENTS.md "Design rules"): an arc or a ring
# stroked is `paint::arc_line` (drawn round by the renderer, never cut into pieces), a round corner a node's `radius` or a
# `paint::rect`'s corners; what must be points (a glyph's outline, a filled ring piece) is cut for the pixels it is drawn
# at (`tol=paint::curve_tol(v.pixel_scale())`, or `curve_tol_once` for an outline built once), never a fixed count of
# pieces nor a tolerance written as a number; a press shown is `press_shown()`.
CURVE_HELPER_FILE = "a_curve.pion"
# What may cut a curve into a fixed count of pieces, and why: the eye morph lays its outlines point to point on one
# another (`icon_morph_front_page`'s 59 on `icon_morph_tick`'s), so their counts are its own, each dense enough that a
# piece strays under `paint::curve_px` of a pixel at 4x (corners 2.1 round in 6 pieces: 0.018 of a grid unit).
FIXED_STEP_ALLOW = {"a_icon_morph.pion"}
POLYLINE_ARC_RE = re.compile(r"\bpaint::line\s*\(")
ARC_CALL_RE = re.compile(r"\bpaint::arc\s*\(")
TOL_CALL_RE = re.compile(r"\b(?:ring_piece|polar_arc|paint::circle|paint::arc)\s*\(")
TOL_LITERAL_RE = re.compile(r"\btol\s*[=~:]\s*(?:Double\s*=\s*)?-?[0-9]")
TOL_OK_RE = re.compile(r"\btol\s*[=~]?\s*[,)]|tol\s*=\s*[^,)]*\b(?:curve_tol|curve_tol_once)\b|\btol~")
PEN_RE = re.compile(r"\bPen::new\s*\(")
FOR_RE = re.compile(r"\bfor\b[^{\n]*\{")
TRIG_RE = re.compile(r"\.(?:cos|sin)\s*\(\s*\)|\bdmath::(?:cos|sin)\s*\(")
BEZIER_RE = re.compile(r"\bu\s*\*\s*u\s*\*|\(1\.0\s*-\s*t\)\s*\*\s*\(1\.0\s*-\s*t\)")
OPTICAL_INK_RE = re.compile(r"\bwords_optical_ink\s*\(")
PRESSED_RE = re.compile(r"\.pressed\s*\(\s*\)")
HOVERED_RE = re.compile(r"\.hovered\s*\(\s*\)")
HELD_RE = re.compile(r"\bwindow_held\s*\(\s*\)")
VISUAL_CALLS = ("way_on", "Live::By", "view::Live::By")
CALL_NAME_RE = re.compile(r"([A-Za-z_][A-Za-z0-9_]*(?:::[A-Za-z_][A-Za-z0-9_]*)*)\s*$")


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


def check_smooth_arcs_and_press(root):
    faults = []
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())

        def at(i):
            return stripped[:i].count("\n") + 1

        # (an arc stroked as a line of points: it shows its pieces; `paint::arc_line` is drawn round)
        for m in POLYLINE_ARC_RE.finditer(stripped):
            if ARC_CALL_RE.search(_balanced_call(stripped, m.end() - 1)):
                faults.append(
                    f"[POLYLINE_ARC] {rel}:{at(m.start())}: an arc stroked through its points (`paint::line(paint::arc(...))`) shows its pieces; draw it with `paint::arc_line(...)`, which the renderer draws round"
                )
        # (a curve cut into pieces at a tolerance not of the pixels it is drawn at)
        for m in TOL_CALL_RE.finditer(stripped):
            call = _balanced_call(stripped, m.end() - 1)
            if name == CURVE_HELPER_FILE and "tol~" in call:
                continue
            if "curve_tol" not in call and not re.search(r"\btol~", call):
                faults.append(
                    f"[COARSE_CURVE_TOL] {rel}:{at(m.start())}: `{m.group(0).rstrip('( ')}(` is cut into pieces by a default tolerance; pass `tol=paint::curve_tol(v.pixel_scale())` (or `curve_tol_once(s)` for an outline built once)"
                )
        for m in TOL_LITERAL_RE.finditer(stripped):
            faults.append(
                f"[COARSE_CURVE_TOL] {rel}:{at(m.start())}: a curve's tolerance written as a number; take it from `paint::curve_tol(v.pixel_scale())` or `curve_tol_once`"
            )
        # (a pen flattens its arcs and curves at a fixed 0.25–0.30pt, whatever the screen)
        for m in PEN_RE.finditer(stripped):
            faults.append(
                f"[PEN_FIXED_TOL] {rel}:{at(m.start())}: `paint::Pen` cuts its curves at a fixed 0.25pt whatever the screen; draw round corners as `paint::rect(..., corners=...)` / a node's `radius`, arcs as `paint::arc_line`, outlines with `a_curve.pion`"
                )
        # (a circle, an arc or a bend walked in a fixed count of pieces)
        if name != CURVE_HELPER_FILE and name not in FIXED_STEP_ALLOW:
            seen = set()
            for m in FOR_RE.finditer(stripped):
                body = _balanced_block(stripped, m.end() - 1)
                if TRIG_RE.search(body) or BEZIER_RE.search(body):
                    line = at(m.start())
                    if line in seen:
                        continue
                    seen.add(line)
                    faults.append(
                        f"[FIXED_STEP_CURVE] {rel}:{line}: a curve walked in a fixed count of pieces (`cos`/`sin` or a Bézier in a loop) shows its corners on a larger glyph or a denser screen; use `paint::arc_line`, `paint::circle` / `paint::arc` with `tol=`, or `curve_arc_into` / `curve_quad_into` (`a_curve.pion`)"
                    )
        # (the optical ink trim leans a pixel on a glyph's antialiased edge: `words_trim(true)` trims to cap and baseline)
        for m in OPTICAL_INK_RE.finditer(stripped):
            faults.append(
                f"[NO_OPTICAL_INK] {rel}:{at(m.start())}: `words_optical_ink(` trims to a glyph's antialiased ink (a pixel off); use `words_trim(view::Live::Is(true))`"
            )
        # (what a press shows: `press_shown()`, held a beat after a quick tap and not shown while a finger scrolls)
        for m in PRESSED_RE.finditer(stripped):
            if _visual_call(stripped, m.start()) is not None:
                faults.append(
                    f"[VISUAL_PRESSED] {rel}:{at(m.start())}: a press shown reads `.press_shown()` (not `.pressed()`), so a quick tap still shows and a scroll's finger shows none"
                )
        for m in HOVERED_RE.finditer(stripped):
            call = _visual_call(stripped, m.start())
            if call is not None and not re.search(r"\.(?:press_shown|pressed|focused)\s*\(", call):
                faults.append(
                    f"[HOVER_WITHOUT_PRESS] {rel}:{at(m.start())}: a look only a pointer's hover reaches; show it under a finger too (`press_shown()`, or `focused()` for a keyboard)"
                )
        for m in HELD_RE.finditer(stripped):
            call = _visual_call(stripped, m.start())
            if call is not None and re.search(r"\.press_shown\s*\(", call):
                faults.append(
                    f"[HELD_GATES_PRESS_SHOWN] {rel}:{at(m.start())}: `window_held()` gating `press_shown()` swallows a quick tap's pulse once the finger is up; read `press_shown()` alone"
                )
    for pkg in ("packages/mobile_pages/src",):
        for name, rel, path in cl.sources(pkg, root=root):
            with open(path, encoding="utf-8") as f:
                stripped = cl.strip_pion_source(f.read())
            for m in OPTICAL_INK_RE.finditer(stripped):
                faults.append(f"[NO_OPTICAL_INK] {rel}:{stripped[: m.start()].count(chr(10)) + 1}: use `words_trim(view::Live::Is(true))`")
    return faults


# Optical glyph alignment governance (`AGENTS.md` "Design rules"):
# - No scattered local `fn optical_dx` / `fn optical_dy` / `fn optical_offset` outside `text.pion`.
# - No literal numeric `dx=` / `dy=` passed to `Glyph(` outside `text.pion`.
# - Any `Glyph(` placed inside a round disc helper (`dark_disc(` / `ink_disc(`) without `turn=` must enable
#   `optical=true` (unless explicitly marked with `// optical-exempt`).
OPTICAL_LOCAL_FN_RE = re.compile(r"^\s*(?:pub\s+)?fn\s+optical_(?:dx|dy|offset)\b", re.M)
GLYPH_CALL_RE = re.compile(r"\bGlyph\s*\(")
GLYPH_LITERAL_DXY_RE = re.compile(r"\b(?:dx|dy)\s*=\s*-?[0-9]+(?:\.[0-9]+)?\b")
DISC_HELPER_RE = re.compile(r"\b(?:dark_disc|ink_disc)\s*\(")


def check_optical_governance(root):
    faults = []
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if name == "text.pion":
            continue
        with open(path, encoding="utf-8") as f:
            raw = f.read()
        stripped = cl.strip_pion_source(raw, keep_strings=True)

        def at(i):
            return stripped[:i].count("\n") + 1

        for m in OPTICAL_LOCAL_FN_RE.finditer(stripped):
            faults.append(
                f"[OPTICAL_LOCAL_FN] {rel}:{at(m.start())}: local optical helper defined outside `text.pion`; use `Glyph(..., optical=true)` or `glyph_optical_offset`"
            )

        for m in GLYPH_CALL_RE.finditer(stripped):
            call = _balanced_call(stripped, m.end() - 1)
            if "parent : view::View" in call:
                continue
            if GLYPH_LITERAL_DXY_RE.search(call):
                faults.append(
                    f"[OPTICAL_LITERAL_DX] {rel}:{at(m.start())}: literal numeric `dx`/`dy` in `Glyph(...)`; use `optical=true` or a `mobile_tokens::optical_*` token"
                )

        # Check functions that construct a round disc via `dark_disc(` / `ink_disc(`
        raw_lines = raw.splitlines()
        for start_line, stmt in top_level_statements(stripped, include_bodies=True):
            if not DISC_HELPER_RE.search(stmt):
                continue
            for m in GLYPH_CALL_RE.finditer(stmt):
                call = _balanced_call(stmt, m.end() - 1)
                if "optical=true" in call or re.search(r"\bturn\s*=", call):
                    continue
                lineno = start_line + stmt[: m.start()].count("\n")
                raw_line = raw_lines[lineno - 1] if 0 < lineno <= len(raw_lines) else ""
                if "optical-exempt" in raw_line:
                    continue
                faults.append(
                    f"[OPTICAL_DISC_MISSING] {rel}:{lineno}: `Glyph(...)` inside a round disc (`dark_disc`/`ink_disc`) without `optical=true`"
                )
    return faults


ROLE_CORNERS = {"r_xs", "r_s", "r_m", "r_l"}
TOKEN_DOUBLE_RE = re.compile(r"^pub\s+let\s+([a-z_0-9]+)\s*:\s*Double\s*=\s*(.+?)\s*$", re.M)
ROLE_ALIAS_RE = re.compile(r"^(?:concentric\(\s*)?([a-z_0-9]+)\b")
STATIC_RADIUS_RE = re.compile(r"\.radius\(\s*view::Live::Is\(")
SURFACE_R_RE = re.compile(r"\bSurfaceRadius::R\(")
HALF_HEIGHT_RE = re.compile(r"\br_capsule\s*\(|/\s*2\.0\b")


def role_corner_tokens(root):
    """The role corners of the ladder and every token said as one (or concentric with one), by name."""
    defs = {}
    for _name, _rel, path in cl.sources("packages/mobile_tokens/src", root=root):
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in TOKEN_DOUBLE_RE.finditer(stripped):
            defs[m.group(1)] = m.group(2)
    roles = set(ROLE_CORNERS)
    changed = True
    while changed:
        changed = False
        for sym, expr in defs.items():
            if sym in roles:
                continue
            m = ROLE_ALIAS_RE.match(expr)
            if m and m.group(1) in roles:
                roles.add(sym)
                changed = True
    return roles


def check_radius_static(root):
    faults = []
    roles = role_corner_tokens(root)
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in STATIC_RADIUS_RE.finditer(stripped):
            arg = _balanced_call(stripped, m.end() - 1)
            for sym in TOKEN_REF_RE.findall(arg):
                if sym in roles:
                    lineno = stripped[: m.start()].count("\n") + 1
                    faults.append(
                        f"[RADIUS_STATIC] {rel}:{lineno}: role corner `mobile_tokens::{sym}` set static; say it through "
                        f"the look (`surface_corner_by`, a `SurfaceRadius`) so a preset's `Roundness` moves it"
                    )
                    break
        for m in SURFACE_R_RE.finditer(stripped):
            arg = _balanced_call(stripped, m.end() - 1)
            if HALF_HEIGHT_RE.search(arg):
                lineno = stripped[: m.start()].count("\n") + 1
                faults.append(
                    f"[RADIUS_CAPSULE_AS_R] {rel}:{lineno}: round ends said as `SurfaceRadius::R({arg.strip()})`; say "
                    f"`SurfaceRadius::Half(h)` so a crisper look never squares a capsule"
                )
    return faults


# What can be turned off and has no row in `turned_off_test.pion`: why not.
TURNED_OFF_NO_ROW = {
    "AlertAction::new": "one answer of an alert, its others and its × on: held in alert_test.pion",
    "DialogAction::new": "one choice of a confirmation, its others and its × on: held in dialog_test.pion",
    "SheetHead": "its ✓ alone, its × on: held in icon_button_test.pion",
    "slider_hand": "a finger's hand on a track another control made: held through Slider, RangeSlider and the colour tracks",
    "Tooltip": "turns off the tip alone, never what it stands on: held in tooltip_test.pion",
    "SelectOption::new": "one row of a sheet that is on: held in select_field_test.pion",
    "PullToRefresh": "a pull of what scrolls, and a screen reader's button: held in pull_to_refresh_test.pion",
}
TURNED_OFF_PARAM_RE = re.compile(r"\b(?:\w+_)?disabled\s*[~?]?\s*:\s*(?:\(\s*\)\s*->\s*)?Bool\b")
TURNED_OFF_SAID_RE = re.compile(r"\b(?:\w+_)?disabled\s*(?:=(?!=)|~)")
PUB_FN_RE = re.compile(r"^pub\s+fn\s+([A-Za-z_]\w*(?:::\w+)?)\s*(?:\[[^\]]*\])?\s*\(", re.M)


def turned_off_has_row(fn, held):
    """Whether `held` calls `fn` with a `disabled` of its own: one called on, as a part of another's row, is no row."""
    for m in re.finditer(rf"(?<![\w.:]){re.escape(fn)}\s*\(", held):
        args = _balanced_call(held, m.end() - 1)[1:-1]
        while (own := re.sub(r"\([^()]*\)|\{[^{}]*\}|\[[^\[\]]*\]", " ", args)) != args:
            args = own
        if TURNED_OFF_SAID_RE.search(args):
            return True
    return False


def check_turned_off(root):
    test = os.path.join(root, "packages/mobile_ui/src/turned_off_test.pion")
    held = ""
    if os.path.exists(test):
        with open(test, encoding="utf-8") as f:
            held = cl.strip_pion_source(f.read())
    faults = []
    seen = set()
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if name.endswith("_test.pion"):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in PUB_FN_RE.finditer(stripped):
            fn = m.group(1)
            if not TURNED_OFF_PARAM_RE.search(_balanced_call(stripped, m.end() - 1)):
                continue
            seen.add(fn)
            if fn in TURNED_OFF_NO_ROW or turned_off_has_row(fn, held):
                continue
            lineno = stripped[: m.start()].count("\n") + 1
            faults.append(
                f"[TURNED_OFF_ROW] {rel}:{lineno}: `{fn}` can be turned off and has no row in `turned_off_test.pion`; "
                f"give it one, or its reason in `TURNED_OFF_NO_ROW`"
            )
    if held:
        for fn in sorted(set(TURNED_OFF_NO_ROW) - seen):
            faults.append(f"[TURNED_OFF_ROW] `{fn}` in `TURNED_OFF_NO_ROW` is nothing public that can be turned off: take it out")
    return faults


MEASURE_TEXT_WIDTH_RE = re.compile(r"\bmeasure_text_width\s*\(")


def check_measure_text_width(root):
    faults = []
    allowed = "text.pion"
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if name.endswith("_test.pion"):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        hits = list(MEASURE_TEXT_WIDTH_RE.finditer(stripped))
        if not hits:
            continue
        if name != allowed:
            for m in hits:
                lineno = stripped[: m.start()].count("\n") + 1
                faults.append(
                    f"[MEASURE_WIDTH_UNWRAPPED] {rel}:{lineno}: call `words_width` from `text.pion` "
                    f"instead of `ui::measure_text_width` directly so `style_face` and `tracking` stay aligned"
                )
            continue
        if len(hits) > 1:
            for m in hits[1:]:
                lineno = stripped[: m.start()].count("\n") + 1
                faults.append(
                    f"[MEASURE_WIDTH_UNWRAPPED] {rel}:{lineno}: keep a single `ui::measure_text_width` call in `{allowed}`"
                )
        for m in hits:
            args = _balanced_call(stripped, m.end() - 1)
            lineno = stripped[: m.start()].count("\n") + 1
            if "style_bits=" not in args or "tracking=" not in args:
                faults.append(
                    f"[MEASURE_WIDTH_NO_STYLE] {rel}:{lineno}: `ui::measure_text_width` must pass `style_bits=` and `tracking=`"
                )
    return faults


def check_arch(root=cl.ROOT):
    faults = []
    faults.extend(check_turned_off(root))
    faults.extend(check_measure_text_width(root))
    faults.extend(check_package_deps(root))
    faults.extend(check_foundation_tokens(root))
    faults.extend(check_atom_ui_calls(root))
    faults.extend(check_test_isolation(root))
    faults.extend(check_window_usage(root))
    faults.extend(check_token_ladders(root))
    faults.extend(check_ui_local_values(root))
    faults.extend(check_round_tiers(root))
    faults.extend(check_weight_literals(root))
    faults.extend(check_type_by_hand(root))
    faults.extend(check_step_fade_gaps(root))
    faults.extend(check_smooth_arcs_and_press(root))
    faults.extend(check_optical_governance(root))
    faults.extend(check_radius_static(root))
    faults.extend(check_words.words_faults(root, "mobile"))
    for f in faults:
        print("check_arch: " + f)
    if faults:
        print(f"check_arch: {len(faults)} violation(s) (FAILED)")
        return 1
    print("check_arch: passed (0 violations)")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=cl.ROOT)
    args = parser.parse_args()
    return check_arch(root=os.path.abspath(args.root))


if __name__ == "__main__":
    sys.exit(main())
