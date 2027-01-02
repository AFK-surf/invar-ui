"""Fast data, reproducibility and evaluator checks. Does not build a consumer."""
import argparse
import csv
import math
import multiprocessing
import os
import re
import subprocess
from collections import Counter
from pathlib import Path

import icon_catalog
import icon_codec
from check_icon_treeshake import load_icon_payloads
import icon_draw
import icon_geom
import icon_quality
import icon_tones

import gen_invar_icons as icons

# What a drawing may cost, on the average of the catalogue: a set may have as many
# as it needs, and none of them pays for it by getting fatter. A sign of the first
# 288 has 22 points; an object about 100, because both variants carry every corner
# as a real arc and the outline of an object is never its solid. Points are counted as
# they are written down: a straight side costs its end.
MOST_BYTES = 460
MOST_POINTS = 88
SRC = icons.ROOT / "packages/invar_icons/src"


def issues(source, engine, points, drawings, drawn):
    """`source`: the drawings as they are kept, `drawn`: as they come out of the shards."""
    if len(source.encode()) > MOST_BYTES*drawings:
        yield "source budget"
    if points > MOST_POINTS*drawings:
        yield "rail budget"
    if source != drawn:
        yield "stale drawing stream"
    code = re.sub(r"//[^\n]*", "", engine)
    # IDs may locate a record or request the fallback, never select geometry.
    if re.search(r'(^\s*(?!import\b).*?"|\b(?:flags?|mode)\b|\b(?:match|if)\s+(?:id|slot)\s*(?:==|!=|\{))',
                 code, re.M):
        yield "drawing dispatch"
    if re.search(r'\b(?:invar_table_\d+|Ref|Signal)\b|\[\s*-?\d+\.\d+\s*,\s*-?\d+\.\d+\s*,',code):
        yield "embedded geometry"
    # Keep the hot loop limited to dimensionless geometry and grid/codec constants.
    draw = code.split("pub fn invar_draw(",1)[-1]
    allowed = {"0.0","0.1","0.10","0.17","0.25","0.5","1.0","2.0","2.25",
               "3.0","12.0","13.5","14.0","256.0","1920.0","3.141592653589793"}
    for number in sorted(set(re.findall(r'\b\d+\.\d+\b',draw))-allowed):
        yield "coordinate in evaluator: " + number
    match = re.search(r'enum InvarPrimitive\s*\{([^}]*)}',code)
    if not match or tuple(re.findall(r'\w+',match[1])) != icons.PRIMITIVES:
        yield "primitive alphabet"


def listed(browsing, before=None, catalog=icons.CATALOG):
    """`before` is the list of the branch this one goes into. What was there then may be asked for by name."""
    if browsing != icons.browsing():
        yield "stale list, run scripts/gen_invar_icons.py"
    for name in icon_catalog.unsaid(catalog):
        yield f"{name}: give it at least {icon_catalog.WORDS_LEAST} search words"
    for name in icon_catalog.wordy(catalog):
        yield f"{name}: its search words take more than two lines of {icon_catalog.WORDS_LINE} letters, keep those a person types"
    for name in icon_catalog.gone(catalog, before or []):
        yield f"{name}: a public name is never taken out or renamed, give it search words instead"
    for group, found in icon_catalog.strayed(catalog, before or []).items():
        yield (f"[{group}]: {len(found)} new icons stand here and their families elsewhere, put each beside its nearest relative: "
               + ", ".join(found[:5]) + ", ...")


def list_at(base):
    """The list as it was where this branch left `base`. Nothing if there was none yet."""
    git = lambda *a: subprocess.run(["git", *a], cwd=icons.ROOT, capture_output=True, text=True)
    fork = git("merge-base", base, "HEAD")
    if fork.returncode:
        raise SystemExit(f"check_icon_ir: no common commit with {base}: {fork.stderr.strip()}")
    old = git("show", f"{fork.stdout.strip()}:scripts/{icon_catalog.LIST.name}")
    # (an older list also says when each icon was added)
    text = re.sub(r"(?m)^([a-z0-9*-]+) +\d{4}-\d{2}(?:-\d{2})?(?= |$)", r"\1", old.stdout)
    return icon_catalog.read(text).icons if old.returncode == 0 else []


