#!/usr/bin/env python3
"""Where lines join and how the white is shared out. An aid for the eye, not a gate.

    python3 scripts/icon_space.py [names] [--shard shard_e_world] [--only nub,tip]

Seven things a drawing can get wrong without breaking any rule of the strict check:

    nub    a line runs through a wall and its round end looks out on the other side
    tip    two edges meet at a sharp angle and pinch the white between them
    slit   a strip of white far thinner than the pen that runs beside a line
    seat   one mark, or one group, that does not stand in the middle of its white
    row    marks in a row that stand nearer to the wall than to each other, or the reverse
    wall   a long straight edge between two rows of pixels: at 16 pt on a 2x screen a pixel is half a unit
    step   an edge that is one straight line with the usual pen and breaks in two with another: a closed body keeps its
           outer edge, an open line its middle, and a plate gives way, so what lies flush there may not stay so

Each line gives the place in units of 16 and how large the fault is. A finding is a
question: a phone's home bar belongs at the bottom, a car's lamps at the corners, and
a leaf ends in a tip. What has no such reason is a fault. Coordinates are those of the
outline after placing, so they match `icon_proof.py`.
"""
import argparse
import importlib
import math

from shapely import LineString, Point, Polygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

from icon_draw import curve, drawn
from icon_proof import PEN, gen

NUB = 1.6    # area of a round end that shows less than a unit of its line
TIP = 36     # degrees between two edges, each at least REACH long
REACH = 1.25
SLIT = .7    # half a pen: thinner reads as a crack
LONG = 1.25
SEAT = .4    # off the middle by more than this and the eye sees it
ROW = .55, 1.8  # space between marks against the space to the wall
LEVEL = 4       # a straight edge this long is a wall
STEP = .06, .5  # two edges further apart are a shoulder, and meant; so is one that the usual pen has, up to twice as far
PENS = 1, 1.22, 1.75, 2
KINDS = "nub", "tip", "slit", "seat", "row", "wall", "step"


def pieces(area):
    return [p for p in getattr(area, "geoms", [area]) if isinstance(p, Polygon) and not p.is_empty]


def ends(op, run):
    """The open ends of a line, as points on its centre."""
    if op in "LSG":
        return [run[0], run[-1]] if run[0] != run[-1] else []
    if op in "UQ":
        line = curve(run)
        return [line[0], line[-1]] if math.dist(line[0], line[-1]) > .1 else []
    return []


def nubs(drawing, solid=False):
    found, hidden = [], drawing.get("hidden") or ()
    runs = [r for r in (drawing["solid"] if solid and drawing["solid"] else drawing["parts"]) if r[1] not in hidden]
    # (each line as it is drawn among the others, not alone: what stops at a strike or grows with its sign does so here too)
    areas = [drawn(drawing, solid, only=i) for i, r in enumerate(drawing["solid"] if solid and drawing["solid"] else drawing["parts"]) if r[1] not in hidden]
    for i, (op, _, _, run) in enumerate(runs):
        for end in ends(op, run):
            if areas[i].is_empty:  # a line on a solid is a gap
                continue
            rest = unary_union([a for j, a in enumerate(areas) if j != i])
            if areas[i].disjoint(rest):
                continue
            shown = min(pieces(areas[i].difference(rest)), key=lambda p: p.distance(Point(end)), default=None)
            if shown is None or shown.distance(Point(end)) > PEN/2 or not .06 < shown.area < NUB:
                continue
            within = any(Polygon(r).contains(shown.representative_point()) for p in pieces(rest) for r in p.interiors)
            found.append((round(shown.area/PEN, 2), shown.centroid, "into a white" if within else "outside"))
    return found


def tips(area):
    found = []
    for piece in pieces(area):
        piece = orient(piece, 1.)
        for ring in (piece.exterior, *piece.interiors):
            line = LineString(ring.coords)
            if line.length < 2*REACH+1:
                continue
            sharp, count = [], int(line.length/.1)
            for i in range(count):
                s = i*line.length/count
                o, a, b = (line.interpolate(t % line.length) for t in (s, s-REACH, s+REACH))
                u, v = (a.x-o.x, a.y-o.y), (b.x-o.x, b.y-o.y)
                angle = math.degrees(math.acos(max(-1, min(1, (u[0]*v[0]+u[1]*v[1])/(math.hypot(*u)*math.hypot(*v)+1e-9)))))
                if angle < TIP and not piece.contains(Point(o.x+(u[0]+v[0])/4, o.y+(u[1]+v[1])/4)):
                    sharp.append((angle, s, o))
            for angle, s, o in sorted(sharp, key=lambda t: t[0]):
                if all(o.distance(q) > REACH for _, q in found):
                    found.append((round(angle), o))
    return found


def slits(area):
    white = box(-1, -1, 17, 17).difference(area)
    thin = white.difference(white.buffer(-SLIT/2, 32).buffer(SLIT/2+.01, 32))
    found = []
    for strip in pieces(thin):
        frame = list(strip.minimum_rotated_rectangle.exterior.coords) if strip.area > .02 else []
        if frame and (long := max(math.dist(a, b) for a, b in zip(frame, frame[1:3]))) > LONG and strip.area/long > .12:
            found.append((round(strip.area/long, 2), strip.centroid, round(long, 1)))
    return found


def cells(area):
    """Every enclosed white with the marks that stand free in it."""
    parts = pieces(area)
    for frame in parts:
        for ring in frame.interiors:
            cell = Polygon(ring)
            marks = [p for p in parts if p is not frame and cell.contains(p.representative_point())]
            if marks:
                yield cell, marks


