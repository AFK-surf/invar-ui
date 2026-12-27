"""Writes motion.wasm.gz: the engine's own motion, `animated_glyph_svg`, for the page to ask in any look.

The npm package draws still icons. What moves here is desktop_ui itself, built for the web. Whole, it would bring every
component along, so only what the motion calls is taken from the sources, declaration by declaration, into a package that
lasts as long as this runs. The drawings are left out: the page has them, and tells them.
Run it after an icon is added or taken away, or a drawing's gesture or the motion's code changes:

    . packages/playground/pion-env.sh && python3 npm/icons/site/motion.py
"""
import gzip
import hashlib
import os
from pathlib import Path
import re
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
REV = re.search(r'invar\.git", rev = "(\w{40})"', (ROOT / 'pion.toml').read_text())[1]
OURS = ['desktop_ui', 'desktop_tokens', 'desktop_icon_pack', 'invar_icons']
INVARS = ['icons', 'motion', 'color', 'paint', 'signals']
FIRST = [('desktop_ui', 'animated_glyph_svg')] + [('desktop_tokens', n) for n in (
    'icon_motion', 'icon_duration', 'icon_period', 'icon_state_ms', 'icon_manners', 'IconManner', 'MotionFeel', 'icon_tail', 'icon_ray_seen')]
# What a drawing of Invar's own set never comes to, and what the page tells instead.
OTHERS = [f'{pack}_blob' for pack in ('phosphor', 'remix', 'lucide', 'tabler')]
LEFT = {('desktop_ui', 'lift'), ('icons', 'icon_shapes'), ('invar_icons', 'icon_named')} | {('desktop_icon_pack', n) for n in OTHERS}
INSTEAD = {
    'icons': '''pub fn icon_shapes(_name : String, _size : Double, _ink : Int64, weight~ : IconWeight = IconWeight::Regular) -> Array[paint::Shape] {
  let _ = weight
  []
}''',
    'desktop_icon_pack': '\n\n'.join(f'fn {n}() -> String {{ "" }}' for n in OTHERS),
}
START = re.compile(r'^(pub |fn |let |val struct |struct |enum |type |trait |impl |extern )')
NAME = re.compile(r'^(?:pub )?(?:priv )?(?:let|fn|val struct|struct|enum|type|extern "C" fn)\s+(?:mut )?(?:([A-Za-z_]\w*)::)?([A-Za-z_]\w*)')
# (a `signals::Ref` is a plain cell: it asks for no view)
VIEW = re.compile(r'\b(view|signals(?!::(?:Ref|ref_new)\b)|ui|ui_context|headless|hostapi|player|text|pixels)::')


def declarations(path):
    """Each declaration of a file, with the comments and attributes above it."""
    above, now = [], None
    for line in path.read_text().splitlines():
        if START.match(line):
            now = above + [line]
            above = []
            yield now
        elif line.startswith(('///', '#')):
            above.append(line)
        elif line.startswith('test '):
            now = None
        elif now is not None and not line.startswith(('//', 'import')):
            now.append(line)


def read(sources):
    names, methods = {}, {}
    for package, folder in sources.items():
        for path in sorted(folder.glob('*.pion')):
            if path.name.endswith('_test.pion'):
                continue
            for lines in list(declarations(path)):
                called = NAME.match(next(l for l in lines if START.match(l)))
                if called:
                    code = '\n'.join(re.sub(r'"(?:[^"\\]|\\.)*"', '""', re.sub(r'//.*', '', l)) for l in lines)
                    if called[1]:
                        methods.setdefault((package, called[1]), []).append((called[2], '\n'.join(lines), code))
                    else:
                        names[package, called[2]] = ('\n'.join(lines), code)
    return names, methods


