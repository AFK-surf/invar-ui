#!/usr/bin/env python3
"""Unified red/green counterexample selftest for invar-ui (Desktop + Mobile + Cross-Paradigm + Unified Gates).

Runs:
  1. `scripts/selftest_desktop_gates.py` (all Desktop layer, arch, hygiene, invar rev, and CLI checks)
  2. `scripts/selftest_mobile_gates.py` (all Mobile layer, arch, showcase, hygiene, and CLI checks)
  3. Monorepo-level adversarial tests:
     - `check_cross_paradigm.py`: direct/alias/transitive neutral-bridge RED, no-.git retired repo RED, comments & playground GREEN;
       a guide or a starter that names the other half's package or its option RED, in a comment too
     - `check_arch.py`: the system read past `platform.pion` of either library's tokens is RED, called or handed on; there,
       in a comment, in a test GREEN; the two apps `ui.py new` copies are held to what any page is held to
     - `check_hygiene.py`: index/HEAD rejects "open", legacy-mobile-tip ancestor allows "open", GitHub refs/pull/N/merge
       PR commit with "open" is RED, all history rejects "iconists". Only GitHub squashes in history may name human co-authors.
     - `check_invar_rev.py`: retired repository URL (with or without `.git`) in manifest or lock is RED;
       a CI workflow or the playground's tools on another Pion compiler RED, all on one GREEN
     - `check_color.py`: a palette kept two ways and a hex colour in the libraries are RED; black, white, seeds GREEN
     - `check_doc_colors.py`: a stale, an unplaced and a lost figure and a WCAG ratio on an `Lc` floor are RED; `--write`
       puts a stale one right
     - `check_doc_names.py`: a name, an argument, a file or a row that is not the code's is RED, and a component the
       catalog leaves out; `--write` puts the rows right
     - `check_guide.py`: a RED and a GREEN of each of its rules, on a small guide of its own
     - `check_snippets.py`: a snippet of either library and a block of any kind that does not compile, an import too few or
       too many, a snippet that is not read or does not call what its entry shows is RED, at its line in the tree
     - `check_real_components.py`: a control drawn by hand in the playground is RED, waived with a reason GREEN, its list
       only shrinks
     - `check_playground_waits.py`: a playground test that draws every frame is RED, waived with a reason GREEN
     - `check_followed_size.py`: a size read straight in a followed function is RED in either library; in a handler, a
       reaction's body, `untracked` or told GREEN
     - `check_followed_size.py`: a size that lays the tree out again to answer, in `on_layout`, is RED; one told GREEN
     - `check_followed_size.py`: a size or a place taken as `on_layout` tells it, as drawn, is RED; read as laid out,
       GREEN
     - `upgrade.py`: an app of the old way is put right, and no more than that, by what the compiler itself says of it
     - `gates.sh`: the playground's own tests run in every scope of `--native-only` on macOS, once and alone, and
       a red one there is RED; elsewhere they are said to be skipped
     - `gates.sh`: `--scope` / `--changed-from` CLI validation + `derive_scope` (including `--no-renames` cross-paradigm `git mv`);
       the guide's code is run where the guide, a starter or what checks them changed, and only compiled elsewhere
"""
import argparse
import concurrent.futures
import contextlib
import io
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_arch
import ci_macos_reuse
import ci_reach
import check_color
import check_cross_paradigm
import check_doc_colors
import check_doc_names
import check_followed_size
import check_guide
import check_icon_treeshake
import check_motion_owned
import check_invar_rev
import check_playground_waits
import check_real_components
import check_snippets
import upgrade
import selftest_desktop_gates
import selftest_mobile_gates


def write_tree(root, files):
    for rel, content in files.items():
        path = root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")


def run_cross(root):
    buf = io.StringIO()
    old = sys.stdout
    sys.stdout = buf
    try:
        rc = check_cross_paradigm.check_cross_paradigm(root=str(root))
    finally:
        sys.stdout = old
    return rc, buf.getvalue()


def test_cross_paradigm_gate():
    # Clean baseline: desktop + mobile isolated, playground uses both -> GREEN
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": (
                '[workspace]\nmembers = ["packages/desktop_ui", "packages/mobile_ui"]\n'
                '[workspace.dependencies]\n'
                'desktop_tokens = { path = "packages/desktop_tokens" }\n'
                'mobile_tokens = { path = "packages/mobile_tokens" }\n'
            ),
            "packages/desktop_ui/pion.toml": '[package]\nname = "desktop_ui"\n[dependencies]\ndesktop_tokens = { workspace = true }\n',
            "packages/desktop_ui/src/a.pion": '// import "mobile_ui"\nimport "desktop_tokens"\npub fn d() -> Unit { () }\n',
            "packages/mobile_ui/pion.toml": '[package]\nname = "mobile_ui"\n[dependencies]\nmobile_tokens = { workspace = true }\n',
            "packages/mobile_ui/src/a.pion": '/* import "desktop_ui" */\nimport "mobile_tokens"\npub fn m() -> Unit { () }\n',
            "packages/playground/pion.toml": (
                '[package]\nname = "invar_playground"\n[dependencies]\n'
                'desktop_ui = { path = "../desktop_ui" }\nmobile_ui = { path = "../mobile_ui" }\n'
            ),
            "packages/playground/src/main.pion": 'import "desktop_ui"\nimport "mobile_ui"\npub fn main() -> Unit { () }\n',
        })
        rc, out = run_cross(root)
        assert rc == 0, f"expected clean monorepo + playground GREEN:\n{out}"

        # The playground's native entry reaches both through it alone; a package of any other name does not -> RED
        def entry(name, more="", code=""):
            write_tree(root, {
                f"packages/{name}/pion.toml": f'[package]\nname = "{name}"\n[dependencies]\ninvar_playground = {{ path = "../playground" }}\n{more}',
                f"packages/{name}/src/main.pion": f'import "invar_playground"\n{code}pub fn main() -> Unit {{ () }}\n',
            })
            said = run_cross(root)
            shutil.rmtree(root / "packages" / name)
            return said

        rc, out = entry("playground_window")
        assert rc == 0, f"expected the playground's window GREEN:\n{out}"
        for name, more, code in (
            ("playground_other", "", ""),
            ("playground_window", 'mobile_ui = { path = "../mobile_ui" }\n', ""),
            ("playground_window", "", 'import "desktop_ui"\n'),
        ):
            rc, out = entry(name, more, code)
            assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out and name in out, f"expected {name} {more}{code} RED:\n{out}"

    # desktop manifest -> mobile_tokens -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/desktop_ui/pion.toml": '[package]\nname = "desktop_ui"\n[dependencies]\nmobile_tokens = { path = "../mobile_tokens" }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected desktop->mobile manifest RED:\n{out}"

    # desktop test source -> import "mobile_ui" -> RED (tests are not exempt)
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/desktop_ui/src/foo_test.pion": 'import "mobile_ui"\ntest "bad" { () }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected desktop test->mobile import RED:\n{out}"

    # mobile manifest -> desktop_tokens -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/mobile_ui/pion.toml": '[package]\nname = "mobile_ui"\n[dependencies]\ndesktop_tokens = { path = "../desktop_tokens" }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected mobile->desktop manifest RED:\n{out}"

    # mobile source -> import "desktop_ui" -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/mobile_pages/src/p.pion": 'import "desktop_ui"\npub fn p() -> Unit { () }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected mobile->desktop import RED:\n{out}"

    # Non-playground package mixing both -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/shared_hack/pion.toml": '[package]\nname = "shared_hack"\n[dependencies]\ndesktop_ui = { path = "../desktop_ui" }\nmobile_ui = { path = "../mobile_ui" }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected non-playground dual-paradigm RED:\n{out}"

    # Alias bypass: m = { package = "mobile_ui", workspace = true } + import "m" -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": (
                '[workspace]\nmembers = ["packages/desktop_ui", "packages/mobile_ui"]\n'
                '[workspace.dependencies]\n'
                'mobile_ui = { path = "packages/mobile_ui" }\n'
            ),
            "packages/desktop_ui/pion.toml": '[package]\nname = "desktop_ui"\n[dependencies]\nm = { package = "mobile_ui", workspace = true }\n',
            "packages/desktop_ui/src/a.pion": 'import "m"\npub fn d() -> Unit { () }\n',
            "packages/mobile_ui/pion.toml": '[package]\nname = "mobile_ui"\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected alias bypass RED:\n{out}"

    # Neutral bridge bypass: desktop_ui -> shared_kit -> mobile_ui -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/desktop_ui/pion.toml": '[package]\nname = "desktop_ui"\n[dependencies]\nshared_kit = { path = "../shared_kit" }\n',
            "packages/shared_kit/pion.toml": '[package]\nname = "shared_kit"\n[dependencies]\nmobile_ui = { path = "../mobile_ui" }\n',
            "packages/mobile_ui/pion.toml": '[package]\nname = "mobile_ui"\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out and "shared_kit" in out, f"expected neutral bridge RED:\n{out}"

    # Retired repo URL without `.git` suffix -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/playground/pion.toml": (
                '[package]\nname = "invar_playground"\n[dependencies]\n'
                'mobile_ui = { git = "https://github.com/AFK-surf/invar-mobile", rev = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" }\n'
            ),
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected no-.git retired repo RED:\n{out}"

    # What people read and copy: the other half's package, or the option that asks for it, in a guide or a starter -> RED
    clean = {
        "packages/desktop_ui/guide/lists.md": "# Lists\n\n`desktop_ui::Table`; on a phone it is another guide's.\n",
        "packages/desktop_ui/start/src/app.pion": 'import "desktop_ui"\n',
        "packages/mobile_ui/guide/lists.md": "# Lists\n\n`mobile_ui::Section`, not a desktop's table.\n",
        "skills/invar-ui/SKILL.md": "`desktop_ui` and `mobile_ui`: `ui.py new DIR --desktop` or `--phone`.\n",
    }
    for rel, more in (
        ({}, ""),
        ("packages/desktop_ui/guide/lists.md", "On a phone: `mobile_ui::Section`.\n"),
        ("packages/desktop_ui/guide/lists.md", "`ui.py look Section --phone`\n"),
        ("packages/desktop_ui/start/src/app.pion", "// as `mobile_tokens` has it\n"),
        ("packages/mobile_ui/guide/lists.md", "`desktop_ui::Table`\n"),
        ("packages/mobile_ui/start/pion.toml", "desktop_tokens = 1\n"),
    ):
        with tempfile.TemporaryDirectory() as td:
            write_tree(Path(td), {**clean, rel: clean.get(rel, "") + more} if rel else clean)
            rc, out = run_cross(Path(td))
            assert rc == bool(rel) and ("[DOC_CROSS_PARADIGM] %s:" % rel in out) == bool(rel), f"{rel} {more!r}:\n{out}"


def test_starter_gate():
    """The two apps `ui.py new` copies: what holds for any page holds for theirs, on either side."""
    for side in ("desktop", "mobile"):
        rel, tokens = f"packages/{side}_ui/start/src/page.pion", f"{side}_tokens"
        green = (
            f"fn page(v : view::View) -> Unit {{\n  v.gap({tokens}::sp_2).fill()\n"
            f"  {side}_ui::Button(v, label=fn() {{ \"Lend\" }}, on_press=fn() {{ lend() }})\n}}\n"
        )
        for code, line in (
            (None, ""),
            ("RAW_COLOR", "let ink : Int64 = 0x0285FFFFL"),
            ("RAW_SPACING", "v.gap(8.0)"),
            ("RAW_RADIUS", "v.radius(12.0)"),
            ("WEIGHT_LITERAL", "Label(v, weight=600)"),
            ("WAY_BYPASS", "motion::moves_for(v, fn() { on.get() })"),
            ("POINTER_STILL", "v.reacts(fn() { row.pointed() }, fn(_on) { choose() })"),
            ("LOGICAL_SIDES", f"v.padding(({tokens}::sp_2, {tokens}::sp_3, {tokens}::sp_4, {tokens}::sp_3))"),
            ("ONE_DIRECTION", f"let left = {tokens}::dir_is_rtl(v)"),
            ("HOVER_WITHOUT_PRESS", "v.ground(view::Live::By(fn() { if v.hovered() { a } else { b } }))"),
            ("HAND_DRAWN", "v.on_press(fn() { lend() })"),
            ("PLATFORM_READ", "let system = ui::platform()"),
            ("BYTE_AS_CHAR", "let first = name.slice(0, 1)"),
            ("SIZE_NOT_FOLLOWED", "v.width(view::Live::By(fn() { b.laid_size().0 }))"),
        ):
            with tempfile.TemporaryDirectory() as td:
                write_tree(Path(td), {rel: green + (f"fn more(v : view::View) -> Unit {{\n  {line}\n}}\n" if code else "")})
                out = io.StringIO()
                with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
                    rc = check_arch.check_arch(root=td, scope=side)
                said = [f for f in out.getvalue().split("\n") if "start/src" in f]
                assert (rc, len(said)) == ((1, 1) if code else (0, 0)) and all(f"[{code}] {rel}:6:" in f for f in said), (code, out.getvalue())


def test_platform_read_gate():
    read = 'import "ui"\npub fn seen() -> Int { ui::platform() + ui::keys_system() }\n'
    for side in ("desktop", "mobile"):
        green = {
            f"packages/{side}_tokens/src/platform.pion": read,
            f"packages/{side}_ui/src/a_key.pion": f"// (never `ui::platform()` here)\npub fn key() -> Int {{ {side}_tokens::platform_now() }}\n",
            f"packages/{side}_ui/src/a_key_test.pion": read,
        }
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, green)
            assert check_arch.platform_read_faults(str(root), side) == [], f"{side}: expected the one reader GREEN"
        for rel, body, n in (
            (f"packages/{side}_tokens/src/kbd.pion", read, 2),
            (f"packages/{side}_ui/src/platform.pion", read, 2),
            (f"packages/{side}_pages/src/home.pion", "pub fn home() -> Int { signals::untracked(ui::platform) }\n", 1),
        ):
            with tempfile.TemporaryDirectory() as td:
                root = Path(td)
                write_tree(root, {**green, rel: body})
                faults = check_arch.platform_read_faults(str(root), side)
                assert len(faults) == n and all(f"[PLATFORM_READ] {rel}:" in f for f in faults), f"expected {rel} RED:\n{faults}"
                buf = io.StringIO()
                with contextlib.redirect_stdout(buf):
                    rc = check_arch.check_arch(root=str(root), scope=side)
                assert rc == 1 and "[PLATFORM_READ]" in buf.getvalue(), f"expected check_arch to fail:\n{buf.getvalue()}"


def test_byte_as_char_gate():
    left = "packages/mobile_ui/src/markdown_editor.pion"
    for side in ("desktop", "mobile"):
        rel = f"packages/{side}_ui/src/names.pion"
        ok = (
            "// (never `s.slice(0, 1)`)\n"
            "fn first(s : String) -> String { s.slice(0, text::next_grapheme_utf8(s, 0)) }\n"
            "fn is_space(s : String, i : Int) -> Bool { s.code_unit_at(i).to_int() == 32 }\n"
            "fn rest(s : String, at : Int) -> String { s.slice(0, at) + s.slice(0, 10) }\n"
        )
        green = {rel: ok, f"packages/{side}_ui/src/names_test.pion": "fn t(s : String) -> String { s.slice(0, 1) }\n"}
        for extra, n in (
            ("", 0),
            ("fn a(s : String) -> String { s.slice(0, 1).to_string() }\n", 1),
            ("fn b(s : String, i : Int) -> Char { s.code_unit_at(i).unsafe_to_char() }\n", 1),
            ("fn c(s : String) -> Char { s.code_unit_at(at(s, (0))).unsafe_to_char() }\nfn d(s : String) -> String { s.slice( 0, 1 ) }\n", 2),
        ):
            with tempfile.TemporaryDirectory() as td:
                root = Path(td)
                write_tree(root, {**green, rel: ok + extra})
                faults = check_arch.byte_as_char_faults(str(root), side)
                assert len(faults) == n and all(f"[BYTE_AS_CHAR] {rel}:" in f for f in faults), f"expected {n} of {extra!r}:\n{faults}"
                buf = io.StringIO()
                with contextlib.redirect_stdout(buf):
                    rc = check_arch.check_arch(root=str(root), scope=side)
                assert ("[BYTE_AS_CHAR]" in buf.getvalue()) == (n > 0) and (n == 0 or rc == 1), f"check_arch:\n{buf.getvalue()}"
    one = "fn a(s : String) -> String { s.slice(0, 1) }\n"
    for body, n in ((one, 1), (one + one, 2)):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, {left: body})
            assert len(check_arch.byte_as_char_faults(str(root), "mobile")) == n, "an editor also needs whole letters"


