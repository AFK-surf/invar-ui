#!/usr/bin/env python3
"""Red/green counterexample selftest for `check_layers.py`, `check_arch.py`, `check_invar_rev.py`,
`check_hygiene.py`, and the CLI arguments of `gates.sh`.

Runs exclusively in isolated temporary directories so the repository working tree is never modified.
usage: python3 scripts/selftest_gates.py
"""
import contextlib
import io
import os
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_desktop_arch as check_arch
import check_hygiene
import check_invar_rev
import check_desktop_layers as check_layers


REV_A = "8272ea62679f79f8d4eb15ef641dc0a69e7a3cc9"
REV_B = "1111111111111111111111111111111111111111"


def write_tree(root: Path, files: dict):
    for rel, content in files.items():
        p = root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")


def base_fixture():
    return {
        "packages/desktop_tokens/pion.toml": '[package]\nname = "desktop_tokens"\n[dependencies]\n',
        "packages/desktop_tokens/src/metrics.pion": (
            "pub let rule_w : Double = 1.0\n"
            "pub let sp_4 : Double = 4.0\n"
            "pub let sp_8 : Double = 8.0\n"
            "pub let r_m : Double = 8.0\n"
            "pub let g_16 : Double = 16.0\n"
        ),
        "packages/desktop_tokens/src/material.pion": (
            'import "view"\n'
            "pub fn glass_ready(v : view::View) -> Bool { !v.glass_solid() }\n"
        ),
        "packages/desktop_tokens/src/a_badge.pion": (
            "pub let badge_corner_pad : Double = 5.0\n"
            "pub let badge_pad : Double = sp_8\n"
        ),
        "packages/desktop_tokens/src/m_row.pion": "pub let row_gap : Double = sp_8\n",
        # (its words followed, what nobody reads plain: green under `WORDS_FOLLOW`)
        "packages/desktop_ui/src/worded.pion": (
            "pub fn Worded(\n  parent : view::View,\n  label~ : () -> String = fn() { words_here(parent).common.close },\n  id~ : String,\n"
            "  icon? : invar_icons::Icon,\n  chosen~ : () -> Array[String],\n  picked~ : signals::Signal[Array[Int]],\n  tones~ : Array[ChartTone],\n  on_pick~ : (String) -> Unit,\n) -> view::View { parent }\n"
            "pub fn worded_key(label : String) -> String { \"\\{label} last\" }\n"
            "fn worded_seen(v : view::View) -> Unit { let _ = v.memo(fn() { 1 }, loc=\"worded made here\") }\n"
        ),
        "packages/desktop_ui/src/words.pion": (
            "pub fn WordedWords::en() -> WordedWords {\n  WordedWords::{ close: \"Close\" }\n}\n"
            "pub fn WordedWords::zh() -> WordedWords {\n  WordedWords::{ close: \"关闭\" }\n}\n"
        ),
        "packages/desktop_ui/pion.toml": (
            '[package]\nname = "desktop_ui"\n[dependencies]\ndesktop_tokens = { workspace = true }\n'
            '[dev-dependencies]\ndesktop_audit = { workspace = true }\n'
        ),
        "packages/desktop_ui/src/base.pion": (
            'import "desktop_tokens"\n'
            "pub fn base_rule() -> Double { desktop_tokens::rule_w }\n"
        ),
        "packages/desktop_ui/src/text.pion": (
            'import "desktop_tokens"\n'
            "pub fn Label(parent : Int) -> Int { let _ = desktop_tokens::rule_w\n parent }\n"
            "pub fn Glyph(parent : Int, name : String, optical~ : desktop_tokens::Optical = desktop_tokens::Optical::Off) -> Int { let _ = (name, optical)\n parent }\n"
        ),
        "packages/desktop_ui/src/a_liquid_glass.pion": (
            'import "view"\n'
            "pub fn liquid_glass(v : view::View) -> view::View { v.glass(view::Live::Is(None)) }\n"
        ),
        "packages/desktop_ui/src/a_ok.pion": (
            'import "view"\n'
            "pub fn OkAtom(v : view::View, share : () -> Double) -> view::View {\n"
            "  let _ = view::Role::Button\n"
            "  let _ = share()\n"
            "  let _ = v.lines(view::Live::Is([]))\n"
            "  let _ = 0x000000FFL\n"
            "  v.shapes(view::Live::Is([]))\n"
            "}\n"
        ),
        "packages/desktop_ui/src/gap.pion": "pub fn Gap(parent : Int) -> Int { parent }\n",
        "packages/desktop_ui/src/m_row.pion": (
            "pub fn Row(parent : Int) -> Int { let _ = Gap(parent)\n Label(parent) }\n"
        ),
        "packages/desktop_ui/src/button.pion": (
            "pub fn Button(parent : Int) -> Int { Row(parent) }\n"
        ),
        "packages/desktop_ui/src/amount_edit.pion": 'import "text"\npub fn amount_raw(s : String) -> String { s }\n',
        "packages/desktop_ui/src/ok_test.pion": (
            'import "desktop_audit"\n'
            'import "signals"\n'
            "let test_counter : signals::Ref[Int] = signals::ref_new(0)\n"
        ),
        "packages/desktop_audit/pion.toml": (
            '[package]\nname = "desktop_audit"\n[dependencies]\ndesktop_tokens = { workspace = true }\n'
        ),
        "packages/desktop_audit/src/audit.pion": 'import "desktop_tokens"\npub fn ok() -> Int { 0 }\n',
        "packages/desktop_pages/pion.toml": (
            '[package]\nname = "desktop_pages"\n[dependencies]\n'
            'desktop_tokens = { workspace = true }\ndesktop_ui = { workspace = true }\n'
            '[dev-dependencies]\ndesktop_audit = { workspace = true }\n'
        ),
        "packages/desktop_pages/src/home.pion": (
            'import "desktop_ui"\n'
            "pub fn HomePage(p : Int) -> Int { desktop_ui::Label(p) }\n"
        ),
    }


def run_layers(root: Path):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        rc = check_layers.check_layers(root=str(root))
    return rc, buf.getvalue()


def run_arch(root: Path):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        rc = check_arch.check_arch(root=str(root))
    return rc, buf.getvalue()


def run_invar_rev(root: Path):
    buf_out = io.StringIO()
    buf_err = io.StringIO()
    with contextlib.redirect_stdout(buf_out), contextlib.redirect_stderr(buf_err):
        rc = check_invar_rev.check_invar_rev(root=str(root))
    return rc, buf_out.getvalue() + buf_err.getvalue()


def case(name, fn):
    try:
        fn()
        print(f"  ok   {name}")
    except AssertionError as e:
        print(f"  FAIL {name}: {e}")
        raise


# --- check_layers ----------------------------------------------------------------------------------------------------

def test_clean_baseline():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, base_fixture())
        rc_l, out_l = run_layers(root)
        assert rc_l == 0, f"expected layers pass, got {rc_l}:\n{out_l}"
        rc_a, out_a = run_arch(root)
        assert rc_a == 0, f"expected arch pass, got {rc_a}:\n{out_a}"


def test_overlay_release_rows():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/dialog.pion"] = "pub fn DialogHost::is_open(self : DialogHost) -> Bool { true }\n"
        release_test = "packages/desktop_ui/src/overlay_release_test.pion"
        files[release_test] = '// A comment cannot register name: "DialogHost"\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[OVERLAY_RELEASE_ROW]" in out, out
        (root / release_test).write_text('let counted = Entry::{ name: "DialogHost" }\n', encoding="utf-8")
        rc, out = run_arch(root)
        assert rc == 0, out


