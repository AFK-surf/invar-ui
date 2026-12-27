"""`ui.py look`: how each public name is called, read from the source that the app compiles against."""
import difflib, glob, os, re
from functools import lru_cache

from base import *

INVAR = ("view", "ui", "signals", "nav", "paint", "collections", "headless", "headless_core", "hostapi")  # (what an app calls of Invar itself)
DIRS = {**{p: os.path.join(os.path.dirname(DIRS["ui"]), p) for p in INVAR}, **DIRS}  # (also what its pion.toml does not name yet)
DIRS["collections"] = DIRS.get("ordered_collections", DIRS["collections"])  # (what that one has, it hands on as its own)
# What others call it = what it is here: `words.txt` says how its lines are read.
ELSEWHERE = dict(x.split(" = ", 1) for x in read(os.path.join(GUIDE, "tool", "words.txt")).split("\n") if x and x[0] != "#")
# Words that say nothing; and words that say nothing by themselves, so that "a simple map view" names a map (but an "app bar" is no other bar).
LITTLE = """a an and any anything are as at be but can do does for from give have here how if in into is it its let me my need of one or our own
 put should so some someone something that the their them then there they this to us want was way what when where which who will with you your""".split()
IDLE = """use using show display add insert create make build render implement new simple basic custom nice component widget control element view
 user app application screen React Radix Themes shadcn MUI Material SwiftUI UIKit AppKit Flutter NS android iOS macOS windows"""
AT_HAND = ("View", "Field", "Signal", "ReadSignal", "Ref", "Live", "Scroll", "Tree", "ViewRef", "NodeId", "Key")  # (told of only where asked for by name)
DECL = re.compile(r"^pub(?:\([a-z]+\))? (fn|enum|struct|let) ([A-Za-z_][\w:]*)", re.M)
LONG = 120  # (an enum whose values take more is told on a line of its own)
ROOM = 1  # (how many times the usual may be said of a name: all there is where one is asked for)


def inside(s, at=0):
    """What the bracket at `at` holds, cut at its own commas, and where it closes. What stands in quotes is passed over."""
    out, deep, quoted, begin = [], 0, False, at + 1
    for m in re.compile(r'\\.|["([{)\]},]').finditer(s, at):
        c = m[0]
        if c == '"':
            quoted = not quoted
        elif not quoted and len(c) == 1:
            deep += (c in "([{") - (c in ")]}")
            if deep == 0 or deep == 1 and c == ",":
                out.append(s[begin: m.start()].strip())
                begin = m.end()
            if deep == 0:
                return [x for x in out if x], m.start()
    return out, len(s)


def short(t):
    """A type as one reads it: `Live[X]` is an X, or a closure that gives one. (`ui::` stays: `ui::Field` is no `desktop_ui::Field`; and
    `invar_icons::`, which says where an `Icon` comes from.)"""
    t = re.sub(r"\b(?!ui::|invar_icons::)\w+::(?=[A-Z])", "", re.sub(r"\s+", " ", t)).strip()
    return re.sub(r"\bLive\[((?:[^][]|\[[^][]*\])*)\]", r"\1 or () -> \1", t)


def clip(s, most):
    """The first sentences of `s`, as far as they have room."""
    most = int(most * ROOM)
    end = s.rfind(". ", 0, most) + 1
    return s if len(s) <= most else s[:end] if end > most * 0.4 else s[: s.rfind(" ", 0, most)] + " ..."


class Param:
    def __init__(self, said):
        m = re.match(r"(?:into )?(\w+)([~?]?)\s*:\s*(.*)$", said, re.S)
        self.name, self.mark, rest = (m[1], m[2], m[3]) if m else (said, "", "")
        cut = next((i for i, c in enumerate(rest) if c == "=" and rest.count("(", 0, i) == rest.count(")", 0, i)), len(rest))
        self.type, self.given = short(rest[:cut]), short(rest[cut + 1:])
        self.needed = not self.given and self.mark != "?"