def test_loop_counter_gate():
    for side in ("desktop", "mobile"):
        rel = f"packages/{side}_ui/src/rows.pion"
        for body, n in (
            ("for i in 0..<n { r.box(fn(b) { told(fn() { i }) }) }", 0),
            ("for i = 0; i < n; i = i + 1 { total = total + sizes[i] }\n  r.box(fn(b) { told(fn() { i }) })", 0),
            ("for i = 0; i < n; i = i + 1 { r.box(fn(b) { let _ = b.id.i }) }", 0),
            ("for i = 0; i < n; i = i + 1 { r.box(fn(b) -> Unit { told(fn() { i }) }) }", 1),
            ("while on() { for c = first; c < first + n; c = c + 1 { r.box(fn(b) { b.words(names[c]) }) } }", 1),
        ):
            with tempfile.TemporaryDirectory() as td:
                write_tree(Path(td), {rel: "fn rows(r : view::View, n : Int) -> Unit {\n  " + body + "\n}\n"})
                faults = check_arch.loop_counter_faults(td, side)
                assert len(faults) == n and all(f"[LOOP_COUNTER] {rel}:2:" in f for f in faults), f"expected {n} of {body!r}:\n{faults}"


def test_field_place_gate():
    own = (
        "fn markdown_editor_place(f : ui::Field, at : Int) -> Int {\n  text::utf8_to_utf16_offset(f.text(), at)\n}\n"
        "fn markdown_editor_caret(f : ui::Field) -> Int {\n  text::utf16_to_utf8_offset(f.text(), f.caret())\n}\n"
        "fn markdown_editor_put_caret(f : ui::Field, at : Int) -> Unit {\n  f.set_selection(at, at)\n}\n"
        "fn markdown_editor_counted(n : Int) -> ui::WordsSet {\n  ui::WordsSet::{ from: 0, to: n }\n}\n"
        "fn card(f : ui::Field, l : ui::FieldLines) -> Unit {\n  // (never `f.caret()` here)\n  l.place(markdown_editor_place(f, 3))\n}\n"
    )
    for side in ("desktop", "mobile"):
        rel = f"packages/{side}_ui/src/markdown_editor.pion"
        for body, n in (
            ("", 0),
            ("fn typed(f : ui::Field) -> Int {\n  f.caret()\n}\n", 1),
            ("fn put(f : ui::Field) -> Unit {\n  let _ = f.selection_range()\n  f.set_selection(1, 1)\n}\n", 2),
            ("fn sets(t : String) -> ui::WordsSet {\n  ui::WordsSet::{ from: 0, to: t.length() }\n}\n", 1),
            ("fn at(l : ui::FieldLines) -> Unit {\n  l.place(3)\n}\n", 1),
        ):
            with tempfile.TemporaryDirectory() as td:
                write_tree(Path(td), {rel: own + body, f"packages/{side}_ui/src/entry.pion": "fn e(f : ui::Field) -> Int { f.caret() }\n"})
                faults = check_arch.field_place_faults(td, side)
                assert len(faults) == n and all(f"[FIELD_PLACE] {rel}:" in f for f in faults), f"expected {n} of {body!r}:\n{faults}"


def test_unified_hygiene_merge_history():
    hygiene = os.path.join(SCRIPT_DIR, "check_hygiene.py")
    mpack = "packages/mobile_icon_pack/src/pack.pion"
    dpack = "packages/desktop_icon_pack/src/data_lucide.pion"
    lucide = 'pub fn pack_name() -> String { "lucide" }\n'
    open_stub = 'pub fn pack_name() -> String { "open" }\n'
    iconists = '// Central Icons by Iconists\npub fn pack_name() -> String { "lucide" }\n'
    env = {k: v for k, v in os.environ.items() if not k.startswith(("GIT_", "HYGIENE_"))}

    def git(root, *args):
        return subprocess.run(["git", *args], cwd=root, env=env, check=True, capture_output=True, text=True).stdout.strip()

    def run_hygiene(root, *args):
        r = subprocess.run([sys.executable, hygiene, *args], cwd=root, env=env, capture_output=True, text=True)
        return r.returncode, r.stdout + r.stderr

    # Unrelated-history merge where legacy mobile tip ancestor had early "open" stub -> GREEN under --commits BASE --legacy-mobile-tip <tip>
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        write_tree(root, {dpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "desktop base")
        base_sha = git(root, "rev-parse", "HEAD")

        git(root, "checkout", "--orphan", "mobile-hist", "-q")
        git(root, "rm", "-rf", ".", "-q")
        write_tree(root, {mpack: open_stub})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "early mobile stub")
        write_tree(root, {mpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "mobile lucide")
        mobile_tip = git(root, "rev-parse", "HEAD")

        git(root, "checkout", "main", "-q")
        git(root, "merge", "--allow-unrelated-histories", "--no-edit", "mobile-hist", "-q")

        rc, out = run_hygiene(root, "--commits", base_sha, "--legacy-mobile-tip", mobile_tip)
        assert rc == 0, f"expected unrelated-history merge with early open stub GREEN:\n{out}"

        # Putting "open" back in index must be RED
        write_tree(root, {mpack: open_stub})
        git(root, "add", mpack)
        rc, out = run_hygiene(root, "--commits", base_sha, "--legacy-mobile-tip", mobile_tip)
        assert rc == 1, f"expected open stub in index RED:\n{out}"

    # GitHub refs/pull/N/merge simulation: PR branch commits "open" then reverts to "lucide", merged onto main -> MUST BE RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        write_tree(root, {dpack: lucide, mpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "main base")
        main_sha = git(root, "rev-parse", "HEAD")

        git(root, "checkout", "-b", "pr-branch", "-q")
        write_tree(root, {mpack: open_stub})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "pr accidentally adds open stub")
        write_tree(root, {mpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "pr reverts to lucide")

        # Synthesize refs/pull/N/merge commit on main (first-parent is main, second-parent is pr-branch)
        git(root, "checkout", "main", "-q")
        git(root, "merge", "--no-ff", "--no-edit", "pr-branch", "-q")

        rc, out = run_hygiene(root, "--commits", main_sha)
        assert rc == 1, f"expected refs/pull/N/merge PR commit with open stub RED:\n{out}"

    # A pull request commit an agent signed -> RED: the squash would name it in a trailer on main
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        write_tree(root, {dpack: lucide, mpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "main base")
        main_sha = git(root, "rev-parse", "HEAD")
        git(root, "commit", "-q", "--allow-empty", "-m", "by a person")
        rc, out = run_hygiene(root, "--commits", main_sha)
        assert rc == 0, f"expected a person's commit GREEN:\n{out}"
        git(root, "commit", "-q", "--allow-empty", "-m", "by an agent", "--author", "Agent <agent" + "@anthropic.com>")
        rc, out = run_hygiene(root, "--commits", main_sha)
        assert rc == 1 and "authored by an agent" in out, f"expected an agent's commit RED:\n{out}"

    # The same human co-author is RED on a pull request and GREEN after GitHub squashes it.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        git(root, "commit", "-q", "--allow-empty", "-m", "main base")
        github = "noreply" + "@github.com"
        human = "Co-authored-by: Lin <12345+lin@users.noreply.github.com>"

        def squash(message, committer=github):
            git(root, "-c", f"committer.email={committer}", "commit", "-q", "--allow-empty", "-m", "squash", "-m", message)
            return git(root, "rev-parse", "HEAD")

        sha = squash(human)
        rc, out = run_hygiene(root, "--commits", "HEAD^")
        assert rc == 1 and f"{sha}: private reference or disallowed trailer" in out, f"expected a PR co-author RED:\n{out}"
        rc, out = run_hygiene(root)
        assert rc == 0, f"expected a human co-author on a GitHub squash GREEN:\n{out}"

        # Scan once and check every offending commit, so one failure cannot mask another.
        rejected = [
            squash(human, "lin@example.com"),
            squash("Co-authored-by: Claude <noreply" + "@anthropic.com>"),
            squash("Co-authored-by: Copilot <12345+copilot[bot]@users.noreply.github.com>"),
            squash("Co-authored-by: Lin <12345+gemini@users.noreply.github.com>"),
            squash("Co-authored-by: Lin <lin@users.noreply.github.com>"),
            squash(human + " extra text"),
            squash(human + "\nCo-authored-by: Bot <bot@example.com>"),
            squash(human + "\nGenerated-by: Tool"),
            squash("Assisted-by: Tool\n" + human),
            squash("Signed-off-by: Tool[bot] <bot@example.com>"),
        ]
        rc, out = run_hygiene(root)
        assert rc == 1 and set(out.splitlines()) == {
            f"{sha}: private reference or disallowed trailer" for sha in rejected
        }, f"expected only disallowed trailers RED:\n{out}"

    # Unrelated-history merge where side-branch ever touched "iconists" must be RED even if in legacy-mobile-tip
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        write_tree(root, {dpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "desktop base")
        base_sha = git(root, "rev-parse", "HEAD")

        git(root, "checkout", "--orphan", "mobile-bad", "-q")
        git(root, "rm", "-rf", ".", "-q")
        write_tree(root, {mpack: iconists})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "leaked iconists")
        write_tree(root, {mpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "replace with lucide")
        bad_tip = git(root, "rev-parse", "HEAD")

        git(root, "checkout", "main", "-q")
        git(root, "merge", "--allow-unrelated-histories", "--no-edit", "mobile-bad", "-q")

        rc, out = run_hygiene(root, "--commits", base_sha, "--legacy-mobile-tip", bad_tip)
        assert rc == 1, f"expected leaked iconists in merge history RED:\n{out}"


def test_invar_rev_forbids_retired_repos():
    rev = "a" * 40
    invar_line = f'view = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{rev}", subdir = "packages/view" }}\n'
    lock_block = f'[[package]]\nname = "view"\ngit = "https://github.com/AFK-surf/invar.git"\nref = "rev:{rev}"\nrev = "{rev}"\n'
    for repo in ("invar-mobile", "invar-mobile.git", "invar-component", "invar-component.git"):
        url = f"https://github.com/AFK-surf/{repo}"
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, {
                "pion.toml": "[workspace.dependencies]\n" + invar_line,
                "pion.lock": lock_block,
                "packages/playground/pion.toml": (
                    "[dependencies]\n" + invar_line
                    + f'mobile_ui = {{ git = "{url}", rev = "{rev}", subdir = "packages/mobile_ui" }}\n'
                ),
                "packages/playground/pion.lock": lock_block,
            })
            cross_rc, out = run_cross(root)
            assert cross_rc == 1 and repo in out, f"expected retired {url} RED: {out}"
            buf = io.StringIO()
            old = sys.stderr
            sys.stderr = buf
            try:
                rc = check_invar_rev.check_invar_rev(root=str(root))
            finally:
                sys.stderr = old
            assert rc == 1 and repo in buf.getvalue(), f"expected retired {url} RED:\n{buf.getvalue()}"


def test_invar_rev_wants_one_compiler():
    rev = "a" * 40
    for shas, want in ((("b", "b", "b", "b"), 0), (("b", "c", "b", "b"), 1), (("b", "b", "c", "b"), 1), (("b", "b", "b", "c"), 1)):
        ci, macos, tools, guide = (s * 40 for s in shas)
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, {
                "pion.toml": f'[workspace.dependencies]\nview = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{rev}", subdir = "packages/view" }}\n',
                "pion.lock": f'[[package]]\nname = "view"\ngit = "https://github.com/AFK-surf/invar.git"\nref = "rev:{rev}"\nrev = "{rev}"\n',
                ".github/workflows/ci.yml": f"env:\n  PION_SHA: {ci}\n",
                ".github/workflows/macos.yml": f"env:\n  PION_SHA: {macos}\n",
                "packages/playground/pion-env.sh": f"export PION_SHA=${{PION_SHA:-{tools}}}\n",
                "packages/invar_guide/pion.toml": f'[package]\nname = "invar_guide"\n# PION_SHA: {guide}\n',
            })
            out = io.StringIO()
            with contextlib.redirect_stderr(out), contextlib.redirect_stdout(out):
                rc = check_invar_rev.check_invar_rev(root=str(root))
            assert rc == want and ("More than one Pion compiler" in out.getvalue()) == (want == 1), (shas, out.getvalue())


def test_gates_scope_cli_and_derive_scope():
    gates = os.path.join(SCRIPT_DIR, "gates.sh")
    for args in (["--scope"], ["--scope", "bogus"], ["--changed-from"]):
        r = subprocess.run(["bash", gates, *args], capture_output=True, text=True)
        assert r.returncode == 2, f"expected exit 2 for {args}, got {r.returncode}: {r.stderr}"

    env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}

    def git(root, *args):
        return subprocess.run(["git", *args], cwd=root, env=env, check=True, capture_output=True, text=True).stdout.strip()

    def init_repo(root):
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        (root / "scripts").mkdir(parents=True, exist_ok=True)
        shutil.copy2(gates, root / "scripts" / "gates.sh")
        write_tree(root, {
            "pion.toml": "[workspace]\n",
            "packages/desktop_ui/src/x.pion": "pub fn x() -> Int { 1 }\n",
            "packages/mobile_ui/src/y.pion": "pub fn y() -> Int { 2 }\n",
            "packages/playground/src/main.pion": "pub fn main() -> Unit { () }\n",
        })
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "base")
        return git(root, "rev-parse", "HEAD")

    def derived(root, base):
        r = subprocess.run(
            ["bash", str(root / "scripts" / "gates.sh"), "--changed-from", base, "--print-scope"],
            cwd=root,
            env=env,
            capture_output=True,
            text=True,
        )
        assert r.returncode == 0, f"gates.sh --print-scope failed: {r.stderr}"
        return r.stdout.strip()

    # 1. Cross-paradigm git mv must derive `all` (verifies --no-renames)
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        base = init_repo(root)
        git(root, "mv", "packages/desktop_ui/src/x.pion", "packages/mobile_ui/src/x.pion")
        git(root, "commit", "-q", "-m", "move across paradigms")
        assert derived(root, base) == "all", f"expected git mv desktop->mobile => all, got {derived(root, base)}"

    # 2. Desktop-only -> desktop; Mobile-only -> mobile; Playground-only -> playground; Root pion.toml -> all
    cases = [
        ("packages/desktop_ui/src/x.pion", "pub fn x() -> Int { 2 }\n", "desktop"),
        ("packages/mobile_ui/src/y.pion", "pub fn y() -> Int { 3 }\n", "mobile"),
        ("website/app/src/site.pion", "pub fn z() -> Int { 1 }\n", "desktop"),
        ("packages/playground/src/main.pion", "pub fn main() -> Unit { let _ = 1 }\n", "playground"),
        ("packages/playground_window/src/main.pion", "pub fn main() -> Unit { () }\n", "playground"),
        ("pion.toml", "[workspace]\nmembers = []\n", "all"),
        ("docs/desktop/CATALOG.md", "# Desktop\n", "desktop"),
        ("docs/mobile/CATALOG.md", "# Mobile\n", "mobile"),
        ("packages/invar_guide/guide/state.md", "# State\n", "desktop"),
        ("skills/invar-ui/SKILL.md", "# Screens\n", "desktop"),
        ("docs/upgrade.md", "# Upgrade\n", "all"),
        ("scripts/icon_shards/shard_x.py", "x\n", "all"),
    ]
    # (when all of the guide is run and not its types alone: where it, an app people begin with or what checks them is what
    # changed; an icon's drawing is a script too, and nothing of the guide)
    whole = {"packages/invar_guide/guide/state.md", "skills/invar-ui/SKILL.md", "packages/desktop_ui/start/src/app.pion", "packages/mobile_ui/guide/lists.md", "scripts/check_guide.py", "scripts/guide_red/x.pion"}
    for path, content, want in cases + [(p, "x\n", None) for p in sorted(whole)]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            base = init_repo(root)
            write_tree(root, {path: content})
            git(root, "add", "-A")
            git(root, "commit", "-q", "-m", f"edit {path}")
            got = derived(root, base)
            assert want is None or got == want, f"expected {path} => {want}, got {got}"
            asked = 'eval "$(sed -n "/^guide_changed()/,/^}/p" scripts/gates.sh)"; ci_phase=; changed_from="$1"; if guide_changed; then echo whole; fi'
            r = subprocess.run(["bash", "-euc", asked, "-", base], cwd=root, env=env, capture_output=True, text=True)
            assert r.stdout == "whole\n" * (path in whole), f"{path}: {r.stdout}{r.stderr}"

    # 3. Comment-only `# PION_SHA:` bump in packages/invar_guide/pion.toml must NOT trigger full check_guide.py;
    #    any dependency/non-comment edit, deleted pin, bare `-- = "x"` key, mode change, large diff, or other guide file MUST trigger it.
    old_sha, new_sha = "a" * 40, "b" * 40
    pin_path = "packages/invar_guide/pion.toml"
    pin_base = f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {old_sha}\n'
    ask_guide = 'eval "$(sed -n "/^guide_changed()/,/^}/p" scripts/gates.sh)"; ci_phase=; changed_from="$1"; if guide_changed; then echo whole; fi'
    big_comment = "# " + ("c" * 200) + "\n"
    for extra, chmod_exec, dirty_after, want_whole in (
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha}\n'}, False, False, False),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha}  \t\n'}, False, False, False),
        ({pin_path: '[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n'}, False, False, True),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n# PION_SHA: {new_sha}\n'}, False, False, True),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha}\n'}, True, False, True),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.2.0"\n-- = "x"\n' + big_comment * 400 + f'# PION_SHA: {new_sha}\n'}, False, False, True),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha}\n[dependencies]\nfoo = "1"\n'}, False, False, True),
        ({pin_path: pin_base + '[dependencies]\nfoo = "1"\n'}, False, False, True),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha}\n', "packages/invar_guide/guide/state.md": "# State\n"}, False, False, True),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha}\n', "skills/invar-ui/ui.py": "print(1)\n"}, False, False, True),
        ({"packages/invar_guide/guide/state.md": "# State\n"}, False, False, True),
        # Same line count: invalid pin value
        ({pin_path: '[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: not-a-sha\n'}, False, False, True),
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha[:39]}\n'}, False, False, True),
        # Same line count: version change + valid pin (2 differing lines)
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.2.0"\n-- = "x"\n# PION_SHA: {new_sha}\n'}, False, False, True),
        # Valid committed pin bump followed by an uncommitted edit in the working tree
        ({pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n-- = "x"\n# PION_SHA: {new_sha}\n'}, False, True, True),
    ):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            init_repo(root)
            write_tree(root, {pin_path: pin_base})
            git(root, "add", "-A")
            git(root, "commit", "-q", "-m", "add guide manifest")
            base = git(root, "rev-parse", "HEAD")
            write_tree(root, extra)
            if chmod_exec:
                (root / pin_path).chmod(0o755)
            git(root, "add", "-A")
            git(root, "commit", "-q", "-m", "update guide")
            if dirty_after:
                (root / pin_path).write_text(f'[package]\nname = "invar_guide"\nversion = "0.2.0"\n-- = "x"\n# PION_SHA: {new_sha}\n', encoding="utf-8")
            r = subprocess.run(["bash", "-euo", "pipefail", "-c", ask_guide, "-", base], cwd=root, env=env, capture_output=True, text=True)
            assert r.returncode == 0, (extra, chmod_exec, dirty_after, r.returncode, r.stdout, r.stderr)
            want_out = "whole\n" if want_whole else ""
            assert r.stdout == want_out, (extra, chmod_exec, dirty_after, want_whole, r.stdout, r.stderr)


def test_color_gate():
    clean = {
        "packages/desktop_tokens/src/palette.pion": "pub let x : Int = 1\n",
        "packages/mobile_tokens/src/palette.pion": "pub let x : Int = 1\n",
        "packages/desktop_tokens/src/a.pion": (
            "///| `0x0285FFFFL` in a comment; `c & 0xFFFFFF00L` in a comment\n"
            "pub let veil : Int64 = 0x0000004DL // 0x123456FFL; c & 0xFFFFFF00L\n"
            "pub let liquid_lens_veil : Int64 = 0xFFFFFF00L\n"
            "pub let acme_seed : Int64 = 0x5B5BD6FFL\nlet pi : Int64 = 0x400921fb54442d18L\n"
        ),
        "packages/mobile_ui/src/a_test.pion": "let c = 0x123456FFL\nlet d = c & 0xFFFFFF00L\n",
    }
    cases = [
        ({}, None),
        ({"packages/mobile_tokens/src/palette.pion": "pub let x : Int = 2\n"}, "COLOR_PALETTE_DRIFT"),
        ({"packages/desktop_ui/src/b.pion": "let c = 0x0285FFFFL\n"}, "COLOR_HEX packages/desktop_ui/src/b.pion:1"),
        ({"packages/mobile_tokens/src/b.pion": "let c = [0xFFFFFFFFL, 0x1C1C1EFFL]\n"}, "0x1C1C1EFFL"),
        ({"packages/desktop_tokens/src/b.pion": "let c = (x & 0xFFFFFF00L) | a\n"}, "COLOR_TAG_STRIP packages/desktop_tokens/src/b.pion:1"),
        ({"packages/playground/src/b.pion": "let c = (0xFFFFFF00L & x) | a\n"}, "COLOR_TAG_STRIP packages/playground/src/b.pion:1"),
        ({"packages/desktop_ui/src/b.pion": "let c = (\n  x &\n  0xFFFFFF00L\n) | a\n"}, "COLOR_TAG_STRIP packages/desktop_ui/src/b.pion:2"),
        ({"packages/mobile_ui/src/b.pion": "let c = (x & -256L) | a\n"}, "COLOR_ALPHA_MASK packages/mobile_ui/src/b.pion:1"),
        ({"packages/mobile_tokens/src/b.pion": "let c = (x & ~0xFFL) | a\n"}, "COLOR_ALPHA_MASK packages/mobile_tokens/src/b.pion:1"),
        ({"packages/desktop_ui/src/b.pion": "let c = x & 0xFFFFFFFFL\n"}, "COLOR_TAG_STRIP packages/desktop_ui/src/b.pion:1"),
        ({"packages/playground/src/b.pion": "let r = (x >> 24) & 0xFFL\n"}, "COLOR_TAG_STRIP packages/playground/src/b.pion:1"),
        ({"packages/desktop_tokens/src/color_picker.pion": "let r = (x >> 24) & 0xFFL\nlet y = color::with_alpha(x, 0.5)\n"}, None),
        ({"packages/mobile_ui/src/b.pion": "let c = at_alpha(x, 0.5)\n"}, None),
    ]
    for extra, want in cases:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, {**clean, **extra})
            found = check_color.faults(str(root))
            if want is None:
                assert not found, f"expected no fault, got {found}"
            else:
                assert len(found) == 1 and want in found[0], f"expected {want}, got {found}"


