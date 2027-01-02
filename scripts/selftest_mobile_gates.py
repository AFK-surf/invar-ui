#!/usr/bin/env python3
"""Red/green counterexample selftest for `check_layers.py`, `check_arch.py`, `check_showcase.py`, strict Playground
gating, the arguments of `gates.sh` and the icon pack gate of `check_hygiene.py`.

Runs exclusively in isolated temporary directories so the repository working tree is never modified.
usage: python3 scripts/selftest_gates.py
"""
import contextlib
import io
import os
import platform
import re
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_mobile_arch as check_arch
import check_mobile_layers as check_layers
import check_showcase


def write_tree(root: Path, files: dict):
    for rel, content in files.items():
        p = root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")


def base_fixture():
    return {
        "packages/mobile_tokens/pion.toml": '[package]\nname = "mobile_tokens"\n[dependencies]\n',
        "packages/mobile_tokens/src/metrics.pion": "pub let rule_w : Double = 1.0\n",
        "packages/mobile_tokens/src/date_sheet.pion": "pub let date_disc : Double = 40.0\n",
        "packages/mobile_tokens/src/transaction_row.pion": "pub let tx_strike_h : Double = 1.0\n",
        "packages/mobile_ui/pion.toml": (
            '[package]\nname = "mobile_ui"\n[dependencies]\nmobile_tokens = { workspace = true }\n'
            '[dev-dependencies]\nmobile_audit = { workspace = true }\n'
        ),
        "packages/mobile_ui/src/base.pion": (
            'import "mobile_tokens"\n'
            "pub fn base_rule() -> Double { mobile_tokens::rule_w }\n"
        ),
        "packages/mobile_ui/src/text.pion": (
            'import "mobile_tokens"\n'
            "pub fn Label(parent : Int) -> Int { let _ = mobile_tokens::rule_w\n parent }\n"
        ),
        "packages/mobile_ui/src/a_day.pion": (
            'import "mobile_tokens"\n'
            "pub fn DayMark(v : Int) -> Int { let _ = mobile_tokens::date_disc\n v.shapes(0) }\n"
        ),
        "packages/mobile_ui/src/a_ok.pion": (
            'import "view"\n'
            "pub fn OkAtom(v : view::View, share : () -> Double) -> view::View {\n"
            "  let _ = view::Role::Button\n"
            "  let _ = share()\n"
            "  let _ = v.lines(view::Live::Is([]))\n"
            "  v.shapes(view::Live::Is([]))\n"
            "}\n"
        ),
        "packages/mobile_ui/src/button.pion": "pub fn Button(parent : Int) -> Int { parent }\n",
        "packages/mobile_ui/src/amount_edit.pion": 'import "text"\npub fn amount_raw(s : String) -> String { s }\n',
        "packages/mobile_ui/src/m_share_rows.pion": "pub fn share(x : Int) -> Int { x }\n",
        "packages/mobile_ui/src/snap_carousel.pion": (
            "pub fn SnapCarousel[T : Eq](parent : Int, items : Array[T]) -> Int { let _ = items\n parent }\n"
        ),
        "packages/mobile_ui/src/ok_test.pion": (
            'import "mobile_audit"\n'
            'import "signals"\n'
            "let test_counter : signals::Ref[Int] = signals::ref_new(0)\n"
        ),
        "packages/mobile_pages/pion.toml": (
            '[package]\nname = "mobile_pages"\n[dependencies]\n'
            'mobile_tokens = { workspace = true }\nmobile_ui = { workspace = true }\n'
            '[dev-dependencies]\nmobile_audit = { workspace = true }\n'
        ),
        "packages/mobile_pages/src/home.pion": (
            'import "mobile_ui"\n'
            "pub fn HomePage(p : Int) -> Int { mobile_ui::Label(p) }\n"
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


def case(name, fn):
    try:
        fn()
        print(f"  ok   {name}")
    except AssertionError as e:
        print(f"  FAIL {name}: {e}")
        raise


def test_clean_baseline():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, base_fixture())
        rc_l, out_l = run_layers(root)
        assert rc_l == 0, f"expected layers pass, got {rc_l}:\n{out_l}"
        rc_a, out_a = run_arch(root)
        assert rc_a == 0, f"expected arch pass, got {rc_a}:\n{out_a}"


def test_shapes_and_lines_layer_gate():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/m_bad.pion"] = "pub fn BadMol(v : Int) -> Int { v.shapes(0) }\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "m_bad.pion" in out, f"expected .shapes( fail in molecule:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/m_bad_lines.pion"] = "pub fn BadMol(v : Int) -> Int { v.lines(0) }\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "m_bad_lines.pion" in out, f"expected .lines( fail in molecule:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_pages/src/bad_page.pion"] = "pub fn BadPage(v : Int) -> Int { v.shapes(0) }\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "bad_page.pion" in out, f"expected .shapes( fail in page:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/m_comment_string.pion"] = (
            '/* multiline comment with .shapes(0) and .lines(0)\n'
            '   /* nested .ground(0) */\n'
            '   still commented .shapes(1) */\n'
            'pub fn SafeMol() -> String { "literal .shapes(0) and .lines(0)" }\n'
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected comment/string .shapes(/.lines( ignored:\n{out}"


def test_multiline_binding_and_comments():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_multiline.pion"] = (
            'import "signals"\n'
            "let\n"
            "  hidden_counter\n"
            "  : signals::Ref[Int]\n"
            "  = signals::ref_new(0)\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_GLOBAL_REF]" in out and "hidden_counter" in out, (
            f"expected multiline Ref caught:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/commented_multiline.pion"] = (
            'import "signals"\n'
            "/*\n"
            "let\n"
            "  commented_counter : signals::Ref[Int] = signals::ref_new(0)\n"
            "*/\n"
            "pub fn LocalOk() -> Int {\n"
            "  let local_ref : signals::Ref[Int] = signals::ref_new(0)\n"
            "  local_ref.v\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected commented/local Ref allowed:\n{out}"


def test_global_counter_and_hook():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_counter.pion"] = (
            "let amount_field_measured : signals::Ref[Int] = signals::ref_new(0)\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_GLOBAL_REF]" in out, f"expected global counter caught:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_hook.pion"] = "fn reset_layout_count() -> Unit { () }\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_HOOK]" in out, f"expected test hook caught:\n{out}"


def test_generic_constructor_and_per_fn_scoping():
    # Generic constructor called from atom -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/a_bad_generic.pion"] = (
            "pub fn BadAtom(p : Int) -> Int {\n"
            "  SnapCarousel\n"
            "    [String]\n"
            "    (\n"
            "      p, []\n"
            "    )\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_ATOM_UI_CALL]" in out and "SnapCarousel" in out, (
            f"expected multiline generic constructor call from atom caught:\n{out}"
        )

    # Multiline call `Button\n  (` in atom -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/a_bad_multiline_call.pion"] = (
            "pub fn BadMulti(p : Int) -> Int {\n"
            "  Button\n"
            "    (\n"
            "      p\n"
            "    )\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_ATOM_UI_CALL]" in out and "Button" in out, (
            f"expected multiline Button call from atom caught:\n{out}"
        )

    # Sibling function parameter `share` MUST NOT exempt illegal `share(1)` in another function -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/a_sibling_param.pion"] = (
            "fn ok_helper(share : () -> Double) -> Double {\n"
            "  share()\n"
            "}\n"
            "pub fn bad_sibling() -> Int {\n"
            "  share(1)\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_ATOM_UI_CALL]" in out and "a_sibling_param.pion:5" in out and "share" in out, (
            f"expected sibling param NOT to exempt call in bad_sibling:\n{out}"
        )


def test_foundation_reads_business_token():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/text.pion"] = (
            'import "mobile_tokens"\n'
            "pub fn Label(p : Int) -> Int { let _ = mobile_tokens::tx_strike_h\n p }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_FOUNDATION_TOKEN]" in out and "tx_strike_h" in out, (
            f"expected text.pion reading business token caught:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/base.pion"] = (
            'import "mobile_tokens"\n'
            "pub fn bad_base() -> Double { mobile_tokens::tx_strike_h }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_FOUNDATION_TOKEN]" in out and "tx_strike_h" in out, (
            f"expected base.pion reading business token caught:\n{out}"
        )


def test_package_reverse_imports_and_pure_logic():
    # mobile_tokens prod imports mobile_ui -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/src/bad_tok.pion"] = 'import "mobile_ui"\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_IMPORT]" in out and "mobile_ui" in out, f"expected tokens->ui fail:\n{out}"

    # mobile_tokens manifest depends on mobile_ui -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/pion.toml"] = (
            '[package]\nname = "mobile_tokens"\n[dependencies]\nmobile_ui = { workspace = true }\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_MANIFEST]" in out and "mobile_ui" in out, f"expected manifest fail:\n{out}"

    # mobile_ui prod imports mobile_audit -> RED (while ok_test.pion importing mobile_audit stays GREEN)
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_prod.pion"] = 'import "mobile_audit"\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_IMPORT]" in out and "bad_prod.pion" in out and "ok_test.pion" not in out, (
            f"expected prod mobile_audit fail while test allowed:\n{out}"
        )

    # mobile_tokens test imports mobile_ui -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/src/bad_test.pion"] = 'import "mobile_ui"\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_IMPORT]" in out and "bad_test.pion" in out, (
            f"expected tokens test importing mobile_ui fail:\n{out}"
        )

    # pure logic module imports view -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/amount_edit.pion"] = 'import "view"\npub fn f() -> Unit { () }\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_PURE_LOGIC]" in out and "view" in out, f"expected pure logic fail:\n{out}"


def test_playground_strict_gate():
    # Minimal strict registry.py supporting generic constructors `pub fn Name[T](`
    registry_script = (
        'import argparse, re\n'
        'from pathlib import Path\n'
        'src = Path(__file__).resolve().parent / "src"\n'
        'output = src / "registry.pion"\n'
        'def generate(partial):\n'
        '    public = set()\n'
        '    for path in sorted((src.parents[1] / "mobile_ui/src").glob("*.pion")):\n'
        '        if path.name.endswith("_test.pion"): continue\n'
        '        for line in path.read_text().splitlines():\n'
        '            m = re.match(r"pub fn ([A-Z]\\w*)(?:\\[[^\\]]*\\])?\\(", line)\n'
        '            if m: public.add(m.group(1))\n'
        '    seen = set()\n'
        '    for path in sorted(src.glob("builder_*.pion")):\n'
        '        for row in re.findall(r"^///\\| @sample (.+)$", path.read_text(), re.M):\n'
        '            for k in row.split("|")[0].split(","):\n'
        '                seen.add(k.strip())\n'
        '    missing = sorted(public - seen)\n'
        '    if missing and not partial:\n'
        '        raise SystemExit("Missing " + ", ".join(missing))\n'
        '    return "// generated " + ",".join(sorted(seen)) + "\\n"\n'
        'p = argparse.ArgumentParser()\n'
        'p.add_argument("--partial", action="store_true")\n'
        'p.add_argument("--write", action="store_true")\n'
        'opts = p.parse_args()\n'
        'data = generate(opts.partial)\n'
        'if opts.write: output.write_text(data)\n'
        'elif not output.exists() or output.read_text() != data:\n'
        '    raise SystemExit("Stale registry")\n'
    )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = {
            "packages/mobile_ui/src/snap_carousel.pion": (
                "pub fn SnapCarousel[T : Eq](p : Int, xs : Array[T]) -> Int { p }\n"
            ),
            "packages/mobile_playground/registry.py": registry_script,
            "packages/mobile_playground/src/builder_core.pion": "///| @sample Other | Other | Core | A, B, C, D\n",
            "packages/mobile_playground/src/registry.pion": "// generated Other\n",
        }
        write_tree(root, files)
        # Strict mode (no --partial) MUST fail on missing generic constructor SnapCarousel
        r_miss = subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py")],
            capture_output=True,
            text=True,
        )
        assert r_miss.returncode != 0 and "Missing SnapCarousel" in (r_miss.stdout + r_miss.stderr), (
            f"expected strict registry miss on SnapCarousel: rc={r_miss.returncode} out={r_miss.stdout}{r_miss.stderr}"
        )

        # Register SnapCarousel but leave registry.pion stale -> MUST fail
        (root / "packages/mobile_playground/src/builder_core.pion").write_text(
            "///| @sample SnapCarousel | Carousel | Core | A, B, C, D\n", encoding="utf-8"
        )
        r_stale = subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py")],
            capture_output=True,
            text=True,
        )
        assert r_stale.returncode != 0 and "Stale registry" in (r_stale.stdout + r_stale.stderr), (
            f"expected stale registry fail: rc={r_stale.returncode} out={r_stale.stdout}{r_stale.stderr}"
        )

        # Sync registry.pion -> MUST pass in strict mode
        subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py"), "--write"],
            check=True,
        )
        r_ok = subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py")],
            capture_output=True,
            text=True,
        )
        assert r_ok.returncode == 0, f"expected strict registry pass: {r_ok.stdout}{r_ok.stderr}"

    # Verify scripts/gates.sh has strict playground branch (no --partial on command lines)
    gates_raw = Path(check_layers.ROOT, "scripts/gates.sh").read_text(encoding="utf-8")
    gates_code = "\n".join(line.split("#", 1)[0] for line in gates_raw.splitlines())
    assert "packages/playground/registry.py" in gates_code, "gates.sh missing registry.py check"
    assert "--partial" not in gates_code, "gates.sh must never pass --partial to registry.py"
    assert "gate check --json packages/playground\n" in gates_code, "gates.sh missing native playground check"
    assert "gate check --json packages/playground_window\n" in gates_code, "gates.sh missing the playground window's check"
    assert "gate check --target wasm32 --json packages/playground" in gates_code, "gates.sh missing wasm32 playground check"
    assert "gate test --json packages/playground" not in gates_code, "gates.sh must not run single-package playground test without --deps"


