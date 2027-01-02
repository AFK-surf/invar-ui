#!/usr/bin/env python3
"""The guide for app authors is true: what its pages name is there, their code compiles and runs, and `ui.py` does and finds what they say of it.

  GUIDE_TWICE    `packages/invar_guide` and `skills/invar-ui` hold a SKILL.md or a ui.py that is not the other's
  GUIDE_COPY     code on a page of the browser's topic that is not the starter's own, letter for letter
  GUIDE_FRONT    the head of a skill's page that a strict reader of YAML refuses, or that says too much
  GUIDE_SIZE     a page longer than people read, or than `ui.py guide` prints
  GUIDE_TOPIC    a topic that is named and not there, there and not named, or in one half and not in the other
  GUIDE_COMMAND  a command that `ui.py` does not take as it is written
  GUIDE_LINK     a link that leads nowhere, or in the guide to what does not come with it
  GUIDE_NAME     a name that `look` tells of and that is not there; what others call something (`tool/words.txt`), of which it says nothing to
                 who writes for one of the halves; a public component whose call it does not print
  GUIDE_ASK      a need in a person's words (`scripts/guide_asks.txt`) for which `look --for` does not name the component that is meant,
                 or says that there is none where there is one
  GUIDE_BLOCK    code that does not compile with what its half has, or a test on a page or beside it that fails
  GUIDE_NEW      an app as `ui.py new` makes it, or what `ui.py see` puts beside it, does not compile or has a fault
  GUIDE_WALK     a page of such an app, not only its first, on which `ui.py see` finds a fault, or that a person does not come to
  GUIDE_RED      a planted fault (`scripts/guide_red`) that `ui.py see` does not name, or one it names that is not there

usage: python3 scripts/check_guide.py [--types]   (which compiles all and runs nothing: for a change that leaves all this alone)
"""
import concurrent.futures, contextlib, functools, io, json, os, re, shlex, shutil, subprocess, sys, time, types
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "target/guide"
HALVES = {"desktop": "desktop_ui", "phone": "mobile_ui"}
APPS = {"desktop": "my-app", "phone": "my-phone"}
# (every page of both new apps, as a person comes to it, in the windows that a page has to bear: `new` looks at the first alone)
PLACES = ["Equipment", "Profile", "Notifications", "Members", "General"]
WALKS = {
    "desktop": [f"tap ={p}" for p in PLACES] + [f"resize 700 480;tap Expand sidebar;tap ={p}" for p in PLACES] + ["resize 1200 800;tap =Equipment", "resize 700 700;tap Members"],
    "phone": ["until Cordless drill;tap =Cordless drill", "until Cordless drill;tap Lend something", "tap =Returned", "tap =Settings", "tap =Settings;tap =Ada Moreau"]
    + ["until Cordless drill;resize 1024 768;tap =Cordless drill", "resize 1024 768;tap =Settings", "resize 320 568;tap =Settings"],
}
HERE = "https://github.com/AFK-surf/invar-ui/blob/main/"
FENCE = re.compile(r"^```(\w*)[^\n]*\n(.*?)^```", re.M | re.S)
# (long words folded under `>-`, or a line of plain ones: of YAML's other ways a strict reader refuses some)
HEAD = re.compile(r"---\nname: ([\w-]+)\ndescription: (?:>-\n((?:  \S.*\n)+)|((?![>|&*!%@`{\[\"'#])(?:(?!: | #).)+\n))---\n")
write = lambda path, text: tool().see.write(path, text)


@functools.lru_cache
def tool():
    """The parts of `ui.py` as they are where there is no app, with the packages that the two starters have."""
    sys.path[:0] = [str(ROOT / "packages/invar_guide"), str(ROOT / "packages/invar_guide/tool")]
    import ui
    got = [ui.fetched(ROOT / "packages" / p / "start") for p in HALVES.values()]
    os.environ.update(PIONC=ui.PIONC, INVAR_UI_APP="", INVAR_UI_GOT=json.dumps({k: got[0][k] + got[1][k] for k in ("packages", "git")}))
    import look, main, see
    by_half = dict(zip(HALVES, (json.dumps(g) for g in got)))
    return types.SimpleNamespace(look=look, main=main, see=see, ui=ui, got=by_half)