class Name:
    """A public declaration: what stands over it, what it takes and gives; an enum's values, a struct's fields, a measure."""

    def __init__(self, pkg, m):
        self.pkg, self.kind, self.name, s, at = pkg, m[1], m[2], m.string, m.start()
        over = re.search(r"(?:^(?:///|#).*\n)*\n?\Z", s[max(0, at - 4000): at], re.M)[0]
        self.doc = " ".join(re.findall(r"^///\|? *(.*)", over, re.M)).strip()
        self.value = s[m.end(): s.find("\n", at)] if self.kind == "let" else ""
        noted = s[s.find("(" if self.kind == "fn" else "{", at):][:20000] if not self.value else ""
        body = re.sub(r"\s*//[^\n]*", "", noted)
        held, end = inside(body)
        self.params = [Param(p) for p in held] if self.kind == "fn" else []
        gives = re.match(r"\)\s*->\s*([^{]+)\{", body[end:])
        self.gives = short(gives[1]) if gives else "Unit"
        lines = [x.strip().rstrip(",") for x in re.split(r"[\n;]", body[1: end])]
        self.lines = [("." if self.kind == "enum" else "") + short(x) for x in lines if x and x[0] != "#"]
        said = re.findall(r"((?:^ *//.*\n)*)^ +(?:pub )?(?:mut )?(\w+)[^/\n]*(?://+ *(.*))?", noted[: noted.find("\n}")], re.M) if self.kind in ("enum", "struct") else []
        self.notes = [(v, words) for over, v, beside in said if (words := " ".join(re.findall(r"^ *//+\|? *(.*)", over, re.M) + [beside]).strip())]
        self.method = bool(self.params) and self.params[0].name == "self"


@lru_cache(None)
def named(pkg, m):
    """One of them, read once: many ask for the same."""
    return Name(pkg, m)