def test_compiler_nonzero_exit_fails_gate():
    gates_raw = Path(check_layers.ROOT, "scripts/gates.sh").read_text(encoding="utf-8")
    m = re.search(r"(gate\(\)\s*\{.*?\n\})", gates_raw, re.S)
    assert m, "could not locate gate() definition in scripts/gates.sh"
    gate_fn = m.group(1)

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        (root / "pion.toml").write_text(
            'invar = { git = "https://github.com/AFK-surf/invar.git", rev = "' + ("a" * 40) + '" }\n',
            encoding="utf-8",
        )
        fake_fail = root / "fake_pionc_fail.sh"
        fake_fail.write_text('#!/usr/bin/env bash\necho \'{"ok": true}\'\nexit 1\n', encoding="utf-8")
        fake_fail.chmod(0o755)
        fake_ok = root / "fake_pionc_ok.sh"
        fake_ok.write_text('#!/usr/bin/env bash\necho \'{"ok": true}\'\nexit 0\n', encoding="utf-8")
        fake_ok.chmod(0o755)

        harness = (
            "set -euo pipefail\n"
            f'cd "{root}"\n'
            'result="$(mktemp)"\n'
            'trap \'rm -f "$result"\' EXIT\n'
            f"{gate_fn}\n"
            'gate check --json\n'
        )
        r_red = subprocess.run(
            ["bash", "-c", f'compiler="{fake_fail}"\n{harness}'],
            capture_output=True,
            text=True,
        )
        assert r_red.returncode != 0, (
            f"expected non-zero compiler exit with ok=true JSON to FAIL gate(): rc={r_red.returncode} out={r_red.stdout}{r_red.stderr}"
        )
        r_green = subprocess.run(
            ["bash", "-c", f'compiler="{fake_ok}"\n{harness}'],
            capture_output=True,
            text=True,
        )
        assert r_green.returncode == 0, (
            f"expected zero compiler exit with ok=true JSON to PASS gate(): rc={r_green.returncode} out={r_green.stdout}{r_green.stderr}"
        )