def test_layer_painting_and_comments():
    for fname, body in [
        ("packages/desktop_ui/src/m_bad.pion", "pub fn BadMol(v : Int) -> Int { v.shapes(0) }\n"),
        ("packages/desktop_ui/src/m_bad_lines.pion", "pub fn BadMol(v : Int) -> Int { v.lines(0) }\n"),
        ("packages/desktop_ui/src/m_bad_jsx.pion", "pub fn BadMol(p : Int, c : Int) -> Int { <ui::Box in={p} bg={c} /> }\n"),
        ("packages/desktop_ui/src/bad_org.pion", "pub fn BadOrg(v : Int) -> Int { v.ground(0) }\n"),
        ("packages/desktop_ui/src/bad_org_shadows.pion", "pub fn BadOrg(v : Int) -> Int { v.shadows(0) }\n"),
        ("packages/desktop_ui/src/bad_org_insets.pion", "pub fn BadOrg(v : Int) -> Int { v.inset_shadows(0) }\n"),
        ("packages/desktop_ui/src/bad_org_gradient.pion", "pub fn BadOrg(v : Int) -> Int { v.gradient(0) }\n"),
        ("packages/desktop_ui/src/m_bad_drop.pion", "pub fn BadMol(v : Int) -> Int { paint::drop_shadow(color=v) }\n"),
        ("packages/desktop_pages/src/bad_page.pion", "pub fn BadPage(v : Int) -> Int { v.gap(0) }\n"),
        ("packages/desktop_pages/src/bad_page_jsx.pion", "pub fn BadPage(p : Int) -> Int { <ui::Box in={p} pad={desktop_tokens::sp_8} /> }\n"),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            assert rc == 1 and os.path.basename(fname) in out, f"expected layer fail for {fname}:\n{out}"

    # A type of an upper file, and what is said of it, are of that file's layer, as its functions are.
    upper = "pub struct CardWords {\n  pub close : String\n}\n\npub fn CardWords::en() -> CardWords {\n  CardWords::{ close: \"Close\" }\n}\n"
    for fname, body, code in [
        ("packages/desktop_ui/src/a_bad.pion", "pub struct Table {\n  pub card : CardWords\n}\n", "LAYER_ATOM_UP"),
        ("packages/desktop_ui/src/a_bad_method.pion", "pub fn bad() -> Int { let _ = CardWords::en()\n 0 }\n", "LAYER_ATOM_UP"),
        ("packages/desktop_ui/src/m_bad.pion", "pub fn bad(w : CardWords) -> Int { 0 }\n", "LAYER_MOLECULE_UP"),
        ("packages/desktop_ui/src/tray.pion", "pub fn Tray(w : CardWords) -> Int { 0 }\n", None),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files["packages/desktop_ui/src/card_words.pion"] = upper
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            if code is None:
                assert rc == 0, f"expected an organism on an organism's type to pass:\n{out}"
            else:
                assert rc == 1 and f"[{code}]" in out and "CardWords" in out, f"expected {code} for {fname}:\n{out}"

    # Painting in desktop_tokens (method or JSX) must fail zero-tolerance.
    for fname, body in [
        ("packages/desktop_tokens/src/bad_paint.pion", "pub fn P(v : Int) -> Int { v.ground(0) }\n"),
        ("packages/desktop_tokens/src/bad_shadow.pion", "pub fn P(v : Int) -> Int { v.shadow(view::Live::Is(1)) }\n"),
        ("packages/desktop_tokens/src/bad_shadow_fn.pion", "pub fn P(v : Int) -> Int { view::View::shadow(v, view::Live::Is(1)) }\n"),
        ("packages/desktop_tokens/src/bad_jsx.pion", "pub fn P(p : Int, c : Int) -> Int { <ui::Box in={p} bg={c} /> }\n"),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            assert rc == 1 and "[LAYER_TOKENS_PAINT]" in out, f"expected LAYER_TOKENS_PAINT for {fname}:\n{out}"

    # A step of the shadow ladder read off the theme paints nothing.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_tokens/src/shadow.pion"] = (
            "pub fn Theme::shadow(self : Theme, step : ShadowStep) -> Shadow { self.shadows[step.index()] }\n"
            "pub fn low(th : Theme) -> Shadow { th.shadow(ShadowStep::Xs) }\n"
            "pub fn dot(th : Theme, s : ShadowStep) -> Shadow { th.shadow(.Xs).or(th.shadow(s)) }\n"
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected a step read off the theme to pass:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_comment_string.pion"] = (
            "// v.ground(0) v.glass(None) <ui::Box bg={0xFF0000FFL} pad={11.0} radius={7.0} />\n"
            "/* multiline comment with .shapes(0) and .lines(0)\n"
            "   /* nested .ground(0) and import \"lg\" */\n"
            "   still commented .shapes(1) */\n"
            'pub fn SafeMol() -> String { "literal .shapes(0) and .ground(0)" }\n'
        )
        files["packages/desktop_tokens/src/comment_only.pion"] = (
            "// v.ground(0) and <ui::Box bg={0xFF0000FFL} />\n"
            "pub let safe_tok : Double = sp_8\n"
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected comment/string ignored by check_layers:\n{out}"
        rc_a, out_a = run_arch(root)
        assert rc_a == 0, f"expected comment/string ignored by check_arch:\n{out_a}"


def test_layer_direction():
    for fname, body, code in [
        ("packages/desktop_ui/src/a_up.pion", "pub fn UpAtom(p : Int) -> Int { Row(p) }\n", "[LAYER_ATOM_UP]"),
        ("packages/desktop_ui/src/a_up_jsx.pion", "pub fn UpAtom(parent : Int) -> Int { <Button in={parent} /> }\n", "[LAYER_ATOM_UP]"),
        ("packages/desktop_ui/src/m_up.pion", "pub fn UpMol(p : Int) -> Int { Button(p) }\n", "[LAYER_MOLECULE_UP]"),
        ("packages/desktop_ui/src/m_up_jsx.pion", "pub fn UpMol(parent : Int) -> Int { <Button in={parent} /> }\n", "[LAYER_MOLECULE_UP]"),
        ("packages/desktop_ui/src/m_up_jsx_q.pion", "pub fn UpMol(parent : Int) -> Int { <desktop_ui::Button in={parent} /> }\n", "[LAYER_MOLECULE_UP]"),
        ("packages/desktop_tokens/src/bad_imp.pion", 'import "desktop_ui"\npub let x : Int = 1\n', "[LAYER_TOKENS_UP]"),
        ("packages/desktop_icon_pack/src/bad_imp.pion", 'import "desktop_ui"\npub let x : Int = 1\n', "[LAYER_TOKENS_UP]"),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            assert rc == 1 and code in out, f"expected {code} for {fname}:\n{out}"

    # Valid JSX downward calls (molecule -> atom, molecule -> molecule) and shadowed params must pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_row.pion"] += "pub fn row_helper(p : Int) -> Int { p }\n"
        files["packages/desktop_ui/src/m_down_jsx.pion"] = (
            "pub fn DownMol(parent : Int) -> Int { <Row in={parent}><Label in={parent} /></Row> }\n"
        )
        files["packages/desktop_ui/src/a_shadow.pion"] = (
            "pub fn ShadowAtom(row_helper : (Int) -> Int, p : Int) -> Int { row_helper(p) }\n"
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected downward JSX & shadowed param allowed:\n{out}"


def test_layer_ratchet():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_paint.pion"] = "pub fn P(v : Int) -> Int { v.ground(0) }\n"
        files["scripts/desktop_layers_known.txt"] = "packages/desktop_ui/src/m_paint.pion 2\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "better than known, lower its line" in out, f"expected ratchet lower:\n{out}"
        check_layers.check_layers(root=str(root), update=True)
        rc2, out2 = run_layers(root)
        assert rc2 == 0, f"expected pass after --update:\n{out2}"


# --- check_arch: deps, foundation, test isolation --------------------------------------------------------------------

def test_deps_and_pure_logic():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_audit/pion.toml"] = (
            '[package]\nname = "desktop_audit"\n[dependencies]\ndesktop_ui = { workspace = true }\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_MANIFEST]" in out, f"expected audit->ui manifest fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/price_math.pion"] = 'import "view"\npub fn add(a : Int) -> Int { a }\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_PURE_LOGIC]" in out, f"expected pure logic fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/base.pion"] = (
            'import "desktop_tokens"\n'
            "pub fn bad_base() -> Double { desktop_tokens::row_gap }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_FOUNDATION_TOKEN]" in out, f"expected foundation token fail:\n{out}"


def test_isolation():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/bad_ref.pion"] = (
            'import "signals"\n'
            "let\n"
            "  hidden_counter\n"
            "  : signals::Ref[Int]\n"
            "  = signals::ref_new(0)\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_GLOBAL_REF]" in out, f"expected multiline global Ref fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/bad_hook.pion"] = "fn foo_probe() -> Int { 1 }\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_HOOK]" in out, f"expected undocumented test hook fail:\n{out}"


# --- check_arch: ladders & raw values --------------------------------------------------------------------------------

def test_raw_measures_and_ladders():
    cases_fail = [
        ("RAW_COLOR", "packages/desktop_ui/src/m_col.pion", "pub fn C() -> Int64 { 0xFF0000FFL }\n"),
        ("RAW_COLOR", "packages/desktop_ui/src/m_mask.pion", "pub fn C() -> Int64 { 0x000000FFL }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/a_rad.pion", "pub fn R(v : Int) -> Int { v.radius(view::Live::Is(8.0)) }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/m_rad_kw.pion", "pub fn R(v : Int) -> Int { surface(v, radius=12.0) }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/a_rad_jsx.pion", "pub fn R(p : Int) -> Int { <ui::Box in={p} radius={7.0} /> }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/m_sp.pion", "pub fn S(v : Int) -> Int { v.gap(view::Live::Is(12.0)) }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/m_pad.pion", "pub fn S(v : Int) -> Int { v.pad(8.0, 12.0) }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/a_pad_jsx.pion", "pub fn S(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} /> }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/a_combo_jsx.pion", "pub fn C(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} radius={7.0} bg={0xFF0000FFL} /> }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/a_combo_jsx.pion", "pub fn C(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} radius={7.0} bg={0xFF0000FFL} /> }\n"),
        ("RAW_COLOR", "packages/desktop_ui/src/a_combo_jsx.pion", "pub fn C(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} radius={7.0} bg={0xFF0000FFL} /> }\n"),
        ("UI_LOCAL_VALUE", "packages/desktop_ui/src/m_val.pion", "let local_pad : Double = 12.0\n"),
        ("WEIGHT_LITERAL", "packages/desktop_ui/src/m_wt.pion", "pub fn W(p : Int) -> Int { Label(p, weight=600) }\n"),
        ("TOKEN_LITERAL_SPACING", "packages/desktop_tokens/src/m_card.pion", "pub let card_pad : Double = 12.0\n"),
        ("GLYPH_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_icon : Double = 16.0\n"),
        ("RADIUS_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_r : Double = 8.0\n"),
        ("CONTROL_LADDER", "packages/desktop_ui/src/m_ctl.pion", "pub fn H() -> Double { desktop_tokens::ctl_m }\n"),
        ("CONTROL_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_btn_h : Double = ctl_s\n"),
        ("ROW_FIXED", "packages/desktop_ui/src/m_line.pion", "pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(desktop_tokens::row_m))) }\n"),
        ("ROW_FIXED", "packages/desktop_ui/src/m_line.pion", "pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(row_now(v, h)))) }\n"),
        ("CONTROL_LADDER", "packages/desktop_tokens/src/m_search.pion", "let search_large : ControlMetrics = ControlMetrics::{ h: mark_48, pad: sp_16 }\n"),
        ("CONTROL_LADDER", "packages/desktop_ui/src/m_ctl.pion", "fn m() -> Int { desktop_tokens::ControlMetrics::{ h: 1, pad: 2 } }\n"),
        ("CONTROL_LADDER", "packages/playground/src/desktop_page.pion", "fn head(v : Int) -> Int { v.height(view::Live::Is(Some(desktop_tokens::mark_36))) }\n"),
        ("CONTROL_LADDER", "packages/playground/src/desktop_page.pion", "fn menu_face(t : Int) -> Int { t.fixed(desktop_tokens::mark_32, desktop_tokens::mark_32) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a() -> Int { desktop_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a() -> Int {\n  let s : desktop_tokens::Shadow = { blur: 1, dy: 1, ink: 0 }\n  s\n}\n"),
        ("SHADOW_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_lift : Shadow = Shadow::{ blur: 1, dy: 1, ink: 0 }\n"),
        ("SHADOW_LADDER", "packages/desktop_tokens/src/kbd.pion", "pub let kbd_other : Shadow = Shadow::{ blur: 1, dy: 1, ink: 0 }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a() -> Int { desktop_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(v : Int) -> Int { cast(v, { blur: 8.0, dy: 4.0, ink: if v { 1 } else { 2 } }) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(x : Int) -> Int { desktop_tokens::Shadow::{ ..x, blur: 12.0, dy: 6.0 } }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(x : Int) -> Int { cast({ ..x, dy: 6.0 }) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((8.0, 4.0, 0))) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/base.pion", "fn other(v : Int) -> Int { v.shadow(view::Live::By(fn() { s })) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::By(fn() { (24.0, 8.0, ink()) })) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((s.blur, 8.0, s.ink))) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((s.blur, -4.0, s.ink))) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((blur_of(th), 4.0, s.ink))) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/slider.pion", "fn slider_knob_shadow() -> Int { desktop_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"),
        ("WORDS_SCALE", "packages/desktop_ui/src/m_words.pion", "pub fn W(v : Int) -> Double { desktop_tokens::word_w * desktop_tokens::type_scale() }\n"),
    ]
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"

    # A component's own row token is a row too; read through the density, or by its control step, it passes.
    for body, held in [
        ("pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(desktop_tokens::list_line_h))) }\n", True),
        ("pub fn L(v : Int) -> Int { v.height(view::Live::By(fn() { Some(row_now(v, desktop_tokens::list_line_h)) })) }\n", False),
        ("pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(th.row_h(desktop_tokens::list_line_h)))) }\n", True),
        ("pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(density.row_h()))) }\n", True),
        ("pub fn L(v : Int) -> Int { v.height(row_h(v, density.row_h())) }\n", False),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files["packages/desktop_tokens/src/controls.pion"] = "let ctl_m : Double = 32.0\npub let row_m : Double = ctl_m\n"
            files["packages/desktop_tokens/src/m_list.pion"] = "pub let list_line_h : Double = row_m\n"
            files["packages/desktop_ui/src/m_line.pion"] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert ("[ROW_FIXED]" in out) == held and rc == (1 if held else 0), f"ROW_FIXED {held}:\n{body}{out}"

    # A step's measures with a pad of their own, a mark on a surface of its own and both sizes of words read pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_ok.pion"] = (
            "fn m(at : Int) -> Int { desktop_tokens::ControlMetrics::{ ..at, pad: 2 } }\n"
            "fn s(v : Int) -> Int { look(desktop_tokens::type_scale_here(v), desktop_tokens::type_scale()) }\n"
        )
        files["packages/playground/src/desktop_page.pion"] = (
            "fn well(p : Int) -> Int { desktop_ui::Surface(p, children=fn(b) { b.fixed(desktop_tokens::mark_36, desktop_tokens::mark_36) }) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected a step's own pad, a mark's well and both scales to pass:\n{out}"

    # The table itself, a named state's own shadow, one with its ink faded and the other library's pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_tokens/src/shadow.pion"] = "fn step() -> Shadow { Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"
        files["packages/desktop_tokens/src/kbd.pion"] = "pub fn kbd_lip() -> Shadow { Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"
        files["packages/desktop_ui/src/a_ok.pion"] = (
            "fn a(s : Int) -> Int {\n  let f : desktop_tokens::Shadow = { ..s, ink: 0 }\n  let _ = desktop_tokens::Shadow::none()\n"
            "  paint::DropShadow::{ blur: 1 }\n  let _ = desktop_tokens::Shadow::{ ..s, ink: fade(0, 1) }\n"
            "  pose({ dx: 1, dy: 2 })\n}\n"
        )
        files["packages/desktop_ui/src/base.pion"] = "pub fn lift(v : Int) -> Int { v.shadow(view::Live::By(fn() { (s.blur, s.dy, s.ink) })) }\n"
        files["packages/playground/src/mobile_page.pion"] = (
            "fn a() -> Int { mobile_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"
            "fn b(v : Int) -> Int { v.shadow(view::Live::Is((sh.blur, sh.dy, sh.ink))) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected the shadow table, a named state and a faded shadow to pass:\n{out}"

    # Zero spacing/radius and symbolic token steps must pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_good.pion"] = (
            'import "desktop_tokens"\n'
            "let half_pi : Double = 1.570796\n"
            "pub fn Good(v : Int) -> Int {\n"
            "  let _ = v.radius(view::Live::Is(0.0))\n"
            "  let _ = v.radius(view::Live::Is(desktop_tokens::r_m))\n"
            "  let _ = v.gap(view::Live::Is(desktop_tokens::sp_8))\n"
            "  let _ = <ui::Box in={v} pad={desktop_tokens::sp_8} gap={0.0} radius={desktop_tokens::r_m} />\n"
            "  v.pad(0.0, 0.0)\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected valid ladder/zero calls to pass:\n{out}"


# --- check_arch: glass, motion, curves, presses, hover, optical ------------------------------------------------------

def test_measure_text_width_gate():
    def arch(files_extra):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files.update(files_extra)
            write_tree(root, files)
            return run_arch(root)

    # (1) bare ui::measure_text_width outside allowlist -> RED
    rc, out = arch(
        {
            "packages/desktop_ui/src/m_bad_measure.pion": (
                "pub fn btn_w(s : String, px : Double, w : Int) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=w)\n"
                "}\n"
            ),
        }
    )
    assert rc == 1 and "[MEASURE_WIDTH_UNWRAPPED]" in out, f"expected MEASURE_WIDTH_UNWRAPPED:\n{out}"

    # (2) ui::measure_text_width inside allowlisted file without style_bits= -> RED
    rc, out = arch(
        {
            "packages/desktop_ui/src/text.pion": (
                "pub fn words_w(s : String, px : Double, w : Int) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=w)\n"
                "}\n"
            ),
        }
    )
    assert rc == 1 and "[MEASURE_WIDTH_NO_STYLE]" in out, f"expected MEASURE_WIDTH_NO_STYLE:\n{out}"

    # (3) allowlisted files with style_bits=, plus comment/test elsewhere -> GREEN
    rc, out = arch(
        {
            "packages/desktop_ui/src/text.pion": (
                "pub fn words_w(s : String, px : Double, w : Int, bits : Int, t : Double) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=w, style_bits=bits, tracking=t)\n"
                "}\n"
            ),
            "packages/desktop_ui/src/a_steady_words.pion": (
                "pub fn steady_w(s : String, px : Double, w : Int, bits : Int, t : Double) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=w, style_bits=bits, tracking=t)\n"
                "}\n"
            ),
            "packages/desktop_ui/src/m_comment.pion": "// ui::measure_text_width(s, px)\n",
            "packages/desktop_ui/src/m_comment_test.pion": 'test "ok" { let _ = ui::measure_text_width("a", 12.0) }\n',
        }
    )
    assert rc == 0, f"expected clean allowlisted calls:\n{out}"


def test_glass_gate():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_glass.pion"] = 'import "lg"\npub fn G() -> Int { 0 }\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[GLASS_PACKAGE]" in out, f"expected GLASS_PACKAGE:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_bad_glass.pion"] = (
            'import "view"\n'
            "pub fn G(v : view::View) -> view::View { v.glass(view::Live::Is(None)) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[GLASS_OUTSIDE_ATOM]" in out, f"expected GLASS_OUTSIDE_ATOM:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_bad_glass_jsx.pion"] = (
            "pub fn G(p : Int, g : Int) -> Int { <ui::Box in={p} glass={g} /> }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[GLASS_OUTSIDE_ATOM]" in out, f"expected JSX GLASS_OUTSIDE_ATOM:\n{out}"


def test_motion_and_curves():
    cases_fail = [
        ("STEP_FADE_GAP", "packages/desktop_ui/src/m_tray.pion", "pub fn T() -> Int { tween(delay=tray_out_ms) }\n"),
        ("POLYLINE_ARC", "packages/desktop_ui/src/a_arc.pion", "pub fn A() -> Int { paint::line(paint::arc(0.0, 1.0, tol=paint::curve_tol(2.0))) }\n"),
        ("COARSE_CURVE_TOL", "packages/desktop_ui/src/a_arc.pion", "pub fn A() -> Int { paint::arc(0.0, 1.0) }\n"),
        ("COARSE_CURVE_TOL", "packages/desktop_ui/src/a_arc.pion", "pub fn A() -> Int { paint::arc(0.0, 1.0, tol=0.25) }\n"),
        ("PEN_FIXED_TOL", "packages/desktop_ui/src/a_pen.pion", "pub fn P() -> Int { Pen::new() }\n"),
        ("FIXED_STEP_CURVE", "packages/desktop_ui/src/a_loop.pion", "pub fn L() -> Double { let mut x = 0.0\n for i = 0; i < 16; i = i + 1 { x = x + dmath::cos(i.to_double()) }\n x }\n"),
        ("NO_OPTICAL_INK", "packages/desktop_ui/src/a_trim.pion", "pub fn W(v : Int) -> Int { v.words_optical_ink(true) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(w : Int, n : Int) -> Unit { w.go(n, 1.0, m_choose, velocity=2.0) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(w : Int, n : Int) -> Unit { w.put_at(n, 0.0, 1.0, m_choose, 3.0) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(w : Int, n : Int) -> Unit { w.go_from(n, 0.0, 1.0, m_choose) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(v : Int, on : () -> Bool) -> Unit { let _ = motion::moves_for(v, on, spec=m_choose) }\n"),
        ("OVERLAY_FOCUS", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int) -> Unit { headless::overlay(v)\n v.ask_focus(visible=true) }\n"),
        ("OVERLAY_FOCUS", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int) -> Bool { overlay_layer(v)\n v.tree.focused_now().1 }\n"),
        ("OVERLAY_FOCUS", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, f : Int) -> Unit { base_overlay_modal(v)\n f.focus() }\n"),
        ("WINDOW_KEYMAP", "packages/desktop_ui/src/tip.pion", "pub fn T(v : Int, m : Int) -> Int { v.keymap(m) }\n"),
        ("WINDOW_KEYMAP", "packages/desktop_ui/src/tip.pion", "pub fn T(v : Int, m : Int) -> Int {\n  v\n  .keymap (m)\n}\n"),
        ("FIELD_CONTROL", "packages/desktop_ui/src/knob.pion", "pub fn Knob(v : view::View, label? : () -> String, on_change~ : (Int) -> Unit) -> view::View { v }\n"),
        ("FIELD_CONTROL", "packages/desktop_ui/src/knob.pion", "// Knob(v)\npub fn Knob(\n  v : view::View,\n  label? : () -> String,\n  field~ : ui::Field,\n) -> view::View {\n  field_control(v)\n  v\n}\n"),
        ("FIELD_CONTROL", "packages/desktop_ui/src/knob.pion", "pub fn Knob(\n  v : view::View,\n  on_change~ : (Int) -> Unit,\n  label~ : () -> String = fn() { words_here(v).form.knob },\n) -> view::View { v }\n"),
        ("OFF_CONTROL", "packages/desktop_ui/src/knob.pion", "pub fn Knob(v : view::View, label~ : () -> String, disabled~ : () -> Bool = fn() { false }) -> view::View { v }\n"),
        ("POINTER_STILL", "packages/desktop_ui/src/rows.pion", "pub fn R(r : Int, s : Int) -> Unit { r.reacts(fn() { r.pointed() }, at_start=false, fn(now : Bool) { if now { s.set(1) } }) }\n"),
        ("POINTER_STILL", "packages/desktop_ui/src/rows.pion", "pub fn R(r : Int, s : Int) -> Unit {\n  r\n  .reacts (fn() { pressable_hovered(r) }, fn(over) { if over && s.on() { show(s) } })\n}\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/text.pion", "pub fn C(v : Int, x : Double) -> Double { if v.dir_is_rtl() { -x } else { x } }\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Double { if runs_rtl(v) { -x } else { x } }\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Double { if direction_of(v) == TextDirection::Rtl { -x } else { x } }\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Double { match v.dir_said() { Some(_) => -x; None => x } }\n"),
        ("LOGICAL_SIDES", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Int { v.padding(view::Live::Is((x, 0.0, 0.0, 0.0))) }\n"),
        ("LOGICAL_SIDES", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Int {\n  v\n  .margin (view::Live::By(fn() { let y = f(x)\n (0.0, y, g(x, y), y) }))\n}\n"),
        ("LOGICAL_SIDES", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int) -> Int { v.over(view::Live::Is(true), edges=(Some(0.0), Some(0.0), None, None)) }\n"),
        ("FIELD_TYPE_SCALED", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::style_size_of(v, s) }, line_by=fn() { desktop_tokens::field_line_of(v, s) }) }\n"),
        ("FIELD_TYPE_SCALED", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::field_size_of(v, s) }) }\n"),
        ("FIELD_WEIGHT", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::field_size_of(v, s) }, line_by=fn() { desktop_tokens::field_line_of(v, s) }, weight=desktop_tokens::w_regular) }\n"),
        ("FIELD_WEIGHT", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::field_size_of(v, s) }, line_by=fn() { desktop_tokens::field_line_of(v, s) }) }\n"),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, label~ : String) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, hint? : String) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(\n  parent : view::View,\n  on_go~ : (String) -> Unit,\n  title~ : String = "Card",\n) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, labels~ : (String, String) = ("Low", "High")) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn CardHost::show(self : CardHost, message : String) -> Unit { () }\n"),
        ("WORDS_NONE_ONCE", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, note~ : () -> String) -> view::View { if signals::untracked(note) != "" { row(parent) }\n parent }\n'),
        ("WORDS_NONE_ONCE", "packages/desktop_ui/src/card.pion", 'fn card_note(row : view::View, note : () -> String) -> Unit { if untracked(note) == "" { return }\n () }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_close(parent : view::View) -> Unit { let _ = Button(parent, label=fn() { "Close" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_count(n : Int) -> String { "\\{n} selected" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_state(name : String) -> String { "\\{name}, required" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/date_picker.pion", 'fn date_picker_none() -> String { "No date" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/calendar.pion", 'fn calendar_note() -> String { "Today" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_to(parent : view::View) -> Unit { let _ = Label(parent, text=fn() { "To" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_ok(parent : view::View) -> Unit { let _ = Button(parent, label=fn() { "OK" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_held(parent : view::View) -> Unit { let _ = Label(parent, text=memo(fn() { "Held" }, loc="card held")) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_send(parent : view::View) -> Unit { let _ = Shortcut(parent, key="Enter", label=fn() { "Send" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_rows(row : view::View) -> Unit { follow_eq(row, rows, fn(i : Int, _r : Row) -> String { "\\{i} bare" }, fn(slot, _r, _at) { let _ = Label(slot, text=fn() { "Empty" }) }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'pub fn CardWords::en() -> CardWords {\n  CardWords::{ close: "Close" }\n}\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'pub fn CardWords::zh() -> CardWords {\n  CardWords::{ close: "关闭" }\n}\n'),
        ("WORDS_NONE_ONCE", "packages/desktop_ui/src/card.pion", 'fn card_note(row : view::View, note : () -> String) -> Unit { let _ = Label(row, text=note).over(view::Live::By(fn() { note() == "" })) }\n'),
        ("WORDS_TABLE", "packages/desktop_tokens/src/a_card.pion", 'pub let card_none_said : String = "No data"\n'),
        ("WORDS_TABLE", "packages/desktop_tokens/src/a_card.pion", 'pub fn card_said(c : Int) -> String { "\\{c}% opacity" }\n'),
        ("ARRAYS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, rows~ : Array[CardRow]) -> view::View { parent }\n"),
        # (what the mobile library may leave out is no leave for the desktop's)
        ("ARRAYS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, detents~ : Array[Detent]) -> view::View { parent }\n"),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/number_pad.pion", "pub fn NumberPad(parent : view::View, mark~ : String) -> view::View { parent }\n"),
        # (a name the list keeps for one component is no other's)
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, room? : String) -> view::View { parent }\n"),
        # (an icon is a value, not its name)
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, icon? : String) -> view::View { parent }\n"),
    ]
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/tip.pion"] = "// v.keymap(m)\npub fn T(v : Int, f : Int) -> Int { v.on_key_first(f) }\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected a comment and on_key_first to pass:\n{out}"
        files["packages/desktop_ui/src/knob.pion"] = (
            "pub fn Knob(v : view::View, label? : () -> String, on_change~ : (Int) -> Unit, disabled~ : () -> Bool = off) -> view::View { v }\n"
            "pub fn Named(v : view::View, label~ : () -> String, on_change~ : (Int) -> Unit) -> view::View { v }\n"
            "pub fn Shown(v : view::View, label? : () -> String) -> view::View { v }\n"
            "pub fn Tooltip(v : view::View, disabled~ : () -> Bool = off) -> view::View { v }\n"
            "pub fn knob_item(label~ : String, disabled~ : () -> Bool = off) -> Int { 1 }\n"
        )
        files["packages/desktop_ui/src/field_test.pion"] = "fn field_test_controls() -> Array[Int] {\n  [one(fn(f) { let _ = Knob(f) })]\n}\n"
        files["packages/desktop_ui/src/turned_off_test.pion"] = "fn turned_off_slid() -> Array[Int] {\n  [one(fn(p, off, tell) { let _ = Knob(p, disabled=off) })]\n}\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected one tried in both lists, one named by its caller, one of no value and a tip to pass:\n{out}"
        files["packages/desktop_ui/src/rows.pion"] = (
            "// r.reacts(fn() { r.pointed() }, fn(now) { s.set(1) })\n"
            "pub fn R(r : Int, s : Int) -> Unit {\n"
            "  r.on_pointer_moved(fn() { s.set(1) })\n"
            "  r.reacts(fn() { r.pointed() }, fn(over : Bool) -> Unit { if !over { s.set(0) } })\n"
            "  r.reacts(fn() { s.get() }, fn(now) { if r.pointed() { s.set(now) } })\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected the pointer's own moving, a letting go and another reaction to pass:\n{out}"


def test_press_hover_cursor():
    cases_fail = [
        (
            "VISUAL_PRESSED",
            "packages/desktop_ui/src/a_btn.pion",
            "pub fn B(v : Int) -> Int { v.ground(view::Live::By(fn() { if v.pressed() { 1 } else { 0 } })) }\n",
        ),
        (
            "HELD_GATES_PRESS_SHOWN",
            "packages/desktop_ui/src/a_btn.pion",
            "pub fn B(v : Int) -> Int { v.ground(view::Live::By(fn() { if window_held() && v.press_shown() { 1 } else { 0 } })) }\n",
        ),
        (
            "HOVER_WITHOUT_PRESS",
            "packages/desktop_ui/src/a_btn.pion",
            "pub fn B(v : Int) -> Int { v.ground(view::Live::By(fn() { if v.pointed() { 1 } else { 0 } })) }\n",
        ),
        (
            "HOVER_CLICK_THROUGH",
            "packages/desktop_ui/src/m_row_act.pion",
            "pub fn R(v : Int, act : Int) -> Int { let _ = act.alpha(view::Live::By(fn() { if v.pointed() || v.focused() { 1.0 } else { 0.0 } }))\n act.on_press(fn() { () }) }\n",
        ),
        (
            "CURSOR_ON_STATIC",
            "packages/desktop_ui/src/m_static.pion",
            "pub fn S(v : Int) -> Int { v.cursor(view::Live::Is(view::Cursor::Hand)) }\n",
        ),
        (
            "CURSOR_ON_STATIC",
            "packages/desktop_ui/src/a_static_jsx.pion",
            "pub fn S(p : Int) -> Int { <ui::Box in={p} cursor={view::Cursor::Hand} /> }\n",
        ),
        (
            "HOVER_CLICK_THROUGH",
            "packages/desktop_ui/src/a_hover_jsx.pion",
            "pub fn H(p : Int, v : Int) -> Int { <ui::Box in={p} alpha={if v.pointed() || v.focused() { 1.0 } else { 0.0 }} on_press={fn() { () }} /> }\n",
        ),
    ]
    for i, cond in enumerate((
        "v.pointer_within() || v.focused()",
        "v.pointed_in() || v.focus_within()",
        "pressable_hovered(v) || v.has_focus_within()",
        "if v.press_shown() { return true }\n v.hovered() || v.focused()",
    )):
        cases_fail.append((
            "HOVER_FOCUS_UNSEEN",
            f"packages/desktop_ui/src/m_reveal_{i}.pion",
            f"pub fn R(v : Int) -> Int {{ let on = fn() {{ {cond} }}\n v }}\n",
        ))
    for i, body in enumerate((
        # (past closures within closures, told something, giving back a pair, in a JSX attribute, beside a lift's own hover)
        "let on = fn() { let a = fn() { let b = fn() { 1 }\n b() }\n v.pointer_within() || v.focused() }\n v",
        "control_face(v, rest=fn(th) { if v.pointed() || v.focused() { th } else { 0 } })",
        "let on = fn() -> (Bool, Bool) { (v.pointed(), v.focused()) }\n v",
        "<ui::Box in={v} width={if v.pointed() || v.focused() { 1.0 } else { 0.0 }} />",
        "let lit = pressable_lift(v, by=v, tint=fn() { 1.0 }, also=fn() { v.focused() || chosen() })\n v",
    )):
        cases_fail.append((
            "HOVER_FOCUS_UNSEEN",
            f"packages/desktop_ui/src/m_reveal_in_{i}.pion",
            f"pub fn R(v : Int) -> Int {{ {body} }}\n",
        ))
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"

    # The focus asked on its own, or in a closure of its own, is not beside the pointer.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_reveal_ok.pion"] = (
            "pub fn R(v : Int) -> Int {\n"
            "  let on = fn() { v.pointer_within() || focus_seen_in(v) }\n"
            "  let all = fn() { let caret = fn() { v.focused() }\n v.pointed() && caret() }\n"
            "  let held = fn() { v.focus_within() }\n"
            "  let told = fn() { let a = fn(x : Int) { v.focused() }\n v.pointed() }\n"
            "  let lit = pressable_lift(v, by=v, also=fn() { v.focus_shown() })\n"
            "  v\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected a focus asked apart from the pointer to pass:\n{out}"

    # Properly gated hover action + pressable hand cursor must pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_hover_ok.pion"] = (
            "pub fn H(v : Int, act : Int) -> Int {\n"
            "  let _ = v.ground(view::Live::By(fn() { if v.hovered() || v.press_shown() || v.focus_shown() { 1 } else { 0 } }))\n"
            "  let _ = act.alpha(view::Live::By(fn() { if v.hovered() || v.focus_shown() { 1.0 } else { 0.0 } }))\n"
            "  let _ = act.presses(view::Live::By(fn() { v.hovered() || v.focus_shown() }))\n"
            "  let _ = act.cursor(view::Live::Is(view::Cursor::Hand))\n"
            "  act.on_press(fn() { () })\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected properly gated hover/cursor to pass:\n{out}"


def test_optical_governance():
    cases_fail = [
        ("OPTICAL_LOCAL_FN", "packages/desktop_ui/src/a_opt.pion", "fn optical_dx(s : Double) -> Double { s }\n"),
        ("OPTICAL_LITERAL_DX", "packages/desktop_ui/src/m_opt.pion", 'pub fn O(p : Int) -> Int { Glyph(p, "chevron-right", dx=1.0) }\n'),
        ("OPTICAL_DISC_MISSING", "packages/desktop_ui/src/m_disc.pion", 'pub fn D(p : Int) -> Int { let _ = round_disc(p)\n Glyph(p, "chevron-right") }\n'),
        ("OPTICAL_DISC_MISSING", "packages/desktop_ui/src/m_disc_ic.pion", "pub fn D(p : Int) -> Int { let _ = round_disc(p)\n Glyph(p, invar_icons::chevron_right()) }\n"),
        (
            "OPTICAL_DISC_MISSING",
            "packages/desktop_ui/src/m_sq_disc.pion",
            'pub fn Sq(p : view::View) -> Unit {\n  let _ = p.box(fn(b : view::View) -> Unit {\n    let _ = b.fixed(d, d).center()\n    let _ = Glyph(b, name=invar_icons::arrow_up())\n  })\n}\n',
        ),
        # An automatic centring with a hand nudge stacked on it: in the call, or chained after it.
        ("OPTICAL_AUTO_STACKED", "packages/desktop_ui/src/m_stack_dx.pion", 'pub fn S(p : Int) -> Int { Glyph(p, name="play-filled", optical=.Auto, dx=tok) }\n'),
        (
            "OPTICAL_AUTO_STACKED",
            "packages/desktop_ui/src/m_stack_margin.pion",
            'pub fn S(p : Int) -> Int { Glyph(p, name="play-filled", optical=desktop_tokens::Optical::Auto).margin(view::Live::Is((1.0, 0.0, -1.0, 0.0))) }\n',
        ),
        (
            "OPTICAL_AUTO_STACKED",
            "packages/desktop_ui/src/m_stack_off.pion",
            'pub fn S(p : Int) -> Int { Glyph(p, name="send", optical=.Auto).drawn_off(view::Live::Is((0.5, 0.0))) }\n',
        ),
        (
            "MULTILINE_MIDDLE_ALIGN",
            "packages/desktop_ui/src/m_ml_bad.pion",
            'pub fn Ml(p : view::View) -> Unit {\n  let _ = p.box(fn(line : view::View) -> Unit {\n    let _ = line.row(view::Live::Is(true)).lines_up(view::Live::Is(Some(view::Along::Middle)))\n    let _ = Glyph(line, name="info")\n    let _ = Label(line, text=fn() { "x" }, lines=Lines::Max(2))\n  })\n}\n',
        ),
    ]
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_disc_ok.pion"] = (
            'pub fn D(p : Int) -> Int {\n'
            '  let _ = round_disc(p)\n'
            '  let _ = Glyph(p, name=invar_icons::chevron_right(), optical=.Auto)\n'
            '  let _ = Glyph(p, name=invar_icons::chevron_right()) // optical-exempt\n'
            '  Glyph(p, name=invar_icons::close())\n'
            '}\n'
            'pub fn Sq(p : view::View) -> Unit {\n'
            '  let _ = p.box(fn(b : view::View) -> Unit {\n'
            '    let _ = b.fixed(d, d).center()\n'
            '    let _ = Glyph(b, name="arrow-up", optical=desktop_tokens::Optical::Off)\n'
            '    let _ = Glyph(b, name="play-filled", optical=.Measured(desktop_tokens::optical_play_shift, 0.0))\n'
            '    let _ = Glyph(b, name="plus")\n'
            '    let _ = Glyph(b, name="arrow-up-down")\n'
            '  })\n'
            '}\n'
            'pub fn Auto(p : Int) -> Int { Glyph(p, name="send", optical=.Auto).alpha(shown) }\n'
            'pub fn Ml(p : view::View) -> Unit {\n'
            '  let _ = p.box(fn(line : view::View) -> Unit {\n'
            '    let _ = line.row(view::Live::Is(true)).lines_up_first_line(view::Live::Is(true))\n'
            '    let _ = Glyph(line, name="info")\n'
            '    let _ = Label(line, text=fn() { "x" }, lines=Lines::Max(2))\n'
            '  })\n'
            '}\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected said optical decisions / symmetric glyphs / optical-exempt / lines_up_first_line to pass:\n{out}"


# --- check_invar_rev -------------------------------------------------------------------------------------------------

def test_invar_rev():
    def manifest(rev):
        return f'[workspace.dependencies]\nview = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{rev}", subdir = "packages/view" }}\n'

    def lock(rev):
        return f'[[package]]\nname = "view"\ngit = "https://github.com/AFK-surf/invar.git"\nrev = "{rev}"\nref = "rev:{rev}"\n'

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "pion.lock": lock(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_A),
            "packages/desktop_shots/pion.lock": lock(REV_A),
        })
        rc, out = run_invar_rev(root)
        assert rc == 0, f"expected matching invar rev pass:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "pion.lock": lock(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_B),
            "packages/desktop_shots/pion.lock": lock(REV_B),
        })
        rc, out = run_invar_rev(root)
        assert rc == 1 and REV_B in out, f"expected mismatched invar rev fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "pion.lock": lock(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_A),
        })
        rc, out = run_invar_rev(root)
        assert rc == 1 and "no pion.lock" in out, f"expected missing lock fail:\n{out}"

    # Missing root pion.lock must fail non-zero.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_A),
            "packages/desktop_shots/pion.lock": lock(REV_A),
        })
        rc, out = run_invar_rev(root)
        assert rc == 1 and "missing root lock" in out, f"expected missing root lock fail:\n{out}"