class Library:
    """The public names of some packages, each read as it is asked for."""

    def __init__(self, packages):
        self.at = {}
        for pkg in packages:
            files = sorted(glob.glob(os.path.join(glob.escape(DIRS[pkg]), "src", "*.pion")))
            for m in (m for f in files if not f.endswith(("_test.pion", "_bench.pion")) for m in DECL.finditer(read(f))):
                self.at.setdefault(m[2], []).append((pkg, m))

    def find(self, name):
        """`Button`, `desktop_ui::Button`, `View.show`, `v.show` as `look` writes it, and `show` alone."""
        pkg, _, tail = re.sub(r"^v\.", "View.", name).replace(".", "::").partition("::")
        got = [x for x in self.at.get(tail, []) if x[0] == pkg] if pkg in DIRS else self.at.get("View::" + name, []) + self.at.get(pkg + _ + tail, [])
        return [named(*x) for x in got[:3]]

    def at_hand(self, name):
        """What a field, a signal and what else an app has in its hands do under the name `name`."""
        return [n for of in AT_HAND for n in self.find(f"{of}::{name}")]

    def methods(self, name):
        """What any other type does under that name."""
        return [named(*x) for k in self.at if k.endswith("::" + name) for x in self.at[k]][:3]

    def valued(self, name):
        """The enums that have a value `name`: each with some that take it, as `Label(style=.Headline)`, components first."""
        every = [x for got in self.at.values() for x in got]
        for t in (named(*x) for x in every if x[1][1] == "enum" and re.search(rf"\b{name}\b", x[1].string[x[1].end():][:3000])):
            if value := next((v for v in t.lines if re.match(rf"\.{name}\b", v)), ""):
                yield t, self.taken(t.name, value)

    def taken(self, t, value="…"):
        """Some functions that take a `t`, components first, each with the argument that does."""
        takes = [n for got in self.at.values() for x in got if x[1][1] == "fn" and "::" not in x[1][2] and t in x[1].string[x[1].end():][:2000] for n in [named(*x)]]
        uses = [(n.name, f"{n.pkg}::{n.name}({p.name}={value})") for n in takes for p in n.params if t in re.findall(r"\w+", p.type)]
        return [use for _, use in sorted(uses)[:4]]

    def type(self, t):
        return next((named(p, m) for p, m in self.at.get(t, []) if m[1] != "fn"), None)

    def near(self, name, of="", pkg=""):
        """Names like `name`, by their letters or a word both hold: the methods of `of`, else functions and the view's; of measures its ladder."""
        first, words = name.split("_")[0] + "_", lambda s: {w.lower() for w in re.findall(r"[A-Z]?[a-z]{3,}", s)}
        mine = (k for k, (x, *_) in self.at.items() if pkg in ("", x[0]) and (x[1][1] != "let" or k.startswith(first)))
        pool = list(dict.fromkeys(k.split("::")[-1] for k in mine if k.startswith((of or "View") + "::") or not of and "::" not in k))
        like = difflib.get_close_matches(name, pool, n=4) + sorted((p for p in pool if words(p) & words(name)), key=len)[:4]
        return list(dict.fromkeys(like + [p for p in pool if p.startswith(first)][:16]))

    def arg(self, p):
        """A parameter as the caller writes it: every value of an enum, where they are short, with a star at what it is unsaid."""
        closure, t = re.match(r"(?:\w+ or )?(\(\) -> )?(.*)$", p.type).groups("")
        e, by = self.type(t), {"?": "?=", "~": "="}.get(p.mark, " : ")
        given = re.sub(r"^fn\([^)]*\) \{ (.*) \}$", r"\1", p.given)
        if e and e.kind == "enum" and len("|".join(e.lines)) <= LONG:
            values = "|".join(v + "*" * (v == "." + given.split("::")[-1]) for v in e.lines)
            return p.name + by + closure + (f"{t}({values})" if closure else values)  # (what follows the state is kept in it, so its type is said)
        return p.name + by + p.type + (f" ({given})" if given not in ('""', "()", "false", "[]", "") and len(given) < 24 else "")

    def called(self, n):
        """`n` as it is called with what it needs, and on a second line what it may be given."""
        need, may = ([self.arg(p) for p in n.params if p.needed == x and p.name not in ("self", "parent")] for x in (True, False))
        name = f"{n.pkg}::{n.name}(" if not n.method else n.name.replace("View::", "v.") + "(" if n.name.startswith("View::") else f".{n.name.split('::')[-1]}("
        call = name + ", ".join(["v"] * any(p.name == "parent" for p in n.params) + need) + ")" + f" -> {n.gives}" * (n.gives not in ("View", "Unit"))
        return [call] + ["  may: " + ", ".join(may)] * bool(may)

    def takes(self, n):
        """The types that a caller of `n` has to make or to choose from: what it needs, what its lists hold, enums too long for its line."""
        for p in n.params:
            for t in re.findall(r"\b[A-Z]\w+", p.type):
                e = self.type(t)
                if e and t not in AT_HAND and (len("|".join(e.lines)) > LONG if e.kind == "enum" else p.needed or "Array[" in p.type):
                    yield t

    def made(self, t, told):
        """How the type `t` is made and what it does; then the same of the types that this takes."""
        if t in told or len(told) > 12:
            return []
        told.add(t)
        n = self.type(t)
        if n.kind == "enum":
            return [f"{n.pkg}::{t}: " + clip(" ".join(n.lines), 500)]
        if n.kind == "let":
            return [f"{n.pkg}::{t}{n.value}", "  near it: " + ", ".join(self.near(t))]
        own = [m for k in self.at if k.startswith(t + "::") and not k.endswith("::to_string") for m in self.find(k)]
        if not own:  # (some are given by a function: `toolbar_button(...)` gives a ToolbarItem)
            first = re.match("[A-Z][a-z]*", t)[0].lower()
            own = [m for k in self.at if k.split("_")[0] == first for m in self.find(k) if m.gives == t and t not in [p.type for p in m.params]]
        if not own:
            return [f"{n.pkg}::{t}::{{ {', '.join(n.lines)} }}".replace("pub ", "")]
        full = [m for m in own if not m.method][:6 * min(max(ROOM, 1), 4)] + [m for m in own if m.method and len(own) <= 12 * min(max(ROOM, 1), 4)]
        rest = " ".join("." * m.method + m.name.split("::")[-1] for m in own if m not in full)
        out = [f"{t}:"] + ["  " + line for m in full for line in self.called(m) + ["  " + clip(m.doc, 500)] * (m.name == t + "::new" and m.doc != "")] + ["  " + clip(rest, 1500)] * bool(rest)
        return out + [line for m in full for t in self.takes(m) for line in self.made(t, told)]