def test_window_size_whitelist_gate():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/sheet.pion"] = (
            'import "view"\n'
            "pub fn BadSheet(s : view::View) -> Double { s.window_h() }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "OVERLAY_WINDOW_SIZE" in out and "sheet.pion" in out, (
            f"expected non-whitelisted .window_h() to fail:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/dialog.pion"] = (
            'import "view"\n'
            "pub fn BadDialog(col : view::View) -> Double { col.window_w() }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "OVERLAY_WINDOW_SIZE" in out and "dialog.pion" in out, (
            f"expected non-whitelisted .window_w() to fail:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/base.pion"] = (
            'import "mobile_tokens"\n'
            'import "view"\n'
            "pub fn base_rule(v : view::View) -> Double { let _ = mobile_tokens::rule_w\n v.window_w() + v.window_h() }\n"
        )
        files["packages/mobile_ui/src/popover.pion"] = (
            '// comment mentioning s.window_w() and s.window_h()\n'
            'pub fn SafePopover() -> String { "literal .window_w()" }\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected whitelisted base.pion + comments/strings to pass:\n{out}"


def test_window_key_gate():
    def arch(name, body):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[f"packages/mobile_ui/src/{name}"] = 'import "view"\n' + body
            write_tree(root, files)
            return run_arch(root)

    own = "pub fn SwipeRow(r : view::View) -> view::View { r.on_key(fn(_k) { true }) }\n"
    rc, out = arch("swipe_row.pion", own)
    assert rc == 1 and "WINDOW_KEY" in out and "swipe_row.pion:2" in out, f"expected a component's own on_key to fail:\n{out}"
    rc, out = arch("swipe_row.pion", own.replace("on_key", "on_key_first"))
    assert rc == 1 and "WINDOW_KEY" in out, f"expected on_key_first to fail:\n{out}"
    rc, out = arch("swipe_row.pion", own.replace("on_key", "on_key_removable"))
    assert rc == 1 and "WINDOW_KEY" in out, f"expected on_key_removable to fail:\n{out}"
    rc, out = arch("swipe_row.pion", "// r.on_key(f)\n" + own.replace("on_key", "on_focused_key"))
    assert rc == 0, f"expected on_focused_key and a comment to pass:\n{out}"
    rc, out = arch("number_pad.pion", "pub fn NumberPad(v : view::View, on_key : (Int) -> Unit) -> view::View { on_key(1)\n v }\n")
    assert rc == 0, f"expected a callback called on_key to pass:\n{out}"
    rc, out = arch("tooltip.pion", own.replace("SwipeRow", "Tooltip"))
    assert rc == 0, f"expected a whole-window file to pass:\n{out}"
    rc, out = arch("tooltip.pion", "pub fn Tooltip(r : view::View, m : view::Keymap) -> view::View { r.keymap(m) }\n")
    assert rc == 1 and "[WINDOW_KEYMAP]" in out and "tooltip.pion:2" in out, f"expected the window's keymap to fail in any file:\n{out}"
    rc, out = arch("tooltip.pion", "// r.keymap(m)\npub fn keymap(v : view::View) -> view::View { v }\npub fn Tooltip(r : view::View) -> view::View { keymap(r) }\n")
    assert rc == 0, f"expected a comment and a function of that name to pass:\n{out}"
    rc, out = arch("../../mobile_pages/src/screen.pion", "pub fn Screen(r : view::View, m : view::Keymap) -> view::View { r.keymap(m) }\n")
    assert rc == 1 and "[WINDOW_KEYMAP]" in out, f"expected a page's keymap to fail:\n{out}"
    rc, out = arch("rows.pion", "pub fn R(r : view::View, s : view::View) -> Unit { r.reacts(fn() { r.pointed() }, fn(now) { if now { s.focus() } }) }\n")
    assert rc == 1 and "[POINTER_STILL]" in out, f"expected a choice by `pointed()` to fail:\n{out}"
    rc, out = arch("rows.pion", "pub fn R(r : view::View, s : view::View) -> Unit { r.on_pointer_moved(fn() { s.focus() }) }\n")
    assert rc == 0, f"expected the pointer's own moving to pass:\n{out}"
    for name in ("rows.pion", "../../mobile_pages/src/screen.pion"):
        rc, out = arch(name, "pub fn R(r : view::View, on : () -> Bool) -> Unit { let _ = motion::moves_for(r, on) }\n")
        assert rc == 1 and "[WAY_BYPASS]" in out, f"expected what moves in no feel to fail:\n{out}"
    rc, out = arch("rows.pion", "// motion::moves_for(r, on)\npub fn R(r : view::View, on : () -> Bool) -> Unit { r.reacts(on, fn(_now) { reshape_go(r, [], mobile_tokens::m_move) }) }\n")
    assert "[WAY_BYPASS]" not in out, f"expected what makes way in the feel to pass:\n{out}"

    modal = "pub fn Panel(r : view::View) -> view::View { r.modal(view::Live::Is(true)) }\n"
    rc, out = arch("panel.pion", modal)
    by_one = modal.replace("r.modal(view::Live::Is(true))", "base_overlay_up(r, fn() { true }, focus=OverlayFocus::Keeps, on_dismiss=fn() { () })")
    for name in ("panel.pion", "../../mobile_pages/src/panel.pion"):
        rc, out = arch(name, modal)
        assert rc == 1 and "MODAL_ONE_PLACE" in out and "panel.pion:2" in out, f"expected a modal of its own to fail in {name}:\n{out}"
        rc, out = arch(name, by_one)
        assert rc == 0, f"expected one by `base_overlay_up` to pass in {name}:\n{out}"


def test_nav_bar_one_place_gate():
    def arch(name, body):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[f"packages/mobile_ui/src/{name}"] = 'import "view"\n' + body
            write_tree(root, files)
            return run_arch(root)

    for call in ("nav_bar(bar)", "nav_bar_none()", "nav_bar_again()"):
        body = f"pub fn Bar(v : view::View, bar : hostapi::NavBar) -> view::View {{ let _ = hostapi::{call}\n v }}\n"
        for name in ("navbar.pion", "../../mobile_pages/src/system_chrome.pion"):
            rc, out = arch(name, body)
            assert rc == 1 and "[NAV_BAR_ONE_PLACE]" in out and f"{name.split('/')[-1]}:2" in out, f"expected `{call}` in {name} to fail:\n{out}"
        for name in ("system_chrome.pion", "navbar_test.pion"):
            rc, out = arch(name, body)
            assert "[NAV_BAR_ONE_PLACE]" not in out, f"expected `{call}` in {name} to pass:\n{out}"
    asks = "// hostapi::nav_bar_none()\npub fn Bar(v : view::View) -> Bool { hostapi::nav_bar_able() }\n"
    rc, out = arch("navbar.pion", asks)
    assert "[NAV_BAR_ONE_PLACE]" not in out, f"expected a comment and asking whether the system draws them to pass:\n{out}"


def test_turned_off_gate():
    def arch(files):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            tree = base_fixture()
            tree.update({f"packages/mobile_ui/src/{k}": v for k, v in files.items()})
            write_tree(root, tree)
            return run_arch(root)

    dial = 'import "view"\npub fn Dial(p : view::View, disabled~ : () -> Bool = fn() { false }) -> view::View { p }\n'
    rest = 'import "view"\npub fn slider_hand(p : view::View, disabled~ : () -> Bool) -> Unit { () }\npub fn Tooltip(p : view::View, disabled~ : () -> Bool) -> Unit { () }\npub fn PullToRefresh(p : view::View, disabled~ : () -> Bool) -> Unit { () }\npub fn SelectOption::new(disabled~ : Bool) -> Unit { () }\npub fn AlertAction::new(disabled~ : () -> Bool) -> Unit { () }\npub fn DialogAction::new(disabled~ : () -> Bool) -> Unit { () }\npub fn SheetHead(p : view::View, confirm_disabled~ : () -> Bool) -> Unit { () }\n'
    rc, out = arch({"dial.pion": dial, "rest.pion": rest})
    assert rc == 1 and "[TURNED_OFF_ROW]" in out and "dial.pion:2: `Dial`" in out, f"expected a control of no row to fail by name:\n{out}"
    rc, out = arch({"dial.pion": dial, "rest.pion": rest, "turned_off_test.pion": 'test "t" { let _ = "Dial(p)" } // Dial(p)\n'})
    assert rc == 1 and "`Dial`" in out, f"expected a name in words or a comment to be no row:\n{out}"
    for item in (dial.replace("fn Dial(", "fn Dial::new(").replace("disabled~ : () -> Bool = fn() { false }", "disabled~ : Bool = false"),
                 dial.replace("disabled~", "action_disabled~")):
        rc, out = arch({"dial.pion": item, "rest.pion": rest, "turned_off_test.pion": 'test "t" { () }\n'})
        assert rc == 1 and "`Dial" in out, f"expected an item's and a part's own `disabled` to fail:\n{out}"
    for part in ("Dial(p)", "Row(p, end=fn(e) { let _ = Dial(e) }, disabled=off)", "Dial(p, end=fn(e) { let _ = Row(e, disabled=off) })"):
        rc, out = arch({"dial.pion": dial, "rest.pion": rest, "turned_off_test.pion": f'test "t" {{ let _ = {part} }}\n'})
        assert rc == 1 and "`Dial`" in out, f"expected {part}, never turned off itself, to be no row:\n{out}"
    held = 'test "t" { let _ = Dial(p, disabled=off) }\n'
    rc, out = arch({"dial.pion": dial, "rest.pion": rest, "turned_off_test.pion": held})
    assert rc == 0, f"expected a control with its row to pass:\n{out}"
    rc, out = arch({"dial.pion": dial, "turned_off_test.pion": held})
    assert rc == 1 and "`Tooltip` in `TURNED_OFF_NO_ROW`" in out, f"expected a reason for what is gone to fail:\n{out}"
    days = dial.replace("disabled~ : () -> Bool = fn() { false }", "is_disabled~ : (Int) -> Bool").replace("pub fn Dial", "pub fn Days")
    rc, out = arch({"dial.pion": days, "own.pion": dial.replace("pub fn Dial", "fn dial_own")})
    assert rc == 0, f"expected a day's own question and what is not public to pass:\n{out}"


def test_design_ladder_gates():
    red = {
        "TOKEN_LITERAL_SPACING": ("packages/mobile_tokens/src/widget.pion", "pub let widget_gap : Double = 10.0\n"),
        "GLYPH_LADDER": ("packages/mobile_tokens/src/widget.pion", "pub let widget_glyph : Double = 18.0\n"),
        "RADIUS_LADDER": ("packages/mobile_tokens/src/widget.pion", "pub let widget_r : Double = 16.0\n"),
        "UI_LOCAL_VALUE": ("packages/mobile_ui/src/widget.pion", "let widget_pad : Double = 14.0\n"),
        "ROUND_TIER": (
            "packages/mobile_ui/src/widget.pion",
            "pub fn W(v : view::View) -> Unit { let _ = IconButton(v, icon=\"x\", label=\"X\", on_press=fn() { () }, size=36.0, glyph=18.0) }\n",
        ),
        "TYPE_BY_HAND": ("packages/mobile_ui/src/widget.pion", "pub fn w_line() -> Double { mobile_tokens::TextStyle::Body.line() * mobile_tokens::type_scale() }\n"),
        "WEIGHT_LITERAL": ("packages/mobile_ui/src/widget.pion", "pub fn W(v : view::View) -> Unit { let _ = Label(v, text=fn() { \"a\" }, weight=500) }\n"),
    }
    for code, (path, body) in red.items():
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[path] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and code in out, f"expected {code} RED:\n{out}"
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/src/widget.pion"] = (
            "pub let widget_gap : Double = sp_8\n"
            "pub let widget_glyph : Double = g_20\n"
            "pub let widget_r : Double = concentric(r_l, sp_8)\n"
            "pub let widget_h : Double = 120.0\n"
            "pub let priority_bar_gap : Double = 2.5\n"
        )
        files["packages/mobile_ui/src/widget.pion"] = (
            "let widget_pi : Double = 3.141592653589793\n"
            "// let widget_pad : Double = 14.0 in a comment, weight=500 too\n"
            "pub fn W(v : view::View) -> Unit { let _ = IconButton(v, icon=\"x\", label=\"X\", on_press=fn() { () }, tier=RoundTier::Compact) }\n"
            "pub fn T(v : view::View) -> Unit { let _ = IconButton(v, icon=\"x\", label=\"X\", on_press=fn() { () }, size=mobile_tokens::tab_h, glyph=mobile_tokens::g_24) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected ladder-named tokens, a tier, an exempt tab and a mark GREEN:\n{out}"


def test_step_fade_gap_gate():
    for body in (
        "pub fn W(v : view::View) -> Unit { fade.go(v, 1.0, motion::tween(mobile_tokens::tray_in_ms, ease=.InOut, delay=mobile_tokens::tray_out_ms)) }\n",
        "pub fn W(v : view::View) -> Unit {\n  let delay = if many { mobile_tokens::tray_out_ms } else { 0.0 }\n  w.go(v, 1.0, motion::tween(mobile_tokens::tray_in_ms, delay~))\n}\n",
    ):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files["packages/mobile_ui/src/widget.pion"] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and "STEP_FADE_GAP" in out and "widget.pion" in out, f"expected a tray_out_ms delay RED:\n{out}"
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/widget.pion"] = (
            "// a delay=mobile_tokens::tray_out_ms in a comment\n"
            "pub fn W(v : view::View) -> Unit { w.go(v, 0.0, motion::tween(mobile_tokens::tray_out_ms, ease=.Out))\n"
            "  let s = \"delay=tray_out_ms\" }\n"
        )
        files["packages/mobile_ui/src/widget_test.pion"] = (
            "test \"w\" { let _ = motion::tween(1.0, delay=mobile_tokens::tray_out_ms) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected a tray_out_ms way out, a comment, a string and a test GREEN:\n{out}"


def test_showcase_gate():
    ui = "packages/mobile_ui/src/"
    pages = "packages/mobile_pages/src/"

    def reached(files, where=check_showcase.MOBILE):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, files)
            names, seen = check_showcase.reach(str(root), where)
            return [n for n in names if n not in seen]

    base = {
        ui + "card.pion": "pub fn Card(parent : Int) -> Int { Title(parent) }\n",
        ui + "title.pion": "pub fn Title(parent : Int) -> Int { parent }\n",
        ui + "card_test.pion": "fn card_test_all() -> Int { Badge(0) }\n",
        ui + "badge.pion": "pub fn Badge(parent : Int) -> Int {\n  Badge(parent)\n}\n",
        pages + "showcase.pion": "fn showcase_tab(p : Int) -> Int { mobile_ui::Card(p) }\n",
        pages + "showcase_test.pion": "fn showcase_test_all() -> Int { mobile_ui::Badge(0) }\n",
    }
    # Called by the showcase (Card) and by what it calls (Title) is reached; Badge, called only by itself, its test and
    # the showcase's test, is not.
    assert reached(base) == ["Badge"], reached(base)
    # A showcase call reaches it.
    files = dict(base)
    files[pages + "showcase.pion"] += "fn showcase_more(p : Int) -> Int { mobile_ui::Badge(p) }\n"
    assert reached(files) == [], reached(files)
    # A call behind a line comment is no call.
    files = dict(base)
    files[pages + "showcase.pion"] += "// mobile_ui::Badge(p)\n"
    files[ui + "card.pion"] += "// Badge(parent)\n"
    assert reached(files) == ["Badge"], reached(files)
    # The desktop's own: shown by any page of the playground, never by a test of it, nor by a mobile component's name.
    desk = {
        "packages/desktop_ui/src/card.pion": base[ui + "card.pion"],
        "packages/desktop_ui/src/title.pion": base[ui + "title.pion"],
        "packages/desktop_ui/src/badge.pion": base[ui + "badge.pion"],
        "packages/playground/src/desktop_registry.pion": "fn demo_card(p : Int) -> Int { desktop_ui::Card(p) + mobile_ui::Badge(p) }\n",
        "packages/playground/src/playground_test.pion": "fn demo_test(p : Int) -> Int { desktop_ui::Badge(p) }\n",
    }
    assert reached(desk, check_showcase.DESKTOP) == ["Badge"], reached(desk, check_showcase.DESKTOP)
    desk["packages/playground/src/home_page.pion"] = "fn home(p : Int) -> Int { desktop_ui::Badge(p) }\n"
    assert reached(desk, check_showcase.DESKTOP) == [], reached(desk, check_showcase.DESKTOP)
    # Through another component's file it is reached, inside a line or at a line's start.
    files = dict(base)
    files[ui + "title.pion"] = "pub fn Title(parent : Int) -> Int { Badge(parent) }\n"
    assert reached(files) == [], reached(files)
    files[ui + "title.pion"] = "pub fn Title(parent : Int) -> Int {\nBadge(parent) }\n"
    assert reached(files) == [], reached(files)
    # A name in a string is no call, in the showcase or in a component's file.
    files = dict(base)
    files[pages + "showcase.pion"] += 'fn showcase_snippet() -> String { "mobile_ui::Badge(p)" }\n'
    files[ui + "title.pion"] = 'pub fn Title(parent : Int) -> Int { says("Badge(0)") }\n'
    assert reached(files) == ["Badge"], reached(files)
    # Nor is a longer name that ends in it, a method, or another package's.
    files = dict(base)
    files[ui + "title.pion"] = "pub fn Title(parent : Int) -> Int { RoundBadge(0) + a.Badge(0) + other::Badge(0) }\n"
    files[pages + "showcase.pion"] += "fn showcase_long(p : Int) -> Int { my_mobile_ui::Badge(p) }\n"
    assert reached(files) == ["Badge"], reached(files)
    # A component of any type is one too, called with its type or without.
    files = dict(base)
    files[ui + "badge.pion"] = "pub fn Badge[K : Eq](parent : K) -> K { parent }\n"
    assert reached(files) == ["Badge"], reached(files)
    for call in ("Badge(0)", "Badge[Int](0)"):
        files[pages + "showcase.pion"] = base[pages + "showcase.pion"] + "fn showcase_of() -> Int { mobile_ui::" + call + " }\n"
        assert reached(files) == [], (call, reached(files))
        files[pages + "showcase.pion"] = base[pages + "showcase.pion"]
        files[ui + "title.pion"] = "pub fn Title(parent : Int) -> Int { " + call + " }\n"
        assert reached(files) == [], (call, reached(files))
        files[ui + "title.pion"] = base[ui + "title.pion"]