# --- check_hygiene ---------------------------------------------------------------------------------------------------

def test_hygiene_rules():
    assert check_hygiene.private_reference("/" + "Users" + "/alice/dev/repo")
    assert check_hygiene.private_reference("see file" + "://local/path")
    assert check_hygiene.private_reference("read .agent" + "/skills/foo")
    assert check_hygiene.private_reference("ping dev-" + "office-1")
    assert check_hygiene.private_reference("mail alice@" + "acme.io")
    assert not check_hygiene.private_reference("mail lin@example.com")
    human = "Co-authored-by: Lin <12345+lin@users.noreply.github.com>"
    assert not check_hygiene.private_reference(human)
    assert check_hygiene.trailer.search("Co-Authored-" + "By: Bot <bot@example.com>")
    assert check_hygiene.has_disallowed_trailer(human)
    both = human + "\nCo-Authored-By: Lin Q <12346+lin-q@users.noreply.github.com>"
    assert not check_hygiene.has_disallowed_trailer(both, allow_github_squash_human=True)
    for name in ("Lin [BOT]", "Claude", "CoDeX", "Copilot", "Gemini", "Anthropic", "OpenAI"):
        assert check_hygiene.has_disallowed_trailer(
            f"Co-authored-by: {name} <12345+lin@users.noreply.github.com>", allow_github_squash_human=True
        ), name
    assert check_hygiene.pack_name(b'pub fn pack_name() -> String { "lucide" }') == b"lucide"
    assert check_hygiene.pack_name(b'// pub fn pack_name() -> String { "central" }\npub fn pack_name() -> String { "lucide" }') == b"lucide"