def pages(root):
    """Every page of the guide: `(half, topic, path)`. What is common to the halves is "both"'s, and the page everybody reads its "SKILL"."""
    at = [("both", "invar_guide/SKILL.md"), ("both", "invar_guide/guide/*.md")] + [(h, p + "/guide/*.md") for h, p in HALVES.items()]
    return [(h, p.stem, p) for h, there in at for p in sorted((root / "packages").glob(there))]


def skill_faults(root):
    for path in sorted(root.glob("skills/*/SKILL.md")):
        head = HEAD.match(path.read_text("utf-8"))
        if not head or head[1] != path.parent.name or len(" ".join((head[2] or head[3]).split())) > 1024:
            yield "GUIDE_FRONT", path, "its head is `name:` with its folder's name, and `description: >-`, 1024 characters at most, indented under it"
    for f in ("SKILL.md", "ui.py"):
        if (root / "packages/invar_guide" / f).read_text("utf-8") != (root / "skills/invar-ui" / f).read_text("utf-8"):
            yield "GUIDE_TWICE", root / "skills/invar-ui" / f, f"it is not packages/invar_guide/{f}: copy that one here"


def page_faults(root):
    """How long each page is, and the topics and the commands that it names."""
    of = {h: {t for g, t, _ in pages(root) if g == h and t != "SKILL"} for h in ("both", *HALVES)}
    yield from (("GUIDE_TOPIC", root / "packages", f"only one half's guide has the topic {t}") for t in sorted(of["desktop"] ^ of["phone"]))
    for half, topic, path in pages(root):
        text, there = path.read_text("utf-8"), of["both"].union(*(of[h] for h in HALVES if half in ("both", h)))
        size, most = len(HEAD.sub("", text).strip().encode()), 9 * 1024 if topic == "SKILL" else 5 * 1024
        if topic != "components" and size > most:
            yield "GUIDE_SIZE", path, f"{size} bytes, {most} at most"
        if topic == "SKILL":  # (its last part names every topic)
            for t in sorted(set(re.findall(r"`([a-z]+)`", text.rpartition("\n## ")[2])) ^ there):
                yield "GUIDE_TOPIC", path, f"`{t}` is " + ("a topic, and its last part does not name it" if t in there else "no topic")
        for said in [x for kind, b in FENCE.findall(text) if kind == "sh" for x in b.split("\n")] + re.findall(r"`([^`\n]+)`", FENCE.sub("", text)):
            m = re.match(r"(?:python3 )?ui\.py\b *(.*)|((?:new|look|see|web|guide)(?: .*)?)$", said)
            try:
                with contextlib.redirect_stderr(io.StringIO()):
                    a = m and tool().main.parser().parse_args(shlex.split(m[1] or m[2] or "", comments=True))
                if m and a.command == "guide" and (a.topic or "X").islower() and a.topic not in there:
                    yield "GUIDE_TOPIC", path, f"`{said}`: there is no such topic"
            except (SystemExit, ValueError):
                yield "GUIDE_COMMAND", path, f"`{said}`: `ui.py` does not take that"


def copy_faults(root):
    """What an app takes from the page is what the starter runs with: each piece of `web` whose name one of the starter's files has too."""
    path = root / "packages/invar_guide/guide/web.md"
    pieces = re.findall(r"^(?:pub )?fn (\w+)(.*?\}\n)(?=\n|\Z)", "\n".join(b for _, b in FENCE.findall(path.read_text("utf-8"))), re.M | re.S)
    for half, pkg in HALVES.items():
        there = "\n".join(p.read_text("utf-8") for p in (root / "packages" / pkg / "start/src").glob("*.pion") if not p.stem.endswith("_test"))
        for name, rest in pieces:
            if f"fn {name}(" in there and name + rest not in there:
                yield "GUIDE_COPY", path, f"{name} is not as in the {half}'s starter: make the two alike"