def test_gates_arguments():
    with tempfile.TemporaryDirectory() as td:
        log = Path(td, "calls")
        fake = Path(td, "fake_pionc.sh")
        fake.write_text(
            "#!/usr/bin/env bash\n"
            f'echo "$*" >> "{log}"\n'
            "echo '{\"ok\": true, \"total\": 1, \"passed\": 1, \"failed\": 0, \"deps_skipped\": 0}'\n",
            encoding="utf-8",
        )
        fake.chmod(0o755)
        gates = os.path.join(check_layers.ROOT, "scripts", "gates.sh")
        env = dict(os.environ, PIONC=str(fake), INVAR_LOOKS_EVERY="7")

        def run(*args):
            if log.exists():
                log.unlink()
            r = subprocess.run(["bash", gates, *args], capture_output=True, text=True, env=env)
            return r, (log.read_text(encoding="utf-8").splitlines() if log.exists() else [])

        # (the playground's own tests, on macOS alone: selftest_gates.py says both)
        own = {"test -D INVAR_LOOKS_EVERY=7 --json --timings --only-pkg packages/playground"} if platform.system() == "Darwin" else set()
        r, calls = run("--native-only", "--scope", "mobile")
        assert r.returncode == 0, f"--native-only --scope mobile: rc={r.returncode} {r.stdout}{r.stderr}"
        native = {
            "check --json",
            "check --json packages/mobile_shots",
            "check --json packages/mobile_bench",
            "check --json packages/mobile_films",
        }
        if os.path.isdir(os.path.join(check_layers.ROOT, "packages", "playground")):
            native |= {"check --json packages/playground", "check --json packages/playground_window"}
            native |= own
        assert set(calls) == native, f"--native-only --scope mobile ran {calls}"

        if os.path.isdir(os.path.join(check_layers.ROOT, "packages", "playground")):
            r_pg, calls_pg = run("--native-only", "--scope", "playground")
            assert r_pg.returncode == 0, f"--native-only --scope playground: rc={r_pg.returncode} {r_pg.stdout}{r_pg.stderr}"
            assert set(calls_pg) == {"check --json packages/playground", "check --json packages/playground_window"} | own, f"--native-only --scope playground ran {calls_pg}"

        for args in (["--bogus"], ["--native-only", "--list"], ["--commits"], ["--native-only", "--commits", "HEAD"]):
            r, calls = run(*args)
            assert r.returncode == 2 and not calls, f"{args}: rc={r.returncode} compiler ran {calls}"