# --- gates.sh CLI ----------------------------------------------------------------------------------------------------

def test_gates_cli():
    gates = os.path.join(SCRIPT_DIR, "gates.sh")
    for args in [
        ["--native-only", "--commits", "HEAD"],
        ["--commits"],
        ["--unknown-flag"],
    ]:
        r = subprocess.run(["bash", gates, *args], capture_output=True, text=True)
        assert r.returncode == 2, f"expected exit 2 for {args}, got {r.returncode}: {r.stderr}"


def test_icon_ir():
    import check_icon_ir
    import icon_codec
    raw = bytes(range(256))
    assert icon_codec.unquote(icon_codec.literal(raw)[1:-1]) == raw
    # One run of two points. Its length is used even by a reader skipping this run.
    line = "#$######" + "###%##" + "N0N0N0N0"
    packed = icon_codec.pack(line)
    assert icon_codec.unpack(packed) == line
    try:
        icon_codec.unpack(packed[:12] + b"##" + packed[14:])
    except ValueError as error:
        assert str(error) == "wrong run length"
    else:
        raise AssertionError("accepted a zero-length run")
    # The set itself is held to the rules by `check_icon_ir.py`, beside this. Here a few made-up ones do.
    engine = (check_icon_ir.SRC/"draw.pion").read_text()
    data, n, drawings = 'fn invar_blob() -> String { "" }\n', 88, 1
    issues = lambda source=data, engine=engine, points=n: list(check_icon_ir.issues(source,engine,points,drawings,data))
    assert not issues()
    for arm in ('"link" | "chat"', '"chat" |\n      "link"', '_'):
        stub = f'pub fn icon_motion(name: String) {{\n  match name {{\n    {arm} => Still\n    "link" => StateMorph\n  }}\n}}'
        assert 'icon_motion: unreachable action link' in check_icon_ir.shadowed_actions(stub)
    for tail, error in [('if mode == 8 {}', 'drawing dispatch'),
                        ('match id { 12 => 1 }', 'drawing dispatch'),
                        ('let x=9.46875', 'coordinate in evaluator: 9.46875'),
                        ('let p=[1.0,2.0,3.0]', 'embedded geometry')]:
        assert error in issues(engine=engine+'\n'+tail)
    paired='fn icon_gesture_table() {\n  [\n    (["bell", "gong"], Dip),\n    (["bell-filled",\n      "gong"], Ring(14.0)),\n  ]\n}'
    assert list(check_icon_ir.shadowed_gestures(paired))==["icon_gesture: unreachable action bell-filled","icon_gesture: unreachable action gong"]
    motion='pub fn icon_motion(name : String) {\n  "bell" => Script\n}'
    gesture='fn icon_gesture_table() {\n    (["bell", "ghost"], Dip),\n}'
    assert list(check_icon_ir.stray_gestures(motion,gesture,["bell"]))==["icon_gesture: no icon called ghost","icon_gesture: bell already has a scene"]
    # Of what is new the one with neither a word nor a scene is named. What was there before rests on purpose.
    assert check_icon_ir.silent(motion,gesture,["bell","ghost","house","lamp"],["house"])==["lamp"]
    assert 'rail budget' in issues(points=check_icon_ir.MOST_POINTS*drawings+1)
    assert 'source budget' in issues(' '*(check_icon_ir.MOST_BYTES*drawings+1))
    assert 'stale drawing stream' in issues(data+' ')