def test_doc_color_gate():
    ink, good = "0x1A2B3CFFL", "| `Ink` | `#1A2B3C`, Lc 98 | held to Lc 60; the seed is `#4A154B`\n"
    rows = [
        ("given", "", ["#4A154B"], 1),
        ("floor", "", ["num(60.0)"], 2),
        ("at", "| `Ink` |", [ink, "lc(a, b)"], 3),
    ]
    values = {ink: str(int(ink[:-1], 16)), "lc(a, b)": "97.6", "num(60.0)": "60"}
    cases = [
        (good, None),
        (good.replace("1A2B3C", "1A2B3D"), "DOC_COLOR_STALE"),
        (good.replace("98", "97"), "DOC_COLOR_STALE"),
        (good + "and `#0285FF`\n", "DOC_COLOR_UNKNOWN"),
        (good + "and Lc 75\n", "DOC_COLOR_UNKNOWN"),
        (good.replace("| `Ink`", "| `Words`"), "DOC_COLOR_LOST"),
        (good + "contrast(th.ink, th.canvas) >= contrast_ink\n", "DOC_COLOR_RATIO"),
    ]
    root = check_doc_colors.ROOT
    try:
        for text, want in cases:
            with tempfile.TemporaryDirectory() as td:
                check_doc_colors.ROOT = td
                write_tree(Path(td), {"a.md": text})
                found, _ = check_doc_colors.look_over("a.md", rows, values, False)
                assert (want in found[0]) if want else not found, f"expected {want}, got {found}"
                if want == "DOC_COLOR_STALE":
                    with contextlib.redirect_stdout(io.StringIO()):
                        check_doc_colors.look_over("a.md", rows, values, True)
                    assert (Path(td) / "a.md").read_text(encoding="utf-8") == good, "--write left a stale figure"
    finally:
        check_doc_colors.ROOT = root


def test_doc_names_gate():
    code = """
pub enum Kind {
  Ink
  Tone(Int)
}

pub fn Button(
  parent : view::View,
  label~ : () -> String,
  on_press~ : () -> Unit, // (told, once)
  kind~ : Kind = Kind::Ink,
  icon? : String,
) -> view::View {
}

pub fn sink_of(face : view::View, by~ : Double, still? : Bool) -> Unit {
}

pub fn dot_of(face : view::View) -> Unit {
}
"""
    row = "| **`Button`** | A press. | A link. |\n"
    signed = "```pion\nsink_of(face : view::View, by~ : Double, still? : Bool) -> Unit\n```\n"
    good = row + signed + """`Button(label~, on_press~; kind, …)`, `sink_of(face, by~; still)`, `desktop_ui::Kind::Ink`, `their_word`, `-D EVERY_LOOK=1`

```pion
let _ = desktop_ui::Button(p, label=fn() { "a, b" }, on_press=fn() { go(x=1) }, icon="x")
<desktop_ui::Button in={p} label=>{"Save"} on_press=>{} kind={pick(1, 2,)} icon={"x"} />
```
"""
    block = "```pion\nlet _ = desktop_ui::Button(p, {})\n```\n"
    cases = [
        (good, None),
        (good + "`desktop_ui::Knob`\n", "DOC_NAME"),
        (good + "`Kind::Gone`\n", "DOC_NAME"),
        (good + "`Button(tint=1)`\n", "DOC_ARG "),
        (good + block.replace("{}", "label=l, on_press=f, size=1"), "DOC_ARG "),
        (good + block.replace("{}", "label=l"), "DOC_ARG_LEFT"),
        (good + '```pion\n<desktop_ui::Button in={p} label=>{"a"} />\n```\n', "DOC_ARG_LEFT"),
        (good + "`old_word`\n", "DOC_WORD"),
        # (what a table lists under `Before` is gone; what stands under `After` is there)
        (good + "| Before | After |\n|---|---|\n| `old_word`, `Kind::Gone`, `gone.pion` | `their_word` |\n", None),
        (good + "| Before | After |\n|---|---|\n| `their_word` | `old_word` |\n", "DOC_WORD"),
        (good + "| Before | After |\n|---|---|\n| `old_word` | none |\n\n`old_word`\n", "DOC_WORD"),
        # (a bar a cell says, `\|`, ends no cell: the rows after such a one are read as those before it)
        (good + "| Before | After |\n|---|---|\n| `a \\| b` | none |\n| `gone` | `old_word` |\n", "DOC_WORD"),
        (good + "`gone.pion`\n", "DOC_FILE"),
        (good.replace("Button", "Knob"), "DOC_NAME"),
        ("nothing named\n", "DOC_MISSING"),
        (good.replace("**`Button`**", "**`Button`** with `sink_of`"), "DOC_NAME"),
        (good.replace("on_press~; kind", "kind~; icon"), "DOC_SIGNATURE"),
        (good.replace("still? : Bool", "still? : Int"), "DOC_SIGNATURE"),
        (good + "`dot_of(face; by)`\n", "DOC_SIGNATURE"),
    ]
    doc = "packages/desktop_ui/guide/components.md"
    for text, want in cases:
        with tempfile.TemporaryDirectory() as td:
            files = {"packages/desktop_ui/src/button.pion": code, "packages/a/pion.toml": "desktop_ui = 1", "packages/a/src/a_test.pion": "let every : Option[String] = build_define(\"EVERY_LOOK\")\nfn t() {\n  old_word()\n}\n", doc: text}
            write_tree(Path(td), files)
            found, _ = check_doc_names.faults_of(td, list(files), {doc: {"their_word"}})
            assert any(want in f for f in found) if want else not found, f"expected {want}, got {found}"
            if want == "DOC_SIGNATURE":
                with contextlib.redirect_stdout(io.StringIO()):
                    check_doc_names.faults_of(td, list(files), {doc: {"their_word"}}, write=True)
                check_doc_names.read.cache_clear()
                left, _ = check_doc_names.faults_of(td, list(files), {doc: {"their_word"}})
                assert not left and "; )" not in (Path(td) / doc).read_text(), f"--write left {left}"
    # (what a library tells whoever uses it, in its strings: never a name that is in some string alone)
    for told, want in (("`Button(label=…)`, `sink_of`", None), ("`KnobRow`", "DOC_WORD"), ("`Button(tint=…)`", "DOC_ARG "), ("`Kind::Gone`", "DOC_NAME")):
        for rel in ("packages/desktop_ui/src/told.pion", "packages/desktop_audit/src/told.pion"):
            with tempfile.TemporaryDirectory() as td:
                files = {"packages/desktop_ui/src/button.pion": code, rel: f'// `old_word`\nfn t() -> String {{ "say {told}" }}\n'}
                write_tree(Path(td), files)
                found, _ = check_doc_names.faults_of(td, list(files), {})
                assert any(want in f for f in found) if want else not found, f"told {told}: expected {want}, got {found}"


def test_guide_web_pin():
    """A first fetch has ui alone. The wasm32 host is not in Invar's native workspace."""
    pin = check_guide.tool().main.pin
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {"pion.toml": '[workspace]\nmembers = ["packages/ui"]\n', "packages/ui/pion.toml": '[package]\nname = "ui"\n'})
        ui = {"name": "ui", "git": "https://example.com/invar.git", "rev": "a" * 40, "subdir": "packages/ui"}
        got = {"packages": [{"name": "ui", "dir": str(root / "packages/ui")}], "git": [ui]}
        web = root / "app/web"
        host = pin("host_web", web, got)
        assert host == '{ git = "%s", rev = "%s", subdir = "packages/host_web" }' % (ui["git"], ui["rev"]), host
        assert pin("unknown", web, got) == ""
        (root / "packages/host_web").mkdir()
        assert pin("host_web", web, dict(got, git=[])) == '{ path = "../../packages/host_web" }'


def test_guide_gate():
    """The guide for app authors. What `see` and `new` say of an app takes a build: here it is given."""
    skill = (
        "---\nname: invar-ui\ndescription: >-\n  Screens: an app's own.\n---\n\n# Screens\n\n`look NAME`, `guide TOPIC`, `web`.\n\n"
        "```sh\npython3 ui.py new my-app --desktop # one\n```\n\n## More\n\n`layout`, `theme`, `components`.\n"
    )
    page = "# Layout\n\n```pion\npub fn one() -> Int { 1 }\n```\n"
    guide, half = "packages/invar_guide/guide/layout.md", "packages/desktop_ui/guide/theme.md"
    green = {
        "pion.toml": "[workspace]\nmembers = []\n",
        **{f"{at}/{f}": text for at in ("packages/invar_guide", "skills/invar-ui") for f, text in (("SKILL.md", skill), ("ui.py", "print(1)\n"))},
        guide: page,
        guide.replace(".md", "_test.pion"): 'test "one is one" { debug_assert(one() == 1, "one") }\n',
        half: f"# Theme\n\n[its own]({check_guide.HERE}docs/a.md)\n",
        half.replace("desktop", "mobile"): "# Theme\n",
        half.replace("theme", "components"): "x" * 9000,
        half.replace("desktop", "mobile").replace("theme", "components"): "| Card |\n",
        "docs/a.md": "[there](../pion.toml)\n",
    }

    def held(codes, change, compiled=False):
        with tempfile.TemporaryDirectory() as td:
            root, out = Path(td).resolve(), Path(td).resolve() / "out"
            write_tree(root, {**green, **change})
            found = [f for rule in (check_guide.skill_faults, check_guide.page_faults, check_guide.link_faults) for f in rule(root)]
            if compiled:
                of = check_guide.packages_of(root, out)
                write_tree(out, {"app/pion.toml": '[package]\nname = "app"\nversion = "0.1.0"\n', "app/src/a.pion": change.get("app", "")})
                found += check_guide.compile_faults(out, of, True)
            assert [code for code, _path, _words in found] == codes, (codes, found)

    def both(f, text):
        return {f"{at}/{f}": text for at in ("packages/invar_guide", "skills/invar-ui")}

    held([], {}, compiled=True)
    for change, codes in (
        ({"skills/invar-ui/ui.py": "print(2)\n"}, ["GUIDE_TWICE"]),
        (both("SKILL.md", skill.replace(">-\n  ", "")), ["GUIDE_FRONT"]),
        (both("SKILL.md", skill.replace("Screens: ", "Screens: " + "word " * 210)), ["GUIDE_FRONT"]),
        ({guide: page + "word " * 1100}, ["GUIDE_SIZE"]),
        (both("SKILL.md", skill.replace("`layout`", "`layouts`")), ["GUIDE_TOPIC", "GUIDE_TOPIC"]),
        ({half: "# Theme\n`guide lists`\n"}, ["GUIDE_TOPIC"]),
        ({half.replace("theme", "lists"): "# Lists\n", **both("SKILL.md", skill + "`lists`\n")}, ["GUIDE_TOPIC"]),
        (both("SKILL.md", skill.replace("--desktop", "--window")), ["GUIDE_COMMAND"]),
        ({guide: page + "`ui.py wed`\n"}, ["GUIDE_COMMAND"]),
        ({"docs/a.md": "[there](gone.md)\n"}, ["GUIDE_LINK"]),
        ({half: f"# Theme\n[gone]({check_guide.HERE}docs/b.md)\n"}, ["GUIDE_LINK"]),
        ({guide: page + "[a page](../../../docs/a.md)\n"}, ["GUIDE_LINK"]),
    ):
        held(codes, change)
    held(["GUIDE_BLOCK"], {guide: page.replace("{ 1 }", "{ two }")}, compiled=True)
    held(["GUIDE_BLOCK"], {guide: page.replace("{ 1 }", "{ 2 }")}, compiled=True)
    held(["GUIDE_NEW"], {"app": "fn one() -> Int { two }\n"}, compiled=True)

    look = check_guide.tool().look
    show, elsewhere = look.show, look.ELSEWHERE
    today = {"`today`": "| the day it is: `guide state time`"}
    try:
        for tells, printed, codes in (
            ({"Btn": "Button", **today}, "%s::%s(", []),
            ({"Btn": "Button"}, "%s::%s(", ["GUIDE_NAME"]),
            ({"Btn": "Buttonry, or v.size(w)", "Text": "desktop_ui::Bodies", **today}, "%s::%s(", ["GUIDE_NAME"] * 2),
            (today, "%s %s", ["GUIDE_NAME"]),
        ):
            look.ELSEWHERE = tells
            # (what the command itself is asked as people type it, `check_guide.name_faults`, it answers as it is)
            look.show = lambda name, half, *more: (show(name, half, *more) if name in ("Headline", "memo", "spoken_en", "over", "v.over", "padding", "DataColumn")
                                                   else (printed if name == "Button" else "%s::%s(") % (check_guide.HALVES[half], name))
            got = [code for code, _path, _words in check_guide.name_faults(None)]
            assert sorted(set(got)) == sorted(set(codes)) and len(got) >= len(codes), (tells, printed, got)
    finally:
        look.show, look.ELSEWHERE = show, elsewhere

    with tempfile.TemporaryDirectory() as td:
        red = Path(td) / "red.pion"
        red.write_text('//! "Add"\n//! icon `glas`\n//> tap Add\n', encoding="utf-8")
        for answer, codes in (
            ('see: 2 to mend (3 scenes, 4 s)\n"Add" does nothing\nno icon `glas`', []),
            ('see: 1 to mend (3 scenes, 4 s)\n"Add" does nothing', ["GUIDE_RED"]),
            ('see: 3 to mend (3 scenes, 4 s)\n"Add" does nothing\nno icon `glas`\nand one that is not there', ["GUIDE_RED"]),
            ("see: no faults (3 scenes, 4 s)", ["GUIDE_RED"]),
        ):
            assert [code for code, _path, _words in check_guide.red_faults(red, answer)] == codes, answer

    # Compound tail words ("svg pdfexport") use uniform 1.5x boost so results are identical across PYTHONHASHSEED values.
    repo_root = str(Path(SCRIPT_DIR).parent)
    seed_outs = []
    for seed in ("1", "42"):
        r = subprocess.run(
            [sys.executable, "-c",
             "import json, sys; sys.path.insert(0, 'scripts'); import check_guide; "
             "print(json.dumps(check_guide.tool().look.fits('svg pdfexport', 'desktop')))"],
            cwd=repo_root,
            env={**os.environ, "PYTHONHASHSEED": seed},
            capture_output=True,
            text=True,
            check=True,
        )
        seed_outs.append(r.stdout)
    assert seed_outs[0] == seed_outs[1], seed_outs


