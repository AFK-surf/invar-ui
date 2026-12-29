#!/usr/bin/env python3
"""Upgrade helper: puts an app's words and lists in functions, and icon names in `invar_icons` values, where the
compiler asks for one (`docs/upgrade.md`).

Raise the pins first. Then this checks the app (`$PIONC`, or `pionc`), reads the errors, and:
- where one says `() -> X` was wanted and an `X` given, puts the argument, field or part of a pair as it stands in
  `fn() { ... }`;
- where one says `invar_icons::Icon` (or `Option[invar_icons::Icon]` / `Array[...]`) was wanted and a string literal
  given, replaces a known icon name with `invar_icons::<name>()` (or removes an empty `""` optional argument / turns it
  into `None`), adds `import "invar_icons"` to the file, and ensures `invar_icons` is in `pion.toml`;
- where one says a name is unknown that took another (`RENAMED`), writes that;
- dynamic or computed icon strings are never guessed and stay in the remaining errors for you to update by hand;
and repeats, for an error hides others behind it, until none it knows is left. It guesses nothing: the places and the types are the compiler's own. What is left is printed for you to do by hand. Only
files under APP are written.

  --out NAMES   arguments to take out where the compiler does not know them any more (`cancel_label,close_label`). What
                they said goes with them: say the language at the root first
  --dry         write nothing, say what the first round would do

usage: python3 scripts/upgrade.py APP [--out NAMES] [--dry] [-- ARGS FOR `pionc check`]
"""
import argparse
import collections
import json
import os
import re
import subprocess
import sys

BLANK = " \n\t"
# A name of `mobile_ui` that is gone, and the one that does the same by the same arguments. `Type::name`: a function of a
# type; `Type.name`: a method.
RENAMED = {
    "PushRow": "NavRow",
    "GroupHeader": "SectionHeader",
    "StackedMenu": "ContextMenu",
    "StackedMenuHost": "MenuHost",
    "StackedMenuItem": "MenuItem",
    "StackedMenuItem::leaf": "MenuItem::new",
    "StackedMenuItem::branch": "MenuItem::new",
    "MenuHost.open": "show",
}
GONE = re.compile(r"[^`]*`mobile_ui::([\w:]+)`")
GONE_METHOD = re.compile(r"unknown method `(\w+)` on type `mobile_ui::(\w+)`")
CALLED = re.compile(r"(?:call to|method|variant) `(?:\w+::)*(\w+)`")
UNKNOWN = re.compile(r"unknown named argument `(\w+)`")
NAMED = re.compile(r"(\w+)([~?]?)\s*=\s*(?!=)")
FIELD = re.compile(r"(\w+)()\s*:\s*(?!:)")
ARM = "`match` arm type mismatch"
MAYBE = re.compile(r"(\w+::)?Some\s*\(")
PLAIN_STR = re.compile(r'"([^"\\]*)"')
IMPORT_LINE = re.compile(r'^import\s+"([^"]+)"\s*$')
NOT_CALLS = {"if", "match", "while", "for", "fn"}
MOST_ROUNDS = 30
ICON_TYPES = {"invar_icons::Icon", "Icon"}
UI_DEP_NAMES = ("desktop_ui", "mobile_ui", "desktop_tokens", "mobile_tokens")


def load_icon_fns():
    """Read the generated functions, including the ones for solid drawings."""
    data = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "packages", "invar_icons", "src", "data.pion")
    if not os.path.isfile(data):
        return {}
    pat = re.compile(r'^pub fn (\w+)\(\) -> Icon \{ icon_(?:drawn|solid)\([^"]*"([a-z0-9-]+)"')
    with open(data, encoding="utf-8") as f:
        return {m[2]: m[1] for line in f if (m := pat.match(line))}


ICON_FNS = load_icon_fns()