def test_icon_corners():
    """What is a corner of a drawn curve and what is a round, and that the record of a drawing says it."""
    from icon_corners import SQUARE, STEPS, corners, verdicts
    from icon_geom import chain, circle_arc, fillet_chain, line
    from math import atan2, cos, degrees, radians, sin

    def plate(w, h, r):
        return chain(circle_arc(w-r,r,r,-90,0),line((w,r),(w,h-r)),circle_arc(w-r,h-r,r,0,90),line((w-r,h),(r,h)),
                     circle_arc(r,h-r,r,90,180),line((0,h-r),(0,r)),circle_arc(r,r,r,180,270),line((r,0),(w-r,0)))
    kinds = lambda kind, points, **more: [k for k in verdicts([(kind,0,0,points)],**more)[0][1] if k]
    box, bar = plate(12,9,2.5), chain(line((2,0),(8,0)),circle_arc(8,1,1,-90,90),line((8,2),(2,2)),circle_arc(2,1,1,90,270))
    assert kinds("P",box) == ["corner"]*4
    # What lives keeps its rounds, and a cup, whose rounds all but meet, is one round and no box.
    assert kinds("P",box,soft=True) == ["form"]*4
    cup = chain(line((0,0),(0,5)),circle_arc(4,5,4,180,90),line((4,9),(5,9)),circle_arc(5,5,4,90,0),line((9,5),(9,0)))
    assert kinds("U",cup) == ["form"]*2
    # The end of a bar in a mass is cut. A ring of the same form is a nought.
    assert kinds("P",bar) == ["end"]*2 and kinds("U",bar) == ["form"]*2
    assert [c[2] for c in corners([("P",0,0,bar)])[0]] == [SQUARE]*2
    # An elbow with long sides is a corner, with short ones an arm.
    elbow = lambda long: chain(line((0,0),(long,0)),circle_arc(long,3,3,-90,0),line((long+3,3),(long+3,3+long)))
    assert kinds("U",elbow(6)) == ["corner"] and kinds("U",elbow(2)) == ["form"]
    # Two waves of a line are no corners.
    wave = chain(circle_arc(2,2,2,180,360),circle_arc(6,2,2,180,0))
    assert "corner" not in kinds("U",wave)
    # A gear is the same all round, so that it stands as it stood when it has turned by a tooth.
    tooth = [(cos(a),sin(a)) for a in (radians(60*i) for i in range(6))]
    gear = chain(*[s for (c,d),(e,f) in zip(tooth,tooth[1:]+tooth[:1]) for s in (
        circle_arc(5*c,5*d,1,degrees(atan2(d,c))-90,degrees(atan2(d,c))+90),
        line((5*c-d,5*d+c),(5*e+f,5*f-e)))])
    assert len(set(kinds("P",gear))) == 1 and len({c[2] for c in corners([("P",0,0,gear)])[0]}) <= 1
    # The shoulders of a shield are corners, whatever its foot is; where one runs into a round it is of that round.
    foot = circle_arc(8,8,4,0,180)
    shield = chain(line((12,3.5),(12,8)),foot,line((4,8),(4,3.5)),circle_arc(5.5,3.5,1.5,180,270),line((5.5,2),(10.5,2)),
                   circle_arc(10.5,3.5,1.5,270,360))
    cup = chain(line((12,7),(12,8)),foot,line((4,8),(4,7)),circle_arc(5.5,7,1.5,180,270),line((5.5,5.5),(10.5,5.5)),
                circle_arc(10.5,7,1.5,270,360))
    assert kinds("V",shield).count("corner") == 2 and "corner" not in kinds("V",cup)
    # An even wave of a wide line keeps its rounds, a sign that goes up and down with tight ones has corners.
    zigzag = lambda r: fillet_chain([(4*i, 4*(i%2)) for i in range(5)], [0,r,r,r,0])
    assert set(kinds("U",zigzag(1.75))) == {"form"} and set(kinds("U",zigzag(.75))) == {"corner"}
    # Two corners with next to nothing between them end a bar as one round does, and are cut as one.
    blunt = chain(line((1,0),(8,0)),circle_arc(8,1,1,-90,0),line((9,1),(9,1.2)),circle_arc(8,1.2,1,0,90),line((8,2.2),(1,2.2)),
                  circle_arc(1,1.2,1,90,180),line((0,1.2),(0,1)),circle_arc(1,1,1,180,270))
    assert [c[2] for c in corners([("P",0,0,blunt)])[0]] == [SQUARE]*2
    # What is soft may be one part of a drawing and not the other.
    here, there = verdicts([("P",0,0,box),("P",1,0,[(x+20,y) for x,y in box])],soft=(1,))
    assert "corner" in here[1] and "corner" not in there[1]
    # The band in a frame has the frame's own corner behind it, which is no thing that stands before it.
    page, band = [(0,0),(12,0),(12,9),(0,9)], chain(circle_arc(9.5,2.5,2.5,-90,0),line((12,2.5),(12,3)),line((12,3),(0,3)),line((0,3),(0,2.5)),
                                                    circle_arc(2.5,2.5,2.5,180,270),line((2.5,0),(9.5,0)))
    assert {c[2] for c in corners([("B",0,10,page),("P",0,0,band)])[1]} == {c[2] for c in corners([("P",0,0,band)])[0]}
    # A corner stops before what stands in front of it, and alike ones stop alike.
    free, near = corners([("P",0,0,box)])[0], corners([("P",0,0,box),("P",0,0,[tuple(v+12.5 if i == 0 else v-3.5 for i,v in enumerate(p)) for p in plate(3,3,1)])])[0]
    assert [c[:2] for c in free] == [c[:2] for c in near] and len({c[2] for c in near}) == 1
    assert all(c[2] < STEPS for c in free) and near[0][2] > free[0][2]
    # What comes only while it moves is not there to run into.
    beside = [("P",0,0,box),("P",1,0,[tuple(v+12.5 if i == 0 else v-3.5 for i,v in enumerate(p)) for p in plate(3,3,1)])]
    assert corners(beside)[0] == near and corners(beside,hidden=(1,))[0] == free


def test_icon_list():
    import check_icon_ir
    import gen_invar_icons as gen
    import icon_catalog as catalog
    head='[Food] lemon\n'
    icons=lambda text: catalog.read(text).icons
    rows=icons(head+'# fruit\nlemon  citrus sour\nheart*\n')
    assert catalog.names(rows)==['lemon','heart','heart-filled'] and rows[0].words==('citrus','sour')
    for text,why in {
        'lemon':'stands in no category',
        head+'lemon\nlemon':'there already',
        head+'lemon-filled':'write `lemon*`',
        head+'lemon 2026-01':'is not `name',
        head+'Lemon':'is not `name',
        head+'lemon lemon':'search word',
        head+'lemon sour sour':'search word',
        head+'lemon\n'+head:'is there twice',
        '[Food]\nlemon':'is not `[Category] icon`',
        head+'heart':'none of its icons',
    }.items():
        try: catalog.read(text)
        except ValueError as e: assert why in str(e), (text,str(e))
        else: raise AssertionError(text)
    # A renamed icon is a lost one, and so is a solid name that is no longer given.
    assert catalog.gone(icons(head+'lemon\nheart'),rows)==['heart-filled']
    now=gen.browsing()
    assert not list(check_icon_ir.listed(now)) and not list(check_icon_ir.listed(now,gen.CATALOG))
    assert 'stale list' in ' '.join(check_icon_ir.listed(now+' '))
    assert 'lemon: give it at least 3 search words' in ' '.join(check_icon_ir.listed(now,catalog=rows))
    for word,room in (('citrus',True),('unquestionably',False)):
        said=' '.join(check_icon_ir.listed(now,catalog=[rows[0]._replace(words=[word]*4)]))
        assert room != (f'{rows[0].name}: its search words take more than two lines' in said), said
    assert 'lemon-pie: a public name' in ' '.join(check_icon_ir.listed(now,icons('[Food] lemon-pie\nlemon-pie')))
    # A new icon takes the next number, wherever its name stands: the rest keep theirs, whatever order they are given in.
    was=['up','lemon','heart','lemon']
    assert gen.in_order({'lemon','heart','up','apple','pie'},['up'],was)==['up','lemon','heart','apple','pie']
    assert gen.in_order({'lemon','up'},['up'],[])==['up','lemon'] and gen.in_order({'heart','up'},['up'],was)==['up','heart']
    # Rows added at the end of the list are all in its last category. A few that are meant there are let be.
    fruit,wear='[Food] lemon\n'+''.join(f'lemon{n}\n' for n in ('','-pie','-tea','-ice')),'[Clothes] cap\ncap\n'
    new=lambda many: ''.join(f'lemon-{n}\n' for n in range(many))
    late=lambda text: ' '.join(check_icon_ir.listed(now,icons(fruit+wear),icons(text)))
    assert '[Clothes]: 9 new icons stand here' in late(fruit+wear+new(9))
    assert 'stand here' not in late(fruit+wear+new(8)) and 'stand here' not in late(fruit+new(9)+wear)
    assert 'stand here' not in late(fruit+wear+new(9).replace('\n','-logo\n'))


def test_icon_craft():
    import gen_invar_icons as gen
    import icon_quality as quality
    frame=[(1,1),(15,1),(15,15),(1,15)]
    red={
        "hard corner":[("B",0,4,frame)],
        "no counter, draw it solid":[("B",0,4,[(1,1),(4,1),(4,15),(1,15)])],
        "no counter, draw a solid dot":[("C",0,0,[(8,8),(1.75,0)])],
        "dot radius":[("K",0,0,[(8,8),(.5,0)])],
        "marks, at most":[("L",0,0,[(1.75,y),(14.25,y)]) for y in range(2,9)],
    }
    for message,parts in red.items():
        assert any(message in e for e in quality.craft("probe",dict(parts=parts))), message
    assert not quality.craft("probe",dict(parts=[("B",0,14,frame)]))
    # A divider that reaches a wall is a seam. A mark in the open is not.
    plate=("B",0,14,frame)
    assert not gen.interior_run(("G",0,0,[(6,2),(6,14)]),[plate])
    assert gen.interior_run(("G",0,0,[(6,8),(10,8)]),[plate])
    diamond=("B",0,8,[(8,1),(15,8),(8,15),(1,8)])
    assert not gen.interior_run(("G",0,0,[(5,5),(11,11)]),[diamond])


def test_logos_in_colour():
    from gen_invar_logos import faults
    good=('<svg xmlns="http://www.w3.org/2000/svg" color="#000" data-dark="#fff" viewBox="0 0 16 16"><defs><linearGradient id="oak-a">'
          '<stop stop-color="#fff"/></linearGradient></defs><path fill="currentColor" d="M1 1h9z"/><path fill="url(#oak-a)" d="M2 2h9z"/></svg>\n')
    assert not list(faults("oak-logo",good))
    for was,to in [(' viewBox="0 0 16 16"',' viewBox="0 0 16 12"'),(' viewBox',' onload="f()" viewBox'),("</defs>","</defs><script/>"),
                   ("</defs>","</defs><path style=\"fill:red\"/>"),('id="oak-a"','id="a"'),("url(#oak-a)","url(#oak-b)"),
                   ("url(#oak-a)","url(https://example.com/a.svg)"),(' color="#000" data-dark="#fff"',""),('"currentColor"','"#000"'),
                   ("<path","words<path"),("<path",'<path color="#000"'),("</svg>\n","</svg>"),
                   ("</defs>",'</defs><svg viewBox="0 0 1 1"/>'),('stop-color="#fff"','stop-color="color(display-p3 1 1 1)"')]:
        assert list(faults("oak-logo",good.replace(was,to,1))),(was,to)


_LOGO_SEEN_OFF = None


def _logo_turned_worker(off):
    return _LOGO_SEEN_OFF(off)


def test_icon_logos():
    from math import dist,pi
    import gen_invar_icons as gen
    import icon_quality as quality
    import icon_trace as trace
    # A circle said in many small curves is two circles, a side said in many pieces one line, and a corner stays one.
    k=.5523*6
    round_=f"M14 8C14 {8+k} {8+k} 14 8 14S2 {8+k} 2 8 {8-k} 2 8 2 14 {8-k} 14 8Z"
    way=trace.fewer(trace.loops(round_)[0],.02)
    assert len(way)<=4 and all(s[0]=="A" and dist(s[1],(8,8))<.02 and abs(s[2]-6)<.02 for s in way)
    way=trace.fewer(trace.loops("M2 2L5 2.01 9 2 14 2V14H2Z")[0],.02)
    assert [s[0] for s in way]==["L"]*4
    # A mark is one plate at every pen, of the size and in the place of the others.
    plate=lambda x0,x1,side=quality.HOLDS: dict(parts=[("P",0,side,[(x0,x0),(x1,x0),(x1,x1),(x0,x1)])],solid=[],given=True)
    assert not list(quality.faults("probe",plate(1,15)))
    for wrong in (plate(3,13),plate(1.5,15.5),plate(1,15,side=0)):
        assert list(quality.faults("probe",wrong))
    # What is written down of a mark is the same on every machine: the last digits of a number turn none of its steps.
    import sys
    from pathlib import Path
    from icon_shards import shard_zzzz_logos as logos
    loops=logos.loops
    pinned={Path(gen.icon_tones.__file__).with_name(f"{name}.py") for name in ("icon_tones","icon_draw","icon_geom")}
    orig_read_bytes=gen.icon_tones.Path.read_bytes
    cached={p: orig_read_bytes(p) for p in pinned}
    def cached_read_bytes(self):
        data=cached.get(self)
        return data if data is not None else orig_read_bytes(self)
    def seen(off):
        logos.loops=lambda d,scale=1,*at: loops(d,scale*(1+off),*at)
        found={}
        try:
            gen.icon_tones.Path.read_bytes=cached_read_bytes
            logos.draw(lambda name,*_,**__: found.update({name:gen.icon_tones.mark({name:gen.drawing(name,*_,**__)})}))
        finally:
            gen.icon_tones.Path.read_bytes=orig_read_bytes
            logos.loops=loops
        return found
    import multiprocessing
    if sys.platform == "linux" and "fork" in multiprocessing.get_all_start_methods():
        global _LOGO_SEEN_OFF
        _LOGO_SEEN_OFF = seen
        with multiprocessing.get_context("fork").Pool(processes=3) as pool:
            plain, *others = pool.map(_logo_turned_worker, (0, 1e-13, -1e-12))
    else:
        plain, *others = [seen(off) for off in (0, 1e-13, -1e-12)]
    for got in others:
        turned=[name for name,was in got.items() if was!=plain[name]]
        assert not turned, f"the last digit of a number decides how these are drawn: {turned}"
    # A sign counts 88 sides. A drawing of more says the rest as curves.
    many=[(i/40,0) for i in range(3*100+1)]
    said=gen.straights("Cubic",many)
    assert len(said)==100 and sum(said)==88