def seats(area):
    found = []
    for cell, marks in cells(area):
        x0, y0, x1, y1 = unary_union(marks).bounds
        a, b, c, d = cell.bounds
        dx, dy = (x0+x1)/2-cell.centroid.x, (y0+y1)/2-cell.centroid.y
        if max(abs(dx), abs(dy)) > SEAT:
            found.append((round(dx, 2), round(dy, 2), f"left {x0-a:.2f} right {c-x1:.2f} top {y0-b:.2f} bottom {d-y1:.2f}"))
    return found


def rows(area):
    found = []
    for cell, marks in cells(area):
        for k in (0, 1) if len(marks) > 1 else ():
            line = sorted((m.bounds for m in marks), key=lambda q: q[k])
            if not all(p[k+2] < q[k] and min(p[3-k], q[3-k])-max(p[1-k], q[1-k]) > .5 for p, q in zip(line, line[1:])):
                continue
            inner = min(q[k]-p[k+2] for p, q in zip(line, line[1:]))
            outer = min(line[0][k]-cell.bounds[k], cell.bounds[k+2]-line[-1][k+2])
            if not ROW[0] <= inner/max(outer, .01) <= ROW[1]:
                found.append((round(inner, 2), round(outer, 2), "across" if k == 0 else "down"))
    return found


def walls(drawing, solid=False):
    """Straight edges that stand off the half unit. A line's axis is asked for where its edges come to stand."""
    found = set()
    for op, _, _, run in drawing["solid"] if solid else drawing["parts"]:
        half = PEN/2 if op in "LSG" else 0 if op in "AB" else None
        if half is None:
            continue
        for a, b in zip(run, run[1:]+run[:1] if op == "B" else run[1:]):
            for k in (0, 1):
                if abs(a[k]-b[k]) < 1e-6 and abs(a[1-k]-b[1-k]) >= LEVEL and not (half and abs(a[k]-8) < 1e-6):
                    edge = (a[k]-half)*2
                    if abs(edge-round(edge)) > .25:
                        found.add(("across" if k else "down", round(a[k], 3)))
    return sorted(found)


def breaks(area, most=STEP[1]):
    """Where two straight edges, one after the other and level with each other, are not one line."""
    found = []
    for piece in pieces(area):
        for ring in (piece.exterior, *piece.interiors):
            edges = []
            for a, b in zip(ring.coords, ring.coords[1:]):
                way = math.atan2(b[1]-a[1], b[0]-a[0])
                if edges and abs(math.remainder(way-edges[-1][2], math.tau)) < .004:
                    a = edges.pop()[0]
                    way = math.atan2(b[1]-a[1], b[0]-a[0])
                edges.append((a, b, way))
            edges = [e for e in edges if math.dist(e[0], e[1]) >= 1]
            for (_, a, way), (b, _, other) in zip(edges, edges[1:]+edges[:1]):
                off = abs((b[1]-a[1])*math.cos(way)-(b[0]-a[0])*math.sin(way))
                if abs(math.remainder(way-other, math.tau)) < .05 and math.dist(a, b) < 1.6 and STEP[0] < off < most:
                    found.append((a, round(off, 2)))
    return found


def steps(drawing, solid=False):
    usual = [at for at, _ in breaks(drawn(drawing, solid), 2*STEP[1])]
    return [(pen, off, at) for pen in PENS for at, off in breaks(drawn(drawing, solid, pen)) if all(math.dist(at, p) > 1 for p in usual)]


def report(drawing, only=KINDS):
    out = []
    for face, solid in (("outline", False), ("solid", True)):
        area = drawn(drawing, solid)
        if "nub" in only:
            out += [f"{face} nub: {h} of a line shows {where} at {p.x:.1f},{p.y:.1f}" for h, p, where in nubs(drawing, solid)]
        if "tip" in only:
            out += [f"{face} tip: {a} degrees of white at {p.x:.1f},{p.y:.1f}" for a, p in tips(area)]
        if "slit" in only:
            out += [f"{face} slit: {w} wide, {n} long at {p.x:.1f},{p.y:.1f}" for w, p, n in slits(area)]
        if "seat" in only and not solid:
            out += [f"{face} seat: marks {dx:+},{dy:+} off the middle ({m})" for dx, dy, m in seats(area)]
        if "row" in only and not solid:
            out += [f"{face} row: {a} between marks, {b} to the wall, {way}" for a, b, way in rows(area)]
        if "wall" in only and (drawing["solid"] or not solid):
            out += [f"{face} wall: {way} at {at}, off the half unit" for way, at in walls(drawing, solid)]
        if "step" in only:
            out += [f"{face} step: {off} at {x:.1f},{y:.1f} with a pen of {pen}" for pen, off, (x, y) in steps(drawing, solid)]
    return out


def names_of(shard):
    names = []
    importlib.import_module(f"icon_shards.{shard}").draw(lambda name, *_, **__: names.append(name))
    return names


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("names", nargs="*")
    parser.add_argument("--shard", help="every icon of one shard file")
    parser.add_argument("--only", default=",".join(KINDS), help="kinds to report, comma separated")
    args = parser.parse_args()
    masters = gen.masters()
    for name in args.names or (names_of(args.shard) if args.shard else masters):
        for line in report(masters[name], args.only.split(",")):
            print(f"{name}: {line}")