class Source:
    """A file's text, and of each character: the bracket that holds it, and whether it is in a string or a comment."""

    def __init__(self, text):
        n = len(text)
        self.text, self.held, self.quiet, self.close = text, [-1] * (n + 1), bytearray(n + 1), {}
        self.lines = [0]
        for line in text.split("\n"):
            self.lines.append(self.lines[-1] + len(line) + 1)
        open_, i = [], 0
        while i < n:
            end = self.quiet_end(i)
            if end:
                for k in range(i, end):
                    self.quiet[k], self.held[k] = 1, open_[-1] if open_ else -1
                i = end
                continue
            self.held[i] = open_[-1] if open_ else -1
            if text[i] in "([{":
                open_.append(i)
            elif text[i] in ")]}" and open_:
                self.close[open_[-1]] = i
                self.held[i] = open_.pop()
            i += 1

    def quiet_end(self, i):
        """Where the string, the character or the comment that starts at `i` ends; none starts there: 0."""
        s, n = self.text, len(self.text)
        if s.startswith("//", i) or s.startswith("#|", i):
            end = s.find("\n", i)
            return end if end >= 0 else n
        if s[i] == "'":
            m = re.compile(r"'(\\u\{[^}]*\}|\\.|[^\\'])'").match(s, i)
            return m.end() if m else 0
        if s[i] != '"':
            return 0
        j, deep = i + 1, 0
        while j < n:
            if s.startswith("\\{", j):
                deep, j = deep + 1, j + 2
            elif s[j] == "\\":
                j += 2
            elif deep and s[j] == '"':
                j = self.quiet_end(j)
            elif deep and s[j] in "{}":
                deep, j = deep + (1 if s[j] == "{" else -1), j + 1
            elif s[j] == '"':
                return j + 1
            else:
                j += 1
        return n

    def place(self, line, col):
        """The character an error's line and column (counted in bytes) say."""
        start = self.lines[line - 1]
        raw = self.text[start : self.lines[line] - 1].encode()[: col - 1]
        return start + len(raw.decode(errors="ignore"))

    def part(self, pos, called):
        """The part (from, to) round `pos` of what `called` names: a call's argument, or `{}`, a struct's field."""
        at, child = self.held[pos], pos
        while at >= 0:
            word = re.search(r"(\w+)[~?]?\s*$", self.text[:at])
            word = word.group(1) if word else ""
            if called == "{}":
                found = self.text[at] == "{"
            else:
                found = self.text[at] == "(" and (word == called if called else word and word not in NOT_CALLS)
            if found:
                a = b = child
                while a > at + 1 and not self.comma(a - 1, at):
                    a -= 1
                while b < self.close.get(at, len(self.text)) and not self.comma(b, at):
                    b += 1
                return self.trimmed(a, b)
            child, at = at, self.held[at]
        return None

    def arms(self, at):
        """The arrow of each arm of the `match` whose bracket is `at`."""
        end = self.close.get(at, at)
        return [k for k in range(at, end) if self.text.startswith("=>", k) and self.held[k] == at and not self.quiet[k]]

    def arm(self, pos):
        """The bracket of the `match` whose arm begins at `pos`, and which arm that is."""
        return self.held[pos], sum(k < pos for k in self.arms(self.held[pos]))

    def comma(self, i, at):
        return self.text[i] == "," and self.held[i] == at and not self.quiet[i]

    def trimmed(self, a, b):
        while a < b and self.text[a] in BLANK:
            a += 1
        while b > a and self.text[b - 1] in BLANK:
            b -= 1
        return a, b

    def expr_at(self, pos):
        """The string literal `(a, b)` starting at `pos`, or `None` if `pos` is not on a string literal."""
        if 0 <= pos < len(self.text) and self.text[pos] == '"':
            end = self.quiet_end(pos)
            if end > pos:
                return pos, end
        return None


def bare(expected, found):
    """Both without their `Option`: an argument that may be left out is said so on both sides. One side's alone stays."""
    if expected.startswith("Option[") and found.startswith("Option["):
        return expected[7:-1], found[7:-1], True
    return expected, found, False


def is_icon_type(t):
    return t in ICON_TYPES


def is_opt_icon_type(t):
    return t.startswith("Option[") and t.endswith("]") and is_icon_type(t[7:-1])


def wants(expected, found):
    """Whether `expected` is a function that gives what was `found`."""
    return expected == "() -> " + found or (expected.startswith("() -> Array[") and found == "Array[<error>]")