def test_icon_cut():
    import gen_invar_icons as gen
    import icon_geom as geo
    import icon_quality as quality
    # A name on a list of exceptions is one that the rule would refuse.
    for names,rule in ((quality.MANY,quality.craft),(quality.CORNERS,quality.cut),(quality.SOLID,quality.slab),(quality.SMALL,quality.stature)):
        kept=names.copy()
        names.clear()
        try:
            idle=[name for name in kept if not rule(name,gen.master(name))]
        finally:
            names.update(kept)
        assert not idle, f"no exceptions any more: {idle}"
    # A mark taken over is excused from the rules it breaks, and from no other.
    for name,rules in quality.TAKEN.items():
        broken={fault.split(":")[0] for fault in quality.every_fault(name,gen.master(name))}
        assert broken==rules, f"{name} breaks {sorted(broken)} and is excused from {sorted(rules)}"
    square=[(1,1),(15,1),(15,15),(1,15)]
    probe=lambda op,pts: " ".join(quality.cut("probe",dict(parts=[(op,0,0,pts)])))
    assert not probe("V",geo.fillet_chain(square,2.5,True))
    assert "ladder" in probe("V",geo.fillet_chain(square,2.6,True))
    assert "ladder" in probe("C",[(8,8),(6.9,0)])
    assert "tangent" in probe("U",geo.chain(geo.circle_arc(8,8,3,180,270),geo.line((8,5),(12,6))))
    # Half a disc has two points where its flat side meets the round one, and no name is excused from easing them.
    from icon_cut import box, common, disc, ease, plates
    half=common(disc(7.5,8,3.75),box(7.5,0,16,16,0))
    states=[n for n in gen.MASTER_ORDER if n.startswith("status-")]
    refused=lambda shape: [n for n in states if n!="status-alert" and quality.cut(n,dict(parts=list(plates(1,shape))))]
    assert "status-busy" in refused(half) and "status-stalled" in refused(half)
    assert not refused(ease(half,.5))
    # A polygon of true corners is a drawing. One of shallow turns fakes a round.
    ring=lambda n,r: [geo.polar(8,8,r(i),360*i/n) for i in range(n)]
    built=lambda pts: quality.construction("probe",dict(parts=[("B",0,3,pts)]))["violations"]
    assert built(ring(16,lambda i:7)) and built(ring(24,lambda i:7-i%3*.1))
    # A wheel with square teeth is one, too: four corners a tooth, and all of them real.
    cog=[geo.polar(8,8,r,60*i+a) for i in range(6) for r,a in ((5.25,-27),(7,-16),(7,16),(5.25,27))]
    assert not built(cog)
    # Wheels on a belt join on tangents, whether they turn the same way or not.
    left,right=(4.5,5,3.5),(11.5,5,3.5)
    notch=geo.valley(left[:2],3.5,right[:2],3.5,.75,-1)
    assert notch[1] < 5
    assert not probe("V",geo.belt(left,(*notch,-.75),right,(8,13.5,1)))
    try:
        geo.belt((8,8,5),(8,9,1),(3,3,1))
    except ValueError:
        pass
    else:
        raise AssertionError("a wheel inside another has no common tangent")


def test_icon_plates():
    from math import dist
    import icon_cut as ic
    import icon_geom as geo
    import icon_quality as quality

    near=lambda a,b: abs(a-b) < 1e-6
    on=lambda p,c,r: near(dist(p,c),r)
    # A bite is a circle, and what is left are still arcs of the two circles.
    bitten=ic.cut(ic.disc(8,8,7),ic.disc(14,3,3))
    assert len(bitten)==1 and near(sum(map(ic.area,bitten+ic.common(ic.disc(8,8,7),ic.disc(14,3,3)))),
                                   ic.area(ic.disc(8,8,7)[0]))
    assert all(on(p,(8,8),7) or on(p,(14,3),3) for s in bitten[0] for p in (ic.first(s),ic.last(s)))
    # A halo is even: the edge of a grown disc stands one unit off all round.
    assert all(on(ic.first(s),(8,8),4) for s in ic.grow(ic.disc(8,8,3))[0])
    # Taking the corners off leaves rounds of the ladder and tangent joints.
    eased=ic.plates(0,ic.ease(bitten,.5))
    assert not quality.cut("probe",dict(parts=list(eased)))
    assert ic.inside(ic.disc(8,8,3),(8,8)) and not ic.inside(ic.disc(8,8,3),(12,8))
    # A corner steps down the ladder to fit, and a plate under a quarter is refused.
    assert {s[2] for s in ic.ease(ic.box(1,1,3,3,0),2)[0] if s[0]=="A"}=={1}
    try:
        ic.ease(ic.box(1,1,1.4,1.4,0))
    except ValueError:
        pass
    else:
        raise AssertionError("a corner off the ladder")

    # A line that shares an edge with the plate under it antialiases that row twice.
    seam=lambda y: quality.seam(dict(parts=[*ic.plates(0,ic.box(1,4,12,12)),("L",0,0,[(6,y),(14,y)])],solid=[]))
    assert seam(11.25) and not seam(11.) and not seam(12.75)
    # A full square is a unit smaller than a circle, and nothing is a miniature.
    stature=lambda shape: quality.stature("probe",dict(parts=list(ic.shell(0,shape))))
    assert stature(ic.box(1,1,15,15,2)) and not stature(ic.box(1.5,1.5,14.5,14.5,2))
    assert not stature(ic.disc(8,8,7)) and stature(ic.disc(8,8,6))
    # A mark in it does not take it out of the rule, whatever line draws the mark.
    marked=lambda kind,r: quality.stature("probe",dict(parts=[*ic.shell(0,ic.disc(8,8,r)),(kind,0,0,[(6.5,8),(9.5,8)])]))
    assert all(marked(kind,6) and not marked(kind,7) for kind in quality.STRAIGHT)
    # The outline of an object is not its solid.
    slab=lambda shape,*dots: quality.slab("probe",dict(parts=[*ic.plates(0,shape),*dots]))
    assert slab(ic.box(2,2,14,14)) and not slab(ic.box(1,5,15,10)) and not slab(ic.cut(ic.box(2,2,14,14),ic.disc(8,8,4)))
    assert slab(ic.disc(8,8,4)) and not slab(ic.disc(8,8,4),("K",0,0,[(8,8),(1.5,0)]))  # a dot on it is a hole
    # A struck icon keeps at every pen what the usual one leaves beside the strike, and no dot is cut in two.
    struck=lambda *row: quality.struck(dict(parts=[row,ic.SLASH]))
    assert struck("K",0,0,[(8,8),(1.75,0)]) and struck("E",0,0,[(8,6),(4.5,4.5),(0,3.1416)])
    assert not struck("E",0,0,[(8,6),(5.25,5.25),(0,3.1416)])
    # No part of a mark is thinner beside a heavy pen.
    mark=lambda wide,dot: quality.thicker(dict(parts=[("I",1,wide,[(8,6),(8,8)]*3),("O",1,0,[(8,11),(1,0),(8,11),(dot,0)])],solid=[]))
    assert mark(1.25,1) and mark(1.5,.75) and not mark(1.5,1)
    # What goes round stays in the box, the arms of its head too.
    head=lambda x,y,a: quality.orbit(dict(parts=[("L",0,0,[(x-a,y),(x,y),(x,y-a)])],pivots=[]))
    assert head(13,4.25,2.5) and not head(11.7,4.3,2.25)
    # An arrow head has white in its mouth. On a ring that bends into it one side is narrower than the other.
    arrow=lambda reach,way=0: quality.heads(dict(parts=[("L",0,0,[(2,8),(13.6,8)]),("L",0,0,geo.arrowhead((14.25,8),way,reach))]))
    assert arrow(2) and not arrow(2.5) and not arrow(1.5,180)
    # Its line stops before the tip: a square end at the tip pokes out beside the point.
    assert "square" in quality.heads(dict(parts=[("L",0,0,[(2,8),(14.25,8)]),("L",0,0,geo.arrowhead((14.25,8),0))]))[0]
    ring=geo.circle_arc(8,8,6.25,36,315)
    bent=("L",0,0,geo.arrowhead(ring[-1],45,3.5/2**.5))
    assert quality.heads(dict(parts=[("U",0,0,ring),bent])) and not quality.heads(dict(parts=[(op,0,0,p) for op,p in zip("US",geo.round_arrow())]))
    # A strike that passes near the corner of a box finds no crumb there: the walls end where they meet.
    box=("B",0,10,[(1,3.5),(15,3.5),(15,14),(1,14)])
    assert not quality.struck(dict(parts=[box,("X",0,1.,[(2.875,1.875),(13.625,12.625)])]))

    probe=lambda *shapes: " ".join(quality.air(dict(parts=list(ic.plates(0,*shapes)),solid=[])))
    left=ic.box(1,1,7,15)
    assert not probe(left,ic.box(8,1,15,15))
    assert "between two plates" in probe(left,ic.box(7.5,1,15,15))
    assert "overlap" in probe(left,ic.box(6,3,15,13))
    assert not probe(ic.box(1,1,15,15),ic.disc(8,8,3))
    # A mark joins its frame or keeps three quarters clear of it. It never grazes.
    framed=lambda y: " ".join(quality.air(dict(parts=[*ic.shell(0,ic.box(1,1,15,15)),*ic.plates(1,ic.disc(8,y,1))],solid=[])))
    assert not framed(4.25) and not framed(3)
    assert "a mark and its frame" in framed(3.75)

    # A hole that a solid was cut with belongs to the part whose mark lies in it, and the rim of the plate to nobody.
    face=ic.disc(8,8,7)
    eyes,mouth=[ic.disc(5.5,6.5,1),ic.disc(10.5,6.5,1)],ic.box(5,10,11,12,1)
    drawing=dict(parts=[*ic.shell(0,face),*ic.plates(1,*eyes),*ic.plates(2,mouth)],hidden=(),
                 solid=ic.plates(0,ic.cut(face,*eyes,mouth)))
    whose=lambda rows: sorted(part for _,part,_,_ in rows)
    assert whose(drawing["solid"])==[0]*4 and whose(quality.owned(drawing))==[0,1,1,2]
    # A part that is not there at rest owns nothing, and neither does a mark beside the hole.
    assert whose(quality.owned(dict(drawing,hidden=(1,))))==[0,0,0,2]
    beside=dict(drawing,parts=[*ic.shell(0,face),*ic.plates(1,ic.disc(8,3.5,1))])
    assert whose(quality.owned(beside))==[0]*4