def closure(names, methods):
    """All that FIRST needs: a name that is named, and a method of a type that is there and called."""
    seen, taken, used, at = set(), [], {'tempo', 'feel', 'name', 'variant', 'give'}, 0

    def need(key):
        if key in names and key not in seen and key not in LEFT:
            seen.add(key)
            taken.append((key[0], key[1], *names[key]))

    for key in FIRST:
        need(key)
    while at < len(taken):
        while at < len(taken):
            package, _, _, code = taken[at]
            at += 1
            used |= set(re.findall(r'(?:\.|::)([a-z_]\w*)', code))
            for other, name in re.findall(r'\b([a-z_]+)::([A-Za-z_]\w*)', code):
                need((other, name))
            # A field initializer such as x:invar_coord(...) calls a local function. Only :: qualifies a name.
            for name in sorted(set(re.findall(r'(?<![.\w])(?<!::)([A-Za-z_]\w*)', code))):
                need((package, name))
        for key in sorted(seen & methods.keys()):
            for name, text, code in methods[key]:
                if name in used and (key, name) not in seen and not VIEW.search(code):
                    seen.add((key, name))
                    taken.append((key[0], name, text, code))
    if any(VIEW.search(code) for *_, code in taken):
        raise SystemExit('the motion now needs a view: ' + ', '.join(name for _, name, _, code in taken if VIEW.search(code)))
    return taken


def package(folder, name, code, deps, dmath):
    (folder / name / 'src').mkdir(parents=True)
    (folder / name / 'src/main.pion').write_text(code)
    said = [f'dmath = {dmath}' if d == 'dmath' else f'{d} = {{ path = "../{d}" }}' for d in deps]
    (folder / name / 'pion.toml').write_text(f'[package]\nname = "{name}"\nversion = "0.1.0"\nlicense = "MIT"\n\n[dependencies]\n' + '\n'.join(said) + '\n')


def parse_icon_meta():
    source = (ROOT / 'packages/invar_icons/src/data.pion').read_text()
    drawn_rows = {}
    by_id = {}
    for m in re.finditer(
        r'^pub fn (\w+)\(\) -> Icon \{ icon_drawn\((\d+), "([a-z0-9-]+)", "(?:[^"\\]|\\.)*"(?:, mass=(\d+))?\) \}$',
        source,
        re.M,
    ):
        fn_name, id_s, name, mass_s = m.groups()
        iid = int(id_s)
        drawn_rows[fn_name] = iid
        by_id[iid] = (iid, name, 0, int(mass_s) if mass_s is not None else -1, -1)
    for m in re.finditer(
        r'^pub fn (\w+)\(\) -> Icon \{ icon_solid\((\w+)\(\), (\d+), "([a-z0-9-]+)"\) \}$',
        source,
        re.M,
    ):
        _, base_fn, id_s, name = m.groups()
        iid = int(id_s)
        by_id[iid] = (iid, name, 1, -1, drawn_rows[base_fn])
    max_id = max(by_id)
    rows = [by_id.get(i) for i in range(max_id + 1)]
    # Include the drawing format so a cached engine cannot read a different encoding under the same IDs.
    numbers_src = 'packed-v1\n' + '\n'.join(
        f'{r[0]}:{r[1]}:{r[2]}:{r[3]}:{r[4]}' if r else '' for r in rows
    ) + '\n'
    return rows, numbers_src