def shadowed_actions(source):
    """Read the literal patterns on the left of each motion dispatch arm."""
    for name in ("icon_motion", "icon_target"):
        header = f"pub fn {name}("
        if header not in source:
            continue
        body = source.split(header, 1)[1].split("\n}", 1)[0]
        body = re.sub(r"//[^\n]*", "", body)
        dispatch = re.search(r"\bmatch\s+(?:name|icon\.name)\s*\{", body)
        if not dispatch:
            yield f"{name}: missing literal dispatch"
            continue
        # Ignore inner matches (for example the shackle’s optional master).
        depth = 1
        arms = []
        for line in body[dispatch.end():].splitlines():
            if depth == 1:
                arms.append(line)
            depth += line.count("{") - line.count("}")
            if not depth:
                break
        body = "\n".join(arms)
        seen = set()
        for pattern in re.findall(r'(?:^|;)[ \t]*((?:"[^"]+"|_)(?:\s*\|\s*"[^"]+")*)\s*=>', body, re.M):
            for key in re.findall(r'"([^"]+)"|(_)', pattern):
                value = key[0] or key[1]
                if value in seen or "_" in seen:
                    yield f"{name}: unreachable action {value}"
                seen.add(value)


def gestures(gesture):
    """Each name in `icon_gesture_table`, its act and what that says about it: `(["wheel"], Hinge(Axle,360.0)),` is
    ("wheel", "Hinge", ["Axle", "360.0"])."""
    table = gesture.split("fn icon_gesture_table(",1)[1].split("\n}",1)[0]
    return [(name,word,said.replace("(",",").replace(")","").split(",") if said else [])
            for names,word,said in re.findall(r'\(\[([^]]+)\], (\w+)(?:\((.*)\))?\),',table) for name in re.findall(r'"([^"]+)"',names)]


def shadowed_gestures(gesture):
    """A name has one act, and a solid sister answers with that of its outline."""
    seen = set()
    for name,*_ in gestures(gesture):
        if name in seen or name.endswith("-filled"):
            yield f"icon_gesture: unreachable action {name}"
        seen.add(name)


def moving(motion, gesture):
    """The names that have a scene of their own, and those that have a word."""
    scenes = re.findall(r'"([^"]+)"', motion.split("pub fn icon_motion(",1)[1].split("\n}",1)[0])
    return set(scenes), {name for name,*_ in gestures(gesture)}


def stray_gestures(motion, gesture, catalog):
    """A gesture must name a real icon, and one without a scene of its own."""
    scenes, named = moving(motion,gesture)
    for name in sorted(named-set(catalog)):
        yield f"icon_gesture: no icon called {name}"
    for name in sorted(named&scenes):
        yield f"icon_gesture: {name} already has a scene"


def silent(motion, gesture, catalog, before):
    """What a branch brings that has no word, so it rests. About half of the set does. Whether that was decided or forgotten
    only who drew it knows, so it is said and refuses nothing."""
    return sorted(set(catalog)-set(before)-set().union(*moving(motion,gesture)))


# How many parts an act needs before it has anything to move against the rest.
PARTS = {"Catch": 2, "Slosh": 2, "Weigh": 4, "Go": 2, "Pair": 2, "Stretch": 2, "Rotor": 2, "Globe": 4, "Snip": 2, "Knobs": 3, "Swivel": 3, "Launch": 4, "Wield": 2, "Twirl": 3,
         "Iris": 2, "Aim": 2, "Signal": 3, "Wave": 2, "Rays": 2, "Mark": 2, "Peek": 2,
         "Keys": 3, "Shine": 2, "Rattle": 2, "Press": 3, "Trail": 2, "Dangle": 2, "Roll": 2}