SHOWN_PIECE = """import "invar_icons"
import "view"

pub fn {}(parent : view::View, label~ : () -> String, icon? : invar_icons::Icon) -> view::View {{
  let _ = (label, icon)
  parent.at = parent.at + 1
  parent
}}
"""
SHOWN_DEMOS = r"""pub let demos : Array[Entry] = [
  entry("tag", "Tag", "", "", "", "", "Tag", snippet("import \"invar_icons\"\n\n  let _ = mobile_ui::Tag(parent, label=fn() { \"New\" }, icon=invar_icons::inbox())"), build),
  dpo_entry("save", "Save", "", "", "", "", "Button", "let _ = desktop_ui::Button(parent,\n  label=fn() { \"Save\" })", build),
  DesktopEntry::{ id: "send", name: "Send", symbol: "Button", snippet: "import \"desktop_ui\"\nimport \"invar_icons\"\n\nlet _ = desktop_ui::Button(parent, label=fn() { \"Send\" }, icon=invar_icons::inbox())", build },
]
"""
SHOWN_GUIDE = """A block without imports has these:

```pion
import "desktop_ui"
import "invar_icons"
import "view"
```

```pion
import "desktop_ui"
import "view"

pub fn whole(parent : view::View) -> view::View {
  desktop_ui::Button(parent, label=fn() { "Whole" })
}
```

  ```pion
  fn part(bar : view::View) -> view::View {
    desktop_ui::Button(bar, label=fn() { "Part" }, icon=invar_icons::inbox())
  }
  ```

```pion
let _ = part(root)
let _ = whole(root)
```

```pion test
test "whole" {
  debug_assert(whole(view::View::{ at: 0 }).at == 1)
}
```

```pion frag
Button(parent : view::View, label~ : () -> String)
```
"""


def test_shown_code_gate():
    demos, guide = "packages/playground/src/demos.pion", "skills/PATTERNS.md"
    sources = {
        "view": "pub struct View {\n  pub mut at : Int\n}\n",
        "invar_icons": "pub struct Icon {\n  pub id : Int\n}\n\npub fn inbox() -> Icon {\n  Icon::{ id: 0 }\n}\n",
        "mobile_ui": SHOWN_PIECE.format("Tag"),
        "desktop_ui": SHOWN_PIECE.format("Button"),
    }
    manifest = lambda name, deps: f'[package]\nname = "{name}"\nversion = "0.1.0"\n\n[dependencies]\n' + "".join(f'{d} = {{ path = "../{at}" }}\n' for d, at in deps)
    tree = {demos: SHOWN_DEMOS, guide: SHOWN_GUIDE, "packages/playground_window/pion.lock": "version = 1\n"}
    for name, code in sources.items():
        tree[f"packages/{name}/src/{name}.pion"] = code
        tree[f"packages/{name}/pion.toml"] = manifest(name, [(d, d) for d in ("view", "invar_icons") if f'import "{d}"' in code])
    tree["packages/playground/pion.toml"] = manifest("invar_playground", [(d, d) for d in sources])
    tree["packages/playground_window/pion.toml"] = manifest("invar_playground_window", [("invar_playground", "playground")]) + "\n[native]\nallow_deps = []\n"
    # What is planted, and what is said of it: that and no more
    page = f"{guide}:4: the page's imports: "
    cases = [
        ([], []),
        # (a fault in a piece of each kind)
        ([(r'icon=invar_icons::inbox())")', r'icon=\"inbox\")")'), (r'{ \"Save\" }', "{ word }"), (r'{ \"Send\" }', r'{ \"Send\" }, far=1'),
          ('{ "Whole" }', "{ word }"), ('{ "Part" }', "{ word }"), ("part(root)", "part(rest)")],
         [f"{demos}:2: `tag`, line 3 of its code: E_", f"{demos}:3: `save`, line 2 of its code: E_", f"{demos}:4: `send`, line 4 of its code: E_",
          f"{guide}:14: E_", f"{guide}:20: E_", f"{guide}:25: E_"]),
        ([("at == 1", "off == 1")], [f"{guide}:31: E_"]),
        # (what does not parse is told once: a list of arguments, imports with no line under them)
        ([("pion frag", "pion"), (r'\n\n  let', r'\n  let')], [f"{guide}:36: E_PARSE", f"{demos}:2: `tag`, line 1 of its code: E_PARSE"]),
        # (an import too few and one too many: in a snippet, in a block, in the page's list)
        ([(r'import \"invar_icons\"\n\n  let', "  let"), (r'"import \"desktop_ui\"\n', r'"import \"desktop_ui\"\nimport \"mobile_ui\"\n'),
          ('import "view"\n\npub', 'import "invar_icons"\nimport "view"\n\npub'), ('import "invar_icons"\nimport "view"\n```', 'import "mobile_ui"\nimport "view"\n```')],
         [f"{demos}:2: `tag`, line 1 of its code: L_IMPLICIT_IMPORT", f"{demos}:4: `send`, line 2 of its code: L_UNUSED_IMPORT", f"{guide}:11: L_UNUSED_IMPORT",
          page + "`invar_icons` is named by a block", page + "`mobile_ui` is named by no block"]),
        # (an entry that shows another component than its code calls; one whose code is put together; none of a library)
        ([('"Button", "let', '"Knob", "let'), ('snippet: "', 'snippet: "" + "'), ("  entry(", "  shown(")],
         [f"{demos}:3: `save` shows `Knob`", f"{demos}:4: `send`: not every string", "packages/playground/src: no entry of `mobile_ui`"]),
    ]
    for planted, wanted in cases:
        with tempfile.TemporaryDirectory() as td:
            files = dict(tree)
            for was, now in planted:
                assert (files[demos] + files[guide]).count(was) == 1, was
                files.update({rel: files[rel].replace(was, now) for rel in (demos, guide)})
            write_tree(Path(td), files)
            found, count = check_snippets.faults_of(td, list(files))
            assert len(found) == len(wanted) and all(any(f.startswith(w) for f in found) for w in wanted), "\n".join(["expected", *wanted, "got", *found])
            assert planted or count == 7, count


def test_real_components_gate():
    src = "packages/playground/src"

    env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}

    def git(root, *args):
        subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.com", *args], cwd=root, env=env, check=True, capture_output=True)

    def run(files):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, files)
            buf = io.StringIO()
            old = sys.stdout
            sys.stdout = buf
            try:
                rc = check_real_components.check_real_components(root=str(root))
            finally:
                sys.stdout = old
            return rc, buf.getvalue()

    # RED: each way of making a control on the spot, in any page of the playground
    for call in (
        "press(row, st, go)", "press_hit(row, st, go)", "press_v(row, go)", "let _ = v.on_press(fn() { go() })",
        "let it = headless::button(v, on_press=go)", "headless::toggle(v)", "headless::Listbox::new(v)",
    ):
        rc, out = run({f"{src}/any_page.pion": f"fn a() -> Unit {{\n  {call}\n}}\n"})
        assert rc == 1 and "[HAND_DRAWN]" in out and "any_page.pion:2" in out, (call, out)
    # GREEN: the library's component told what a press does, a definition, a comment, a string, a test, a waived line
    rc, out = run({
        f"{src}/page.pion": "\n".join([
            "fn press(v : view::View) -> Unit {",
            "  let _ = desktop_ui::Button(v, label=l, on_press=fn() { go() })",
            '  // headless::button(v) said in a comment',
            '  say("press(x)")',
            "  let _ = v.on_press(go) // hand-drawn-ok: the window's own drag area, no control",
            "  // hand-drawn-ok: the wallpaper let go of a menu",
            "  let _ = v.on_press(go)",
            "  st.press(key)",
            "}",
        ]),
        f"{src}/page_test.pion": "test { press(a) }\n",
    })
    assert rc == 0, out
    # RED: a waiver without a reason
    rc, out = run({f"{src}/page.pion": "  v.on_press(go) // hand-drawn-ok:\n"})
    assert rc == 1, out
    # The list: as many as it says pass, one more fails, one fewer fails until its line is lowered
    listed = {"scripts/playground_hand_drawn.txt": "# what is left\n2 page.pion\n"}
    for n, want, said in ((2, 0, ""), (3, 1, "[HAND_DRAWN]"), (1, 1, "[HAND_DRAWN_STALE]"), (0, 1, "[HAND_DRAWN_STALE]")):
        rc, out = run({f"{src}/page.pion": "press(v)\n" * n, **listed})
        assert rc == want and said in out, (n, out)
    # RED: a line raised over the one on main
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {f"{src}/page.pion": "press(v)\n" * 2, **listed})
        git(root, "init", "-q", "-b", "main")
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "base")
        git(root, "update-ref", "refs/remotes/origin/main", "HEAD")
        assert check_real_components.check_real_components(root=str(root)) == 0
        write_tree(root, {f"{src}/page.pion": "press(v)\n" * 3, "scripts/playground_hand_drawn.txt": "3 page.pion\n"})
        assert check_real_components.check_real_components(root=str(root)) == 1


def test_playground_waits_gate():
    src = "packages/playground/src"

    def run(text, name="page_test.pion"):
        with tempfile.TemporaryDirectory() as td:
            write_tree(Path(td), {f"{src}/{name}": text})
            buf = io.StringIO()
            with contextlib.redirect_stdout(buf):
                rc = check_playground_waits.check_playground_waits(root=td)
            return rc, buf.getvalue()

    # RED: every frame drawn, however the window is called and the frames are said, or waived without a reason
    for call in (
        "let _ = t.frames(30, ms=16.0)", "let _ = t2.frames(n, ms~)", "let k = tp.frames(1)", "let f = ui::Tester::frames",
        "let _ = t.frames(4) // every-frame-ok:",
    ):
        rc, out = run(f"test {{\n  {call}\n}}\n")
        assert rc == 1 and "[EVERY_FRAME]" in out and "page_test.pion:2" in out, (call, out)
    # GREEN: a host's frames, a count of them read, a comment, a string, a waived line, a file that is no test
    rc, out = run("\n".join([
        "  mobile_audit::walk_on(t, 30)",
        "  let n = mobile_audit::host_frames_over(t, 1000.0) + m.frames",
        "  // t.frames(3) said in a comment",
        '  say("t.frames(3)")',
        "  let _ = t.frames(3) // every-frame-ok: each looked at",
        "  // every-frame-ok: each looked at",
        "  let _ = t.frames(3)",
    ]))
    assert rc == 0, out
    rc, out = run("  let _ = t.frames(60)\n", name="bench.pion")
    assert rc == 0, out


def test_followed_size_gate():
    def run(text, package="mobile_ui"):
        with tempfile.TemporaryDirectory() as td:
            write_tree(Path(td), {f"packages/{package}/src/card.pion": text})
            return check_followed_size.size_faults(root=td)

    # RED: read straight in what is asked again only as what it read changes, in either library, over lines too
    for call in (
        "v.min_height(view::Live::By(fn() { Some(b.laid_size().1) }))",
        "v.width(view::Live::By(fn() -> Option[Double] {\n    let (_, _, w, _) = b.rect()\n    Some(w)\n  }))",
        "p.reacts(fn() { (shown().rev, p.laid_size().0) }, fn(_n) { again() })",
        "let k = v.memo_by(fn() { v.placed_window_now().2 })",
        "Label(v, ink_by=fn() { tint(v.laid_place_now().0) })",
        "v.width(view::Live::By(fn() { let _ = signals::untracked(fn() { b.laid_size() })\n b.laid_size().0 }))",
    ):
        for package in ("mobile_ui", "desktop_ui"):
            faults = run(f"pub fn C(v : Int) -> Unit {{\n  {call}\n}}\n", package)
            assert len(faults) == 1 and "[SIZE_NOT_FOLLOWED]" in faults[0] and f"{package}/src/card.pion:" in faults[0], (call, faults)
    # GREEN: told, the room's, one moment's said so, a handler, what a reaction does, a comment, a string
    faults = run("\n".join([
        "v.min_height(view::Live::By(fn() { b.laid_size_told().map(fn(s) { s.1 }) }))",
        "v.min_height(view::Live::By(fn() { room.height() }))",
        "v.width(view::Live::By(fn() { signals::untracked(fn() { b.laid_size() }).0 }))",
        "v.on_press(fn() { go(b.laid_size().0) })",
        "v.reacts(fn() { on.get() }, fn(_now) { go(v.laid_size().0, v.rect()) })",
        "v.width(view::Live::By(wide))",
        "// v.width(view::Live::By(fn() { b.laid_size().0 }))",
        'v.says(view::Live::By(fn() { "b.laid_size()" }))',
    ]))
    assert faults == [], faults
    # RED: laid out again to answer what `on_layout` tells, `untracked` or not, in either library
    for call in (
        "let told = v.on_layout(fn(_x : Double, _y : Double, _w : Double, _h : Double) { tell(v.laid_place_now().2) })",
        "let _ = b.on_layout(fn(_x, _y, _w, _h) {\n    let (_, _, w, _) = signals::untracked(fn() { b.laid_window_now() })\n    wide.set(w)\n  })",
        "let _ = b.on_layout(fn(_x, _y, _w, _h) { at.set(b.laid_window_now()) })",
    ):
        for package in ("mobile_ui", "desktop_ui"):
            faults = run(f"pub fn C(v : Int) -> Unit {{\n  {call}\n}}\n", package)
            assert len(faults) == 1 and "[SIZE_LAID_AGAIN]" in faults[0] and f"{package}/src/card.pion:" in faults[0], (call, faults)
    # GREEN: what the layout just done told, where it was placed, a reading outside
    faults = run("\n".join([
        "let _ = v.on_layout(fn(_x, _y, _w, _h) { tell(v.laid_size().0) })",
        "let _ = v.on_layout(fn(_x, _y, _w, _h) { tell(signals::untracked(fn() { v.laid_size_told() })) })",
        "let _ = v.on_layout(fn(_x, _y, _w, _h) { tell(v.placed_window_now(), v.rect()) })\n  go(v.laid_size())",
        "let _ = v.on_layout(tell)",
    ]))
    assert faults == [], faults
    # RED: the window laid out in the middle of the change a reaction is told of, `untracked` or not, in either library
    for call in (
        "v.reacts(items, at_start=false, fn(_now) { tall.v = v.laid_window_now().3 })",
        "v.reacts(fn() { on.get() }, fn(_now) {\n    let at = signals::untracked(fn() { v.laid_place_now() })\n    go(at.0)\n  })",
        "v.reacts(items, fn(_now) { base_after_change(v, fn() { go(v.laid_window_now()) })\n go(v.laid_window_now()) })",
    ):
        for package in ("mobile_ui", "desktop_ui"):
            faults = run(f"pub fn C(v : Int) -> Unit {{\n  {call}\n}}\n", package)
            assert len(faults) == 1 and "[SIZE_LAID_LATE]" in faults[0] and f"{package}/src/card.pion:" in faults[0], (call, faults)
    # GREEN: once the change is told whole, where it was placed, what reacts to a size as it is laid out, a handler
    faults = run("\n".join([
        "v.reacts(items, fn(_now) { let at = v.cause_at()\n base_after_change(v, fn() { go(at, v.laid_window_now()) }) })",
        "v.reacts(items, fn(_now) { signals::after_flush(fn() { if v.alive() { go(v.laid_place_now()) } }) })",
        "v.reacts(items, fn(_now) { go(v.placed_window_now()) })\n  go(v.laid_window_now())",
        "v.reacts(fn() { v.laid_size_told() }, fn(_now) { go(v.laid_window_now()) })",
        "v.on_press(fn() { go(v.laid_window_now()) })",
    ]))
    assert faults == [], faults
    # RED: what `on_layout` tells, taken: a size, a place, both, in either library
    for call in (
        "let told = v.on_layout(fn(_x : Double, _y : Double, _w : Double, h : Double) { tall.set(h) })",
        "let _ = b.on_layout(fn(_x, _y, w, _h) {\n    if w > 1.0 { wide.v = w }\n  })",
        "let _ = v.owns(v.on_layout(fn(_, _, w, h) { size.set((w, h)) }))",
        "let _ = v.on_layout(fn(_x, y, _w, h) { under.set(y + h / 2.0 > b.rect().1) })",
        "let _ = v.on_layout(fn(x, y, w, h) { at.set((x, y, w, h)) })",
    ):
        for package in ("mobile_ui", "desktop_ui"):
            faults = run(f"pub fn C(v : Int) -> Unit {{\n  {call}\n}}\n", package)
            assert len(faults) == 1 and "[SIZE_AS_DRAWN]" in faults[0] and f"{package}/src/card.pion:2" in faults[0], (call, faults)
    # GREEN: how big it is laid out, where it stands, where a finger meets it, neither, a comment
    faults = run("\n".join([
        "let _ = base_sized(v, fn(_w, h) { tall.set(h) })",
        "let _ = v.on_layout(fn(_x, _y, _w, _h) { tall.set(v.laid_size().1) })",
        "let _ = v.on_layout(fn(_x, _y, _w, _h) { at.set(v.placed_window_now()) })",
        "let _ = v.on_layout(fn(_x, _y, _w, _h) { lane.v = v.rect().1 })",
        "// let _ = v.on_layout(fn(_x, _y, _w, h) { tall.set(h) })",
    ]))
    assert faults == [], faults