def test_icon_ends():
    import icon_cut as ic
    import icon_geom as geo
    import icon_place
    from icon_place import held
    import icon_quality as quality
    from check_icon_ir import loose_hinges

    drawn=lambda *parts,solid=(),pivots=((8,8),): dict(parts=list(parts),solid=list(solid),pivots=list(pivots),body=None,turned=[])
    # Two things that do not touch are three quarters apart, whatever draws them.
    slit=lambda y: quality.stand(drawn(ic.pen((2,4),(14,4)),ic.pen((2,y),(14,y))))
    assert slit(6) and not slit(6.25) and not slit(5)
    # A mark in a frame too, whose line takes a pen and a half of the way to it; a drawing with a stem and a dot is not passed over.
    frame=ic.shell(0,ic.box(1,1,15,15))
    for mark in (lambda y: [ic.pen((6,y),(10,y),part=1)], lambda y: [("I",1,1.75,[(8,7),(8,y)]*3),("O",1,0,[(8,4),(.75,0)]*2)]):
        assert quality.stand(drawn(*frame,*mark(12.25))) and not quality.stand(drawn(*frame,*mark(12)))
    # Ink ends in a circle, and a sharp corner takes a larger one by itself.
    wedge=lambda r: quality.tips(drawn(*ic.plates(0,ic.poly([(2,7),(14,8),(2,9)],r))))
    assert not wedge(.25) and "ends in a point" in quality.tips(drawn(("P",0,0,_closed([(2,7),(14,8),(2,9)]))))[0]
    assert quality.specks("probe",drawn(*ic.plates(0,ic.disc(8,8,.5)))) and not quality.specks("probe",drawn(*ic.plates(0,ic.disc(8,8,.75))))
    # A cross of 2.5 units is a blot at 12 px, one of 3.5 has white between its arms.
    for reach, failed in ((1.25, True), (1.75, False)):
        for kind in quality.STRAIGHT:
            cross = [(kind,0,0,[(12-reach,12-s*reach),(12+reach,12+s*reach)]) for s in (1,-1)]
            assert bool(quality.badges("probe",drawn(*cross)))==failed, kind
    # One pen. The same line is wide as ink and narrow as a cut, whatever was done to it before.
    rule,hoop=ic.bar((4,8),(12,8)),ic.ring(8,8,4)
    for line in (rule,hoop,ic.arc(8,8,3,0,90),ic.turn(rule,30),ic.mirror(rule)):
        assert not quality.weight(drawn(*ic.plates(0,line)))
        assert quality.weight(drawn(*ic.plates(0,list(line))))
    plus,cross=ic.join(rule,ic.bar((8,4),(8,12))),ic.join(ic.disc(8,8,3),ic.bar((8,2),(8,14)))
    span=lambda shape: max(q[0]-p[0] for loop in shape for s in loop if s[0]=="A" for p,q in [sorted((ic.first(s),ic.last(s)))])
    assert abs(span(plus)-1)<.01 and abs(span(ic.inked(plus))-1.5)<.01
    assert any(s[0]=="A" and abs(s[2]-.75)<1e-6 for loop in cross for s in loop)
    slot=ic.cut(ic.box(2,2,14,14),rule)
    assert {s[2] for s in slot[1] if s[0]=="A"}=={.5} and quality.weight(drawn(*ic.plates(0,ic.bar((4,8),(12,8),1.))))
    assert not quality.weight(drawn(*ic.plates(0,ic.box(2,2,4,4),ic.box(6,6,7.5,7.5))))
    # A line keeps its axes for the pen, so it is as bold or as light as the setting.
    assert [op for op,*_ in ic.plates(0,ic.shift(ic.turn(rule,30),1),hoop,ic.disc(8,8,1))]==["L","U","P"]
    assert ic.plates(0,rule)[0][3]==[(4.75,8),(11.25,8)] and ic.plates(0,ic.cut(rule,ic.disc(8,8,1)))[0][0]=="P"
    # A line stops inside the wall it meets, or its end is a bump on the outside.
    wall=ic.shell(0,ic.box(2,2,14,14))
    assert quality.pokes(drawn(*wall,("G",0,0,[(8,2.25),(8,13)])))
    assert not quality.pokes(drawn(*wall,("G",0,0,[(8,3),(8,13)]))) and not quality.pokes(drawn(*wall,("L",0,0,[(8,1),(8,13)])))
    # A line drawn a little short or a little deep is brought to its place in the wall.
    for run,ends in (([(8,2.25),(8,13.75)],[(8,3),(8,13)]),([(8,1),(8,2.75)],[(8,1),(8,2.5)]),([(4,8),(12,8)],[(3,8),(13,8)]),([(6,8),(10,8)],[(6,8),(10,8)])):
        got=held([*wall,("L",0,0,run)])[-1][3]
        assert all(abs(p-q)<.01 for a,b in zip(got,ends) for p,q in zip(a,b)),got
    # One that comes from outside and looks out as a nub in the white goes back. A short tick across the wall stays.
    for run,end,bad in (([(8,-1),(8,4)],2.5,True),([(8,1),(8,3.5)],3.5,False),([(8,-1),(8,6)],6,False)):
        line=("L",0,0,run)
        assert bool(quality.pokes(drawn(*wall,line)))==bad
        assert abs(held([*wall,line])[-1][3][-1][1]-end)<.01,held([*wall,line])[-1]
    # Where an open line meets another one it ends on its axis, whether that is straight or bent, or its round end looks out on the other
    # side. One that comes to where the other ends is its foot, and what goes further on meant to.
    post=("L",0,0,[(8,2),(8,14)])
    for run,end in (([(2,8),(8.5,8)],8),([(2,8),(8,8)],8),([(2,14),(8.5,14)],8.5),([(2,8),(9.25,8)],9.25)):
        for kind in "LS":
            assert abs(held([post,(kind,1,0,run)])[-1][3][-1][0]-end)<.01,(kind,run)
    hoop=("U",0,0,geo.circle_arc(8,8,4,-60,60))
    assert abs(held([hoop,("L",0,0,[(4,8),(12.5,8)])])[-1][3][-1][0]-12)<.02
    # The wall is measured as it is drawn. A line that comes to it slanting goes further in, or it leaves a nick.
    roof=ic.shell(0,ic.poly([(8,1),(15,14),(1,14)],[.75,.75,.75]))
    ends=[held([*frame,("L",0,0,[(8,9),(12.4,9)])])[-1][3][-1][0] for frame in (roof,)]
    assert 11.4<ends[0]<12 and not quality.pokes(drawn(*roof,("L",0,0,[(8,9),(ends[0],9)]))),ends
    assert quality.pokes(drawn(*roof,("L",0,0,[(8,9),(ends[0]+.6,9)])))
    # Two plates that lie on each other in part cancel out where they meet. One inside the other is a hole on purpose.
    disc=lambda x,r: ic.plates(0,ic.disc(x,8,r))
    for other,part,bad in ((disc(10,4),0,True),(disc(6,1),0,False),(disc(13,1),0,False),(ic.plates(1,ic.disc(10,8,4)),1,False)):
        assert bool(quality.clash(drawn(*disc(6,4),*other)))==bad,(other[0][3][0],part)
    # Two parts of one body that ends where the other begins are one ink: no corner there is a corner of the drawing. Any further in they
    # lie on each other, and any further off both corners are seen.
    whole,core=ic.ease(ic.join(ic.disc(8,8,4),ic.box(8,6.5,15,9.5,1)),.5),ic.disc(8,8,4)
    for grown,bad in ((.0005,""),(-.5,"overlap"),(.5,"ends in a point")):
        ink=[*ic.plates(0,core),*ic.plates(1,ic.cut(whole,ic.grow(core,grown)))]
        met=" ".join([*quality.cut("probe",dict(parts=ink)),*quality.air(dict(parts=ink,solid=[])),*quality.tips(dict(parts=ink))])
        assert (bad in met) if bad else not met,(grown,met)
    # A thorn that only touches another part is one.
    thorn=[*ic.plates(0,ic.box(2,10,14,14)),("P",1,0,_closed([(6,3),(10,3),(8,10)]))]
    assert any("8.00,10.00" in fault for fault in quality.tips(dict(parts=thorn))) and any("8.00,10.00" in fault for fault in quality.cut("probe",dict(parts=thorn)))
    # A line of ink inside a body of the solid is not seen: it is cut out there. One that looks out is seen, and so is one in a hole.
    box,tick=ic.plates(0,ic.box(2,2,14,14)),[(5,8),(7,10),(11,6)]
    for kind,rows,bad in (("L",box,True),("S",box,True),("G",box,False),("L",ic.plates(0,ic.cut(ic.box(2,2,14,14),ic.disc(8,8,4.5))),False)):
        assert bool(quality.drowned(dict(drawn(),solid=[*rows,(kind,1,0,tick)])))==bad,kind
    assert not quality.drowned(dict(drawn(),solid=[*box,("L",1,0,[(8,8),(16,8)])]))
    # What rocks has one hinge, what moves a mark has a mark, and a mark that swells has room.
    said=lambda word,drawing: list(loose_hinges(f'fn icon_gesture_table() {{\n    (["probe"], {word}),\n}}',{"probe":drawing}))
    body,mark=ic.shell(0,ic.box(2,2,14,14)),lambda r: ic.plates(1,ic.disc(8,8,r))
    assert said("Rock(Swung,11.0)",drawn(*body,pivots=[(8,2),(8,14)])) and not said("Rock(Swung,11.0)",drawn(*body,pivots=[(8,2)]))
    assert "without a hinge" in said("Rock(Swung,11.0)",drawn(*body,pivots=()))[0]
    assert said("Slosh(20.0)",drawn(*body)) and not said("Slosh(20.0)",drawn(*body,*mark(2)))
    # What turns once and stays turned looks as it did, or the last frame is another drawing.
    long=ic.shell(0,ic.box(2,4,14,12))
    assert "beside itself" in said("Twist",drawn(*long))[0] and not said("Twist",drawn(*body))
    assert not said("Spin(180.0)",drawn(*long))
    # The renderer pulls a rounded wheel back to the reach of its points, so it is measured as it is drawn.
    teeth=[p for a in range(0,360,60) for p in geo.spin(((6,2.75),(6,1),(10,1),(10,2.75)),a)]
    assert "beside itself" in said("Spin(120.0)",drawn(("B",0,3,teeth)))[0] and not said("Spin(120.0)",drawn(("B",0,3,geo.reaching(teeth,3))))
    assert "its hinge" in said("Spin(180.0)",drawn(*long,pivots=[(8,8.04)]))[0]
    assert said("Pulse(Quick,0.15)",drawn(*body,*mark(3.75))) and not said("Pulse(Quick,0.15)",drawn(*body,*mark(2.5)))
    # What runs along a line is a line of the pen. Cut out of a plate it stands still, and only an area comes out in two pieces.
    for word in ("Flow(Climbs,1.25)","Press(Button,Bursts,1.0,0.0,1.5,0.0)"):
        for kind,run,bad in (("G",[(5,8),(11,8)],True),("Q",[(5,8),(7,6),(9,10),(11,8)],True),("Q",[(5,8),(7,6),(9,10),(5,8)],False),("L",[(5,8),(11,8)],False)):
            assert any("a line that flows" in fault for fault in said(word,dict(drawn(*body,*mark(1),("L",2,0,[(5,8),(11,8)])),solid=[*body,(kind,2,0,run)])))==bad,(word,kind)
    # What goes over the rim of a ball is an area, and what trails is a part of its own.
    for line,bad in (("L",[(6,8),(10,8)]),True),(("Q",[(5,8),(7,6),(9,10),(11,8)]),True),(("Q",[(5,8),(7,6),(9,10),(5,8)]),False),(None,False):
        mark_=[(line[0],1,0,line[1])] if line else mark(1)
        assert any("goes over its rim" in fault for fault in said("Roll(360.0)",drawn(*body,*mark_)))==bad,line
    assert "needs 2 parts" in said("Trail(Swung,0.0,0.0,8.0,67.0)",drawn(*body))[0] and not said("Trail(Swung,0.0,0.0,8.0,67.0)",drawn(*body,*mark(2),pivots=[(8,2),(8,8)]))
    # What rolls about its length has its pivots on that, and a fin on either side.
    fins=lambda x: (*ic.plates(1,ic.box(11,9,14,13)),*ic.plates(2,ic.box(x,9,x+3,13)),*ic.plates(3,ic.disc(8,15,1)))
    hull=ic.shell(0,ic.box(5,2,11,13))
    for x,pivot,bad in ((2,(8,14),None),(11,(8,14),"on either side"),(2,(9,14),"beside the line")):
        faults_=said("Launch(0.0,0.0)",drawn(*hull,*fins(x),pivots=[(8,8)]*3+[pivot]))
        assert bool(faults_)==bool(bad) and all(bad in fault for fault in faults_),(x,pivot,faults_)
    assert "beside the line" in said("Wield(Flick,45.0,1.5)",drawn(*body,*mark(2),pivots=[(4,12),(8,9)]))[0]
    assert not said("Wield(Flick,45.0,1.5)",drawn(*body,*mark(2),pivots=[(4,12),(9,7)]))
    assert "needs 2 parts" in said("Dangle(9.0)",drawn(*body))[0] and not said("Dangle(9.0)",drawn(*body,*mark(2),pivots=[(8,12),(8,8)]))
    # A wheel is seen to turn by what is on it, and white is not seen on a line, nor black on a disc.
    wheel,spoke=[*body,("K",0,0,[(8,8),(3,0)])],[(6,8),(10,8)]
    for kind,bad in (("G",False),("S",True)):
        assert bool(said("Ride(1.5)",dict(drawn(*wheel,("L",1,0,spoke)),hidden=(1,),solid=[*wheel[-1:],(kind,1,0,spoke)])))==bad,kind
    assert [op for op,*_ in quality.carved([*wheel[-1:],("G",1,0,spoke)])]==["K","G"]
    # What bends with marks cut out of it bends as one, so it stands on one foot.
    white=("G",1,0,[(5,8),(11,8)])
    assert said("Sway(Gust(150.0),11.0,40.0)",drawn(*body,white,pivots=[(8,14),(8,8)])) and not said("Sway(Gust(150.0),11.0,40.0)",drawn(*body,white,pivots=[(8,14),(8,14)]))
    # A line on an object is carved out of the body, and drawn with the pen where there is none.
    kinds=[op for op,*_ in quality.carved([*body,("G",0,0,[(5,8),(11,8)]),("G",0,0,[(0,1),(0,15)])])]
    assert kinds==["V","G","L"]
    # A drawing stands where the eye finds its middle, at most one unit from where it was drawn.
    low=drawn(*ic.shell(0,ic.box(2,3.5,14,15)))
    seat=icon_place.placed(low)
    assert icon_place.offset(low)[1]==(0,-1) and icon_place.offset(seat)[1]==(0,0)
    assert seat["pivots"]==[(8,7)]
    # One drawn half off the canvas comes back in, though its far edge is still outside after a step.
    lost=drawn(*ic.shell(0,ic.box(-1,1.5,12,14.5)))
    assert icon_place.offset(lost)[1]==(2.5,0)


def _closed(points):
    from icon_geom import line,chain
    return chain(*[line(a,b) for a,b in zip(points,points[1:]+points[:1])],closed=True)