def test_smooth_arcs_and_press_gate():
    ui = "packages/mobile_ui/src/"
    bad_cases = [
        ("POLYLINE_ARC", "pub fn A() -> Unit { let _ = paint::line(paint::arc(1.0, 1.0, 5.0, from=0.0, sweep=3.0, tol=paint::curve_tol(2.0)), width=1.0, color=0L) }\n"),
        ("COARSE_CURVE_TOL", "pub fn A() -> Unit { let _ = paint::arc(1.0, 1.0, 5.0, from=0.0, sweep=3.0) }\n"),
        ("COARSE_CURVE_TOL", "pub fn A() -> Unit { let _ = headless_core::ring_piece(f, 1.0, 2.0, 0.0, 3.0) }\n"),
        ("COARSE_CURVE_TOL", "pub fn A() -> Unit { let _ = headless_core::ring_piece(f, 1.0, 2.0, 0.0, 3.0, tol=0.25) }\n"),
        ("COARSE_CURVE_TOL", "pub fn A() -> Unit { let _ = headless_core::ring_piece(f, r(), 2.0, 0.0, 3.0, tol=0.25) }\n"),
        ("COARSE_CURVE_TOL", "pub fn A() -> Unit { let _ = paint::circle(1.0, 1.0, 5.0, tol=0.02) }\n"),
        ("COARSE_CURVE_TOL", "pub fn A() -> Unit { let _ = headless_core::polar_arc(f, 1.0, 0.0, 3.0, 0.1, out) }\n"),
        ("PEN_FIXED_TOL", "pub fn A() -> Unit { let pen = paint::Pen::new()\n  pen.round_rect(0.0, 0.0, 9.0, 9.0, 3.0) }\n"),
        ("FIXED_STEP_CURVE", "fn a_dot(r : Double) -> Array[Double] {\n  let out = []\n  for i = 0; i < 24; i = i + 1 {\n    let a = 6.28 * i.to_double() / 24.0\n    out.push(r * a.cos())\n  }\n  out\n}\n"),
        ("FIXED_STEP_CURVE", "fn a_dot(r : Double) -> Array[Double] {\n  let out = []\n  for k in 0..=4 {\n    out.push(dmath::sin(k.to_double()))\n  }\n  out\n}\n"),
        ("FIXED_STEP_CURVE", "fn a_bend() -> Array[Double] {\n  let out = []\n  for k in 0..=4 {\n    let t = k.to_double() / 4.0\n    let u = 1.0 - t\n    out.push(u * u * 1.0 + t * t * 2.0)\n  }\n  out\n}\n"),
        ("NO_OPTICAL_INK", "pub fn A(v : view::View) -> Unit { let _ = v.words_optical_ink(view::Live::Is(true)) }\n"),
        ("VISUAL_PRESSED", "pub fn A(v : view::View) -> Unit { let _ = mobile_tokens::way_on(v, fn() { v.pressed() }) }\n"),
        ("VISUAL_PRESSED", "pub fn A(v : view::View) -> Unit {\n  let _ = v.alpha(view::Live::By(fn() {\n    if v.pressed() { 0.5 } else { 1.0 }\n  }))\n}\n"),
        ("HOVER_WITHOUT_PRESS", "pub fn A(v : view::View) -> Unit { let _ = v.ground(view::Live::By(fn() { if v.hovered() { 1L } else { 0L } })) }\n"),
        ("HELD_GATES_PRESS_SHOWN", "pub fn A(v : view::View) -> Unit { let _ = mobile_tokens::way_on(v, fn() { v.window_held() && v.press_shown() }) }\n"),
        ("WORDS_FOLLOW", "pub fn A(parent : view::View, label~ : String) -> view::View { parent }\n"),
        ("WORDS_FOLLOW", "pub fn A(parent : view::View, key~ : String) -> view::View { parent }\n"),
        ("ARRAYS_FOLLOW", "pub fn A(parent : view::View, rows~ : Array[ARow]) -> view::View { parent }\n"),
        ("ARRAYS_FOLLOW", "pub fn A(parent : view::View, tones~ : Array[ATone]) -> view::View { parent }\n"),
        ("WORDS_NONE_ONCE", 'fn a_note(row : view::View, word : () -> String) -> Unit { let _ = Label(row, text=word).over(view::Live::By(fn() { word() == "" })) }\n'),
        ("WORDS_NONE_ONCE", 'fn a_note(row : view::View, note : () -> String) -> Unit { if untracked(note) == "" { return }\n () }\n'),
        ("WORDS_TABLE", 'fn a_close(v : view::View) -> Unit { Label(v, text=fn() { "Close" }) }\n'),
        ("WORDS_TABLE", "pub fn AWords::zh() -> AWords {\n  AWords::{ close: \"关闭\" }\n}\n"),
    ]
    for code, body in bad_cases:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[ui + "a_widget.pion"] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out and "a_widget.pion" in out, f"expected {code} RED for {body!r}:\n{out}"
    # (an optical ink trim in a page is said too)
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_pages/src/page.pion"] = "pub fn P(v : view::View) -> Unit { let _ = v.words_optical_ink(view::Live::Is(true)) }\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[NO_OPTICAL_INK]" in out and "page.pion" in out, f"expected NO_OPTICAL_INK RED in a page:\n{out}"
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files[ui + "a_widget.pion"] = (
            "// paint::arc(1, 2, 3), ring_piece(f, 1, 2, 0, 3) and Pen::new() in a comment; for i in 0..=4 { a.cos() }\n"
            "pub fn A(v : view::View) -> Unit {\n"
            "  let _ = paint::arc_line(1.0, 1.0, 5.0, from=0.0, sweep=3.0, width=1.0, color=0L)\n"
            "  let _ = paint::line([(0.0, 0.0), (1.0, 1.0)], width=1.0, color=0L)\n"
            "  let _ = paint::arc(1.0, 1.0, 5.0, from=0.0, sweep=3.0, tol=paint::curve_tol(v.pixel_scale()))\n"
            "  let _ = paint::circle(1.0, 1.0, 5.0, tol=curve_tol_once(1.0))\n"
            "  let _ = headless_core::ring_piece(f, 1.0, 2.0, 0.0, 3.0, tol=paint::curve_tol(v.pixel_scale()))\n"
            "  let _ = headless_core::ring_piece(f, r(), 2.0, 0.0, 3.0, tol=paint::curve_tol(v.pixel_scale()))\n"
            "  let _ = paint::rect(0.0, 0.0, 9.0, 9.0, color=0L, corners=(3.0, 3.0, 3.0, 3.0))\n"
            "  let _ = mobile_tokens::way_on(v, fn() { v.press_shown() })\n"
            "  let _ = v.ground(view::Live::By(fn() { if v.hovered() || v.press_shown() { 1L } else { 0L } }))\n"
            "  let _ = v.words_trim(view::Live::Is(true))\n"
            "  v.reacts(fn() { v.pressed() }, fn(down : Bool) { () })\n"
            "  v.reacts(fn() { v.window_held() }, fn(down : Bool) { () })\n"
            "  for i in 0..<3 {\n    let _ = i.to_double() * 2.0\n  }\n"
            "  let a = 0.3\n  let _ = a.sin()\n"
            "}\n"
            "fn a_dashes(n : Int) -> Array[paint::Line] {\n  let out = []\n  for i in 0..<n {\n    out.push(paint::arc_line(0.0, 0.0, 4.0, from=i.to_double(), sweep=0.2, width=1.0, color=0L))\n  }\n  out\n}\n"
            "fn a_take(tol~ : Double) -> Double { tol }\n"
            "fn a_row_fault(on : Bool) -> String { if on { \"\" } else { \"this row needs on_press\" } }\n"
            "pub fn AItem::make_key(self : AItem) -> String { \"leaf \\{self.icon} last\" }\n"
            "pub fn AWorded(parent : view::View, label~ : () -> String = fn() { words_here(parent).common.close }, id~ : String, rows~ : () -> Array[ARow], detents~ : Array[Detent]) -> view::View { parent }\n"
        )
        files[ui + "a_widget_test.pion"] = (
            'test "ok" { let _ = paint::arc(1.0, 1.0, 5.0, from=0.0, sweep=3.0)\n  for i in 0..=4 { let _ = i.to_double().cos() } }\n'
        )
        # (the one atom that cuts curves, and the morph whose outlines are laid point to point, cut them their way)
        files[ui + "a_curve.pion"] = (
            "fn curve_arc_into(out : Array[Double], tol~ : Double) -> Unit {\n  for p in paint::arc(0.0, 0.0, 1.0, from=0.0, sweep=1.0, tol~) { out.push(p.0) }\n}\n"
            "fn curve_quad_even_into(out : Array[Double], n : Int) -> Unit {\n  for k in 0..=n {\n    let t = k.to_double()\n    let u = 1.0 - t\n    out.push(u * u * t)\n  }\n}\n"
        )
        files[ui + "a_icon_morph.pion"] = "fn icon_morph_circle(n : Int) -> Array[Double] {\n  let out = []\n  for i in 0..<n {\n    out.push(i.to_double().cos())\n  }\n  out\n}\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected arc_line / curve_tol / rect corners / press_shown / reacts / comment / test / a_curve GREEN:\n{out}"