def test_motion_owned_gate():
    def run(text, package="mobile_ui", name="card.pion"):
        with tempfile.TemporaryDirectory() as td:
            write_tree(Path(td), {f"packages/{package}/src/{name}": text})
            return check_motion_owned.owned_faults(root=td)

    # RED: bound and not said, over lines too; said of another node, of one a closure of the chain makes, in another function, after it, or of its ground alone
    for body in (
        "let _ = v.drawn_off(view::Live::By(off))",
        "let _ = v\n  .clips(view::Live::By(fn() { (on.get(), [1]) }))\n  // (why)\n  .ground_drawn(view::Live::By(shape))",
        "let _ = motion_owns(w)\n  let _ = v.drawn_off(view::Live::By(off))",
        "let _ = v.drawn_off(view::Live::By(off))\n  let _ = motion_owns(v)",
        "let _ = motion_owns(v, placed=false).drawn_off(view::Live::By(off))",
        "// motion_owns(v)\n  let _ = v.drawn_off(view::Live::By(off))",
        "let _ = v.box(fn(k) { let _ = motion_owns(k) }).drawn_off(view::Live::By(off))",
    ):
        for package in ("mobile_ui", "desktop_ui"):
            faults = run(f"fn a(v : Int) -> Unit {{ let _ = motion_owns(v) }}\n\nfn b(v : Int) -> Unit {{\n  {body}\n}}\n", package)
            assert len(faults) == 1 and "[MOTION_NOT_OWNED]" in faults[0] and f"{package}/src/card.pion:" in faults[0], (body, faults)
    # GREEN: said in the chain or before it, its ground alone where that alone is bound, a shift that only adds, a comment
    for body in (
        "let _ = motion_owns(v).clips(view::Live::Is(true)).drawn_off(view::Live::By(off))",
        "let _ = motion_owns(Label(p, text=fn() { t() }))\n  .drawn_off(view::Live::By(off))",
        "let _ = motion_owns(v)\n  let _ = v.box(fn(k) { let _ = v.ground_drawn(view::Live::By(shape)) })",
        "let _ = motion_owns(v, placed=false).ground_drawn(view::Live::By(shape))",
        "let _ = v.moved_by(view::Live::By(off))",
        "// v.drawn_off(view::Live::By(off))",
    ):
        faults = run(f"fn b(v : Int) -> Unit {{\n  {body}\n}}\n")
        assert faults == [], (body, faults)
    # GREEN: what reads the marks, and a test
    for name in ("m_reshape.pion", "card_test.pion"):
        assert run("fn b(v : Int) -> Unit { let _ = v.drawn_off(view::Live::By(off)) }\n", name=name) == [], name


def test_ci_reach():
    # Keep the fixture's counts and intentional fallbacks out of the real test log.
    with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
        check_ci_reach()


def test_ci_macos_reuse():
    with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
        ci_macos_reuse.self_test()


def check_ci_tested():
    """Main's baseline: what passed as it is now, in its own snapshot or in a green run of this repository's pull request."""
    import json
    import subprocess

    def package(env="e", pure_inits="p", name="demo", **tests):
        return dict(
            package=name,
            stable_id="packages/" + name,
            env_fp=env,
            pure_inits_fp=pure_inits,
            tests=[dict(name=n, fp=fp) for n, fp in tests.items()],
        )

    def snap(*packages, verified=True):
        return dict(format="reach-snap-v2", hash_mode="h", verified=verified, packages=list(packages))

    now = snap(package(env="", pure_inits="", a="1", b="2", c="3"), package(name="other", d="4"), verified=False)
    ours = snap(package(a="1", b="old"), package(name="gone", x="1"))
    for snaps, want in (
        ([ours], [package(a="1")]),
        # The pull request's own test, one it left behind main's, one no longer there
        ([ours, snap(package(a="older", b="2", z="9"))], [package(a="1", b="2")]),
        ([snap(package(a="older", b="2")), ours], [package(b="2", a="1")]),
        # Two environments or pure-init digests are never mixed: the pair most of the package passed in
        ([ours, snap(package(env="f", b="2", c="3"))], [package(env="f", b="2", c="3")]),
        ([ours, snap(package(pure_inits="q", b="2", c="3"))], [package(pure_inits="q", b="2", c="3")]),
        ([ours, snap(package(env="f", b="old"), package(name="other", d="4"))], [package(a="1"), package(name="other", d="4")]),
        ([ours, snap(package(a="1"), package(name="other", d="5"))], [package(a="1")]),
        # Even: the first given
        ([snap(package(env="f", a="1")), ours], [package(env="f", a="1")]),
        # A test of the same name and code in another package is another test
        ([snap(package(name="gone", a="1"))], []),
        ([], []),
    ):
        assert ci_reach.passed_as_now(now, snaps) == snap(*want), (snaps, ci_reach.passed_as_now(now, snaps))

    base, merged, head = "a" * 40, "b" * 40, "c" * 40
    kept = json.dumps(snap(package(b="2")))

    def ask_main(pull=None, source=None, artifact=None, origin=None, run=None, text=kept, fails="", key=True,
                 commits=(merged,), dry=json.dumps(now), attempts=()):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            path = root / "pion-reach.json"
            path.write_text(json.dumps(ours))
            (root / "pion-reach-now.json").write_text(dry)
            mine = f"pin-{base}-{ci_reach.digest(path)}" if key else ""

            def ask(*args):
                if fails and fails in " ".join(args):
                    raise subprocess.CalledProcessError(1, "gh")
                if args[0] == "run":
                    (Path(args[-1]) / "pion-reach.json").write_text(text)
                    return ""
                if args[1] == f"repos/o/r/commits/{merged}/pulls":
                    said = {"merged_at": "then", "merge_commit_sha": merged, "base": {"ref": "main", "repo": {"id": 1}},
                            "head": {"sha": head, "repo": {"id": 1, **(source or {})}}, **(pull or {})}
                    return json.dumps([said])
                if args[1].startswith(f"repos/o/r/actions/artifacts?name=ran-{head}&"):
                    of = {"id": 7, "repository_id": 1, "head_repository_id": 1, "head_sha": head, **(origin or {})}
                    return json.dumps({"artifacts": [] if artifact == "none" else [
                        {"name": f"ran-{head}", "expired": False, "workflow_run": of, **(artifact or {})}]})
                if args[1] == "repos/o/r/actions/runs/7":
                    return json.dumps({"event": "pull_request", "status": "completed", "conclusion": "success",
                                       "path": ".github/workflows/mine.yml", "run_attempt": 1, **(run or {})})
                if args[1].startswith("repos/o/r/actions/runs/7/attempts/"):
                    steps = attempts[int(args[1].split("/")[-2]) - 1]
                    return json.dumps({"jobs": [{"steps": [{"name": n, "conclusion": c} for n, c in steps]}]} if steps is not None else {})
                return "[]"

            def since(sha):
                assert sha == (base if key else ""), sha
                return list(commits)

            said = ci_reach.tested(root, "o/r", "pin-", mine, "ran-", ".github/workflows/mine.yml", ask, since)
            # What it answers names the file it left, and with no answer main's own still does
            assert not (said or key) or ci_reach.baseline(root, "pin-", said or mine) == path, said
            return said and json.loads(path.read_text())

    # A new environment in which the pull request ran all that main's old snapshot has: the pull request's
    assert ask_main(text=json.dumps(snap(package(env="f", a="1")))) == snap(package(env="f", a="1"))
    want = snap(package(b="2", a="1"))
    assert ask_main() == want and ask_main(key=False) == snap(package(b="2"))
    # One pull request found and the next question unanswered: the first is kept
    assert ask_main(commits=(merged, "d" * 40), fails="d" * 40) == want
    for bad in (dict(pull={"merged_at": None}), dict(pull={"merge_commit_sha": base}), dict(source={"id": 2}),
                dict(pull={"base": {"ref": "other", "repo": {"id": 1}}}), dict(pull={"head": {"sha": head, "repo": None}}),
                dict(artifact={"name": "other"}), dict(artifact={"expired": True}), dict(artifact={"workflow_run": None}),
                dict(origin={"head_repository_id": 2}), dict(origin={"head_sha": base}), dict(run={"event": "push"}), dict(run={"conclusion": "failure"}),
                dict(run={"status": "in_progress", "conclusion": None}), dict(run={"path": ".github/workflows/other.yml"}),
                dict(text="{"), dict(text=kept.replace("true", "false")), dict(text=kept.replace("env_fp", "env")),
                dict(text=kept.replace("pure_inits_fp", "pure_inits")),
                dict(fails="pulls"), dict(fails="artifacts"), dict(fails="download"), dict(commits=()), dict(dry="{"),
                dict(dry=json.dumps(snap(package(a="9")))), dict(key=False, text=json.dumps(snap(package(a="9"))))):
        assert ask_main(**bad) is None, bad

    # Run again and green by its last attempt: what each of them came to, by its steps
    def again(*earlier, last=(("Run gates", "success"), (ci_reach.KEEPS, "success"))):
        return ask_main(run={"run_attempt": len(earlier) + 1}, attempts=[*earlier, last])

    # Every test passed, the snapshot was kept, and the job was cut off after it
    cut_after = [("Run gates", "success"), (ci_reach.KEEPS, "success"), ("Pack", "cancelled")]
    failed = [("Run gates", "failure"), (ci_reach.KEEPS, "skipped")]
    cut_before = [("Run gates", "cancelled"), (ci_reach.KEEPS, "skipped")]
    assert again(cut_after) == want and again(cut_after, cut_after) == want
    # A test failed; cut off before the tests were through; cut off while it was kept; nothing said of it
    for earlier in (failed, cut_before, [(ci_reach.KEEPS, "cancelled")], [(ci_reach.KEEPS, None)], [], None):
        assert again(earlier) is None and again(cut_after, earlier) is None and again(earlier, cut_after) is None, earlier
    # Green again, though a test of the last attempt passed only when run once more by itself: it kept none, and the
    # snapshot there is, if any, is the first attempt's
    flaky = [("Run gates", "success"), (ci_reach.KEEPS, "skipped")]
    assert again(cut_after, last=flaky) is None and again(cut_after, last=None) is None
    assert ask_main(run={"run_attempt": 2}, attempts=[cut_after, flaky], artifact="none") is None
    # No number of attempts there can be
    for attempts in (0, -1, True, "1", 1.0, None):
        assert ask_main(run={"run_attempt": attempts}) is None, attempts
    # The step it goes by is there, runs only after clean gates, and keeps what they wrote
    for name in ("ci.yml", "macos.yml"):
        flow = Path(SCRIPT_DIR, "..", ".github", "workflows", name).read_text(encoding="utf-8")
        step = flow.split(f"- name: {ci_reach.KEEPS}\n")[1].split("- name:")[0]
        assert "steps.gates.outputs.reach != ''" in step and "always()" not in step and "upload-artifact" in step, (name, step)

    # What main got since, a merge one commit of it, the last ten at most
    with tempfile.TemporaryDirectory() as td:
        def git(*args):
            said = ["git", "-c", "user.name=Lin", "-c", "user.email=lin@example.com", "-c", "commit.gpgsign=false", *args]
            return subprocess.run(said, cwd=td, check=True, capture_output=True, text=True).stdout.strip()

        def commit(words):
            git("commit", "-q", "--allow-empty", "-m", words)
            return git("rev-parse", "HEAD")

        git("init", "-q", "-b", "main")
        first = commit("first")
        git("checkout", "-q", "-b", "side")
        commit("of the branch")
        git("checkout", "-q", "main")
        git("merge", "-q", "--no-ff", "-m", "merge", "side")
        merge = git("rev-parse", "HEAD")
        last = commit("last")
        assert ci_reach.merged_since(first, td) == [last, merge]
        assert ci_reach.merged_since("", td) == [last]
        assert ci_reach.merged_since(last, td) == []
        for n in range(12):
            newest = commit(str(n))
        assert len(ci_reach.merged_since(first, td)) == 10 and ci_reach.merged_since(first, td)[0] == newest

    # `gh` past its time asks nothing more
    try:
        ci_reach.asker(-1.0)("--version")
    except subprocess.TimeoutExpired:
        pass
    else:
        raise AssertionError("asked past its time")


def check_ci_reach():
    """A snapshot must match its key. Zero selected needs real candidates and consistent counts."""
    import json
    from unittest.mock import patch

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        path = root / "pion-reach.json"
        prefix = "pin-"
        key = prefix + "a" * 40 + "-"
        assert not ci_reach.baseline(root, prefix, "")
        snap = {"format": "reach-snap-v2", "verified": True, "packages": [{"package": "demo"}]}
        path.write_text(json.dumps(snap))
        good = key + ci_reach.digest(path)
        assert ci_reach.baseline(root, prefix, good) == path
        assert not ci_reach.baseline(root, "other-", good)
        path.write_text(json.dumps(snap) + " ")
        assert not ci_reach.baseline(root, prefix, good)
        for bad in ("{", "[]", json.dumps(dict(snap, verified=False)), json.dumps(dict(snap, format="reach-snap-v1"))):
            path.write_text(bad)
            assert not ci_reach.digest(path)
        out = root / "outputs"
        fresh = root / "pion-reach-next.json"
        fresh.write_text(json.dumps(snap))
        with patch.dict(os.environ, GITHUB_OUTPUT=str(out)):
            ci_reach.publish(root, {"isolated_reruns": 1})
            assert not out.exists()
            ci_reach.publish(root, {})
            assert out.read_text().strip() == "reach=" + ci_reach.digest(path)

    check_ci_tested()

    pkg = dict(package="demo", candidates=2, skipped=2, selected=0, fallback_reason=None,
               reasons=dict(changed=0, added=0, fallback=0))
    def check(row, total=0):
        ci_reach.report(dict(selection=dict(mode="affected", packages=[row]), total=total, tests=[{}] * total))
    check(pkg)
    check(dict(pkg, skipped=0, selected=2, fallback_reason="baseline_missing",
               reasons=dict(changed=0, added=0, fallback=2)), 2)
    for bad in (dict(pkg, candidates=0, skipped=0), dict(pkg, skipped=1), dict(pkg, fallback_reason="env_changed"),
                dict(pkg, selected=1, skipped=1, reasons=dict(changed=1, added=0, fallback=0))):
        try:
            check(bad)
        except SystemExit:
            continue
        raise AssertionError(bad)