@lru_cache
def library(of=None):
    """The names of a half (the app's, where none is said), or `invar`'s."""
    return Library(INVAR if of == "invar" else [PACKAGES[h] + p for h in halves(of) for p in ("_ui", "_tokens")])


@lru_cache
def rows(pkg):
    """The rows of `components.md`: names, what they are for, what not; or what one has, and what to take for it."""
    page = os.path.join(DIRS[pkg], "guide", "components.md")
    found = re.findall(r"^\| *([^-\s].*?) *\| *(.*?) *\|(?: *(.*?) *\|)?$(?!\n\|-)", read(page), re.M) if os.path.exists(page) else []
    return [[c.replace("`", "").replace("**", "") for c in row] for row in found]


@lru_cache
def chapters(half):
    """The headings of the guide: each with the words under it, and its topic."""
    folders = (os.path.join(GUIDE, "guide"), os.path.join(DIRS[PACKAGES[half] + "_ui"], "guide"))
    pages = [(f[:-3], read(os.path.join(d, f))) for d in folders if os.path.isdir(d) for f in sorted(os.listdir(d)) if f.endswith(".md")]
    return [(head, words[:600], topic) for topic, s in pages if topic != "components" for head, words in re.findall(r"^##? (.*)\n+((?:(?!## ).*\n?)*)", s, re.M)]


def tokens(s):
    return [w.lower() for w in re.findall(r"[A-Z]+(?![a-z])|[A-Z]?[a-z0-9]+", s)]


@lru_cache(None)
def stem(w):
    """A word without its ending, so that "tagging", "tagged" and "tags" are a "tag". Never a part of a word: a countdown is no country."""
    w = w.replace("our", "or")
    if len(w) > 3 and not w.endswith(("ss", "us", "is", "news")):
        w = re.sub("(?<=[sxzh])es$|s$", "", w)
    if m := re.match("(.*[aeiouy].*[^e])(?:ing|ed)$", w):
        w = m[1] + "e" * bool(re.fullmatch("[^aeiou][aeiouy][^aeiouwxy]", m[1]))  # (saved: save; edited: edit)
    w = re.sub("(ie|y)$", "i", w)
    return re.sub(r"([^aeiou])\1$", r"\1", w[:-1] if w[-1] == "e" and len(w) > 4 else w)


@lru_cache(None)
def stems(s):
    return frozenset(map(stem, tokens(s)))


@lru_cache(None)
def known():
    """Every word that the lists of components, or `ELSEWHERE`, are written with."""
    return frozenset(stems(" ".join([*ELSEWHERE, *(c for h in halves() for row in rows(PACKAGES[h] + "_ui") for c in row[:2])])))


@lru_cache(None)
def sense(s):
    """Its words but for the little ones. "drop down" is a dropdown and a "datepicker" a date picker, where the other is how it is written here."""
    out, words = [], [w for w in tokens(s) if len(w) > 1]  # (as one writes it, a word may be cut in two)
    while words:
        w = words.pop(0)
        cut = next((k for k in range(3, len(w) - 2) if {stem(w[:k]), stem(w[k:])} <= known()), 0) if stem(w) not in known() else 0
        joined = words and stem(w + words[0]) in known()
        out += [w + words.pop(0)] if joined else [w[:cut], w[cut:]] if cut else [w]
    return frozenset({stem(w) for w in out if w not in LITTLE} or map(stem, out))