def test_hygiene_icon_pack_gate():
    hygiene = os.path.join(SCRIPT_DIR, "check_hygiene.py")
    pack = "packages/mobile_icon_pack/src/pack.pion"

    def pack_src(name, extra=""):
        return f"{extra}pub fn pack_name() -> String {{\n  \"{name}\"\n}}\n"

    # (the open-source stub the Lucide pack replaced names the generated pack in its doc comment)
    open_stub = pack_src("open", '///| Which pack this is: `"open"` here, `"central"` in the generated one.\n')
    lucide = pack_src("lucide")
    central = pack_src("central", "// Central Icons by Iconists\n")
    fake_lucide = pack_src("lucide", "// Central Icons by Iconists\n")
    env = {k: v for k, v in os.environ.items() if not k.startswith(("GIT_", "HYGIENE_"))}

    def git(root, *args):
        return subprocess.run(["git", *args], cwd=root, env=env, check=True, capture_output=True, text=True).stdout.strip()

    def repo(root, *versions):
        git(root, "init", "-q")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        shas = []
        for i, src in enumerate(versions):
            write_tree(root, {pack: src})
            git(root, "add", "-A")
            git(root, "commit", "-q", "-m", f"icons {i}")
            shas.append(git(root, "rev-parse", "HEAD"))
        return shas

    def hygiene_rc(root, *args):
        r = subprocess.run([sys.executable, hygiene, *args], cwd=root, env=env, capture_output=True, text=True)
        return r.returncode, r.stdout + r.stderr

    def expect(root, want, *args):
        rc, out = hygiene_rc(root, *args)
        assert rc == want, f"check_hygiene.py {' '.join(args)}: expected rc={want}, got {rc}:\n{out}"

    from concurrent.futures import ThreadPoolExecutor

    def _run_case(fn):
        with tempfile.TemporaryDirectory() as td:
            fn(Path(td))

    cases = [
        lambda root: (repo(root, open_stub, lucide), expect(root, 0)),
        *[lambda root, h=h: (repo(root, h, lucide), expect(root, 1)) for h in (central, fake_lucide)],
        lambda root: (repo(root, lucide, open_stub), expect(root, 1), expect(root, 1, "--commits", "HEAD~1")),
        lambda root: (
            lambda first: (expect(root, 1, "--commits", first), expect(root, 0))
        )(repo(root, lucide, open_stub, lucide)[0]),
        *[
            lambda root, s=s: (repo(root, lucide), write_tree(root, {pack: s}), git(root, "add", pack), expect(root, 1))
            for s in (open_stub, central)
        ],
        lambda root: (repo(root, lucide, fake_lucide), expect(root, 1), expect(root, 1, "--commits", "HEAD~1")),
        *[
            lambda root, d=d: (repo(root, lucide, d), expect(root, 1), expect(root, 1, "--commits", "HEAD~1"))
            for d in (
                "// pub fn pack_name() -> String { \"lucide\" }\n" + pack_src("central"),
                "/*\npub fn pack_name() -> String {\n  \"lucide\"\n}\n*/\n" + pack_src("central"),
                pack_src("lucide", "// round icons from iconists.co\n"),
                pack_src("lucide") + pack_src("central"),
            )
        ],
    ]
    with ThreadPoolExecutor(max_workers=min(4, os.cpu_count() or 1)) as pool:
        list(pool.map(_run_case, cases))