# Acts of marks one after the other: only these ask whether part zero is a frame.
STAGGERED = {"Twinkle", "Laid", "Write", "Rise", "Grow", "Sound", "Flow"}
# What swings or tilts does it about a point that is written down. The middle of the box is nobody's hinge.
HINGED = {"Talk", "Rock", "Slosh", "Ring", "Weigh", "Hinge", "Open", "Stretch", "Fold", "Wave", "Rays", "Peek", "Sway", "Flutter", "Trail", "Dangle", "Rattle", "Press", "Launch", "Wield"}


def turned(word, said):
    """By how many degrees something is turned that stays turned, or nothing."""
    if word == "Twist":
        return 90.
    return float(said[-1]) if word == "Spin" or word == "Hinge" and said[0] == "Axle" else None


def pen_lines(drawing, part):
    """The lines a part is drawn with at the usual pen. The renderer stretches a frame with round corners back to the
    reach of its points, so the points alone do not say whether a wheel lies on itself after a turn."""
    for op,q,side,pts in drawing["parts"]:
        if q == part:
            frame = icon_draw.wall(op,side,pts,icon_draw.PEN)
            yield frame+frame[:1] if frame else icon_quality.trace(op,pts)


def loose_hinges(gesture, masters):
    """What rocks turns about one point. Two hinges tear the object apart, and an
    act of the marks needs marks to move."""
    words = {name: (word,said) for name,word,said in gestures(gesture)}
    for name,(word,said) in words.items():
        if name not in masters:
            continue
        drawing = masters[name]
        count = 1+max(part for _,part,*_ in drawing["parts"]+drawing["solid"])
        hinges = drawing["pivots"] or [(8,8)]*count
        angle = turned(word,said)
        # What is carried without rolling has no hinge to speak of: it only goes there and back.
        whole = word in ("Rock","Ring") or word == "Carry" and float(said[-1])
        if whole and len(set(map(tuple,drawing["pivots"]))) > 1:
            yield f"{name}: {word} about {len(set(map(tuple,drawing['pivots'])))} hinges"
        if count < PARTS.get(word,1)+(word == "Pair" and int(said[-1])):
            yield f"{name}: {word} needs {PARTS[word]} parts, not {count}"
        elif angle is None and word in HINGED and not drawing["pivots"]:
            yield f"{name}: {word} without a hinge"
        elif angle is not None:
            # What turns back onto itself must lie on itself.
            for part in range(count-1 if word == "Hinge" else 1 if count > 1 else 0,count):
                off,miss = icon_geom.wheel(pen_lines(drawing,part),(hinges*count)[part],angle)
                if miss > .1:
                    yield f"{name}: turned by {angle:g} it is {miss:.2f} beside itself"
                elif off > .02 and angle % 360:
                    yield f"{name}: its hinge is {off:.2f} beside the middle of what turns"
        elif word == "Pulse":
            yield from (f"{name}: {e}" for e in icon_quality.swells(drawing))
        elif word in ("Facets","Shine") or word == "Flow" and said[0] == "Gleams":
            if shown := set(range(1,count))-set(drawing["hidden"]):
                yield f"{name}: parts {sorted(shown)} are there at rest, and {said[0] if word == 'Flow' else word} are not"
        elif word in ("Flow","Press") and any(tuple(pts[0]) != tuple(pts[-1]) for *_,pts in icon_quality.carried(drawing,"GQI")):
            yield f"{name}: a line that flows is cut out of a plate, and only an area can come out of one in two pieces"
        elif word == "Roll" and any(part and (op not in "PKQ" or op == "Q" and tuple(pts[0]) != tuple(pts[-1]))
                                   for op,part,_,pts in drawing["parts"]+drawing["solid"]):
            yield f"{name}: a line of the pen lies on a ball that rolls, and only an area goes over its rim"
        elif word in ("Launch","Wield"):
            # It is rolled about a line, and all that goes round goes round that one.
            lean = math.radians(float(said[1]))
            across = lambda p: (p[0]-hinges[0][0])*math.cos(lean)+(p[1]-hinges[0][1])*math.sin(lean)
            if max(abs(across(p)) for p in hinges[:4]) > .05:
                yield f"{name}: a pivot is beside the line it is rolled about"
            sides = [{across(p) > 0 for op,q,_,pts in drawing["parts"] if q == part for p in icon_quality.trace(op,pts)} for part in (1,2)]
            if word == "Launch" and (len(sides[0]) != 1 or len(sides[1]) != 1 or sides[0] == sides[1]):
                yield f"{name}: parts 1 and 2 are its fins, one on either side of it"
        elif word == "Ride" and (black := icon_quality.drowned(drawing)):
            yield f"{name}: what turns with a wheel is not seen on it: {black[0]}"
        elif word in ("Sway","Flutter") and icons.carries(drawing) and len(set(hinges)) > 1:
            yield f"{name}: it bends, with marks cut out of it, in one piece, and stands on {len(set(hinges))} hinges"
    if "pub fn icon_framed(" not in gesture:
        return
    framed = re.findall(r'"([^"]+)"',gesture.split("pub fn icon_framed(",1)[1].split("=> true",1)[0])
    for name in framed:
        word = words.get(name,("Rest",))[0]
        if word not in STAGGERED:
            yield f"{name}: a frame for {word}, which does not ask for one"
        elif name in masters and max(part for _,part,*_ in masters[name]["parts"]) == 0:
            yield f"{name}: a frame with nothing in it"