def types_of(pair):
    """`(A, (B, C))` as `[A, (B, C)]`."""
    out, deep, last = [], 0, 1
    for i in range(1, len(pair)):
        deep += (pair[i] in "([") - (pair[i] in ")]")
        if (pair[i] == "," and deep == 0) or i == len(pair) - 1:
            out.append(pair[last:i].strip())
            last = i + 1
    return out


def wrapped(text, named):
    """`text`, an argument or a field, with what it gives in a function; `None` where that wants an eye."""
    if re.fullmatch(r"\w+~", text):
        return f"{text[:-1]}=fn() {{ {text[:-1]} }}"
    m = named.match(text)
    if re.fullmatch(r"\w+\?", text) or (m and m.group(2) == "?"):
        return None
    if named is FIELD and not m:
        return f"{text}: fn() {{ {text} }}" if re.fullmatch(r"\w+", text) else None
    head = m.end() if m else 0
    return f"{text[:head]}fn() {{ {text[head:]} }}"


def whole_match(src, part, wrong):
    """Whether `part` is a `match` with an error in every arm (`wrong`: each arm said to be wrong). One arm a function already:
    the others want it each, by hand."""
    text = src.text[part[0] : part[1]]
    m = NAMED.match(text)
    if not re.compile(r"match\b").match(text, m.end() if m else 0):
        return False
    at = next((k for k, end in src.close.items() if end == part[1] - 1), None)
    return at is not None and {i for held, i in wrong if held == at} == set(range(len(src.arms(at)))) != set()


def remove_part(src, part):
    """Remove `part` (a call argument) together with one adjacent comma."""
    a, b = part
    after = re.compile(r"\s*,\s*").match(src.text, b)
    if after:
        return [(a, after.end(), "")]
    before = re.compile(r"\s*,?\s*$").search(src.text[:a])
    return [(before.start(), b, "")]


def icon_call(name):
    """`invar_icons::<fn>()` for a known icon name, or `None` if unknown."""
    fn = ICON_FNS.get(name)
    return f"invar_icons::{fn}()" if fn else None


def plain_string(text):
    """The inner text of a plain double-quoted string literal (no escapes or interpolation), or `None`."""
    m = PLAIN_STR.fullmatch(text)
    return m.group(1) if m else None


def literal_span(src, pos, part, field):
    """Locate a plain string literal `(a, b, value, wrapped_in_some)` at `pos` or as the value of `part`."""
    lit = src.expr_at(pos)
    if lit:
        val = plain_string(src.text[lit[0] : lit[1]])
        if val is not None:
            return lit[0], lit[1], val, False
    # Handle `Some("...")` at `pos`
    m_some = MAYBE.match(src.text, pos)
    if m_some:
        open_p = m_some.end() - 1
        close_p = src.close.get(open_p)
        if close_p is not None:
            ia, ib = src.trimmed(open_p + 1, close_p)
            val = plain_string(src.text[ia:ib])
            if val is not None:
                return pos, close_p + 1, val, True
    if part:
        text = src.text[part[0] : part[1]]
        m = (FIELD if field else NAMED).match(text)
        head = m.end() if m else 0
        va, vb = src.trimmed(part[0] + head, part[1])
        val = plain_string(src.text[va:vb])
        if val is not None:
            return va, vb, val, False
        m_some = MAYBE.match(src.text, va)
        if m_some and src.close.get(m_some.end() - 1) == vb - 1:
            ia, ib = src.trimmed(m_some.end(), vb - 1)
            val = plain_string(src.text[ia:ib])
            if val is not None:
                return va, vb, val, True
    return None


def icon_edits_array(src, pos, part, field, want_opt):
    """Rewrite plain string literals inside an `[...]` array literal expecting `Array[Icon]` or `Array[Option[Icon]]`."""
    at = pos
    if at < len(src.text) and src.text[at] != "[" and part:
        text = src.text[part[0] : part[1]]
        m = (FIELD if field else NAMED).match(text)
        va, vb = src.trimmed(part[0] + (m.end() if m else 0), part[1])
        if va < len(src.text) and src.text[va] == "[":
            at = va
    if at >= len(src.text) or src.text[at] != "[":
        return []
    end = src.close.get(at)
    if end is None:
        return []
    cuts = [at] + [k for k in range(at + 1, end) if src.comma(k, at)] + [end]
    out = []
    for i in range(len(cuts) - 1):
        a, b = src.trimmed(cuts[i] + 1, cuts[i + 1])
        if a >= b:
            continue
        val = plain_string(src.text[a:b])
        if val is None:
            continue
        if val == "":
            if want_opt:
                out.append((a, b, "None"))
        else:
            call = icon_call(val)
            if call:
                out.append((a, b, f"Some({call})" if want_opt else call))
    return out