def link_faults(root):
    """From file to file, and to this repository on GitHub. The guide's own are all of the second kind: it is printed, and `docs/` is not there."""
    own = {p for _, _, p in pages(root)}
    for path in sorted([*root.glob("*.md"), *(p for d in ("docs", "npm", "packages", "skills") for p in root.glob(d + "/**/*.md"))]):
        text = re.sub(r"`[^`\n]*`", "", FENCE.sub("", path.read_text("utf-8")))
        for to in re.findall(r"\]\((?!\w+:)([^)\s#]+)", text) + re.findall(re.escape(HERE) + r"[^)\s#]*\w", text):
            if not (root / to[len(HERE):] if to.startswith(HERE) else path.parent / to).exists():
                yield "GUIDE_LINK", path, f"{to} leads nowhere"
        far = re.findall(r"(?<![\w/.-])(?:docs|skills)/[\w./-]+|\]\((?!\w+:)[^)]*\)", path.read_text("utf-8")) if path in own else []
        yield from (("GUIDE_LINK", path, f"{to} does not come with the packages: say {HERE}…") for to in far)


def name_faults(root):
    look = tool().look
    for other, here in look.ELSEWHERE.items():
        parts, _, way = here.partition("|")  # (components, and what is no component's name)
        for n in re.findall(r"\b[a-z_]+::\w+|\bv\.\w+", here) + re.findall(r"(?<![\w.:])[A-Z]\w+", parts) + re.findall(r"`([A-Z]\w+)`", way):
            if not any(look.library(of).find(n.replace("v.", "View.")) for of in ("invar", *HALVES)):
                yield "GUIDE_NAME", Path(look.__file__), f"for {other} it names {n}, which is not there"
        for half in HALVES:
            there, way = look.told(here, half)
            if not there and not way:
                yield "GUIDE_NAME", Path(look.__file__), f"for {other} it says nothing to who writes for the {half}: after a `|`, how it is done there"
            for t in re.findall(r"`guide (\w+)", way * (not there)):
                if t not in {topic for *_, topic in look.chapters(half)}:
                    yield "GUIDE_NAME", Path(look.__file__), f"for {other} it sends to `guide {t}`, which the {half}'s guide has not"
    # (the command itself, as one types it: two that are there, and one that means something else to others; an enum's value; the view's own
    # beside a package's; what may be left out; a method of a type that one does not think of; which side is which, in the words over it;
    # what is said of how a type is made)
    for names, words in (("Button Dialog today", ("desktop_ui::Button(", "desktop_ui::Dialog(", "`guide state time`")), ("Headline", ("desktop_ui::Label(style=.Headline)",)),
                         ("memo", ("v.memo(", "signals::memo(", "same?=")), ("spoken_en", ("of a CalDate:",)),
                         ("v.over padding", ("`(left, top, right, bottom)`", "at its left, top, right and bottom")), ("DataColumn", ("is no box to say `row` of",))):
        with contextlib.redirect_stdout(io.StringIO()) as told:
            look.look(tool().main.parser().parse_args(["look", "--desktop", *names.split()]))
        if not all(w in told.getvalue() for w in words):
            yield "GUIDE_NAME", Path(look.__file__), f"`look {names}` does not tell of all of {', '.join(words)}"
    for half, pkg in HALVES.items():
        for name, ((of, m), *_) in look.library(half).at.items():
            if of == pkg and m[1] == "fn" and re.fullmatch(r"[A-Z]\w*", name) and f"{pkg}::{name}(" not in look.show(name, half):
                yield "GUIDE_NAME", Path(look.__file__), f"`look {name}` does not print how {pkg}::{name} is called"


