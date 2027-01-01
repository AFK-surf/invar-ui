"""`ui.py see`: does the app compile, what compiles and is wrong all the same, what is wrong on its pages, and how do they look."""
import json, os, re, shutil, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor

import lines, look, source
from base import *

# The windows that are looked at first: a big one in the light, a smaller one in the dark, and the least that a page has to bear.
BARS = 'system {"bars":{"top":%d,"bottom":%d,"left":0,"right":0}}'
SIDEWAYS = 'system {"bars":{"top":0,"bottom":21,"left":59,"right":59}}'
FIRST = {
    "desktop": [(1440, 900, "light", 0, ""), (1024, 700, "dark", 0, ""), (700, 480, "light", 0, "")],
    "phone": [(390, 844, "light", 1, BARS), (360, 740, "dark", 2, BARS), (320, 568, "light", 1, BARS)],
}
THEN = {"desktop": [(1024, 700, "light", 0, ""), (1024, 700, "dark", 0, "")], "phone": FIRST["phone"][:2]}  # (those of quoted steps, in turn)
PLATFORMS = {"mac": 0, "iphone": 1, "android": 2, "windows": 3, "browser": 4, "linux": 5}
WIDE, TALL = 2060, 1700  # (as much as can be looked at in one go without being made smaller)


def pion(*args, **env):
    return subprocess.Popen([PIONC, *args], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", env=dict(os.environ, **env))


def answer(p):
    """What a command that answers in JSON said."""
    said = p.communicate()[0]
    try:
        return json.JSONDecoder().raw_decode(said, said.index("{"))[0]
    except ValueError:
        fail("see: pionc stopped: " + said[-2000:])


def errors(told):
    """What the compiler found, short: each with its line and what it is called here; then how the components in it are called."""
    # (from a line that cannot be read Pion goes on as if what it stands in were not there: all that it says after it may follow from that)
    unread = sorted((d for d in told if d["code"] == "E_PARSE"), key=lambda d: -d["line"])
    told = list({d["file"]: d for d in unread}.values()) or told  # (the first of each file)
    # (what only follows from another would mislead: a type to be added, where a name is not known; a name out of a package that is not there)
    lost = {d["file"] for d in told if "unknown" in d["message"]}
    away = re.findall(r"imported package `(\w+)`", json.dumps(told))
    follows = lambda d: d["message"].startswith("cannot infer") and d["file"] in lost or re.search(rf"`(?:{'|'.join(away or '-')})::", d["message"])
    told = [d for d in told if not follows(d)]
    rest = ": what else is wrong Pion can tell once this is right" * (told[0]["code"] == "E_PARSE")
    out, named = [f"see: it does not compile, so nothing was drawn ({len(told)} error{'s' * (len(told) > 1)}{rest})"], []
    for d in sorted(told, key=lambda d: (d["file"], d["line"]))[:40]:
        line, said, mend = d["line"], d["message"], re.sub("^check .*", "", d.get("fixit") or "")
        text = read(d["file"]) if os.path.exists(d["file"]) else ""
        brought = source.imports(text)
        where = f"{os.path.relpath(d['file'])}:{line}  " + "".join(text.split("\n")[line - 1: line]).strip()[:150]
        out += [where] * (where not in out)
        unknown = re.search(r"(?:unknown|undefined) [a-z ]+ `(?:([a-z]\w*)::)?(?:([A-Z]\w*)::)?(\w+)`(?: on type `(?:\w+::)*(\w+))?", said)
        pkg, of, word = (unknown[1], unknown[4] or unknown[2] or "", unknown[3]) if unknown else ("", "", "")
        if d["code"] == "E_PARSE" and re.match(r"\s*let \{", text.split("\n")[line - 1]):
            mend = "only a tuple comes apart in a `let`: read a struct's fields one by one"
        elif d["code"] == "E_PARSE" and re.search(r"\blet \([^)]*\bmut ", text.split("\n")[line - 1]):
            mend = "a tuple comes apart into what does not change: `let mut` of each, a line each"
        elif d["code"] == "E_PARSE" and re.search(r"\w\[[^][]*:[^][]*\]", text.split("\n")[line - 1]):
            mend = "a part of a text is `text.slice(from, to).to_string()`; the first of an array: `let few = xs.copy()`, then `few.truncate(3)`"
        elif "imported package" in said:
            other = re.match("desktop_|mobile_", word) and not word.startswith(PACKAGES[halves()[0]])
            mend = "" if other else pin(word, APP)
            mend = f"in pion.toml, under [dependencies]: {word} = {mend}" if mend else "neither Invar nor this app's half of the library has it"
        elif pkg and pkg not in brought:
            mend = next((f"this file calls it `{a}`" for a, home in brought.items() if home == pkg), f'the file does not say `import "{pkg}"`')
        elif word and "argument" not in said:
            mend = look.instead(f"{brought[pkg]}::{word}" if pkg else word, of) or mend or look.instead(of)
        elif "mismatch" in said:
            other = look.instead("View::padding") * ("::padding`" in said)
            sized = re.search(r"`\w+::View::(?:(min|max)_)?([wh])`", said)
            if sized and "() ->" in d["found"]:  # (the short words for a size take it once)
                word = f"{sized[1]}_" * bool(sized[1]) + {"w": "width", "h": "height"}[sized[2]]
                other = f"a size that follows the state: `v.{word}(fn() {{ Some(...) }})`"
            elif "::View::over`" in said and "() ->" in d["found"]:
                other = "edges that follow the state: `v.over_logical(fn() { (top, end, bottom, start) })`"
            if "invar_icons::Icon" in d["expected"] and "String" in d["found"]:
                other = "an icon is a value, not its name: `look --icon save` says how it is called"
            mend = f"wants {look.short(d['expected'])}, got {look.short(d['found'])}" + f"; {other}" * bool(other)
        elif "operator `+`" in said and "Array[" in said:
            mend = "`let all = these.copy()`, then `all.extend(those)`"
        elif none := re.search(r"struct `(?:\w+::)*(\w+)` has no field `(\w+)`", said):
            mend = look.instead(none[2], none[1])
        out.append(f"    {said}" + f"  -> {mend}" * bool(mend))
        named += re.findall(r"(?:in call to|enum|struct) `(?!ui::)(?:\w+::)*([A-Z]\w+)`", said)
    return "\n".join(out + [""] + [look.show(n, brief=True) for n in list(dict.fromkeys(named))[:6]])[:MOST]


def others(folder, told):
    """Where no fault is in the app's own files: what its packages are written for, which is another Pion or another version of one of them."""
    inside = lambda f: os.path.realpath(f).startswith(os.path.realpath(folder) + os.sep)
    if not told or any(inside(d["file"]) for d in told):
        return ""
    # (the library is tested with one Pion alone. Its workflow does not come with the packages that an app pins; this manifest does)
    needs = re.search(r"PION_SHA: *(\w{40})", read(os.path.join(GUIDE, "pion.toml")))
    has = re.search(r"git_rev=(\w+)", pion("--version").communicate()[0])
    first = f"{told[0]['file']}:{told[0]['line']}: {told[0]['message']}"
    say = f"see: nothing of the app's own is wrong: the packages it is made with do not compile here ({len(told)} errors, the first: {first})\n"
    if needs and has and not needs[1].startswith(has[1]):
        return say + (f"They are written for another Pion: `{PIONC}` is of commit {has[1]}, and they need {needs[1]}.\n"
                      "Put that one on the PATH, or its path in $PIONC (https://github.com/AFK-surf/pion, at that commit). The app needs no change.")
    return say + "In pion.toml all of Invar has one `rev`, and all of invar-ui another: the ones that `ui.py new` writes go together."


class Scene:
    """The app in one window: how it is opened, the steps that are taken there, and all that was found."""

    def __init__(self, at, window, steps=""):
        self.w, self.h, self.light, self.platform, bars = window
        self.at, self.steps, self.picture, self.told = at, steps, "", {}
        steps = [x.strip() for x in re.split(r"[;\n]", steps) if x.strip()]
        if steps and steps[0].startswith("on "):  # (`on android dark`: the machine, and the light)
            for word in steps.pop(0).split()[1:]:
                if word not in [*PLATFORMS, "light", "dark"]:
                    fail(f"see: `on {word}`: it is on " + ", ".join(PLATFORMS) + ", light or dark")
                self.platform, self.light = PLATFORMS.get(word, self.platform), word if word in ("light", "dark") else self.light
        if steps and re.fullmatch(r"resize \d+ \d+", steps[0]):  # (the window is that big from the first)
            self.w, self.h = map(int, steps.pop(0).split()[1:])
        if bars:
            sideways = self.platform == 1 and self.h < 500 < self.w
            bars = SIDEWAYS if sideways else BARS % ((28, 16) if self.platform == 2 else (20, 0) if self.h < 600 else (59, 34))
        # (a phone's keyboard takes its room from the window, as its system does it)
        w, h, self.keys, self.script = self.w, self.h, 0, ["timeout 3000"] + [bars] * bool(bars)
        for x in steps:
            word, *numbers = x.split()
            if word in ("resize", "ime") and all(n.isdigit() for n in numbers) and len(numbers) == 1 + (word == "resize"):
                w, h, self.keys = (*map(int, numbers), self.keys) if word == "resize" else (w, h, int(numbers[0]))
                self.script.append(f"resize {w} {h - self.keys}")
            self.script += [x] * (word != "resize") + ["wait 450"]
        self.script += ["wait 700", "exit"]
        self.asked = list(self.script)
        self.end = (w, h - self.keys)
        grown = f" to {w}x{h}" * ((w, h) != (self.w, self.h))
        machine = next(m for m, n in PLATFORMS.items() if n == self.platform)
        self.name = f"{self.w}x{self.h}{grown} {f'{machine} ' * (self.platform > 0)}{self.light}" + f": {'; '.join(steps)}" * bool(steps)

    def said(self, drawn=False):
        """As see.pion reads it. What is drawn on is as big as the window is in the end."""
        first = [f"resize {self.w} {self.h}"] * (drawn and self.end != (self.w, self.h))
        w, h = self.end if drawn else (self.w, self.h)
        return "|".join(map(str, [w, h, self.light, self.platform, self.picture])) + "\n" + "\n".join(first + self.script)

    def tells(self, kind):
        return [words for _, words in self.told.get(kind, [])]


def sources(folder, got):
    return [source.Source(os.path.join(folder, f["file"]), f) for f in got["files"]]


def stage(folder, name, half, files, count=0):
    """Three packages in the app's build/: the app as `lines` copies it; a test for each scene, that says what is wrong with it; and a program that
    draws it, which needs more of the machine."""
    at, side = os.path.join(folder, "build", "see"), PACKAGES[half]
    policy = "page_policy(" + "android=s.platform == 2" * (half == "phone") + ")"
    write(os.path.join(folder, "build", ".gitignore"), "*\n")
    lines.copy(folder, os.path.join(at, "app"), name, files)
    own_c = re.findall(r'"([^"]+)"', "".join(re.findall(r"^allow_deps\s*=\s*\[([^\]]*)", read(os.path.join(folder, "pion.toml")), re.M)))
    # (a test that fails stops alone; as many as a few more scenes than these need, so that it is seldom compiled again)
    tests = "".join('\ntest "scene %d" (w : World) { looked_at(w, %d) }\n' % (k + 1, k) for k in range(count // 8 * 8 + 8))
    for part, own, needs in (("test", "see_test.pion", (side + "_audit", "collections", "headless_core", "invar_audit", "signals", "ui", "view")), ("draw", "see_draw.pion", ("film", "host", "ui", "view"))):
        pins = [f'{name} = {{ path = "../app" }}'] + [f"{n} = {pin(n, os.path.join(at, part))}" for n in needs]
        write(os.path.join(at, part, "pion.toml"), f'[package]\nname = "see_{part}"\nversion = "0.1.0"\n\n'
              "[dependencies]\n" + "\n".join(pins) + "\n\n[render_thread]\nenabled = true\n" + ui.allowed(own_c))
        for f in ("see.pion", own):
            s = read(os.path.join(GUIDE, "tool", f)).replace('"APP"', f'"{name}"').replace("SIDE", side).replace("POLICY", policy)
            write(os.path.join(at, part, "src", f), s + tests * (f == "see_test.pion"))
    return at


def check(at, scenes):
    """Runs a test for each scene, a process of its own on a core of its own. Gives where the app stopped, and why."""
    tests, exe = os.path.join(at, "test"), os.path.join(at, "test", "tests.exe")
    # (compiled once and started by itself, with the test's number: `pionc test` would read all of the library again for each.
    # What is there already Pion does not write over)
    if os.path.exists(exe):
        os.remove(exe)
    built = pion("test", "--no-run", "-o", exe, tests)
    said = built.communicate()[0]
    if built.returncode:
        scenes[0].told["stopped"] = [("", "what looks at it is not built: " + said.strip()[-1500:])]
        return scenes[:1]

    def stopped(k):
        s, file = scenes[k], os.path.join(at, f"said-{k}.txt")
        write(file, "")
        r = subprocess.run([exe, str(k)], stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8",
                           errors="replace", env=dict(os.environ, SEE="\n\n".join(s.said() for s in scenes), SEE_SAID=file))
        for line in read(file).splitlines():
            kind, where, words = line.split("|", 2)
            s.told.setdefault(kind, []).append((where, words))
        if r.returncode or "done" not in s.told:
            s.told["stopped"] = [("", f"{(s.tells('presses') or ['as it opened'])[-1]}: {r.stdout.strip()[-1500:]}")]
        return "stopped" in s.told

    with ThreadPoolExecutor(min(4, os.cpu_count() or 1)) as pool:
        return [s for s, ended in zip(scenes, list(pool.map(stopped, range(len(scenes))))) if ended]


def draw(at, scenes, exe):
    """The scenes' pictures, each drawn by itself at its own size, then laid beside one another on as few sheets as hold them. Why one has none."""
    folder, env = os.path.join(at, "pictures"), dict(os.environ)
    shutil.rmtree(folder, ignore_errors=True)
    os.makedirs(folder)
    if sys.platform.startswith("linux") and not (env.get("DISPLAY") or env.get("WAYLAND_DISPLAY")):
        env.update(LIBGL_ALWAYS_SOFTWARE="1", GALLIUM_DRIVER="llvmpipe")
    drawn = lambda **more: subprocess.run([exe], capture_output=True, text=True, encoding="utf-8", errors="replace", env=dict(env, **more))

    def alone(s):
        s.picture = os.path.join(folder, f"scene-{s.at}.png")
        for k, went in s.told.get("went", []):  # (as the test found that a person would take it)
            s.script[int(k)] = "\nwait 450\n".join(went.split("; "))
        if "stuck" in s.told:  # (a run that did not get to its end is drawn as far as it came)
            s.script[int(s.told["stuck"][0][0]):] = ["wait 700", "exit"]
        r = drawn(SEE=s.said(drawn=True), SHEETS="")
        return "" if os.path.exists(s.picture) else f"scene {s.at} has no picture: " + (r.stdout + r.stderr).strip()[-300:]

    with ThreadPoolExecutor(min(4, os.cpu_count() or 1)) as pool:
        blind = [x for x in pool.map(alone, scenes) if x]
    sheets, x, y, high = [], 0, 0, 0
    for s in scenes:
        (w, h), there = s.end, os.path.exists(s.picture)
        if x and x + w > WIDE:
            x, y, high = 0, y + high + 12, 0
        if not sheets or y and y + h + s.keys > TALL:
            sheets.append([0, 0, []])
            x = y = high = 0
        sheet, words = sheets[-1], f"{s.at}  {s.name}".replace("|", "/")
        if "stuck" in s.told:
            words = f"{s.at}  NOT TAKEN: {s.asked[int(s.told['stuck'][0][0])]}".replace("|", "/")
        words = words if len(words) <= w // 8 else words[: 27] + " … " + words[30 - max(w // 8, 38):]
        sheet[2] += [f"{x}|{y}|{w}|{h}|no picture|{s.picture if there else ''}"] + [f"{x}|{y + h}|{w}|{s.keys}|the keyboard|"] * (s.keys > 0)
        sheet[2] += [f"{x}|{y + h + s.keys}|{w}|0|{words}|"]
        sheet[0], sheet[1] = max(sheet[0], x + w), max(sheet[1], y + h + s.keys + 24)
        x, high = x + w + 12, max(high, h + s.keys + 24)
    paths = [os.path.join(folder, f"see-{k + 1}.png") for k in range(len(sheets))]
    if len(blind) < len(scenes):
        drawn(SEE="", SHEETS="\n\n".join(f"{w}|{h}|light|0|{path}\n" + "\n".join(tiles) for path, (w, h, tiles) in zip(paths, sheets)))
    return [p for p in paths if os.path.exists(p)], blind


def see(a):
    began = time.time()
    folder, name, half = app()
    got = answer(pion("query", "types", "-p", name, "--json", folder))
    if not got["ok"]:
        told = [d for d in got.get("diagnostics", []) if d["code"].startswith("E_")]
        fail(others(folder, told) or errors(told) if told else f"see: {got.get('error') or got}")
    lint = answer(pion("lint", "--json", folder))
    told = [d for d in lint.get("diagnostics", []) if d["code"].startswith("E_")]
    if told:
        fail(others(folder, told) or errors(told))
    if not any(re.search(r"^pub fn app_root\(", read(os.path.join(folder, f["file"])), re.M) for f in got["files"]):
        fail("see: it draws `pub fn app_root(root : view::View) -> Unit`, which a new app has in src/app.pion, and this app has none")
    files = sources(folder, got)
    wrong = sorted(set(source.traps(files, lint)))
    scenes = [Scene(k + 1, w) for k, w in enumerate(FIRST[half])] + [Scene(k + 4, THEN[half][k % 2], steps) for k, steps in enumerate(a.steps)]
    at = stage(folder, name, half, files, len(scenes))
    exe = os.path.join(at, "draw", "app.exe")
    built = pion("build", os.path.dirname(exe), "-o", exe)
    stopped = check(at, scenes)
    if stopped and any("what looks at it is not built:" in w for s in stopped for w in s.tells("stopped")):
        if not answer(pion("check", "--json", os.path.join(at, "app")))["ok"]:  # (code of a shape that `lines` does not know: then without its lines)
            lines.copy(folder, os.path.join(at, "app"), name, files, plain=True)
            for s in scenes:
                s.told.clear()
            built.communicate()
            built = pion("build", os.path.dirname(exe), "-o", exe)
            stopped = check(at, scenes)
    said = built.communicate()[0]
    if built.returncode == 0:
        pictures, blind = draw(at, [s for s in scenes if "open" in s.told], exe)
    else:
        pictures, blind = [], ["the program that draws is not built (on Linux it needs GTK 4: apt-get install -y libgtk-4-dev libepoxy-dev):\n" + said[-600:]]
    report(scenes, wrong, stopped, pictures, blind, time.time() - began)


def report(scenes, wrong, stopped, pictures, blind, took):
    """The pictures to open, then each fault once, with where it is."""
    stuck, taken, pages = [], [], {}
    for s in scenes:
        where = f"scene {s.at}" if s.steps else s.name
        for k, went in s.told.get("went", []):
            taken.append(f"{where}: {s.asked[int(k)]}   ->   {went}")
        taken += [f"{where}: {x}" for x in s.tells("note")]
        for why in s.tells("stuck"):
            why = re.sub(r"DRIVE FAIL (line \d+: )?| after \d+ ms", "", why[max(0, why.find("DRIVE FAIL")):].partition(" DRIVE FAIL on screen:")[0])
            why = re.sub(r"(?: at -?\d+,-?\d+ outside the window;?)+", " further along than the window, and nothing there scrolls to it", why)
            stuck.append(f"{where} ({s.steps[:80]}): {why.strip()}" + "".join(f"\n    {x}" for x in s.tells("hint"))
                         + "".join(f"\n    {title}: {x[:most]}" for title, kind, most in (("in sight", "sight", 500), ("buttons without words", "named", 300)) for x in s.tells(kind)))
        faults, short = [], set()
        for at, f in sorted(s.told.get("fault", []), key=lambda x: not x[1].startswith("lost")):
            # (words that have no room are told of once, by whichever rule comes first; what the window's foot cuts, by "lost")
            if m := re.match('(lost|cut|squeezed|past|words_over): .*?["「](.*?)["」]', f):
                if m[2] in short or m[1] == "words_over" and "lost" in short:
                    continue
                short |= {m[2], m[1]}
            faults.append((at, f))
        for light in ("light", "dark"):
            # (an ink that the app chose is held to what is read with ease. Of the library's own, faint on purpose or off, that alone is told which
            # stands on a ground or a brand of the app's that it cannot be read on: fainter than its faintest, 2.99:1 on a chosen row)
            for own in ("", " own"):
                least = lambda f: 99 if own else 2.9 if f.startswith("words") else 1.5
                faults += [(at, f"in the {light}: {f}") for at, f in s.told.get(light + own, []) if float((re.search(r"([\d.]+):1, under", f) or "99")[1]) < least(f)]
        for at, f in faults:
            if "STRICT_READ_UNTRACKED" in f:
                if any("is read once" in words for _, _, words in wrong):
                    continue
                at = at or (re.search(r"making node at (\S+\.pion:\d+)", f) or ("", ""))[1]
                f = "a helper that reads a signal with `.get()` is called as the page is built: what it shows never changes. Call it inside the closure that shows it"
            f = re.sub(r" \(a node of the window's tree's\)|,? \(?made at [^,:]*:\d+(?:, in what was asked for at [^,:]*:\d+)?\)?", "", f)
            told = pages.setdefault(re.sub(r"[\d.]+", "#", f), [f, [], []])
            told[1] += [x for x in at.split(", ") if x]
            told[2].append(where)
    once = lambda xs: ", ".join(dict.fromkeys(xs))
    lists = {"in the source (it compiles, and is wrong):": [f"{os.path.relpath(f)}:{line}  {words}" for f, line, words in wrong],
             "the app stopped:": list({s.tells("stopped")[0]: f"{s.name}, {s.tells('stopped')[0]}" for s in reversed(stopped)}.values()),
             "a run of steps did not get to its end:": stuck,
             "on the pages:": [f"{once(at)}  " * bool(at) + f"{f}   [{once(ws)}]" for f, at, ws in pages.values()]}
    count = sum(map(len, lists.values()))
    print(f"see: {f'{count} to mend' if count else 'no faults'} ({len(scenes)} scenes, {took:.1f} s)")
    print("\n".join(["open: " + p for p in pictures] + ["no picture: " + x for x in blind]))
    if taken:
        print("\n".join(["on the way (no fault; where a step was put otherwise, a test needs it so):"] + ["  " + x for x in taken]))
    print("\n".join(line for title, found in lists.items() if found for line in [title] + ["  " + x for x in found])[: MOST - 1000])
    sys.exit(1 if count else 0)