def icon_expr_edits(src, a, b, want_opt):
    """Rewrite plain known icon string literals in expression `(a, b)` (literal, `Some(...)`, `{ ... }`, or `if`/`else`)."""
    a, b = src.trimmed(a, b)
    if a >= b:
        return []
    text = src.text[a:b]
    val = plain_string(text)
    if val is not None:
        if val == "":
            return [(a, b, "None")] if want_opt else []
        call = icon_call(val)
        if call:
            return [(a, b, f"Some({call})" if want_opt else call)]
        return []
    m_some = MAYBE.match(src.text, a)
    if m_some and src.close.get(m_some.end() - 1) == b - 1:
        ia, ib = src.trimmed(m_some.end(), b - 1)
        val = plain_string(src.text[ia:ib])
        if val is not None:
            if val == "" and want_opt:
                return [(a, b, "None")]
            call = icon_call(val)
            if call:
                return [(a, b, f"Some({call})")]
        return []
    if src.text[a] == "{" and src.close.get(a) == b - 1:
        return icon_expr_edits(src, a + 1, b - 1, want_opt)
    if re.match(r"if\b", text):
        depth = src.held[a]
        then_open = next((k for k in range(a + 2, b) if src.text[k] == "{" and src.held[k] == depth and not src.quiet[k]), None)
        if then_open is None:
            return []
        then_end = src.close.get(then_open)
        if then_end is None or then_end >= b:
            return []
        out = icon_expr_edits(src, then_open, then_end + 1, want_opt)
        rest = re.match(r"\s*else\b\s*", src.text[then_end + 1 : b])
        if rest:
            ea = then_end + 1 + rest.end()
            out.extend(icon_expr_edits(src, ea, b, want_opt))
        return out
    if re.match(r"match\b", text):
        depth = src.held[a]
        brace = next((k for k in range(a + 5, b) if src.text[k] == "{" and src.held[k] == depth and not src.quiet[k]), None)
        if brace is None:
            return []
        brace_end = src.close.get(brace)
        if brace_end is None or brace_end >= b:
            return []
        out = []
        i = brace + 1
        while i < brace_end:
            if not src.quiet[i] and src.held[i] == brace and src.text.startswith("=>", i):
                ba = i + 2
                j = ba
                while j < brace_end:
                    if not src.quiet[j] and src.held[j] == brace and src.text[j] in ";\n":
                        break
                    j += 1
                out.extend(icon_expr_edits(src, ba, j, want_opt))
                i = j + 1
                continue
            i += 1
        return out
    return []


def icon_match_arm_edits(src, pos, want_opt):
    """Rewrite only the body after `=>` of the `match` arm starting at `pos` (never the pattern before `=>`)."""
    depth = src.held[pos]
    limit = src.close.get(depth, len(src.text)) if depth >= 0 else len(src.text)
    arrow = None
    i = pos
    while i < limit:
        if not src.quiet[i] and src.held[i] == depth:
            if src.text.startswith("=>", i):
                arrow = i
                break
            if src.text[i] in ";\n":
                return []
        i += 1
    if arrow is None:
        return []
    ba = arrow + 2
    j = ba
    while j < limit:
        if not src.quiet[j] and src.held[j] == depth and src.text[j] in ";\n":
            break
        j += 1
    return icon_expr_edits(src, ba, j, want_opt)


def icon_closure_edits(src, pos, part, field, want_opt):
    """Rewrite plain icon literals inside a `fn(...) { ... }` closure expecting `() -> Icon` or `() -> Option[Icon]`."""
    spans = []
    if part:
        ptext = src.text[part[0] : part[1]]
        m = (FIELD if field else NAMED).match(ptext)
        va, vb = src.trimmed(part[0] + (m.end() if m else 0), part[1])
        spans.append((va, vb))
    fn_re = re.compile(r"fn\s*\([^)]*\)\s*(?:->\s*[^{]+)?\{")
    for va, vb in spans:
        m = fn_re.match(src.text, va)
        if m and src.close.get(m.end() - 1) == vb - 1:
            return icon_expr_edits(src, m.end() - 1, vb, want_opt)
    m = fn_re.match(src.text, pos)
    if m:
        end = src.close.get(m.end() - 1)
        if end is not None:
            return icon_expr_edits(src, m.end() - 1, end + 1, want_opt)
    return []