def ask_faults(root):
    path, half = root / "scripts/guide_asks.txt", ""
    for line in path.read_text("utf-8").splitlines():
        if line.startswith("["):
            half = line.strip("[]")
        elif line and line[0] != "#":
            asked, _, meant = line.partition(" = ")
            said = tool().look.fits(asked, half)
            first, none = [x.split("  Not for:")[0] for x in said[:3]], bool(said) and said[0].startswith("There is no")
            kind, *more = meant.split()
            if not (none and all(w in said[0] for w in more) if kind == "none" else not none and {kind, *more} & set(re.findall(r"\w+", " ".join(first)))):
                yield "GUIDE_ASK", path, f"{half}: `look --for {asked}` should say {meant}, and says first: " + " / ".join(x[:60] for x in first)


def packages_of(root, out):
    """A package for each page with code: a file for each block, at the lines that it has in the page, and the test beside the page. A block is
    a piece of a file: the `import`s that it leaves out are put before it. What is common has Invar alone, a half's page the half's packages
    too; or what a manifest on the page names. Gives the page of each package."""
    known, of = (root / "pion.toml").read_text("utf-8"), {}
    pins = dict(re.findall(r"^(\w+) = (\{ git.*\})", known, re.M))
    for half, topic, path in pages(root):
        text, name = path.read_text("utf-8"), f"{half}_{topic.lower()}"
        have = {**pins, **{p.name: '{ path = "%s" }' % p for a in (HALVES.get(half, "-ui")[:-2] + "*", "invar_icons", "invar_logos", "invar_avatars")
                         for p in (root / "packages").glob(a)}}
        blocks = [m for m in FENCE.finditer(text) if m[1] == "pion"]
        files = {f"block_{i}" + "_test" * ("\ntest " in m[2]) + ".pion": "\n" * text.count("\n", 0, m.start(2)) + m[2] for i, m in enumerate(blocks)}
        files.update((p.name, p.read_text("utf-8")) for p in path.parent.glob(topic + "_test.pion"))
        uses = {f: [n for n in have if re.search(rf"\b{n}::", b)] for f, b in files.items()}
        made = f'[package]\nname = "{name}"\nversion = "0.1.0"\n\n[render_thread]\nenabled = true\n\n[dependencies]\n'
        made += "".join(f"{n} = {have[n]}\n" for n in sorted(set().union(*uses.values())))
        given = next((b for _, b in FENCE.findall(text) if "[package]" in b), made)
        if files:
            of[name] = path
            write(out / name / "pion.toml", given.replace('".."', '"../my-app"').replace("REV", (re.findall(r'rev = "(\w+)"', known) or [""])[0]))
        for f, b in files.items():
            write(out / name / "src" / f, "; ".join(f'import "{n}"' for n in uses[f] if f'import "{n}"' not in b) + b)
            for a in re.findall(r'include_bytes\("\.\./(.*?)"\)', b):  # (any picture will do)
                write(out / name / a, "")
                shutil.copyfile(ROOT / "packages/playground/assets/photos/bay.jpg", out / name / a)
    return of