def telling(words):
    """Of what `sense` gives those that say something by themselves, where there are any."""
    return words - stems(IDLE) or words


def best(asked, said, read=stems):
    """The rows of `said` that fit `asked`, best first: a word that few have counts for more, and one in the first cell twice."""
    held = [(read(r[0]), read(r[1]), r) for r in said]
    rare = rarity(read(asked), [a | b for a, b, _ in held])
    score = lambda x: sum(rare[w] * (2 * (w in x[0]) + (w in x[1])) for w in rare)
    return [x[2] for x in sorted(held, key=score, reverse=True) if score(x)]


def rarity(words, texts):
    return {w: 1 / max(1, sum(w in t for t in texts)) for w in words}


def fits(asked, half):
    """What `look --for` says: the components that fit `asked`, by their names, by what others call them, and last by what the guide says of them.
    That there is none, only where what was asked is, as a whole, the name of what this half has nothing for."""
    every = sense(asked)
    words = telling(every)
    if not words:
        return []
    said = [(re.findall(r"\b[A-Z]\w+", r[0]), sense(r[0] + " " + r[1]), r) for r in rows(PACKAGES[half] + "_ui")]
    rare = rarity(words, [text for _, text, _ in said])
    # (the thing that is meant is said last, "a collapsible sidebar", but for what is said of it: "a link in a text". It counts most)
    for w in sense(" ".join(tokens(re.split(r"\b(?:in|of|on|to|for|with|at|from|by)\b", asked)[0])[-1:])) & words:
        rare[w] = 1.5 * max(rare.values())
    part = lambda s: sum(rare[w] for w in s & words) / sum(rare.values())  # (how much of what was asked `s` names)
    held = lambda s: part(s) if s <= every else 0
    written = ["".join(w.split()).lower() for w in (asked, " ".join(w for w in asked.split() if not sense(w) <= stems(IDLE)))]
    # (a name out of code is met whole or not at all; one that is a plain word too, as `map`, gives way to what people mean by it)
    others_say = lambda n: held(sense(n)) if n[0] != "`" else (0.95 + 0.05 * (n != n.lower())) * (n[1:-1].lower() in written)
    alike = lambda s: held(s) - 0.03 if s <= words else part(s) * len(s & words) / len(s) / 3
    named, ways = {n: alike(telling(sense(n))) for names, _, _ in said for n in names}, []
    for others, here in ELSEWHERE.items():
        parts, way = told(here, half)
        much, name = max((others_say(n), n.strip("`")) for n in others.split(", "))
        for at, n in enumerate(parts):
            named[n] = max(named.get(n, 0), much - at / 12)
        ways += [(much, name, way)] * (much > 0 and not parts)
    found = []
    for names, text, (n, good, *bad) in said:
        much = max([0, *(named.get(n, 0) for n in names)]) + part(text) / 5
        found.append((much, f"{n}: {good}" + f"  Not for: {bad[0]}" * bool(bad and bad[0])))
    ways.sort(key=lambda x: -x[0])
    whole, near = bool(ways) and ways[0][0] > 0.94 and max(named.values()) < 0.9, max(found + ways)[0] < 0.4
    found = sorted(found, key=lambda x: -x[0])[:8] + [(much, f"{name}: {way}.") for much, name, way in ways[whole:]]
    lines = [f"There is no component for that: {ways[0][2]}."] if whole else ["Nothing here is called just that. The nearest, by what is said of them:"] * near
    lines += [line for much, line in sorted(found, key=lambda x: -x[0]) if much > max(max(found)[0] / 3, 0.3 * whole)]
    told_of = [(head, topic) for head, text, topic in best(asked, chapters(half), lambda s: telling(sense(s))) if part(sense(f"{topic} {head} {text}")) > 0.6]
    return (lines if len(lines) > near else []) + [f"`guide {topic}`: {head}" for head, topic in told_of[:3]]