def icon_edits(src, pos, message, expected, found, maybe, called, field):
    """Rewrite string literals to `invar_icons::*()` (or `None` / removed optional arg for `""`) where an `Icon` is expected."""
    if not ICON_FNS:
        return []
    part = src.part(pos, "{}" if field else called)

    # Case 1: Array[Icon] or Array[Option[Icon]] given Array[String]
    if found == "Array[String]" and expected in ("Array[invar_icons::Icon]", "Array[Icon]", "Array[Option[invar_icons::Icon]]", "Array[Option[Icon]]"):
        return icon_edits_array(src, pos, part, field, "Option[" in expected)

    # Case 2: () -> Icon / () -> Option[Icon] given String or () -> String
    if expected in ("() -> invar_icons::Icon", "() -> Icon", "() -> Option[invar_icons::Icon]", "() -> Option[Icon]"):
        want_opt_fn = "Option[" in expected
        if found == "String":
            hit = literal_span(src, pos, part, field)
            if hit and not hit[3]:
                a, b, val, _ = hit
                if val == "" and want_opt_fn:
                    return [(a, b, "fn() { None }")]
                call = icon_call(val)
                if call:
                    body = f"Some({call})" if want_opt_fn else call
                    return [(a, b, f"fn() {{ {body} }}")]
            return []
        if found in ("() -> String", "() -> Option[String]"):
            return icon_closure_edits(src, pos, part, field, want_opt_fn)

    # Case 3: Option[Icon] given Icon (e.g. a required `Option[Icon]` parameter or struct field after a prior rewrite)
    if is_opt_icon_type(expected) and is_icon_type(found) and not maybe:
        if part:
            text = src.text[part[0] : part[1]]
            m = (FIELD if field else NAMED).match(text)
            if m and m.group(2) == "?":
                return []
            head = m.end() if m else 0
            va, vb = src.trimmed(part[0] + head, part[1])
            expr = src.text[va:vb]
            if expr.startswith("invar_icons::") and expr.endswith("()"):
                return [(va, vb, f"Some({expr})")]
        return []

    # Case 4: Icon or Option[Icon] given String (or Option[Icon] given Option[String] via `bare`)
    want_opt = is_opt_icon_type(expected)
    if not (is_icon_type(expected) or want_opt) or found != "String":
        return []

    if message == ARM:
        return icon_match_arm_edits(src, pos, want_opt)

    hit = literal_span(src, pos, part, field)
    if not hit:
        # Handle `if ... { "a" } else { "b" }` passed directly as argument/field
        if part:
            ptext = src.text[part[0] : part[1]]
            m = (FIELD if field else NAMED).match(ptext)
            va, vb = src.trimmed(part[0] + (m.end() if m else 0), part[1])
            return icon_expr_edits(src, va, vb, want_opt and not (m and not field and m.group(2) != "?"))
        return []
    a, b, val, is_some = hit

    # Determine if this literal is the direct value of an optional named call argument (`icon="..."`)
    is_named_call_arg = False
    if part and not field and not is_some:
        ptext = src.text[part[0] : part[1]]
        m = NAMED.match(ptext)
        if m and m.group(2) != "?":
            va, vb = src.trimmed(part[0] + m.end(), part[1])
            if (va, vb) == (a, b):
                is_named_call_arg = True

    if val == "":
        if is_some:
            return [(a, b, "None")]
        if (maybe or want_opt) and is_named_call_arg and part:
            return remove_part(src, part)
        if maybe or want_opt:
            return [(a, b, "None")]
        return []

    call = icon_call(val)
    if not call:
        return []
    if is_some:
        return [(a, b, f"Some({call})")]
    if want_opt and not is_named_call_arg:
        return [(a, b, f"Some({call})")]
    return [(a, b, call)]