def test_central_pack_stands_in():
    # `deps_mobile_icons.sh` may put the pack of `gen_icon_pack.py` over `pack.pion`: what the rest of the package calls of
    # that file, the other pack has to have too, or the app's own builds do not compile.
    source = Path(SCRIPT_DIR).parent / "packages/mobile_icon_pack/src"
    declared = re.compile(r"^(?:pub )?fn (\w+)", re.M)
    ours = set(declared.findall((source / "pack.pion").read_text()))
    central = set(re.findall(r"(?:pub )?fn (\w+)\(", (Path(SCRIPT_DIR) / "gen_icon_pack.py").read_text()))
    rest = "\n".join(p.read_text() for p in sorted(source.glob("*.pion")) if p.name != "pack.pion")
    code = re.sub(r"//.*|\"(?:[^\"\\]|\\.)*\"", "", rest)
    missing = sorted(f for f in ours - central if re.search(rf"\b{f}\(", code))
    assert "pack_shapes" in ours & central and not missing, f"the Central pack has no {missing}"


def test_optical_governance_gate():
    # (1) Local `fn optical_dx` outside text.pion -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_opt_fn.pion"] = (
            "fn optical_dx(icon : String) -> Double { 0.0 }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[OPTICAL_LOCAL_FN]" in out, f"expected OPTICAL_LOCAL_FN caught:\n{out}"

    # (2) Literal `dx=-0.5` in `Glyph(` -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_opt_lit.pion"] = (
            'pub fn BadPromo(p : Int) -> Int {\n'
            '  let _ = Glyph(p, name="chevron-left", dx=-0.5)\n'
            '  p\n'
            '}\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[OPTICAL_LITERAL_DX]" in out, f"expected OPTICAL_LITERAL_DX caught:\n{out}"

    # (3) `Glyph(` inside `dark_disc(` without `optical=true` -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_disc.pion"] = (
            'pub fn BadDisc(p : Int) -> Int {\n'
            '  let _ = dark_disc(p, d=44.0)\n'
            '  let _ = Glyph(p, name="chevron-left", size=22.0)\n'
            '  p\n'
            '}\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[OPTICAL_DISC_MISSING]" in out, f"expected OPTICAL_DISC_MISSING caught:\n{out}"

    # (4) `Glyph(` inside `dark_disc(` with `optical=true` -> GREEN
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/good_disc.pion"] = (
            'pub fn GoodDisc(p : Int) -> Int {\n'
            '  let _ = dark_disc(p, d=44.0)\n'
            '  let _ = Glyph(p, name="chevron-left", size=22.0, optical=true)\n'
            '  p\n'
            '}\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected good_disc to pass:\n{out}"