@lru_cache
def code(half):
    """Code that a gate compiles: the starter's pages, then what stands in the guide."""
    at = DIRS[PACKAGES[half] + "_ui"]
    pages = [f for f in sorted(glob.glob(os.path.join(glob.escape(at), "start", "src", "*.pion"))) if not f.endswith("_test.pion")]
    guide = [f for d in (GUIDE, os.path.join(GUIDE, "guide"), os.path.join(at, "guide")) for f in sorted(glob.glob(os.path.join(glob.escape(d), "*.md")))]
    return "\n".join([read(f) for f in pages] + [b for f in guide for b in re.findall(r"^```pion\n(.*?)^```", read(f), re.M | re.S)])


@lru_cache
def tests(pkg):
    """The library's own tests of a package, which a gate runs."""
    return "\n".join(read(f) for f in sorted(glob.glob(os.path.join(glob.escape(DIRS[pkg]), "src", "*_test.pion"))))


def example(n, half):
    """The shortest real call of `n`, from the guide or else from its tests; of a method, of the calls whose arguments are its own."""
    if n.method:
        return shortest(n, rf"[\w.]+\.{n.name.split('::')[-1]}\(", code(half))
    call = shortest(n, rf"\b{n.pkg}::{n.name}\(", code(half)) or shortest(n, rf"(?<![\w.:]){n.name}\((?!\w+ :)", tests(n.pkg))
    return call and f"{n.pkg}::" * (not call.startswith(n.pkg)) + call


def lines_with(said, text):
    """Where the lines of `text` that hold `said` begin and end. (A text of megabytes is gone through for a plain word in no time, for a pattern not.)"""
    at = text.find(said)
    while at >= 0:
        end = text.find("\n", at) % (len(text) + 1)
        yield text.rfind("\n", 0, at) + 1, end
        at = text.find(said, end)


def shortest(n, called, text):
    named, placed, best = {p.name: p for p in n.params if p.mark}, [p for p in n.params if not p.mark and p.name != "self"], ""
    look_for = re.compile(called)
    for m in (m for at in lines_with(n.name.split("::")[-1] + "(", text) for m in look_for.finditer(text, *at)):
        args, end = inside(text, m.end() - 1)
        by = {x[1] for x in (re.match(r"(\w+)\??=(?!=)", a) for a in args) if x}
        fits = len(args) - len(by) == len(placed) and by <= set(named) and all(p.name in by for p in named.values() if p.needed)
        # (what a test calls of its own says nothing to others)
        fits = fits and not (n.pkg not in called and re.search(r"(?<![\w.:])(?!fn\()[a-z_]\w*\(", text[m.end(): end]))
        # (another type's method of that name: where this one is given a closure, that has none)
        fits = fits and not any("->" in p.type and " or " not in p.type and re.match(r"\w+$|[\"\d]", a) for p, a in zip(placed, args) if n.method)
        if fits and (not best or end - m.start() < len(best)):
            line = text[text.rfind("\n", 0, m.start()) + 1: m.start()]
            best = re.sub(r"\n {0,%d}" % (len(line) - len(line.lstrip())), "\n    ", text[m.start(): end + 1])
    lines = best.split("\n")
    return "\n".join(lines[:16] + ["    ..."] * (len(lines) > 16))


def sample(t):
    """Something of the type `t`, for a call that is made up."""
    if f := re.match(r"\((.*)\) -> (.*)$", t):
        return f"fn({', '.join(n for n, _ in zip('vab' if f[1].startswith('View') else 'abc', inside('(' + f[1] + ')')[0]))}) {{{f' {sample(f[2])} '.rstrip()} }}"
    return {"String": '"Name"', "Double": "1.0", "Int": "1", "Bool": "true", "Unit": "", "invar_icons::Icon": "invar_icons::plus()"}.get(t, "...")