def compile_faults(out, of, runs):
    """All that lies in `out`, each package a member of one workspace: what they share is read once. Where it compiles, the guide's tests."""
    members = sorted(str(p.parent.relative_to(out)) for p in out.glob("*/**/pion.toml"))
    write(out / "pion.toml", "[workspace]\nmembers = [\n" + "".join(f'  "{m}",\n' for m in members) + "]\n" + tool().ui.allowed())
    ask = lambda *args: tool().see.answer(tool().see.pion(*args, out))
    got = ask("check", "--include-tests", "--json")
    for d in got.get("diagnostics") or [{"file": out / "pion.toml", "line": 0, "message": str(got)[:2000]}] * (not got["ok"]):
        file = Path(d["file"])
        page = of.get(file.relative_to(out).parts[0]) if file.is_relative_to(out) else None  # (else one of the library's own)
        yield "GUIDE_BLOCK" if page else "GUIDE_NEW", page or file, f"{file.name}:{d['line']}: {d['message']}: {d.get('fixit')}"
    own = [x for n in of if list(out.glob(n + "/src/*_test.pion")) for x in ("-p", n)]
    got = ask("test", "--json", *own) if runs and got["ok"] else {"tests": [{"ok": True}]}
    for t in got.get("tests") or [{"ok": False, "name": "", "pkg": "", "output": str(got)[:2000]}]:
        if not t["ok"]:
            yield "GUIDE_BLOCK", of.get(t["pkg"], out), f"the test \"{t['name']}\" fails: {t.get('output', '')[-800:]}"


def ui(cwd, *args):
    """`ui.py` as a person there runs it. Its `pionc` is a stand-in (`code_faults`); of the git repository round it, it is to know nothing."""
    env = dict(os.environ, PIONC=str(OUT / "pionc"), PYTHONDONTWRITEBYTECODE="1", GIT_CEILING_DIRECTORIES=str(OUT))
    cmd = [sys.executable, ROOT / "packages/invar_guide/ui.py", *args]
    return subprocess.Popen(cmd, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env=env)


def _ui_cached(cwd, half, *args):
    """Run `tool/main.py` with the already-fetched starter packages for `half` so planted checks skip `pionc fetch`."""
    env = dict(os.environ, PIONC=str(OUT / "pionc"), INVAR_UI_APP=str(cwd), INVAR_UI_GOT=tool().got[half], PYTHONDONTWRITEBYTECODE="1", GIT_CEILING_DIRECTORIES=str(OUT))
    cmd = [sys.executable, ROOT / "packages/invar_guide/tool/main.py", *args]
    return subprocess.Popen(cmd, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env=env)


def _create_app(half):
    """Create a starter app with `new.py` without yet running `see`, so `FIRST` and `WALKS` run once together."""
    env = dict(os.environ, PIONC=str(OUT / "pionc"), INVAR_UI_APP="", INVAR_UI_GOT=os.environ["INVAR_UI_GOT"], PYTHONDONTWRITEBYTECODE="1", GIT_CEILING_DIRECTORIES=str(OUT))
    code = (
        "import subprocess, sys; "
        f"sys.path[:0] = [{str(ROOT / 'packages/invar_guide')!r}, {str(ROOT / 'packages/invar_guide/tool')!r}]; "
        "import main, new; "
        "new.subprocess.call = lambda *a, **k: 0; "
        f"new.new(main.parser().parse_args(['new', {APPS[half]!r}, {'--' + half!r}]))"
    )
    return subprocess.run([sys.executable, "-c", code], cwd=OUT, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env=env).stdout


def planted(path, cached=False):
    """An app made of a file of planted faults, and `see` run there, with the steps that its lines `//> ` name."""
    text = path.read_text("utf-8")
    half = "phone" if "mobile_ui" in text else "desktop"
    app = APPS[half]
    write(OUT / path.stem / "pion.toml", (OUT / app / "pion.toml").read_text("utf-8").replace(app.replace("-", "_"), "red"))
    write(OUT / path.stem / "src/app.pion", text)
    args = ("see", *re.findall(r"^//> (.*)$", text, re.M))
    return _ui_cached(OUT / path.stem, half, *args) if cached else ui(OUT / path.stem, *args)


def red_faults(path, said):
    """The file begins with a `//!` for each fault: what `see` has to say of it, and it has to say no more than that.
    A `//~` is what it says that is no fault.
    So what is right and only looks like a fault stands in those files too: a rule that would call it one is found here."""
    told = re.findall(r"^//~ (.*)$", path.read_text("utf-8"), re.M)
    wanted, count = re.findall(r"^//! (.*)$", path.read_text("utf-8"), re.M), re.search(r"see: (?:it does not compile.*\()?(\d+)", said)
    if not count or int(count[1]) != len(wanted) or any(w not in said for w in wanted + told):
        yield "GUIDE_RED", path, f"these faults are planted: {wanted}, this is said besides: {told}, and `see` says: {said[:3000]}"