def test_gates_run_the_playground_tests():
    """`gates.sh --native-only` over a compiler that writes down what it is asked and answers green or, as `red` says, with one test red ("1") or none run ("none")."""
    stub = """#!/bin/bash
echo "$*" >> "$STUB_LOG"
case " $STUB_RED $* " in
  *" none test "*) echo '{"ok":true,"passed":0,"failed":0,"total":0,"deps_skipped":0,"tests":[]}'; exit 0 ;;
esac
case " $* " in
  *" test "*"packages/playground "*) [ -z "$STUB_RED" ] || { echo '{"ok":false,"passed":1,"failed":1,"total":2,"tests":[{"name":"home: whole","ok":false,"output":"cut"}]}'; exit 1; } ;;
esac
case " $* " in
  *" test "*) echo '{"ok":true,"passed":2,"failed":0,"total":2,"deps_skipped":'"$([[ " $* " == *" --only-pkg "* ]] && echo 9 || echo 0)"',"tests":[]}' ;;
  *) echo '{"ok":true}' ;;
esac
"""

    def run(scope, system="Darwin", red="", looks="7"):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, {
                "pion.toml": f'invar = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{"a" * 40}" }}\n',
                "packages/playground/src/main.pion": "",
                "bin/pionc": stub,
                "bin/uname": f"#!/bin/bash\necho {system}\n",
            })
            (root / "scripts").mkdir()
            shutil.copy2(os.path.join(SCRIPT_DIR, "gates.sh"), root / "scripts" / "gates.sh")
            for name in ("pionc", "uname"):
                (root / "bin" / name).chmod(0o755)
            log = root / "asked"
            base_env = {
                k: v for k, v in os.environ.items()
                if k not in ("REACH_PREFIX", "REACH_KEY", "RUNNER_TEMP", "GITHUB_EVENT_NAME", "GITHUB_REF", "GITHUB_OUTPUT")
            }
            env = {**base_env, "PIONC": str(root / "bin" / "pionc"), "PATH": f"{root / 'bin'}:{os.environ['PATH']}",
                   "STUB_LOG": str(log), "STUB_RED": red, "INVAR_LOOKS_EVERY": looks}
            r = subprocess.run(["bash", str(root / "scripts" / "gates.sh"), "--native-only", "--scope", scope],
                               cwd=root, env=env, capture_output=True, text=True)
            asked = [a for a in log.read_text().splitlines() if a.startswith("test ")]
            return r.returncode, asked, r.stdout + r.stderr

    for scope in ("all", "desktop", "mobile", "playground"):
        # GREEN: asked for once, on its own, and no other package's tests (the Linux job's)
        rc, asked, out = run(scope)
        assert rc == 0 and asked == ["test -D INVAR_LOOKS_EVERY=7 --json --timings --only-pkg packages/playground"], (scope, rc, asked, out)
        # RED: one of them red
        rc, asked, out = run(scope, red="1")
        assert rc != 0 and "FAIL home: whole" in out, (scope, rc, out)
        # RED: none of them run
        rc, asked, out = run(scope, red="none")
        assert rc != 0 and "No test was run" in out, (scope, rc, out)
    # How many frames the Tester compares: the script's own number where none is given
    _, asked, _ = run("playground", looks="")
    assert len(asked) == 1 and asked[0].split()[2].removeprefix("INVAR_LOOKS_EVERY=").isdigit(), asked
    # Elsewhere: not run, and said so
    rc, asked, out = run("all", system="Linux")
    assert rc == 0 and asked == [] and "playground tests: skipped on Linux" in out, (rc, asked, out)


def test_gates_native_only_phases():
    """What main's macOS job runs in two steps: the checks and the tests' build, then the tests alone."""
    playground = "--only-pkg packages/playground"

    drawn = 'echo png > "$PG_SHOTS/$PG_ONLY.png"'

    def run(*args, system="Darwin", red="nothing", window=drawn):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, {
                "pion.toml": f'invar = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{"a" * 40}" }}\n',
                "packages/playground/src/main.pion": "",
                "bin/pionc": """#!/bin/bash
echo "$*" >> "$STUB_LOG"
case " $* " in
  *" $STUB_RED "*) echo "said by the red one" >&2; exit 1 ;;
esac
if [ "$1" = build ]; then
  printf '#!/bin/bash\n%s\n' "$STUB_WINDOW" > "$3"
  chmod +x "$3"
  exit 0
fi
echo '{"ok":true,"passed":2,"failed":0,"total":2,"deps_skipped":9,"tests":[]}'
""",
                "bin/uname": f"#!/bin/bash\necho {system}\n",
            })
            (root / "scripts").mkdir()
            shutil.copy2(os.path.join(SCRIPT_DIR, "gates.sh"), root / "scripts" / "gates.sh")
            for name in ("pionc", "uname"):
                (root / "bin" / name).chmod(0o755)
            log = root / "asked"
            env = {k: v for k, v in os.environ.items() if k not in ("REACH_PREFIX", "REACH_KEY", "GITHUB_EVENT_NAME", "GITHUB_REF")}
            env.update(PIONC=str(root / "bin" / "pionc"), PATH=f"{root / 'bin'}:{os.environ['PATH']}", STUB_LOG=str(log),
                       STUB_RED=red, STUB_WINDOW=window, INVAR_LOOKS_EVERY="7", RUNNER_TEMP=td)
            r = subprocess.run(["bash", str(root / "scripts" / "gates.sh"), "--native-only", *args],
                               cwd=root, env=env, capture_output=True, text=True)
            asked = log.read_text().splitlines() if log.exists() else []
            return r.returncode, [a.replace(td, "T") for a in asked], r.stdout + r.stderr

    rc, asked, out = run("--ci-prepare")
    built = f"test -D INVAR_LOOKS_EVERY=7 --no-run --write-reach T/pion-reach-now.json {playground}"
    assert rc == 0 and "check --json" in asked and built in asked, (rc, asked, out)
    assert {"check --json packages/playground", "check --json packages/playground_window"} <= set(asked), asked
    assert sum(a.startswith("test ") for a in asked) == 1, asked
    # The app is linked whole, and draws
    assert sum(a.startswith("build ") and a.endswith(" packages/playground_window") for a in asked) == 1, asked
    assert "playground window: linked and drawn" in out, out
    for window in ("exit 3", "exit 0", drawn + "; exit 1"):
        rc, _, out = run("--ci-prepare", window=window)
        assert rc != 0 and "FAILED task: playground_window" in out and "linked and drawn" not in out, (window, rc, out)
    # The same package and definitions as were built, or what passed would not be known again
    rc, asked, _ = run("--ci-test")
    assert rc == 0 and asked == [f"test -D INVAR_LOOKS_EVERY=7 --json --timings {playground}"], (rc, asked)
    # RED, whichever of those side by side it is, and all that each had to say is there
    for red, task in (("--no-run", "test_build"), ("packages/desktop_shots", "native_checks"), ("build", "playground_window")):
        rc, asked, out = run("--ci-prepare", red=red)
        assert rc != 0 and f"FAILED task: {task}" in out and "said by the red one" in out, (red, rc, out)
        assert built in asked and "[gates] test build:" in out and "+ pionc check --json packages/mobile_films" in out, (red, asked, out)
    # The same of a pull request, whose tests run beside the checks
    for red, task in (("--only-pkg", "playground_tests"), ("packages/playground_window", "native_checks")):
        rc, asked, out = run(red=red)
        assert rc != 0 and f"FAILED task: {task}" in out and "said by the red one" in out, (red, rc, out)
        assert "+ pionc test " in out and "+ pionc check --json packages/mobile_films" in out, (red, out)
    for args, system in ((("--ci-test",), "Linux"), (("--ci-prepare", "--scope", "mobile"), "Darwin")):
        rc, asked, _ = run(*args, system=system)
        assert rc == 2 and asked == [], (args, system, rc, asked)


def test_gates_ci_test_guide_beside():
    """Main's second step on Linux: the tests, and the guide beside them where a commit changed it, red where either is."""
    env = {k: v for k, v in os.environ.items() if not k.startswith(("GIT_", "REACH_", "GITHUB_")) and k != "RUNNER_TEMP"}

    def run(changed, guide_rc="0", red="nothing"):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, {
                "pion.toml": f'invar = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{"a" * 40}" }}\n',
                "packages/invar_guide/guide/state.md": "# State\n",
                "packages/desktop_ui/src/x.pion": "pub fn x() -> Int { 1 }\n",
                "scripts/check_guide.py": 'import os, sys\nopen(os.environ["STUB_LOG"], "a").write("guide\\n")\nprint("the guide said so")\nsys.exit(int(os.environ["STUB_GUIDE_RC"]))\n',
                "bin/pionc": """#!/bin/bash
echo "$*" >> "$STUB_LOG"
case " $* " in
  *" $STUB_RED "*) echo '{"ok":false,"passed":1,"failed":1,"total":2,"deps_skipped":0,"tests":[{"ok":false,"name":"red","output":"said by the red one"}]}'; exit 1 ;;
esac
echo '{"ok":true,"passed":2,"failed":0,"total":2,"deps_skipped":0,"tests":[]}'
""",
                "bin/uname": "#!/bin/bash\necho Linux\n",
            })
            shutil.copy2(os.path.join(SCRIPT_DIR, "gates.sh"), root / "scripts" / "gates.sh")
            for name in ("pionc", "uname"):
                (root / "bin" / name).chmod(0o755)
            git = lambda *args: subprocess.run(["git", *args], cwd=root, env=env, check=True, capture_output=True)
            git("init", "-q", "-b", "main")
            git("add", "-A")
            git("-c", "user.name=Lin", "-c", "user.email=lin@example.com", "commit", "-q", "-m", "base")
            (root / changed).write_text((root / changed).read_text() + "\n")
            git("-c", "user.name=Lin", "-c", "user.email=lin@example.com", "commit", "-q", "-am", "change")
            log = root / "asked"
            r = subprocess.run(["bash", str(root / "scripts" / "gates.sh"), "--ci-test"], cwd=root, capture_output=True, text=True,
                               env={**env, "PIONC": str(root / "bin" / "pionc"), "PATH": f"{root / 'bin'}:{os.environ['PATH']}",
                                    "STUB_LOG": str(log), "STUB_GUIDE_RC": guide_rc, "STUB_RED": red, "INVAR_LOOKS_EVERY": "7"})
            return r.returncode, log.read_text().splitlines() if log.exists() else [], r.stdout + r.stderr

    tests = "test -D INVAR_LOOKS_EVERY=7 --json --timings"
    # GREEN: a change of the guide runs it whole beside the tests, and all it said is there
    rc, asked, out = run("packages/invar_guide/guide/state.md")
    assert rc == 0 and sorted(asked) == sorted([tests, "guide"]) and "the guide said so" in out, (rc, asked, out)
    # GREEN: any other change runs the tests alone (its types were held in the first step)
    rc, asked, out = run("packages/desktop_ui/src/x.pion")
    assert rc == 0 and asked == [tests], (rc, asked, out)
    # RED: the guide red, the tests run all the same
    rc, asked, out = run("packages/invar_guide/guide/state.md", guide_rc="1")
    assert rc != 0 and tests in asked and "FAILED task: guide" in out, (rc, asked, out)
    # RED: a test red, the guide run all the same and what it said is there
    rc, asked, out = run("packages/invar_guide/guide/state.md", red="--timings")
    assert rc != 0 and "guide" in asked and "the guide said so" in out and "said by the red one" in out, (rc, asked, out)

    # End-to-end pin-bump + transient `git cat-file` failure regressions (single-step PR and two-step CI with RUNNER_TEMP).
    real_git = shutil.which("git")
    assert real_git
    old_sha, new_sha = "a" * 40, "b" * 40
    pin_path = "packages/invar_guide/pion.toml"
    noop_scripts = [
        "check_invar_rev.py", "check_cross_paradigm.py", "check_doc_colors.py",
        "check_icon_treeshake.py", "selftest_gates.py", "gen_invar_logos.py",
        "check_icon_ir.py", "gen_color_icons.py", "check_layers.py",
        "check_color.py", "check_real_components.py", "check_playground_waits.py",
        "check_showcase.py", "check_hygiene.py", "check_doc_names.py",
        "check_snippets.py", "check_arch.py",
    ]
    git_shim = (
        "#!/bin/bash\n"
        f'if [ "${{1:-}}" = "cat-file" ] && [ -n "${{CATFILE_FLAG:-}}" ] && [ ! -f "$CATFILE_FLAG" ]; then\n'
        '  : > "$CATFILE_FLAG"\n'
        '  exit 1\n'
        "fi\n"
        f'exec "{real_git}" "$@"\n'
    )

    def make_pin_repo(root):
        files = {
            "pion.toml": f'invar = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{old_sha}" }}\n',
            pin_path: f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n# PION_SHA: {old_sha}\n',
            "packages/desktop_ui/src/x.pion": "pub fn x() -> Int { 1 }\n",
            "scripts/check_guide.py": (
                "import os, sys\n"
                'mode = "guide_types" if "--types" in sys.argv[1:] else "guide"\n'
                'open(os.environ["STUB_LOG"], "a").write(mode + "\\n")\n'
                'print(f"{mode} ran")\n'
                'sys.exit(int(os.environ["STUB_GUIDE_RC"]))\n'
            ),
            "bin/pionc": (
                "#!/bin/bash\n"
                'echo "$*" >> "$STUB_LOG"\n'
                'echo \'{"ok":true,"passed":2,"failed":0,"total":2,"deps_skipped":0,"tests":[]}\'\n'
            ),
            "bin/uname": "#!/bin/bash\necho Linux\n",
            "shim/git": git_shim,
        }
        for s in noop_scripts:
            files[f"scripts/{s}"] = "pass\n"
        write_tree(root, files)
        shutil.copy2(os.path.join(SCRIPT_DIR, "gates.sh"), root / "scripts" / "gates.sh")
        for rel in ("bin/pionc", "bin/uname", "shim/git"):
            (root / rel).chmod(0o755)
        git = lambda *args: subprocess.run([real_git, *args], cwd=root, env=env, check=True, capture_output=True, text=True).stdout.strip()
        git("init", "-q", "-b", "main")
        git("add", "-A")
        git("-c", "user.name=Lin", "-c", "user.email=lin@example.com", "commit", "-q", "-m", "base")
        base = git("rev-parse", "HEAD")
        (root / pin_path).write_text(f'[package]\nname = "invar_guide"\nversion = "0.1.0"\n# PION_SHA: {new_sha}\n', encoding="utf-8")
        git("-c", "user.name=Lin", "-c", "user.email=lin@example.com", "commit", "-q", "-am", "bump pin comment")
        head = git("rev-parse", "HEAD")
        return base, head

    def run_pin_step(root, args, log, runner_temp=None, catfile_flag=None, guide_rc="0"):
        path_val = f"{root / 'bin'}:{os.environ['PATH']}"
        if catfile_flag is not None:
            path_val = f"{root / 'shim'}:{path_val}"
        step_env = {
            **env,
            "PIONC": str(root / "bin" / "pionc"),
            "PATH": path_val,
            "STUB_LOG": str(log),
            "STUB_GUIDE_RC": guide_rc,
            "INVAR_LOOKS_EVERY": "7",
        }
        if runner_temp is not None:
            step_env["RUNNER_TEMP"] = str(runner_temp)
        if catfile_flag is not None:
            step_env["CATFILE_FLAG"] = str(catfile_flag)
        r = subprocess.run(["bash", str(root / "scripts" / "gates.sh"), *args], cwd=root, capture_output=True, text=True, env=step_env)
        lines = log.read_text().splitlines() if log.exists() else []
        guide_lines = [ln for ln in lines if ln in ("guide", "guide_types")]
        return r.returncode, guide_lines, r.stdout + r.stderr

    # A. Single-step PR mode: transient first cat-file failure evaluates guide_changed once -> runs full guide (never skips both)
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        base, _ = make_pin_repo(root)
        log, flag = root / "log_pr", root / "catfile_once"
        rc, gl, out = run_pin_step(root, ["--changed-from", base], log, catfile_flag=flag, guide_rc="1")
        assert rc != 0 and flag.exists() and gl == ["guide"], (rc, gl, out)

    # B. Two-step CI: transient cat-file failure in --ci-prepare (succeeds in --ci-test) -> no marker -> --ci-test MUST run full guide
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        make_pin_repo(root)
        rt = root / "runner_temp"
        rt.mkdir()
        (rt / "guide-types-ok").write_text("stale\n", encoding="utf-8")
        log_p, log_t, flag = root / "log_p", root / "log_t", root / "catfile_once"
        rc_p, gl_p, out_p = run_pin_step(root, ["--ci-prepare"], log_p, runner_temp=rt, catfile_flag=flag)
        assert rc_p == 0 and flag.exists() and gl_p == [] and not (rt / "guide-types-ok").exists(), (rc_p, gl_p, out_p)
        rc_t, gl_t, out_t = run_pin_step(root, ["--ci-test"], log_t, runner_temp=rt, catfile_flag=flag, guide_rc="1")
        assert rc_t != 0 and gl_t == ["guide"], (rc_t, gl_t, out_t)

    # C. Two-step CI normal pin bump: --ci-prepare runs guide_types and records HEAD -> --ci-test skips full guide
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        _, head = make_pin_repo(root)
        rt = root / "runner_temp"
        rt.mkdir()
        log_p, log_t = root / "log_p", root / "log_t"
        rc_p, gl_p, out_p = run_pin_step(root, ["--ci-prepare"], log_p, runner_temp=rt)
        marker = rt / "guide-types-ok"
        assert rc_p == 0 and gl_p == ["guide_types"] and marker.exists() and marker.read_text().strip() == head, (rc_p, gl_p, out_p)
        rc_t, gl_t, out_t = run_pin_step(root, ["--ci-test"], log_t, runner_temp=rt)
        assert rc_t == 0 and gl_t == [], (rc_t, gl_t, out_t)

    # D. Two-step CI with missing or mismatched RUNNER_TEMP marker MUST run full guide even on pin-only bump
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        make_pin_repo(root)
        rt = root / "runner_temp"
        rt.mkdir()
        rc_m, gl_m, out_m = run_pin_step(root, ["--ci-test"], root / "log_missing", runner_temp=rt)
        assert rc_m == 0 and gl_m == ["guide"], (rc_m, gl_m, out_m)
        (rt / "guide-types-ok").write_text("0" * 40 + "\n", encoding="utf-8")
        rc_s, gl_s, out_s = run_pin_step(root, ["--ci-test"], root / "log_stale", runner_temp=rt)
        assert rc_s == 0 and gl_s == ["guide"], (rc_s, gl_s, out_s)