def show(name, half=None, told=None, brief=False):
    """All there is to say of `name`: its call, what it is for, a real call, and how what it takes is made. `brief`: its call."""
    out, told = [], set() if told is None else told
    libs = library(half), library("invar")
    lib, found = next(((x, got) for get in (Library.find, Library.at_hand, Library.methods) for x in libs if (got := get(x, name))), (libs[1], []))
    if not found:
        for t, uses in (x for x in libs for x in x.valued(name)):
            out += [f"{name} is a value of {t.pkg}::{t.name}" + (", as in " + ", ".join(uses)) * bool(uses)]
    for n in found:
        if n.kind != "fn":
            made, holds = lib.made(n.name, told), ", ".join(x[4:] for x in n.lines if x.startswith("pub "))
            holds = ["  holds: " + clip(holds, 1500)] * ("::{" not in "".join(made[:1]) and holds != "")
            out += [f"{n.name}: {clip(n.doc, 300)}"] * bool(n.doc) + holds + made + [f"  {v}: {words}" for v, words in n.notes] * (ROOM > 4)
            uses = lib.taken(n.name) if n.kind == "enum" else []
            out += ["  taken by: " + ", ".join(uses)] * bool(uses)
        elif brief:
            out += lib.called(n)
        else:
            of = next((h for h, p in PACKAGES.items() if n.pkg.startswith(p + "_")), halves(half)[0])
            _, good, bad = next((r for r in rows(n.pkg) if n.name in re.findall(r"\w+", r[0])), ("", "", ""))
            meant = [f"  for: {clip(good, 260)}" + f"  Not for: {clip(bad, 200)}" * bool(bad)] * bool(good)
            whose = n.name.partition("::")[0] if n.method and not n.name.startswith("View::") else ""
            out += [f"of a {whose}:"] * bool(whose) + lib.called(n) + meant + ["  " + clip(n.doc, 320)] * bool(n.doc)
            made_up = ", ".join("v" if p.name == "parent" else p.name + "=" * bool(p.mark) + sample(p.type) * bool(p.mark) for p in n.params if p.needed)
            real = example(n, of) or f"{n.pkg}::{n.name}({made_up})" * (not n.method)
            out += ["  e.g. " + real] * bool(real)
            out += [line for t in lib.takes(n) for line in lib.made(t, told)]
    return "\n".join(out)


def told(here, half):
    """The right side of a line of `ELSEWHERE`: the components of it that `half` has, and the way it is done without one."""
    parts, _, way = here.partition("|")
    return [n for n in re.findall(r"\w+", parts) if n in library(half).at], way.strip()


def called(name, half, of=""):
    """What it is here that others call `name`: a name out of code as it is written, else words that say the same."""
    there = [(w, here) for words, here in ELSEWHERE.items() for w in words.split(", ")]
    here = next((here for n in (f"`{of}::{name}`", f"`{name}`") for w, here in there if w.lower() == n.lower()), "")
    here = here or next((here for w, here in there if w[0] != "`" and sense(w) == sense(name)), "")
    parts, way = told(here, half)
    return [] if name in parts else parts or [way] * bool(way)


@lru_cache
def icons():
    """The icons of the set: the name of each, what else it is looked for by, and its call."""
    at = os.path.join(DIRS["invar_icons"], "src")
    s = read(os.path.join(at, "list.pion"))
    pattern = r'^pub fn (\w+\(\)) -> Icon \{ icon_(?:drawn|solid)\([^"]*"([a-z0-9-]+)"'
    call = {name: fn for fn, name in re.findall(pattern, read(os.path.join(at, "data.pion")), re.M)}
    names, words = (re.findall(r'"((?:[^"\\]|\\.)*)"', s.split("pub fn " + f)[1].split("\n}")[0]) for f in ("invar_names", "invar_words"))
    return [(n, w, "invar_icons::" + call[n]) for n, w in zip(names, words)]