def code_faults(root, runs):
    shutil.rmtree(OUT, ignore_errors=True)
    # (`pionc` as on a machine with no GTK, where nothing can be drawn; and for types alone it only says where the packages are)
    write(OUT / "pionc", f'#!/bin/sh\ncase "$1" in {"build" if runs else "[!f]*"}) echo "gtk4: not here"; exit 1;; esac\nexec "{tool().look.PIONC}" "$@"\n')
    (OUT / "pionc").chmod(0o755)
    of = packages_of(root, OUT)
    # (each half's library read once, before all that needs it: many who start at once with nothing kept each read it for themselves)
    for asked in [tool().see.pion("check", "--include-tests", "--json", root / "packages" / p / "start") for p in HALVES.values()]:
        asked.communicate()
    for half in APPS:
        said = _create_app(half)
        if "new: " not in said:
            yield "GUIDE_NEW", root / "packages" / HALVES[half] / "start", said[-3000:]
        if not runs:  # (what `see` puts beside the app, which its walks put there when all of it is run)
            see, folder, name = tool().see, str(OUT / APPS[half]), APPS[half].replace("-", "_")
            see.stage(folder, name, half, see.sources(folder, see.answer(see.pion("query", "types", "-p", name, "--json", folder))))
    if not runs:
        yield from compile_faults(OUT, of, runs)
        return
    # Run each new app's generated `ui.py` once with `FIRST + WALKS`, alongside the planted apps with bounded concurrency.
    jobs = [("walk", h) for h in APPS] + [("red", p) for p in sorted((ROOT / "scripts/guide_red").glob("*.pion"))]
    def run_job(item):
        kind, target = item
        if kind == "walk":
            env = dict(os.environ, PIONC=str(OUT / "pionc"), PYTHONDONTWRITEBYTECODE="1", GIT_CEILING_DIRECTORIES=str(OUT))
            cmd = [sys.executable, str(OUT / APPS[target] / "ui.py"), "see", *WALKS[target]]
            return kind, target, subprocess.run(cmd, cwd=OUT / APPS[target], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env=env).stdout
        said = planted(target, cached=True).communicate()[0]
        shutil.rmtree(OUT / target.stem)  # (what is not to compile is no member of the workspace that is made next)
        return kind, target, said
    with concurrent.futures.ThreadPoolExecutor(max_workers=min(4, os.cpu_count() or 1)) as pool:
        results = list(pool.map(run_job, jobs))
    for kind, target, said in results:
        if kind == "walk":
            if "see: no faults" not in said:
                yield "GUIDE_WALK", root / "packages" / HALVES[target] / "start", said[-3000:]
        else:
            yield from red_faults(target, said)
    yield from compile_faults(OUT, of, runs)


def main():
    began, count = time.time(), 0
    tool()
    # (what only reads goes beside what compiles and runs, which waits for others most of its time)
    with concurrent.futures.ThreadPoolExecutor(1) as beside:
        running = beside.submit(lambda: [*code_faults(ROOT, runs="--types" not in sys.argv)])
        read = [x for rule in (skill_faults, page_faults, copy_faults, link_faults, name_faults, ask_faults) for x in rule(ROOT)]
        for code, path, words in read + running.result():
            print(f"check_guide: {code} {os.path.relpath(path, ROOT)}: {words}", flush=True)
            count += 1
    print(f"check_guide: {count} wrong (FAILED)" if count else f"check_guide: passed ({time.time() - began:.0f} s)")
    return bool(count)


if __name__ == "__main__":
    sys.exit(main() if set(sys.argv[1:]) <= {"--types"} else __doc__)