def test_icon_classification():
    import check_icon_similarity as similarity
    import gen_invar_icons as gen
    import icon_draw as draw
    import icon_tones

    frame = ("B",0,0,[(1,1),(15,1),(15,15),(1,15)])
    free = ("G",1,0,[(5,8),(11,8)])
    joined = ("G",1,0,[(2,8),(11,8)])
    assert gen.interior_run(free,[frame,free])
    assert not gen.interior_run(joined,[frame,joined])
    assert not gen.interior_run(free,[free])
    # A hand stays on its axle, whichever of its ends that is. A mark that touches no other stays where its middle is.
    up,away,back = (("L",part,0,pts) for part,pts in ((1,[(8,8),(8,5)]),(2,[(8,8),(10,9)]),(2,[(10,9),(8,8)])))
    assert gen.held_end(up,[frame,up,away])==0 and gen.held_end(back,[frame,up,back])==-1
    assert gen.held_end(up,[frame,up,free]) is None
    assert draw.shrunk("L",[(8,8),(8,5)],.5,0)==[(8,8),(8,5.5)] and draw.shrunk("L",[(8,8),(8,5)],.5)==[(8,7.5),(8,5.5)]
    # A body goes along the line of an open frame: its corners are then the frame's in every look.
    assert ":" in next(row for row in icon_tones.KEPT.read_text().splitlines() if row.startswith("square-plus "))
    names = ["info","info-filled","diff","status-online","history","clock","status-alert","bell","bell-filled","archive","settings"]
    rows = [dict(name=n,private=".85",oss=".50",generic="False",bucket="other",
                 construction="original",passed="False") for n in names]
    checked = similarity.triage(rows,names)
    for row in checked:
        assert row["raw_generic"]=="False" and row["raw_bucket"]=="other"
        assert row["raw_construction"]=="original" and row["raw_passed"]=="False"
        assert not row["passed"] and row["private"]==".85"
        exempt = row["name"].removesuffix("-filled") in ("info","diff","status-online","history","clock","status-alert")
        assert row["feature_pending"] != exempt and not row["review_required"]
        assert (row["bucket"]=="spec-primitive") == exempt
    # The name alone cannot grant an exception.
    dial = ("C",0,0,[(8,8),(7,0)])
    for endpoint in [(9.65,7.05), (11.3,9.9), (8,8)]:
        hands = [("G",1,0,[(8,8),endpoint]),("G",2,0,[(8,8),(8,5)])]
        assert not similarity.constrained("clock",dict(parts=[dial,*hands]))
    assert not similarity.constrained("info",dict(parts=[frame,free]))
    assert not similarity.constrained("diff",dict(parts=[free]*3))
    try:
        similarity.triage(rows[:-1],names)
        raise AssertionError("incomplete raster audit accepted")
    except ValueError:
        pass


def test_circle_construction():
    import math
    import gen_invar_icons as gen
    import icon_geom as geom
    import icon_quality as quality

    def check(path):
        assert len(path)%3 == 1
        for i in range(0,len(path)-1,3):
            assert quality.cubic_kind(path[i:i+4]) in ("circle", "line")
            if i or path[0]==path[-1]:
                prev = path[i-1] if i else path[-2]
                u = quality._sub(path[i],prev)
                v = quality._sub(path[i+1],path[i])
                assert abs(quality._cross(u,v))<1e-8 and quality._dot(u,v)>0

    for sweep in (-360,-125,45,90,180,270,360):
        check(geom.circle_arc(8,8,4,30,30+sweep))
    check(geom.stadium((4,4),(9,10),2))
    check(geom.four_circle_star(8,8,7,.5))
    check(geom.gear_from_circles(8,8,6,7.1,5.6,1.25,2.3))
    check(geom.fillet_chain([(0,0),(0,4),(4,4),(4,0)],2,True))
    check(geom.fillet_chain([(0,0),(3,4),(6,4),(7,2)],[.7,1]))
    check(geom.concentric_clip(8,8,3,4))
    check(geom.concentric_clip(8,8,2.5,3.25,outer_end=3.75))
    shell = geom.gear_from_circles(8,8,6,7.1,5.78,1.12,2.12)
    assert len(shell)==73 and geom.clockwise_shell(shell[::-1])==shell
    settings = gen.master("settings")
    for kind in ("V", "P"):
        one, other = (gen.record("settings", {**settings, "parts": [(kind,0,0,way)]}, [0]) for way in (shell, shell[::-1]))
        assert one == other
    for angle in (0,90,180,270):
        symmetric = geom.ellipse_arc(8,8,6,2,angle-45,angle+45)
        assert quality.cubic_kind(symmetric,True)=="ellipse"
    for side in (-1,1):
        p, angle = geom.circle_circle_intersect((0,0),5,(6,0),5,side)
        assert math.dist(p,(3,4*side))<1e-8 and 73<angle<74
        t = geom.circle_line_tangent((0,0),3,(5,0),side)
        assert math.isclose(math.dist(t,(5,0)),4)
        for inner in (False,True):
            a,b = geom.two_circle_tangent((0,0),2,(7,0),1,side,inner=inner)
            assert abs(quality._dot(a,quality._sub(b,a)))<1e-8
            assert math.isclose(math.dist((7,0),b),1)
            assert (a[1]*b[1]<0)==inner

    for fn,args in [(geom.circle_arc,(0,0,0,0,45)),
                    (geom.clockwise_shell, ([(0,0)]*4,)),
                    (geom.clockwise_shell, (geom.circle_arc(8,8,6,0,90),)),
                    (geom.circle_line_tangent,((0,0),3,(1,0),1)),
                    (geom.two_circle_tangent,((0,0),3,(1,0),1,1)),
                    (geom.circle_circle_intersect,((0,0),3,(8,0),2,1)),
                    (geom.fillet_chain,([(0,0),(0,1),(1,1)],2))]:
        try:
            fn(*args)
        except ValueError:
            continue
        raise AssertionError("invalid construction accepted")

    arc = geom.ellipse_arc(8,8,6,2,20,90)
    for op in "VUTPFQ":
        sample = dict(parts=[(op,0,0,arc)])
        assert quality.construction("other",sample)["violations"]==1
        assert quality.construction("database",sample)["violations"]==0
    assert quality.cubic_kind([(0,0),(1,1),(2,-1),(3,0)])=="inflection"
    assert quality.cubic_kind([(0,0),(1,0),(-1,0),(3,0)])=="backtracking"
    assert quality.cubic_kind([(0,0)]*4)=="degenerate"
    for h in (.1,.8):
        assert "kappa=" in quality.cubic_kind([(1,0),(1,h),(h,1),(0,1)])
    polygon = [geom.polar(8,8,6,t) for t in range(0,180,15)]
    for op in "BL":
        assert quality.construction("sample",dict(parts=[(op,0,0,polygon)]))["violations"]==1


def test_icon_quality():
    import icon_quality as quality
    import check_icon_similarity as similarity
    import gen_invar_icons as gen

    assert quality.contact_errors("git-branch",[12,12,30],set())
    assert not quality.contact_errors("git-branch",[54],set())
    for d in (.3,1.,1.5):
        errors = quality.contact_errors("git-branch",[12,30],set(),[(0,1,d)])
        assert any("open seam" in e for e in errors)
    assert not quality.contact_errors("lock",[35,1],{1},[(0,1,.75)])
    assert quality.contact_errors("printer",[40,50],set())
    assert not quality.contact_errors("archive",[57,5],set())
    assert quality.contact_errors("other",[10,1.9],set())
    assert not quality.contact_errors("other",[10,1.9],{1})
    sample = dict(hero=True, name="x", base="x", pixels_ok=True, contact_ok=True,
                  g1_ok=True, distinct_ok=True, gap_ok=True, stroke=1.5, corner="R3",
                  raw_gap=True, joint_samples=0, gap_policy="pass")
    assert quality.review_findings(sample)==dict(failed="", blocking="", advisory="")
    for key in ("contact","g1","distinct","pixels"):
        assert quality.review_findings({**sample,key+"_ok":False})["blocking"]==key
    heavy = dict(sample, hero=False, stroke=2, raw_gap=False, joint_samples=3)
    assert quality.review_findings(heavy)==dict(failed="", blocking="", advisory="gap")
    sharp = dict(sample, hero=False, corner="R0Sharp", gap_ok=False, gap_policy="block")
    assert quality.review_findings(sharp)==dict(failed="gap", blocking="", advisory="gap")
    assert quality.review_findings(dict(sharp,pixels_ok=False))["blocking"]=="pixels"
    assert quality.gap_policy(1.5,False,.3)=="block"
    assert quality.gap_policy(2,False,.5)=="warn"
    assert quality.gap_policy(2,False,None)=="warn"
    assert quality.gap_policy(2,False,128/255)=="block"
    assert quality.gap_policy(2,True,.9)=="pass"
    for a,b in [("more","more-horizontal"),("git-pr","git-pull-request"),("check-circle","status-done"),("archive","status-archive")]:
        hit, = quality.collisions({a:31,b:31})
        assert hit["identical"] and hit["alias"] == (a!="archive")
    assert not list(quality.collisions({"a":1023,"b":511}))
    assert list(quality.collisions({"a":2047,"b":1023}))
    assert gen.KINDS["F"] == ("Cubic","open-outline-closed-fill")
    hit, = quality.collisions({"refresh":31,"rotate-cw":31})
    hits = [dict(hit,size=pt,scale=scale) for pt in (16,20,24) for scale in ("1x","4x")]
    quality.classify_collisions(hits)
    assert all(h["policy"]=="block" for h in hits)
    hits[0]["identical"]=False
    quality.classify_collisions(hits)
    assert all(h["policy"]=="warn" for h in hits)
    line = ([(0,0),(4,0)],False)
    for dy,angle,failed in [(0,0,False),(.5,0,True),(0,.5,True),(0,.2,False)]:
        curve = ([(4,dy),(5,dy+angle),(6,dy+2*angle),(7,1)],False)
        assert bool(quality.continuity("undo-dot",[line,curve]))==failed
    frame = ("B",0,0,[(1,1),(15,1),(15,15),(1,15)])
    dot = ("K",0,0,[(8,8),(1,0)])
    assert gen.dotted_frame([frame,dot])
    upper = ("B",0,0,[(1,1),(15,1),(15,6),(1,6)])
    lower = ("B",0,0,[(1,7),(15,7),(15,15),(1,15)])
    assert gen.dotted_frame([upper,lower,dot])
    assert not gen.dotted_frame([upper,frame,dot])
    assert not gen.dotted_frame([upper,dot,lower])
    assert not gen.dotted_frame([upper,lower,("X",0,0,[(1,1),(15,15)]),dot])
    assert not gen.dotted_frame([frame,dot,("U",0,0,[(3,3),(4,4)])])
    names = ["archive","archive-filled","server","checkpoint"]
    rows = [dict(name=n,private=".85",oss=".50",generic="False",bucket="other",
                 construction="original",passed="False") for n in names]
    data = {r["name"]:r for r in rows}
    for n in names:
        for lib in similarity.LIBRARIES:
            data[n][lib] = ".51"
            data[n][lib+"_key"] = "outline/archive"
    data["archive"]["remixicon_key"]="unrelated"
    data["archive-filled"]["phosphor_key"]="unrelated"
    data["archive-filled"]["remixicon_key"]="unrelated"
    data["server"]["private_feature"]="distinctive nonstandard detail"
    data["checkpoint"].update(private_feature="another detail",tabler=".80")
    similarity.triage(rows,names)
    assert data["archive"]["convention"] and not data["archive"]["review_required"]
    assert not data["archive-filled"]["convention"] and data["archive-filled"]["feature_pending"]
    assert data["server"]["review_required"] and not data["checkpoint"]["review_required"]
    assert data["checkpoint"]["oss_max"]==.80 and data["checkpoint"]["raw_oss"]==".50"


def main():
    tests = [
        ("clean baseline", test_clean_baseline),
        ("icon budget and primitives", test_icon_ir),
        ("corners of drawn curves", test_icon_corners),
        ("icon list", test_icon_list),
        ("icon craft", test_icon_craft),
        ("icon logos", test_icon_logos),
        ("logos in colour", test_logos_in_colour),
        ("icon circle cut", test_icon_cut),
        ("icon plates and air", test_icon_plates),
        ("icon ends, hinges and seats", test_icon_ends),
        ("circle construction and curve diagnostics", test_circle_construction),
        ("icon construction and raw similarity", test_icon_classification),
        ("icon joints, gaps, duplicate masks, G1 and reference evidence", test_icon_quality),
        ("layer painting & comments", test_layer_painting_and_comments),
        ("overlay release table coverage", test_overlay_release_rows),
        ("layer direction (atom/molecule/tokens)", test_layer_direction),
        ("layer ratchet", test_layer_ratchet),
        ("deps, pure logic & foundation tokens", test_deps_and_pure_logic),
        ("prod/test isolation", test_isolation),
        ("raw colors/radius/spacing/weight/token ladders", test_raw_measures_and_ladders),
        ("glass single-atom gate", test_glass_gate),
        ("measure_text_width gate", test_measure_text_width_gate),
        ("motion fade gap & curves", test_motion_and_curves),
        ("press, hover click-through & cursor", test_press_hover_cursor),
        ("optical alignment governance", test_optical_governance),
        ("single invar rev gate", test_invar_rev),
        ("public repo hygiene", test_hygiene_rules),
        ("gates.sh CLI validation", test_gates_cli),
    ]
    print(f"selftest_gates: running {len(tests)} suite(s)")
    for name, fn in tests:
        case(name, fn)
    print(f"selftest_gates: all {len(tests)} suite(s) PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