def orbits(motion, masters):
    """The marks of running work go round for as long as it runs: `IconTrack::pose` turns the whole of one, or one part."""
    pose = motion.split("pub fn IconTrack::pose(",1)[-1].split("\n}",1)[0]
    turned = re.findall(r'((?:"[^"]+"\s*\|?\s*)+)(?:if i==(\d+)\s*)?=>\s*icon_pose\(angle=',pose)
    if not turned:
        yield "icon_motion: no mark goes round, or its pose is written differently"
    for names,part in turned:
        for name in re.findall(r'"([^"]+)"',names):
            yield from (f"{name}: goes round: {e}" for e in icon_quality.orbit(masters[name],[int(part)] if part else None))


def held(name):
    return [f"{name}: {fault}" for fault in icon_quality.faults(name,icons.master(name))]


def faults(masters):
    """What the eye finds in each drawing. No drawing asks about another, so every core takes some of them: forked, a core
    has them all as they are."""
    with multiprocessing.get_context("fork").Pool() as pool:
        return [fault for found in pool.map(held,masters,32) for fault in found]


def inputs():
    points = sum(icons.written(kind,points) for g in icons.masters().values() for kind,*_,points in g["parts"]+g["solid"])
    return (SRC/"data.pion").read_text(), (SRC/"draw.pion").read_text(), points


_IR_STRICT = False
_IR_DRAWINGS = None
_IR_TONES = None
_IR_PAYLOADS = None


def _workers():
    if hasattr(os, "sched_getaffinity"):
        return max(1, len(os.sched_getaffinity(0)))
    return os.cpu_count() or 1


def _build_master(name):
    g = dict(icons._drawn(name))
    rec = icon_quality.construction(name, g)
    pts = sum(icons.written(kind, points) for kind, *_, points in g["parts"] + g["solid"])
    found = [f"{name}: {fault}" for fault in icon_quality.faults(name, g)] if _IR_STRICT else []
    return name, g, rec, pts, found