def edits_of(src, error, out, wrong, asked):
    """What puts `error` right: `[(from, to, new text)]`, empty where it is not known. `asked`: the arguments (of what, their
    name) found to be given an `Option` themselves, not left out."""
    pos, message = src.place(error["line"], error["col"]), error["message"]
    expected, found, maybe = bare(error.get("expected") or "", error.get("found") or "")
    called = CALLED.search(message)
    called = called.group(1) if called else None
    turned = renamed(src, pos, message)
    if turned:
        return turned
    gone = UNKNOWN.match(message)
    if gone and (called, gone.group(1)) == ("SectionHeader", "on_add"):
        return add_action(src, pos)
    if gone:
        return taken_out(src, pos, called, gone.group(1)) if gone.group(1) in out else []
    field = message.startswith("field `")
    ic = icon_edits(src, pos, message, expected, found, maybe, called, field)
    if ic:
        return ic
    if wants(expected, found):
        part = src.part(pos, "{}" if field else called)
        text = src.text[part[0] : part[1]] if part else ""
        # (an arm of a `match` names no call: the argument the `match` is the whole of, where every arm says so)
        if part and not field and not called and not (message == ARM and whole_match(src, part, wrong)):
            return []
        # (an `Option` of a function is what is wanted itself, unless it is an argument that may be left out, given by name)
        given = NAMED.match(text)
        if maybe and (field or not given or MAYBE.match(text, given.end()) or (called, given.group(1)) in asked):
            return []
        new = part and wrapped(text, FIELD if field else NAMED)
        return [(*part, new)] if new else []
    if found.startswith("() -> Option[") and expected == f"Option[() -> {found[len('() -> Option[') :]}":
        # (put in a function a round ago, as if it might be left out: it wants the `Option`, so it stands as it was)
        part = src.part(pos, called)
        put = part and re.compile(r"(\w+)=fn\(\) \{ (.*) \}", re.S).fullmatch(src.text, *part)
        if put:
            asked.add((called, put.group(1)))
            return [(*part, f"{put.group(1)}={put.group(2)}")]
    if expected.startswith("(") and found.startswith("(") and not field:
        if "() -> " in expected or any(t in expected for t in ICON_TYPES):
            return in_pair(src, src.part(pos, called), types_of(expected), types_of(found))
    return []


def renamed(src, pos, message):
    """The name `message` finds unknown near `pos`, where it took another (`RENAMED`), as that."""
    method = GONE_METHOD.match(message)
    if method:
        was, new = method.group(1), RENAMED.get(f"{method.group(2)}.{method.group(1)}")
        said = re.compile(rf"\.\s*(?P<name>{was})(?=\s*\()")
    else:
        name = GONE.match(message) if message.startswith("unknown ") else None
        # (a function of a type that took another name, where it has none of its own: the type's)
        was = name.group(1) if name else ""
        was = was if was in RENAMED else was.split("::")[0]
        new = RENAMED.get(was)
        said = re.compile(rf"\bmobile_ui::(?P<name>{was})\b")
    if not new:
        return []
    near = [m.span("name") for m in said.finditer(src.text) if not src.quiet[m.start()]]
    return [(*min(near, key=lambda at: min(abs(at[0] - pos), abs(at[1] - pos))), new)] if near else []


def add_action(src, pos):
    """The `on_add` of a header round `pos`, now one of the things its `action` may be."""
    part = src.part(pos, "SectionHeader")
    given = part and re.compile(r"on_add\s*=\s*(.*)", re.S).fullmatch(src.text, *part)
    return [(*part, f"action=mobile_ui::SectionAction::Add({given.group(1)})")] if given else []