def test_gates_native_only_reach():
    """`gates.sh --native-only` uses `ci_reach` for Playground tests: PR read mode, main write mode, fail-closed keys."""
    import json

    stub = r"""#!/bin/bash
echo "$*" >> "$STUB_LOG"
case " $* " in
  *" test "*)
    write_path=""
    prev=""
    for arg in "$@"; do
      if [ "$prev" = "--write-reach" ]; then
        write_path="$arg"
      fi
      prev="$arg"
    done
    if [ -n "$write_path" ]; then
      if [ "$STUB_SNAP_VERIFIED" = "false" ]; then
        echo '{"format":"reach-snap-v2","verified":false,"packages":[{"package":"invar_playground"}]}' > "$write_path"
      else
        echo '{"format":"reach-snap-v2","verified":true,"packages":[{"package":"invar_playground","rev":"new"}]}' > "$write_path"
      fi
    fi
    if [ "$STUB_SELECTED" = "0" ]; then
      echo '{"ok":true,"passed":0,"failed":0,"deps_skipped":9,"total":0,"tests":[],"selection":{"mode":"affected","packages":[{"package":"invar_playground","candidates":277,"selected":0,"skipped":277,"fallback_reason":null,"reasons":{"changed":0,"added":0,"fallback":0}}]}}'
    else
      tests_json="$(python3 -c 'import json; print(json.dumps([{"ok": True, "name": f"t{i}"} for i in range(2)]))')"
      echo "{\"ok\":true,\"passed\":2,\"failed\":0,\"deps_skipped\":9,\"total\":2,\"tests\":$tests_json,\"isolated_reruns\":$STUB_RERUNS,\"selection\":{\"mode\":\"affected\",\"packages\":[{\"package\":\"invar_playground\",\"candidates\":2,\"selected\":2,\"skipped\":0,\"fallback_reason\":\"baseline_missing\",\"reasons\":{\"changed\":0,\"added\":0,\"fallback\":2}}]}}"
    fi
    ;;
  *) echo '{"ok":true}' ;;
esac
"""

    def setup(root):
        write_tree(root, {
            "pion.toml": f'invar = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{"a" * 40}" }}\n',
            "packages/playground/src/main.pion": "",
            "bin/pionc": stub,
            "bin/uname": "#!/bin/bash\necho Darwin\n",
        })
        (root / "scripts").mkdir()
        shutil.copy2(os.path.join(SCRIPT_DIR, "gates.sh"), root / "scripts" / "gates.sh")
        shutil.copy2(os.path.join(SCRIPT_DIR, "ci_reach.py"), root / "scripts" / "ci_reach.py")
        for name in ("pionc", "uname"):
            (root / "bin" / name).chmod(0o755)

    def run_case(scope, event, ref, reach_key, snap_text, selected="0", reruns="0", verified="true", for_main="false"):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            setup(root)
            runner_temp = root / "rtemp"
            runner_temp.mkdir()
            snap_path = runner_temp / "pion-reach.json"
            if snap_text is not None:
                snap_path.write_text(snap_text, encoding="utf-8")
            gh_out = runner_temp / "gh_out"
            log = root / "asked"
            base_env = {
                k: v for k, v in os.environ.items()
                if k not in ("REACH_PREFIX", "REACH_KEY", "RUNNER_TEMP", "GITHUB_EVENT_NAME", "GITHUB_REF", "GITHUB_OUTPUT")
            }
            env = {
                **base_env,
                "PIONC": str(root / "bin" / "pionc"),
                "PATH": f"{root / 'bin'}:{os.environ['PATH']}",
                "STUB_LOG": str(log),
                "STUB_SELECTED": selected,
                "STUB_RERUNS": reruns,
                "STUB_SNAP_VERIFIED": verified,
                "REACH_PREFIX": "pion-reach-macos-v1-test-",
                "REACH_KEY": reach_key,
                "REACH_FOR_MAIN": for_main,
                "RUNNER_TEMP": str(runner_temp),
                "GITHUB_EVENT_NAME": event,
                "GITHUB_REF": ref,
                "GITHUB_OUTPUT": str(gh_out),
            }
            r = subprocess.run(
                ["bash", str(root / "scripts" / "gates.sh"), "--native-only", "--scope", scope],
                cwd=root, env=env, capture_output=True, text=True,
            )
            asked = [a for a in log.read_text().splitlines() if a.startswith("test ")]
            out_txt = gh_out.read_text(encoding="utf-8") if gh_out.exists() else ""
            saved_snap = snap_path.read_text(encoding="utf-8") if snap_path.exists() else ""
            return r.returncode, asked, r.stdout + r.stderr, out_txt, saved_snap, runner_temp

    prefix = "pion-reach-macos-v1-test-"
    base_snap = json.dumps({"format": "reach-snap-v2", "verified": True, "packages": [{"package": "invar_playground"}]})
    with tempfile.TemporaryDirectory() as td:
        p = Path(td) / "s.json"
        p.write_text(base_snap, encoding="utf-8")
        good_key = prefix + ("b" * 40) + "-" + ci_reach.digest(p)

    # PR read mode with valid key: reads baseline, skips 277/277, does not write snapshot.
    rc, asked, out, gh_out, _, rtemp = run_case("all", "pull_request", "refs/pull/1/merge", good_key, base_snap, selected="0")
    assert rc == 0 and len(asked) == 1, (rc, asked, out)
    assert f"--affected-from {rtemp / 'pion-reach.json'}" in asked[0] and "--write-reach" not in asked[0], asked[0]
    assert "selected=0/277 skipped=277" in out and gh_out == "", (out, gh_out)

    # The same for main to look at: writes the snapshot, whatever the scope.
    for scope in ("all", "playground"):
        rc, asked, out, gh_out, _, _ = run_case(scope, "pull_request", "refs/pull/1/merge", good_key, base_snap, for_main="true")
        assert rc == 0 and "--write-reach" in asked[0] and gh_out.startswith("reach="), (scope, asked, out, gh_out)

    # PR read mode with missing key: fail-closed to missing path, runs all candidates.
    rc, asked, out, gh_out, _, rtemp = run_case("playground", "pull_request", "refs/pull/1/merge", "", base_snap, selected="2")
    assert rc == 0 and len(asked) == 1, (rc, asked, out)
    assert "--affected-from " in asked[0] and str(rtemp / "pion-reach.json") not in asked[0] and "--write-reach" not in asked[0], asked[0]
    assert "fallback=baseline_missing" in out and gh_out == "", (out, gh_out)

    # PR read mode with tampered digest key: fail-closed warning and missing baseline.
    bad_key = prefix + ("b" * 40) + "-" + ("0" * 64)
    rc, asked, out, gh_out, _, rtemp = run_case("all", "pull_request", "refs/pull/1/merge", bad_key, base_snap, selected="2")
    assert rc == 0 and len(asked) == 1, (rc, asked, out)
    assert str(rtemp / "pion-reach.json") not in asked[0] and "unusable test snapshot" in out and gh_out == "", (asked[0], out, gh_out)

    # main push write mode (scope=all): writes and publishes verified snapshot digest.
    rc, asked, out, gh_out, saved_snap, rtemp = run_case("all", "push", "refs/heads/main", "", None, selected="2", reruns="0", verified="true")
    assert rc == 0 and len(asked) == 1 and f"--write-reach {rtemp / 'pion-reach-next.json'}" in asked[0], (rc, asked, out)
    assert gh_out.startswith("reach=") and len(gh_out.strip().split("=")[1]) == 64, gh_out
    assert '"rev":"new"' in saved_snap, saved_snap

    # main push write mode with isolated_reruns > 0: must NOT publish.
    rc, _, out, gh_out, _, _ = run_case("all", "push", "refs/heads/main", "", None, selected="2", reruns="1", verified="true")
    assert rc == 0 and gh_out == "" and "no clean, verified test snapshot to save" in out, (rc, out, gh_out)

    # main push write mode with unverified snapshot: must NOT publish.
    rc, _, out, gh_out, _, _ = run_case("all", "push", "refs/heads/main", "", None, selected="2", reruns="0", verified="false")
    assert rc == 0 and gh_out == "" and "no clean, verified test snapshot to save" in out, (rc, out, gh_out)

    # main push with scope=playground: read-only, must NOT pass --write-reach.
    rc, asked, out, gh_out, _, _ = run_case("playground", "push", "refs/heads/main", "", None, selected="2")
    assert rc == 0 and "--write-reach" not in asked[0] and gh_out == "", (rc, asked, out, gh_out)


UPGRADE_LIBRARY = """///|
struct Row {
  name : () -> String
  n : Int
}

///|
enum Lead {
  Unit(() -> String)
}

///|
fn button(_n : Int, label~ : () -> String, items? : () -> Array[String]) -> Int {
  label().length() + items.unwrap_or(fn() { [] })().length()
}

///|
fn picked(label~ : () -> String) -> Int {
  label().length()
}

///|
fn Tagged(_parent : Int, label~ : () -> String) -> Int {
  label().length()
}

///|
fn card(subtitle? : () -> String) -> Int {
  subtitle.unwrap_or(fn() { "" })().length()
}

///|
fn menu(action~ : (() -> String, Int), _more : () -> String) -> Int {
  action.0().length()
}

"""

# (a line as it was, as it is to be)
UPGRADE_LINES = [
    ("""let a = button(1, label="Save, \\{if on { "now" } else { "later, (or not" }}", items=["a", "b"])""",
     """let a = button(1, label=fn() { "Save, \\{if on { "now" } else { "later, (or not" }}" }, items=fn() { ["a", "b"] })"""),
    ("let b = button(2, label~)", "let b = button(2, label=fn() { label })"),
    ("""let c = button(3, label="été") + button(4, label=if on { "x" } else { label }) // "a, (b\"""",
     """let c = button(3, label=fn() { "été" }) + button(4, label=fn() { if on { "x" } else { label } }) // "a, (b\""""),
    ("""let d = menu(action=("Undo", 3), "more, (")""", """let d = menu(action=(fn() { "Undo" }, 3), fn() { "more, (" })"""),
    ("let e = Row::{ name, n: 1 }", "let e = Row::{ name: fn() { name }, n: 1 }"),
    ("""let f = Row::{ name: "q", n: button(5, label="in", cancel_label="no") }""",
     """let f = Row::{ name: fn() { "q" }, n: button(5, label=fn() { "in" }) }"""),
    ("""let g = Lead::Unit("kg")""", """let g = Lead::Unit(fn() { "kg" })"""),
    ("""let h = button(6, cancel_label="no", label=fn() { "y" })""", """let h = button(6, label=fn() { "y" })"""),
    # In a tag, no comma goes with it
    ("""let _ = <Tagged in={1} cancel_label=>{ "no" } label=>{ "y" } />""", """let _ = <Tagged in={1} label=>{ "y" } />"""),
    # A `match` wrong in every arm, whole; an argument that may be left out
    ("""let i = picked(label=match a { 0 => { "a" }; 1 => if on { "b" } else { "c" }; _ => name })""",
     """let i = picked(label=fn() { match a { 0 => { "a" }; 1 => if on { "b" } else { "c" }; _ => name } })"""),
    ("let j = card(subtitle=name)", "let j = card(subtitle=fn() { name })"),
    # Brackets and quotes in a string of many lines
    ("""let k =\n    #| (unclosed "and {\n    #| more\n  let l = picked(label="x")""",
     """let k =\n    #| (unclosed "and {\n    #| more\n  let l = picked(label=fn() { "x" })"""),
]

# What only a hand can put right: of these nothing is written
UPGRADE_BY_HAND = """
///|
struct Asked {
  name : Option[() -> String]
}

///|
fn asks(name~ : Option[() -> String]) -> Int {
  match name { Some(f) => f().length(); None => 0 }
}

///|
fn told(name : Option[() -> String]) -> Int {
  asks(name~)
}

///|
fn number(n~ : Int) -> Int {
  n
}

///|
fn by_hand(label? : () -> String, on : Bool, n : Int, s : Option[String]) -> Int {
  let _ = (Asked::{ name: s }, Asked::{ name: Some("a") })
  let some = told(s) + told(Some("a")) + asks(name=s) + asks(name=Some("a")) + card(subtitle=Some("a"))
  let half = picked(label=match n { 0 => fn() { "a" }; _ => "b" }) + picked(label=if on { fn() { "a" } } else { "b" })
  let far = number(n=if on { let f : () -> String = "a"; f().length() } else { 0 })
  some + half + far + button(7, label?) + button("8", label=fn() { "z" })
}
"""


def test_upgrade_error_sites():
    error = {"file": "src/a.pion", "line": 3, "col": 6, "message": upgrade.ARM, "expected": "() -> String", "found": "String"}
    assert list(upgrade.error_sites(error)) == [error]
    # Pion lists at most forty other places. A basename alone cannot tell the upgrader which file to edit.
    folded = dict(error, fixit="return `() -> String` from every arm (also at 3:18, b.pion:7:3, 4:12 and 5 more)")
    assert list(upgrade.error_sites(folded)) == [folded, dict(folded, col=18), dict(folded, line=4, col=12)]


def test_upgrade_puts_right():
    def app(root, lines, more=""):
        body = "".join(f"  {line}\n" for line in lines)
        write_tree(root, {
            "pion.toml": '[package]\nname = "old_app"\nversion = "0.1.0"\n',
            "src/app.pion": UPGRADE_LIBRARY + "///|\nfn page(label : String, on : Bool, name : String) -> Int {\n" + body
            + "  let _ = (e, f, g, k)\n  a + b + c + d + h + i + j + l\n}\n" + more
            + '\ntest "page" {\n  debug_assert(page("a", true, "b") > 0)\n}\n',
        })
        return root / "src/app.pion"

    was, now = zip(*UPGRADE_LINES)
    with tempfile.TemporaryDirectory() as td:
        done = app(Path(td) / "now", now).read_text(encoding="utf-8")
        old = app(Path(td) / "old", was)
        before = old.read_text(encoding="utf-8")
        # Said only: nothing is written
        count, _ = upgrade.upgrade(old.parent.parent, ["cancel_label"], dry=True)
        assert count > 0 and old.read_text(encoding="utf-8") == before, count
        # An argument nobody named to take out stays, and is said to be left
        _, left = upgrade.upgrade(old.parent.parent)
        assert [e["message"].split("`")[1] for e in left] == ["cancel_label"] * 3, left
        assert old.read_text(encoding="utf-8").count("cancel_label") == 3, old.read_text(encoding="utf-8")
        # All of it put right: it builds, and is what a hand would write
        _, left = upgrade.upgrade(old.parent.parent, ["cancel_label"])
        assert left == [] and old.read_text(encoding="utf-8") == done, (left, old.read_text(encoding="utf-8"))
        # Once more: nothing to do
        assert upgrade.upgrade(old.parent.parent, ["cancel_label"]) == (0, [])
        # What wants an eye is left as it stands (an `Option` tried and put back)
        eye = app(Path(td) / "eye", now, UPGRADE_BY_HAND)
        before = eye.read_text(encoding="utf-8")
        count, left = upgrade.upgrade(eye.parent.parent)
        assert len(left) >= 12 and eye.read_text(encoding="utf-8") == before, (count, left, eye.read_text(encoding="utf-8"))