def _compile_record(name):
    g = _IR_DRAWINGS[name]
    rec = icons.record(name, g, *_IR_TONES[name], off=_IR_DRAWINGS.get(name + "-off"))
    packed = icon_codec.pack(rec)
    ok = name in _IR_PAYLOADS and icon_codec.unpack(_IR_PAYLOADS[name][1]) == rec
    return name, icon_codec.literal(packed), ok


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path, help="write per-master construction findings outside the checkout")
    parser.add_argument("--strict", action="store_true", help="reject all pending construction findings")
    parser.add_argument("--commits", metavar="BASE", help="also reject names that BASE has and the list has not, and say which new icons rest")
    args = parser.parse_args()
    # Load shard specs once before forking so every worker shares them via copy-on-write,
    # and run drawing, construction, point counting, strict faults, and record compilation in parallel.
    asked = icons._asked()
    workers = _workers()
    use_fork = workers > 1 and "fork" in multiprocessing.get_all_start_methods()
    _IR_STRICT = args.strict
    if use_fork:
        ctx = multiprocessing.get_context("fork")
        with ctx.Pool(processes=workers) as pool:
            built = pool.map(_build_master, asked, 32)
    else:
        built = [_build_master(name) for name in asked]
    drawings = {name: g for name, g, _, _, _ in built}
    records = [rec for _, _, rec, _, _ in built]
    points = sum(pts for _, _, _, pts, _ in built)
    strict_faults = [fault for _, _, _, _, found in built for fault in found]
    print("Construction", dict(Counter(r["category"] for r in records)))
    if args.report:
        if icons.ROOT in args.report.resolve().parents:
            parser.error("write reports outside the checkout")
        with args.report.open("w", newline="") as f:
            table = csv.DictWriter(f, fieldnames=records[0].keys())
            table.writeheader()
            table.writerows(records)
    data, engine = (SRC/"data.pion").read_text(), (SRC/"draw.pion").read_text()
    tones = icon_tones.kept(drawings)
    if tones is None:
        raise SystemExit("check_icon_ir: the tones are those of other drawings, run scripts/gen_invar_icons.py")
    payloads = load_icon_payloads()
    _IR_DRAWINGS, _IR_TONES, _IR_PAYLOADS = drawings, tones, payloads
    if use_fork:
        with ctx.Pool(processes=workers) as pool:
            packed = pool.map(_compile_record, drawings, 32)
    else:
        packed = [_compile_record(name) for name in drawings]
    rails_map = {name: lit for name, lit, _ in packed}
    errors = list(issues(data, engine, points, len(drawings), icons._source_of(rails_map)))
    # Compare the entire printable record that the npm renderer reads, including masks, corners and angles.
    for name, _, ok in packed:
        if not ok:
            errors.append(f"{name}: packed drawing does not decode to its original record")
    if (SRC/"named.pion").read_text() != icons._lookup_source_of(rails_map):
        errors.append("stale lookup")
    before = list_at(args.commits) if args.commits else None
    errors.extend(listed((SRC/"list.pion").read_text(), before))
    tokens = SRC.parents[1]/"desktop_tokens/src"
    motion, gesture = ((tokens/f"{f}.pion").read_text() for f in ("icon_motion", "icon_gesture"))
    errors.extend(shadowed_actions(motion))
    errors.extend(shadowed_gestures(gesture))
    errors.extend(stray_gestures(motion, gesture, icons.names()))
    errors.extend(loose_hinges(gesture, drawings))
    errors.extend(orbits(motion, drawings))
    if before and (still := silent(motion, gesture, (i.name for i in icons.CATALOG), (i.name for i in before))):
        print("New, and at rest without a word in icon_gesture:", ", ".join(still))
    if args.strict:
        errors.extend(r["name"]+": "+r["details"] for r in records if r["violations"])
        errors.extend(strict_faults)
    if errors:
        raise SystemExit("check_icon_ir: "+", ".join(errors))
    print(f"check_icon_ir: {len(drawings)} drawings, {len(data.encode())/len(drawings):.0f} of {MOST_BYTES} bytes and {points/len(drawings):.0f} of {MOST_POINTS} points each")