def in_pair(src, part, expected, found):
    """The parts of a pair written out in the argument `part`, each put in a function or icon value where wanted."""
    if not part:
        return []
    m = NAMED.match(src.text[part[0] : part[1]])
    at = part[0] + (m.end() if m else 0)
    if src.text[at] != "(" or src.close.get(at) != part[1] - 1 or len(expected) != len(found):
        return []
    cuts = [at] + [k for k in range(at + 1, part[1]) if src.comma(k, at)] + [part[1] - 1]
    if len(cuts) != len(found) + 1:
        return []
    out = []
    for i, (e, f) in enumerate(zip(expected, found)):
        a, b = src.trimmed(cuts[i] + 1, cuts[i + 1])
        if wants(e, f):
            out.append((a, b, f"fn() {{ {src.text[a:b]} }}"))
        elif (is_icon_type(e) or is_opt_icon_type(e)) and f == "String":
            val = plain_string(src.text[a:b])
            if val is not None:
                if val == "" and is_opt_icon_type(e):
                    out.append((a, b, "None"))
                else:
                    call = icon_call(val)
                    if call:
                        out.append((a, b, f"Some({call})" if is_opt_icon_type(e) else call))
    return out


def taken_out(src, pos, called, name):
    """The argument `name` of the call round `pos`, out with one of its commas."""
    said = re.compile(rf"\b{name}\s*(=(?!=)|[~?])")
    near = [m.start() for m in said.finditer(src.text) if not src.quiet[m.start()]]
    for at in sorted(near, key=lambda k: abs(k - pos)):
        part = src.part(at, called)
        if part and part[0] == at and abs(src.text.count("\n", 0, at) - src.text.count("\n", 0, pos)) <= 14:
            return remove_part(src, part)
        # (a tag's, told of where it stands: no comma, out with the blank before it)
        tag = at == pos and re.compile(rf"{name}\s*=>?\s*(?=\{{)").match(src.text, at)
        if tag:
            return [(len(src.text[:at].rstrip()), src.close[tag.end()] + 1, "")]
    return []


def ensure_invar_icons_import(text):
    """Insert `import "invar_icons"` in alphabetical order if `invar_icons::` is used and not yet imported."""
    if "invar_icons::" not in text:
        return text
    lines = text.splitlines(keepends=True)
    imports = []
    for i, line in enumerate(lines):
        m = IMPORT_LINE.match(line.rstrip("\r\n"))
        if m:
            if m.group(1) == "invar_icons":
                return text
            imports.append((i, m.group(1)))
    nl = "\r\n" if "\r\n" in text else "\n"
    imp = f'import "invar_icons"{nl}'
    if imports:
        for i, name in imports:
            if name > "invar_icons":
                lines.insert(i, imp)
                return "".join(lines)
        lines.insert(imports[-1][0] + 1, imp)
        return "".join(lines)
    # No imports yet: insert after leading doc/comment lines and blank lines
    idx = 0
    while idx < len(lines) and (lines[idx].lstrip().startswith("//") or lines[idx].strip() == ""):
        idx += 1
    lines.insert(idx, imp + nl)
    return "".join(lines)


def ensure_invar_icons_dep(app, dry=False):
    """Ensure `pion.toml` manifests under `app` that depend on `desktop_ui`/`mobile_ui`/`*_tokens` also depend on `invar_icons`."""
    candidates = []
    root_toml = os.path.join(app, "pion.toml")
    if os.path.isfile(root_toml):
        candidates.append(root_toml)
    pkgs_dir = os.path.join(app, "packages")
    if os.path.isdir(pkgs_dir):
        for entry in sorted(os.listdir(pkgs_dir)):
            p = os.path.join(pkgs_dir, entry, "pion.toml")
            if os.path.isfile(p):
                candidates.append(p)
    changed = 0
    dep_re = re.compile(r'^(\s*)(' + "|".join(UI_DEP_NAMES) + r')(\s*=\s*.+)$')
    for path in candidates:
        with open(path, encoding="utf-8", newline="") as f:
            text = f.read()
        if re.search(r'^\s*invar_icons\s*=', text, re.M) or re.search(r'^\s*name\s*=\s*"invar_icons"', text, re.M):
            continue
        lines = text.splitlines(keepends=True)
        in_deps, insert_at, new_line = False, -1, None
        for i, line in enumerate(lines):
            stripped = line.strip()
            if stripped.startswith("["):
                in_deps = stripped in ("[dependencies]", "[dev-dependencies]", "[workspace.dependencies]")
                continue
            if not in_deps:
                continue
            m = dep_re.match(line.rstrip("\r\n"))
            if m:
                indent, dep_name, rhs = m.group(1), m.group(2), m.group(3)
                nl = "\r\n" if line.endswith("\r\n") else "\n"
                new_rhs = rhs.replace(dep_name, "invar_icons")
                new_line = f"{indent}invar_icons{new_rhs}{nl}"
                insert_at = i + 1
                break
        if insert_at >= 0 and new_line:
            changed += 1
            if not dry:
                lines.insert(insert_at, new_line)
                with open(path, "w", encoding="utf-8", newline="") as f:
                    f.write("".join(lines))
    return changed