def invar_icons_instead(rows):
    by_len = {}
    for r in rows:
        if r is not None:
            by_len.setdefault(len(r[1]), []).append(r)
    arms = []
    for length in sorted(by_len):
        arms.append(f'    {length} => match name {{')
        for iid, name, solid, mass, base_id in by_len[length]:
            s_lit = 'true' if solid else 'false'
            arms.append(f'      "{name}" => Some(site_make_icon({iid}, "{name}", {s_lit}, {mass}, {base_id}))')
        arms.append('      _ => None')
        arms.append('    }')
    arms_code = '\n'.join(arms)
    return f'''pub impl Eq for Icon {{
  fn equal(a : Icon, b : Icon) -> Bool {{
    a.id == b.id
  }}
}}

pub struct InvarTold {{ mut index : String; mut blob : String }}

pub let invar_told : InvarTold = InvarTold::{{ index: "", blob: "" }}

pub fn invar_empty() -> Icon {{
  Icon::{{ id: -1, name: "", rail: "", solid: false, mass: -1, base_id: -1 }}
}}

fn site_pos(id : Int) -> Int {{
  let idx = invar_told.index
  if id < 0 || id * 4 + 3 >= idx.length() {{ return -1 }}
  let d0 = idx[id * 4] - 35
  let d1 = idx[id * 4 + 1] - 35
  let d2 = idx[id * 4 + 2] - 35
  let hi = (idx[id * 4 + 3] - 35) / 2
  ((hi * 89 + d0) * 7921 + d1 * 89 + d2) - 1
}}

fn site_rail(id : Int) -> String {{
  let at = site_pos(id)
  if at < 0 {{ return "" }}
  let idx = invar_told.index
  let blob = invar_told.blob
  let n = idx.length() / 4
  let mut end = blob.length()
  for i in 0..<n {{
    let p = site_pos(i)
    if p > at && p < end {{ end = p }}
  }}
  blob.slice(at, end).to_string()
}}

fn site_make_icon(id : Int, name : String, solid : Bool, mass : Int, base_id : Int) -> Icon {{
  Icon::{{ id, name, rail: site_rail(id), solid, mass, base_id }}
}}

pub fn icon_named(name : String) -> Option[Icon] {{
  match name.length() {{
{arms_code}
    _ => None
  }}
}}'''


def main():
    # (Pion keeps the packages it was asked for, or, before that, the whole of it)
    kept = [Path.home() / f'.cache/pion/git/{way}/{REV}' for way in ('sparse', 'checkouts')]
    invar = Path(os.environ.get('INVAR_ROOT') or next((p for p in kept if p.is_dir()), kept[0])) / 'packages'
    sources = {n: ROOT / f'packages/{n}/src' for n in OURS} | {n: invar / n / 'src' for n in INVARS}
    dmath = re.search(r'^dmath = (.*)$', (invar / 'paint/pion.toml').read_text(), re.M)[1]
    rows, numbers_src = parse_icon_meta()
    instead = dict(INSTEAD, invar_icons=invar_icons_instead(rows))
    taken = closure(*read(sources))
    catalog = (ROOT / 'packages/playground/src/icons_catalog.pion').read_text()
    line = catalog[catalog.index("///| An icon's motion on a line of time"):catalog.index("///| What an icon's motion is like")]
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        for name in sources:
            code = '\n\n'.join([text for own, _, text, _ in taken if own == name] + [instead.get(name, '')])
            deps = [d for d in [*sources, 'dmath'] if d != name and re.search(rf'\b{d}::', code)]
            package(tmp, name, '\n'.join(f'import "{d}"' for d in deps) + '\n\n' + code + '\n', deps, dmath)
        package(tmp, 'site_motion', (HERE / 'motion.pion').read_text().replace('//@line@', line), ['desktop_tokens', 'desktop_ui', 'invar_icons'], dmath)
        out = tmp / 'motion.wasm'
        subprocess.run([os.environ.get('PIONC', 'pionc'), 'build', '--target', 'wasm32', '--wasm-plugin', '--release', '--no-provenance', '-o', str(out), '.'],
                       check=True, cwd=tmp / 'site_motion', stdin=subprocess.DEVNULL)
        wasm = out.read_bytes()
    packed = gzip.compress(wasm, 9, mtime=0)
    (HERE / 'motion.wasm.gz').write_bytes(packed)
    # The engine knows an icon by its number, and the page tells the drawings by number too: build.mjs holds the two alike.
    (HERE / 'motion.numbers').write_text(hashlib.sha256(numbers_src.encode()).hexdigest() + '\n')
    print(f'{len(taken)} declarations, {len(wasm)} bytes, {len(packed)} packed')


if __name__ == '__main__':
    main()