def test_radius_static_gate():
    tokens = (
        "pub let r_xs : Double = 6.0\npub let r_m : Double = 16.0\npub let r_sheet : Double = 38.0\n"
        "pub let field_r : Double = r_m\npub let inner_r : Double = concentric(field_r, 4.0)\n"
    )

    def arch(body):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files["packages/mobile_tokens/src/metrics.pion"] = "pub let rule_w : Double = 1.0\n" + tokens
            files["packages/mobile_ui/src/a_corner.pion"] = body
            write_tree(root, files)
            return run_arch(root)

    # (1) a role corner, an alias of one, a concentric one said static -> RED
    for sym in ("r_m", "field_r", "inner_r"):
        rc, out = arch(f"pub fn A(v : Int) -> Int {{ v.radius(view::Live::Is(mobile_tokens::{sym})) }}\n")
        assert rc == 1 and "[RADIUS_STATIC]" in out and sym in out, f"expected RADIUS_STATIC for {sym}:\n{out}"
    # (2) round ends as an `R` of half a height -> RED
    for arg in ("mobile_tokens::r_capsule(h)", "d / 2.0"):
        rc, out = arch(f"pub fn B(v : Int) -> Int {{ surface(v, Pill, radius=SurfaceRadius::R({arg})) }}\n")
        assert rc == 1 and "[RADIUS_CAPSULE_AS_R]" in out, f"expected RADIUS_CAPSULE_AS_R for {arg}:\n{out}"
    # (3) the screen's corners, a capsule, the look's corner, a comment, a role `R` -> GREEN
    rc, out = arch(
        "pub fn C(v : Int) -> Int {\n"
        "  let _ = v.radius(view::Live::Is(mobile_tokens::r_sheet))\n"
        "  let _ = v.radius(view::Live::Is(mobile_tokens::r_capsule(h)))\n"
        "  let _ = v.radius(view::Live::By(fn() { mobile_tokens::theme(v).corner(mobile_tokens::r_m) }))\n"
        "  // .radius(view::Live::Is(mobile_tokens::r_m))\n"
        "  surface(v, Well, radius=SurfaceRadius::R(mobile_tokens::field_r))\n"
        "}\n"
    )
    assert rc == 0, f"expected corners in the look to pass:\n{out}"


def test_measure_text_width_gate():
    def arch(files_extra):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files.update(files_extra)
            write_tree(root, files)
            return run_arch(root)

    # (1) bare ui::measure_text_width outside text.pion -> RED
    rc, out = arch(
        {
            "packages/mobile_ui/src/button.pion": (
                "pub fn btn_w(s : String, px : Double) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=500)\n"
                "}\n"
            ),
        }
    )
    assert rc == 1 and "[MEASURE_WIDTH_UNWRAPPED]" in out, f"expected MEASURE_WIDTH_UNWRAPPED:\n{out}"
    # (2) ui::measure_text_width inside text.pion without style_bits=/tracking= -> RED
    rc, out = arch(
        {
            "packages/mobile_ui/src/text.pion": (
                "pub fn words_w(s : String, px : Double) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=500)\n"
                "}\n"
            ),
        }
    )
    assert rc == 1 and "[MEASURE_WIDTH_NO_STYLE]" in out, f"expected MEASURE_WIDTH_NO_STYLE:\n{out}"
    # (3) second ui::measure_text_width inside text.pion -> RED
    rc, out = arch(
        {
            "packages/mobile_ui/src/text.pion": (
                "fn words_width_in(s : String, px : Double) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=500, style_bits=0, tracking=0.0)\n"
                "}\n"
                "fn extra(s : String, px : Double) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=500, style_bits=0, tracking=0.0)\n"
                "}\n"
            ),
        }
    )
    assert rc == 1 and "[MEASURE_WIDTH_UNWRAPPED]" in out, f"expected single call enforcement:\n{out}"
    # (4) single call inside text.pion with style_bits= and tracking=, plus test/comment elsewhere -> GREEN
    rc, out = arch(
        {
            "packages/mobile_ui/src/text.pion": (
                "fn words_width_in(s : String, px : Double, w : Int) -> Double {\n"
                "  ui::measure_text_width(s, px, weight=w, style_bits=bits, tracking=t)\n"
                "}\n"
            ),
            "packages/mobile_ui/src/button.pion": "// ui::measure_text_width(s, px)\n",
            "packages/mobile_ui/src/button_test.pion": "test \"ok\" { let _ = ui::measure_text_width(\"a\", 12.0) }\n",
        }
    )
    assert rc == 0, f"expected wrapped measure_text_width to pass:\n{out}"


def main():
    tests = [
        ("clean baseline (layers + arch)", test_clean_baseline),
        (".shapes( and .lines( in molecule/page RED, atom/comment/string GREEN", test_shapes_and_lines_layer_gate),
        ("multiline binding RED, multiline/nested block comment GREEN", test_multiline_binding_and_comments),
        ("global mutable counter & test hook RED", test_global_counter_and_hook),
        ("generic ctor, multiline call, and per-fn sibling param scoping RED", test_generic_constructor_and_per_fn_scoping),
        ("foundation text.pion/base.pion reading business token RED", test_foundation_reads_business_token),
        ("package reverse import/manifest (prod vs test) & pure logic RED", test_package_reverse_imports_and_pure_logic),
        ("playground strict registry.py (generic ctor, stale, no --partial, skip)", test_playground_strict_gate),
        ("gates.sh compiler non-zero exit with ok=true JSON RED, exit 0 GREEN", test_compiler_nonzero_exit_fails_gate),
        ("window_w()/window_h() overlay whitelist gate RED/GREEN", test_window_size_whitelist_gate),
        ("keys: a component's own on_key RED; on_focused_key, a callback of that name, a whole-window file GREEN", test_window_key_gate),
        ("one place talks to the system's bars: nav_bar said elsewhere RED; the one file, a comment, a test GREEN", test_nav_bar_one_place_gate),
        ("turned off: a public control, item or part that can be turned off and has no row RED; its row, a day's own question GREEN", test_turned_off_gate),
        ("design ladders: spacing/glyph/radius literal, ui local measure, round tier, weight literal RED/GREEN", test_design_ladder_gates),
        ("step fade gap: a tray_out_ms delay in mobile_ui RED, way out/comment/string/test GREEN", test_step_fade_gap_gate),
        ("showcase: unreached/self-call/test/comment/longer name/string RED, showcase or component call (generic too) GREEN, in either library", test_showcase_gate),
        ("gates.sh --native-only runs the native checks and the playground's own tests alone; unknown or misplaced arguments exit 2", test_gates_arguments),
        ("curves and presses: polyline arc / default or literal tol / Pen / fixed-step loop / optical ink / visual pressed / hover alone / held-gated press RED; arc_line / curve_tol / rect / press_shown / reacts / a_curve GREEN", test_smooth_arcs_and_press_gate),
        ("icon pack: open stub before HEAD GREEN; central / Iconists anywhere, open at HEAD, in a change or staged RED", test_hygiene_icon_pack_gate),
        ("icon pack: the package calls nothing of `pack.pion` that the Central pack lacks", test_central_pack_stands_in),
        ("optical governance: local optical_dx / literal Glyph dx / dark_disc without optical=true RED; optical=true GREEN", test_optical_governance_gate),
        ("corners in the look: a role corner set static / round ends as R(h / 2) RED; r_sheet, capsule, theme corner, role R GREEN", test_radius_static_gate),
        ("measure_text_width: bare call outside text.pion / missing style_bits or tracking / second call RED; single wrapped call, comment, test GREEN", test_measure_text_width_gate),
    ]
    print("selftest_gates: running counterexample suite")
    for name, fn in tests:
        case(name, fn)
    print(f"selftest_gates: {len(tests)}/{len(tests)} passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