def put_right(text, errors, out, asked):
    """`text` with what is known of `errors` put right, how many places, and the errors left."""
    src, edits, left = Source(text), {}, []
    wrong = {src.arm(src.place(e["line"], e["col"])) for e in errors if e["message"] == ARM}
    for error in errors:
        found = edits_of(src, error, out, wrong, asked)
        if not found:
            left.append(error)
        for a, b, new in found:
            edits[(a, b)] = new
    # (what lies within another waits for the next round)
    kept, end = [], -1
    for a, b in sorted(edits, key=lambda k: (k[0], -k[1])):
        if a >= end:
            kept.append((a, b))
            end = b
    for a, b in reversed(kept):
        text = text[:a] + edits[(a, b)] + text[b:]
    if kept:
        text = ensure_invar_icons_import(text)
    return text, len(kept), left


def error_sites(error):
    """Pion reports repeated mistakes once. Each arm of a match still needs its own position."""
    yield error
    also = re.search(r"\(also at ([^()]+)\)$", error.get("fixit") or "")
    if also:
        for place in also[1].split(", "):
            # Only a bare line:column is in this file. Never guess a path from another file's basename.
            site = re.fullmatch(r"([1-9]\d*):([1-9]\d*)(?: and \d+ more)?", place)
            if site:
                yield dict(error, line=int(site[1]), col=int(site[2]))


def check(app, more):
    run = subprocess.run([os.environ.get("PIONC", "pionc"), "check", "--json", "--include-tests", *more, "."], cwd=app, capture_output=True, text=True)
    try:
        said = json.loads(run.stdout)
    except ValueError:
        sys.exit(f"the compiler did not run: {(run.stderr or run.stdout)[-2000:]}")
    if not said.get("ok") and not said.get("diagnostics"):
        sys.exit(f"the compiler said no error of a line: {said.get('error') or run.stderr[-2000:]}")
    return [site for d in said.get("diagnostics", []) if d.get("code", "").startswith("E_") for site in error_sites(d)]


def upgrade(app, out=(), dry=False, more=()):
    """`app` checked and put right until nothing known is left: how many places, and the errors left."""
    app, total, asked = os.path.realpath(app), 0, set()
    total += ensure_invar_icons_dep(app, dry=dry)
    for _ in range(MOST_ROUNDS):
        by_file, left, done = collections.defaultdict(list), [], 0
        for error in check(app, more):
            path = os.path.realpath(os.path.join(app, error["file"]))
            (by_file[path] if path.startswith(app + os.sep) else left).append(error)
        for path, errors in by_file.items():
            with open(path, encoding="utf-8", newline="") as f:
                text = f.read()
            new, n, rest = put_right(text, errors, set(out), asked)
            left, done = left + rest, done + n
            if new != text and not dry:
                with open(path, "w", encoding="utf-8", newline="") as f:
                    f.write(new)
        total += done
        if not done or dry:
            return total, left
    # (still at it after so many rounds: what is left is what the compiler says now)
    return total, check(app, more)


def main():
    args, more = sys.argv[1:], []
    if "--" in args:
        args, more = args[: args.index("--")], args[args.index("--") + 1 :]
    ap = argparse.ArgumentParser(usage=__doc__.split("usage: ")[1].strip())
    ap.add_argument("app")
    ap.add_argument("--out", default="")
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args(args)
    done, left = upgrade(a.app, [n for n in a.out.split(",") if n], a.dry, more)
    for e in left:
        want = f" (wanted `{e['expected']}`, given `{e['found']}`)" if e.get("expected") else ""
        print(f"{e['file']}:{e['line']}:{e['col']}: {e['message']}{want}")
    print(f"{done} {'to put' if a.dry else 'put'} right, {len(left)} left for you")
    return 1 if left else 0


if __name__ == "__main__":
    sys.exit(main())