def test_upgrade_icons_by_value():
    """upgrade.py converts plain icon literals to `invar_icons::*()`, strips empty `""` optionals,
    adds `import "invar_icons"` + `pion.toml` dep, is idempotent, and leaves dynamic/unknown strings untouched."""
    repo_root = Path(SCRIPT_DIR).parent
    icons_path = repo_root / "packages" / "invar_icons"
    lib = (
        'import "invar_icons"\n\n'
        "pub struct Item {\n"
        "  icon : Option[invar_icons::Icon]\n"
        "}\n\n"
        "pub fn glyph(name~ : invar_icons::Icon) -> Int { name.name.length() }\n"
        "pub fn btn(icon? : invar_icons::Icon) -> Int { match icon { Some(ic) => ic.name.length(); None => 0 } }\n"
        "pub fn dyn_icon(icon~ : () -> invar_icons::Icon) -> Int { icon().name.length() }\n"
        "pub fn list_icons(icons~ : Array[invar_icons::Icon]) -> Int { icons.length() }\n"
    )
    old_app = (
        'import "desktop_tokens"\n\n'
        "fn demo(on : Bool, kind : String) -> Int {\n"
        '  let a = desktop_tokens::glyph(name="home")\n'
        '  let b = desktop_tokens::btn(icon="search") + desktop_tokens::btn(icon="")\n'
        '  let c = desktop_tokens::Item::{ icon: Some("check") }\n'
        '  let d = desktop_tokens::Item::{ icon: "" }\n'
        '  let e = desktop_tokens::dyn_icon(icon=fn() { if on { "home" } else { "search" } })\n'
        '  let f = desktop_tokens::list_icons(icons=["home", "check"])\n'
        '  let g = desktop_tokens::btn(icon=match kind { "issue" => "circle"; "patch" => "git-pr"; _ => "layers" })\n'
        "  let _ = (c, d)\n"
        "  a + b + e + f + g\n"
        "}\n"
    )
    with tempfile.TemporaryDirectory(prefix="upgrade_icons_") as td:
        root = Path(td)
        (root / "deps").mkdir()
        os.symlink(icons_path, root / "deps" / "invar_icons")
        write_tree(root, {
            "pion.toml": (
                '[package]\nname = "icon_app"\nversion = "0.1.0"\n\n'
                "[dependencies]\n"
                'desktop_tokens = { path = "deps/desktop_tokens" }\n'
            ),
            "deps/desktop_tokens/pion.toml": (
                '[package]\nname = "desktop_tokens"\nversion = "0.1.0"\n\n'
                "[dependencies]\n"
                f'invar_icons = {{ path = "{icons_path}" }}\n'
            ),
            "deps/desktop_tokens/src/lib.pion": lib,
            "src/app.pion": old_app,
        })
        lock = repo_root / "pion.lock"
        if lock.is_file():
            shutil.copy2(lock, root / "pion.lock")
        # Dry run writes nothing
        done_dry, _ = upgrade.upgrade(root, dry=True)
        assert done_dry > 0 and (root / "src/app.pion").read_text(encoding="utf-8") == old_app
        assert "invar_icons" not in (root / "pion.toml").read_text(encoding="utf-8")
        # Full run fixes all literal sites, removes `icon=""`, adds import and manifest dep
        done, left = upgrade.upgrade(root)
        assert left == [] and done > 0, (done, left, (root / "src/app.pion").read_text(encoding="utf-8"))
        after = (root / "src/app.pion").read_text(encoding="utf-8")
        assert 'import "invar_icons"' in after, after
        assert "invar_icons::home()" in after and "invar_icons::search()" in after and "invar_icons::check()" in after, after
        assert '"issue" => invar_icons::circle()' in after, after
        assert '"patch" => invar_icons::git_pr()' in after, after
        assert '_ => invar_icons::layers()' in after, after
        assert 'icon=""' not in after and "desktop_tokens::btn()" in after, after
        assert "icon: None" in after, after
        assert "invar_icons" in (root / "pion.toml").read_text(encoding="utf-8")
        # Idempotent on second run
        assert upgrade.upgrade(root) == (0, [])
        # Dynamic & unknown strings are left untouched for the user
        dyn_src = (
            'import "desktop_tokens"\n\n'
            "fn dyn_only(prefix : String) -> Int {\n"
            '  desktop_tokens::glyph(name=prefix + "-up") + desktop_tokens::glyph(name="no-such-icon-xyz")\n'
            "}\n"
        )
        (root / "src/app.pion").write_text(dyn_src, encoding="utf-8")
        done_dyn, left_dyn = upgrade.upgrade(root)
        assert done_dyn == 0 and len(left_dyn) == 2 and (root / "src/app.pion").read_text(encoding="utf-8") == dyn_src, (done_dyn, left_dyn)


def test_upgrade_turns_names():
    """upgrade.py writes the name a gone one of `mobile_ui` took, and leaves a name of the app's own and what no other does."""
    lib = (
        "pub struct MenuItem {\n  pub label : String\n  pub children : Array[MenuItem]\n}\n\n"
        "pub fn MenuItem::new(label : String, on_press? : () -> Unit, children~ : Array[MenuItem] = []) -> MenuItem {\n"
        "  let _ = on_press\n  MenuItem::{ label, children }\n}\n\n"
        "pub struct MenuHost {\n  mut items : Array[MenuItem]\n}\n\n"
        "pub fn MenuHost::new() -> MenuHost { MenuHost::{ items: [] } }\n"
        "pub fn MenuHost::show(self : MenuHost, items : () -> Array[MenuItem]) -> Unit { self.items = items() }\n"
        "pub fn ContextMenu(host~ : MenuHost) -> Int { host.items.length() }\n"
        "pub enum SectionAction {\n  Add(() -> Unit)\n}\n\n"
        "pub fn SectionHeader(title~ : () -> String, action? : SectionAction) -> Int { let _ = action\n  title().length() }\n"
        "pub fn NavRow(title~ : () -> String) -> Int { title().length() }\n"
    )
    old = (
        'import "mobile_ui"\n\n'
        "struct Page {\n  menu : mobile_ui::StackedMenuHost\n}\n\n"
        "// mobile_ui::PushRow, said in a comment\n"
        "fn PushRow(n : Int) -> Int { n }\n\n"
        "fn page(menu : mobile_ui::StackedMenuHost) -> Int {\n"
        "  let p = Page::{ menu }\n"
        "  p.menu.open(fn() {\n    [\n"
        '      mobile_ui::StackedMenuItem::leaf("One", on_press=fn() { () }),\n'
        '      mobile_ui::StackedMenuItem::branch("More", children=[mobile_ui::StackedMenuItem::leaf("Two", on_press=fn() { () })]),\n'
        "    ]\n  })\n"
        '  let a = mobile_ui::GroupHeader(title=fn() { "In progress" }, on_add=fn() { menu.open(fn() { [] }) })\n'
        '  let b = mobile_ui::GroupHeader(title=fn() { "Done" }) + mobile_ui::PushRow(title=fn() { "Sounds" }) + PushRow(1)\n'
        "  a + b + mobile_ui::StackedMenu(host=menu)\n}\n\n"
        'test "page" {\n  debug_assert(page(mobile_ui::StackedMenuHost::new()) > 0)\n}\n'
    )
    new = old
    for was, now in [("::StackedMenuItem::leaf", "::MenuItem::new"), ("::StackedMenuItem::branch", "::MenuItem::new"), ("StackedMenuHost", "MenuHost"), (".open(", ".show("), ("StackedMenu(", "ContextMenu("),
                     ("::GroupHeader", "::SectionHeader"), ("+ mobile_ui::PushRow", "+ mobile_ui::NavRow"), ("on_add=fn() { menu.show(fn() { [] }) })", "action=mobile_ui::SectionAction::Add(fn() { menu.show(fn() { [] }) }))")]:
        new = new.replace(was, now)
    with tempfile.TemporaryDirectory(prefix="upgrade_names_") as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": '[package]\nname = "old_app"\nversion = "0.1.0"\n\n[dependencies]\nmobile_ui = { path = "deps/mobile_ui" }\ninvar_icons = { path = "deps/invar_icons" }\n',
            "deps/invar_icons/pion.toml": '[package]\nname = "invar_icons"\nversion = "0.1.0"\n',
            "deps/invar_icons/src/lib.pion": "pub fn save() -> Int { 1 }\n",
            "deps/mobile_ui/pion.toml": '[package]\nname = "mobile_ui"\nversion = "0.1.0"\n',
            "deps/mobile_ui/src/lib.pion": lib,
            "src/app.pion": old,
        })
        _, left = upgrade.upgrade(root)
        after = (root / "src/app.pion").read_text(encoding="utf-8")
        assert left == [] and after == new, (left, after)
        assert upgrade.upgrade(root) == (0, [])
        # What no other name does stays, and is said to be left
        push = old.replace("a + b", 'menu.push("One")\n  a + b')
        (root / "src/app.pion").write_text(push, encoding="utf-8")
        _, left = upgrade.upgrade(root)
        assert len(left) == 1 and "`push`" in left[0]["message"] and 'menu.push("One")' in (root / "src/app.pion").read_text(encoding="utf-8"), left


def test_icon_treeshake_gate():
    """Static and content-level tree-shaking counterexamples for native and wasm32 builds."""
    # 1. Static RED/GREEN
    with tempfile.TemporaryDirectory(prefix="treeshake_static_") as td:
        root = Path(td)
        write_tree(root, {
            "packages/desktop_tokens/src/ok.pion": (
                '// invar_icons::icon_named("home")\n'
                'pub let ctx : Box[invar_icons::InvarCache] = make()\n'
                'pub fn good() -> invar_icons::Icon { invar_icons::home() }\n'
            ),
            "packages/desktop_ui/src/ok_test.pion": (
                'let _ = invar_icons::icon_named("home")\n'
                'let cached = invar_icons::home()\n'
            ),
        })
        assert check_icon_treeshake.static_faults(str(root)) == []

        # RED: icon_named in production file
        write_tree(root, {
            "packages/desktop_ui/src/bad_named.pion": 'pub fn f(s : String) { invar_icons::icon_named(s) }\n',
        })
        faults = check_icon_treeshake.static_faults(str(root))
        assert len(faults) == 1 and "[ICON_FULL_TABLE]" in faults[0], faults
        (root / "packages/desktop_ui/src/bad_named.pion").unlink()

        # RED: top-level `let` calling invar_icons::<fn>()
        write_tree(root, {
            "packages/mobile_tokens/src/bad_let.pion": "pub let default_ic = invar_icons::home()\n",
        })
        faults = check_icon_treeshake.static_faults(str(root))
        assert len(faults) == 1 and "[ICON_TOP_LEVEL_INIT]" in faults[0], faults
        (root / "packages/mobile_tokens/src/bad_let.pion").unlink()

        # RED: bulk icon fan-out in a single production file (>50 distinct calls)
        bulk_lines = "\n".join(f"  let _ = invar_icons::ic_{i}()" for i in range(55))
        write_tree(root, {
            "packages/desktop_ui/src/bad_bulk.pion": f"pub fn bulk() {{\n{bulk_lines}\n}}\n",
        })
        faults = check_icon_treeshake.static_faults(str(root))
        assert len(faults) == 1 and "[ICON_BULK_REF]" in faults[0], faults

    # 2. Content-level probes. Native and wasm32 can retain different globals.
    from concurrent.futures import ThreadPoolExecutor
    repo_root = str(Path(SCRIPT_DIR).parent)
    payloads = check_icon_treeshake.load_icon_payloads(repo_root)
    jobs = [
        (native, kind, extra)
        for native in (False, True)
        for kind, extra in (
            ("green", ""),
            ("4th", "total = total + draw_one(invar_icons::umbrella())"),
            ("named", 'match invar_icons::icon_named("umbrella") { Some(ic) => total = total + draw_one(ic); None => () }'),
        )
    ]

    def _run_probe(job):
        native, kind, extra = job
        faults, size = check_icon_treeshake.probe_faults(repo_root, native=native, extra_body=extra, payloads=payloads)
        return native, kind, faults, size

    with ThreadPoolExecutor(max_workers=min(3, os.cpu_count() or 1)) as pool:
        results = list(pool.map(_run_probe, jobs))
    for native, kind, faults, size in results:
        if kind == "green":
            assert faults == [] and size > 0, (native, faults, size)
        elif kind == "4th":
            # RED 1: adding a 4th icon (`umbrella`) MUST be caught by payload content scan
            assert len(faults) == 1 and "[ICON_PROBE_LEAK]" in faults[0] and "umbrella" in faults[0], (native, faults)
        else:
            # RED 2: calling `icon_named` MUST be caught with >2000 leaked icons
            assert len(faults) == 1 and "[ICON_PROBE_LEAK]" in faults[0], (native, faults)
            m_leaked = re.search(r"(\d+) unused icon\(s\) leaked", faults[0])
            assert m_leaked and int(m_leaked.group(1)) > 2000, (native, faults)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument(
        "--suite",
        choices=("all", "desktop", "mobile", "unified"),
        default="all",
        help="Run one selftest suite for parallel execution (default all).",
    )
    args = parser.parse_args()
    if args.suite in ("all", "desktop"):
        print("=== [1/3] selftest_desktop_gates ===")
        rc_d = selftest_desktop_gates.main()
        if rc_d != 0:
            return rc_d
    if args.suite in ("all", "mobile"):
        print("=== [2/3] selftest_mobile_gates ===")
        rc_m = selftest_mobile_gates.main()
        if rc_m != 0:
            return rc_m
    if args.suite not in ("all", "unified"):
        return 0
    print("=== [3/3] unified monorepo gates ===")
    unified = [
        ("one OKLCH palette (COLOR_PALETTE_DRIFT, COLOR_HEX, COLOR_TAG_STRIP)", test_color_gate),
        ("doc colours (DOC_COLOR_STALE, _UNKNOWN, _LOST, _RATIO, --write)", test_doc_color_gate),
        ("doc names (DOC_NAME, _ARG, _ARG_LEFT, _SIGNATURE, _WORD, _FILE, _MISSING, --write)", test_doc_names_gate),
        ("the code shown beside the demos and in the guides compiles, with its imports", test_shown_code_gate),
        ("cross-paradigm isolation (DEP_CROSS_PARADIGM, aliases, transitive bridge, no-.git)", test_cross_paradigm_gate),
        ("the apps `ui.py new` copies, held as any page is (check_arch.starter_faults)", test_starter_gate),
        ("the system read in one file of each library (PLATFORM_READ)", test_platform_read_gate),
        ("a byte of a word taken for a letter of it (BYTE_AS_CHAR)", test_byte_as_char_gate),
        ("a function made in a counting loop reads its counter (LOOP_COUNTER)", test_loop_counter_gate),
        ("a Markdown editor's places turned into a field's in one place (FIELD_PLACE)", test_field_place_gate),
        ("unified hygiene merge history (legacy tip, refs/pull/N/merge RED, iconists RED)", test_unified_hygiene_merge_history),
        ("invar_rev forbids retired repositories (with and without .git)", test_invar_rev_forbids_retired_repos),
        ("invar_rev wants one Pion compiler in every workflow and the playground's tools", test_invar_rev_wants_one_compiler),
        ("CI test snapshot and selection", test_ci_reach),
        ("macOS CI reuse planner and workflow contract (fail-closed)", test_ci_macos_reuse),
        ("gates.sh --scope / --changed-from CLI & derive_scope (--no-renames)", test_gates_scope_cli_and_derive_scope),
        ("real components in the playground (press*, .on_press, headless::*; a list that only shrinks)", test_real_components_gate),
        ("the guide for app authors, a red and a green of each rule (GUIDE_*)", test_guide_gate),
        ("ui.py new pins the web host before it is fetched and keeps local paths", test_guide_web_pin),
        ("the playground's tests wait as a host does (EVERY_FRAME)", test_playground_waits_gate),
        ("a size read where only what is followed may be, or as drawn (SIZE_NOT_FOLLOWED, SIZE_LAID_AGAIN, SIZE_LAID_LATE, SIZE_AS_DRAWN)", test_followed_size_gate),
        ("a node drawn by a motion of its own that does not say so (MOTION_NOT_OWNED)", test_motion_owned_gate),
        ("upgrade.py reads every reported position in the same file", test_upgrade_error_sites),
        ("upgrade.py puts words and lists in functions where the compiler asks for one", test_upgrade_puts_right),
        ("upgrade.py writes the name a gone one of mobile_ui took, and leaves what no other does", test_upgrade_turns_names),
        ("upgrade.py converts icon literals to invar_icons values, idempotent, dynamic strings untouched", test_upgrade_icons_by_value),
        ("icon tree-shaking gate (ICON_FULL_TABLE, ICON_TOP_LEVEL_INIT, 3-icon wasm32 and native probes RED/GREEN)", test_icon_treeshake_gate),
        ("gates.sh --native-only runs the playground's own tests in every scope on macOS and no others, red where one is", test_gates_run_the_playground_tests),
        ("gates.sh --native-only builds, then tests, in main's two steps, on macOS with the whole workspace alone", test_gates_native_only_phases),
        ("gates.sh --ci-test runs the guide beside the tests where a commit changed it, red where either is", test_gates_ci_test_guide_beside),
        ("gates.sh --native-only uses verified reach snapshots (PR read, main write, fail-closed)", test_gates_native_only_reach),
    ]
    # Run purely isolated subprocess/temp-dir suites in a thread pool first, then run every suite
    # with process-wide side effects (stdio redirects, sys.path/os.environ/module globals, nested pools) strictly serially.
    seq_fns = {
        test_byte_as_char_gate,
        test_ci_macos_reuse,
        test_ci_reach,
        test_cross_paradigm_gate,
        test_doc_color_gate,
        test_doc_names_gate,
        test_guide_gate,
        test_guide_web_pin,
        test_icon_treeshake_gate,
        test_invar_rev_forbids_retired_repos,
        test_invar_rev_wants_one_compiler,
        test_platform_read_gate,
        test_playground_waits_gate,
        test_real_components_gate,
        test_starter_gate,
    }
    workers = max(1, min(4, os.cpu_count() or 1))
    errors = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {name: pool.submit(fn) for name, fn in unified if fn not in seq_fns}
        for name, _fn in unified:
            fut = futures.get(name)
            if fut is not None:
                try:
                    fut.result()
                except BaseException as exc:
                    errors.append((name, exc))
    for name, fn in unified:
        if fn in seq_fns:
            try:
                fn()
            except BaseException as exc:
                errors.append((name, exc))
    if errors:
        if len(errors) > 1:
            for name, exc in errors:
                print(f"  FAIL  {name}: {type(exc).__name__}: {exc}", file=sys.stderr)
        raise errors[0][1]
    for name, _fn in unified:
        print(f"  PASS  {name}")
    print(f"selftest_gates (unified): all {len(unified)} monorepo suite(s) PASSED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