def drawn(word, most):
    """How the icons are called that `word` may mean, the likeliest first: the one of that name, then by its words (`trash-2` is a trash)."""
    word = "close" if word == "x" else word  # (as most sets call it)
    own = [r for r in icons() if r[0] == word.replace("_", "-")]
    return list(dict.fromkeys(call for *_, call in own + best(re.sub(r"[-_ ]?\d+$", "", word), icons())))[:most]


def instead(name, of="", half=None):
    """For a name that is not there: what it is here, where others call it so; else the names near it (of the type `of`)."""
    *_, over, name = "", *name.replace(".", "::").split("::")
    if over == "invar_icons":
        return "near it: " * bool(near := drawn(name, 5)) + ", ".join(near)
    of, half = of or over * over[:1].isupper(), half or halves()[0]
    here = called(name, half, of) if of != "Option" or name == "unwrap" else []
    # (what an array does elsewhere by a method, `collections` does by a function: `arr_fold`, `opt_map`)
    by = ("", "collections") if of in ("Array", "Option") else (of, over if over in DIRS else "")
    near = library(half).near(name, *by) or library("invar").near(name, *by)
    return "here it is: " + ", ".join(here) if here else f"near it{by[1] and ' in ' + by[1]}: " + ", ".join(near) if near else ""


def look(a):
    hs = halves(a.half)
    if a.icon:
        for w in a.icon:
            print(f"{w}: " + (" ".join(drawn(w, 12)) or "no icon of that name or meaning: try another word"))
    elif a.words:
        out = list(dict.fromkeys(line for h in hs for line in fits(" ".join(a.words), h)))
        print("\n".join(out) or "nothing by those words: `guide components` has them all")
    if a.names or not (a.icon or a.words):
        print("\n" * bool(a.icon or a.words), end="")
        globals().update(ROOM=99 if len(a.names) == 1 else 4 if len(a.names) == 2 else 1)
        pictures = {call: f"{call}: the icon `{n}`" for n, _, call in icons()} if "invar_icons::" in " ".join(a.names) else {}
        tell = lambda n, told: show(n, a.half, told) or pictures.get(n.removesuffix("()") + "()") or f"{n}: there is none; " + (instead(n, "", a.half) or "`guide components` has them all")
        # (as many as are asked for are told of. Where there is no room for all: of each the first sentences; then of the longest its call alone)
        for room in dict.fromkeys((ROOM, min(ROOM, 0.6))):
            globals().update(ROOM=room)
            seen = set()
            out = [tell(n, seen) for n in a.names]
            if len("\n\n".join(out)) <= MOST - 600:
                break
        short = []
        while len("\n\n".join(out)) > MOST - 600 and len(short) < len(out) - 1:
            k = max((k for k in range(len(out)) if a.names[k] not in short), key=lambda k: len(out[k]))
            short.append(a.names[k])
            out[k] = min(show(a.names[k], a.half, brief=True) or out[k], out[k], key=len)
        # (a name may be there and be something else than what one knows by it: `today` is a day of the calendar's)
        also = [called(n, hs[0]) if f"`{n}`" in ", ".join(ELSEWHERE).split(", ") else [] for n in a.names]
        out = [f"{n}: what others call so is here: {', '.join(y)}\n" * (y != [] and ": there is none; " not in x) + x for n, x, y in zip(a.names, out, also)]
        text = "\n\n".join(out) or "look: name some, as in `look Button Dialog`. `guide components` says which there are, and what for"
        text += f"\n\n(of {', '.join(short)} the call alone: by itself, `look {''.join(short[:1])}` says the rest)" * bool(short)
        print(text if len(text) <= MOST else text[: text.rfind("\n", 0, MOST - 80)] + "\n(cut here: ask for fewer names at a time)")
