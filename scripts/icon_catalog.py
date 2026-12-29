"""Reads scripts/invar_icons.txt, the one list of the set: names, categories, order and search words."""
from collections import Counter, defaultdict, namedtuple
from pathlib import Path
import re
import textwrap

LIST = Path(__file__).resolve().parent/'invar_icons.txt'
ROW = re.compile(r'([a-z0-9]+(?:-[a-z0-9]+)*)(\*?)((?:\s+[a-z0-9]+)*)')
HEAD = re.compile(r'\[([^\[\]]+)\]\s+([a-z0-9-]+)')
SOLID = '-filled'
# Fewer search words than this, and a person who does not know the name does not find the icon.
WORDS_LEAST = 3
# A page that shows an icon keeps two lines for them, of so many letters.
WORDS_LINE = 28
# So many icons share a first word before it says where such an icon belongs (`currency-`, `chat-`, `car-`).
FAMILY_LEAST = 4
# And so many new ones may stand in a category where no other of their family does: a `window-sash` belongs with the house.
STRAY_MOST = 8

# `solid`: the filled drawing can be asked for by a name of its own.
Icon = namedtuple('Icon', 'name group solid words')
# `groups`: each category and the icon that stands for it.
Catalog = namedtuple('Catalog', 'icons groups')


def read(text):
    """The rows in the order of the file. A row that is not understood is an error, never left out."""
    icons, group = [], None
    seen, groups = set(), {}
    for at, line in enumerate(text.splitlines(), 1):
        line = line.split('#', 1)[0].strip()
        if not line:
            continue
        fail = lambda why: ValueError(f'{LIST.name}:{at}: {why}')
        if line[0] == '[':
            head = HEAD.fullmatch(line)
            if not head or head[1] in groups:
                raise fail(f'`{line}` is not `[Category] icon`, or is there twice')
            group = head[1]
            groups[group] = head[2]
            continue
        row = ROW.fullmatch(line)
        if not row:
            raise fail(f'`{line}` is not `name  search words`')
        name, solid, words = row.groups()
        words = tuple(words.split())
        if group is None:
            raise fail(f'{name} stands in no category')
        if name in seen:
            raise fail(f'{name} is there already')
        if name.endswith(SOLID):
            raise fail(f'{name}: write `{name[:-len(SOLID)]}*`')
        if len(set(words)) < len(words) or set(words) & set(name.split('-')):
            raise fail(f'{name}: a search word is there twice, or is in the name already')
        seen.add(name)
        icons.append(Icon(name, group, bool(solid), words))
    for group, cover in groups.items():
        if not any(i.name == cover and i.group == group for i in icons):
            raise ValueError(f'{LIST.name}: {cover} stands for {group}, and is none of its icons')
    return Catalog(icons, groups)


def names(icons):
    """What an app may ask for. The solid name comes after its outline."""
    return [n for i in icons for n in ([i.name, i.name+SOLID] if i.solid else [i.name])]


def unsaid(icons):
    """Icons with too few search words."""
    return [i.name for i in icons if len(i.words) < WORDS_LEAST]


def wordy(icons):
    """Icons whose search words take more than two lines."""
    return [i.name for i in icons if len(textwrap.wrap(', '.join(i.words), WORDS_LINE)) > 2]


def gone(icons, before):
    """Names an app may be asking for that the list no longer has."""
    return sorted(set(names(before)) - set(names(icons)))


def strayed(icons, before):
    """New icons put into a category in which none of their family stood before, where they are too many to have been
    meant: rows added at the end of the list all fall into its last category. By category. A logo starts with its owner's
    name, so `line-logo` is none of the family of `line`."""
    first = lambda i: 'logo' if i.name.endswith('-logo') else i.name.split('-')[0]
    old = {i.name for i in before}
    family = Counter(map(first, before))
    stood = {(first(i), i.group) for i in before}
    out = defaultdict(list)
    for i in icons:
        if i.name not in old and family[first(i)] >= FAMILY_LEAST and (first(i), i.group) not in stood:
            out[i.group].append(i.name)
    return {group: found for group, found in out.items() if len(found) > STRAY_MOST}
