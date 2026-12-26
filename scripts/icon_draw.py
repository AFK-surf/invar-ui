"""What `invar.pion` draws, as geometry: the same rounding, insets, cuts and strikes, at any pen.

The generator and the strict check measure walls with `wall`, which needs nothing but the
standard library. `drawn` gives the whole icon as one area, for the offline aids, and needs
shapely. Round caps and the default corner; the sharp setting is the renderer's own.
`python3 scripts/icon_draw.py overview-light.png [pen] [--filled]` compares it with a native
overview picture (needs numpy and OpenCV too) and names the icons that differ.
"""
import math

from icon_geom import clockwise_shell
from icon_quality import HEAVIEST, HOLDS, PEN, box, brought, dots_along, heavier, lines_alone, segment, strike_air, within

LIGHTEST = 1.
RATIO, RUNG = .25, .25  # corner radius of a frame against its side, one step of the radius ladder
FIT = dict(arrow=10, tick=10, cross=10, chevron=10, diagonal=10, letter=12)
WALL, OVERRUN, SEAM, SOFT = 2.25, 4., 2/3, .9  # invar_wall and its neighbours, in units of 16
SLIM = .125  # invar_slim_share: what a slim plate gives up of its width on either side


def curve(pts, n=16):
    return dots_along(pts, n)


def rounded(pts, closed, radius, inset, crown=1.):
    """`invar_path`: every edge moved in by `inset`, every corner a true arc that fits its edges."""
    n, out = len(pts), []
    turn = -1. if sum(p[0]*q[1]-q[0]*p[1] for p, q in zip(pts, pts[1:]+pts[:1])) < 0 else 1.
    middle = (min(p[1] for p in pts)+max(p[1] for p in pts))/2
    for i, (x, y) in enumerate(pts):
        (jx, jy), (kx, ky) = pts[i-1], pts[(i+1) % n]
        want = radius*crown if y < middle else radius
        l, h = math.hypot(x-jx, y-jy), math.hypot(kx-x, ky-y)
        if l*h <= 0:
            continue
        u, v, w, z = (x-jx)/l, (y-jy)/l, (kx-x)/h, (ky-y)/h
        if not closed and i in (0, n-1):
            a, b = (w, z) if i == 0 else (u, v)
            out.append((x-turn*b*inset, y+turn*a*inset))
            continue
        d = 1+u*w+v*z
        if d < .125:
            out.append((x, y))
            continue
        cross = u*z-v*w
        ratio, bend = abs(cross)/d, -1. if cross*turn < 0 else 1.
        x, y = x-turn*(v+z)*inset/d, y+turn*(u+w)*inset/d
        if not closed:
            l, h = l*2 if i == 1 else l, h*2 if i == n-2 else h
        r = 0.
        if ratio > 0:
            room = .45*min(l, h)/ratio
            r = (want if want <= room else room if room < RUNG else int(room/RUNG+.001)*RUNG)-bend*inset
        if r <= 0 or ratio < .001:
            out.append((x, y))
            continue
        weight = math.sqrt(d/2)
        for j in range(25):
            t = j/24
            a, b = (1-t)**2, t*t
            f = r*ratio/(a+b+2*weight*t*(1-t))
            out.append((x+f*(w*b-u*a), y+f*(z*b-v*a)))
    return out


def anchored(raw, path, inset):
    """`invar_anchor`: stretched so that the ink reaches the box the drawing gives."""
    axes = []
    for rough, fine in zip(zip(*raw), zip(*path)):
        lo, hi, a, b = min(rough), max(rough), min(fine), max(fine)
        axes.append([lo+inset+(v-a)*(hi-lo-2*inset)/(b-a) for v in fine] if b > a and hi-lo > 2*inset else fine)
    return list(zip(*axes))


def wall(op, side, pts, pen):
    """The centre line of a closed frame at one pen, as points without the first again at the end."""
    half = pen/2
    if op in "CH":
        (x, y), (r, _) = pts[:2]
        return [(x+(r-half)*math.cos(a*math.pi/48), y+(r-half)*math.sin(a*math.pi/48)) for a in range(96)]
    if op == "B":
        return anchored(pts, rounded(pts, True, max(half, RATIO*side), half, getattr(side, "crown", 1.)), half)
    if op == "V":
        line = curve(clockwise_shell(pts))[:-1]
        return anchored(line, line, half)
    return None


def nearest(p, line):
    """How near a point comes to a closed line, squared, and to which of its edges, by the number of the edge's end.
    Asked some ten thousand times for a set, so it is worked out in place."""
    x,y = p
    best,at,(ax,ay) = math.inf,0,line[-1]
    for i,(bx,by) in enumerate(line):
        u,v,w,z = bx-ax,by-ay,x-ax,y-ay
        size,along = u*u+v*v,u*w+v*z
        if along > 0:
            t = along/size if along < size else 1.
            w,z = w-t*u,z-t*v
        if w*w+z*z < best:
            best,at = w*w+z*z,i
        ax,ay = bx,by
    return best,at


def depth(p, line):
    """How far a point lies inside a closed line."""
    return math.sqrt(nearest(p, line)[0])*(1 if within(p, line) else -1)


class Wall:
    """A closed frame as it is drawn: its outer edge, and the line its pen follows at the boldest and at the lightest.
    The corners are round and slanted sides stand a little off the drawing, so the drawing itself is no measure."""
    def __init__(self, op, side, pts):
        self.edge = curve(pts, 12)[:-1] if op == "V" else (
            list(pts) if op == "B" else wall(op, side, pts, 0))
        self.bold, self.light = wall(op, side, pts, HEAVIEST), wall(op, side, pts, LIGHTEST)
        self.box = box(self.edge)

    def deep(self, p, inner):
        """How far a point lies in from the outer edge, seen from the pen whose cap shows first on that side."""
        return depth(p,self.bold)+HEAVIEST/2 if inner else depth(p,self.light)+LIGHTEST/2

    def goal(self, p, back, inner):
        """How deep a round end stops. From inside, half the boldest pen, from outside half the lightest: it is covered
        at every pen. A slanting line goes further, or the shoulder of its cap leaves a nick in the corner."""
        line = self.bold if inner else self.light
        at = nearest(p,line)[1]
        (a,b),(c,d) = line[at-1],line[at]
        slant = abs((p[0]-back[0])*(c-a)+(p[1]-back[1])*(d-b))/(math.dist(p,back)*math.dist((a,b),(c,d)) or 1)
        return min(HEAVIEST/2,PEN-PEN/2*slant) if inner else max(LIGHTEST/2,PEN/2*slant)


def reached(op, side, pts, pen, family, whole=False):
    """An `L` at one pen: what lies far out moves so that its round end keeps the edge of the box. In a sign of lines alone
    (`whole`) every line moves by the same rule, wherever it lies."""
    if not whole and op not in ("LTF" if family in FIT else "L"):
        return pts
    half, span = pen/2, FIT.get(family, 14)
    side = 0 if whole or family in FIT else span*.32
    k = (span/2-half)/(span/2-PEN/2)
    return [tuple(8+(v-8)*k if abs(v-8) >= side else v for v in p) for p in pts]


def fitted(lines, span, pen, across=False):
    """`invar_fit_axes`: lines brought to a span as one."""
    xs, ys = [x for s in lines for x, _ in s], [y for s in lines for _, y in s]
    f = (span-pen)/(max(xs)-min(xs) if across else max(max(xs)-min(xs), max(ys)-min(ys)))
    cx, cy = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2
    return [[(8+(x-cx)*f, y if across else 8+(y-cy)*f) for x, y in s] for s in lines]


def interior_run(run, parts):
    """A free mark inside a closed frame can retreat as the stroke grows.

    A divider connected to a wall, a silhouette or a cut keeps its anchors.
    Determine containment on the master, independently of part filters.
    """
    kind, _, _, points = run
    if kind not in "GQSUKHDPLT":
        return False
    if kind in "KHD":
        (x,y),(r,_) = points[:2]
        points = [(x-r,y-r),(x+r,y+r)]
    for shell, _, _, outer in parts:
        # A nominal round cap can touch a 1.5-unit wall up to 2.25
        # units from its outside. Keep those intentional joins attached.
        edge = 2.25 if kind in "GQSULT" else 1.5
        if shell in "CH":
            (x,y),(r,_) = outer[:2]
            outer = [(x-r,y-r),(x+r,y+r)]
            if any(math.dist((x,y),p) > r-edge for p in points):
                continue
        elif shell not in "BV":
            continue
        elif shell == "B" and any(segment(p,a,b) < edge for p in points
                                  for a,b in zip(outer,outer[1:]+outer[:1])):
            continue
        xs,ys = zip(*outer)
        if all(min(xs)+edge < x < max(xs)-edge and
               min(ys)+edge < y < max(ys)-edge for x,y in points):
            return True
    return False


def held_end(run, siblings):
    """Of a free mark that begins or ends where another does, as one hand of a clock: which end that is, 0 or -1. It stays
    there as the mark draws in, or the two part under a bold pen. None: neither does, or both."""
    marks = [r for r in siblings if r is not run and r[0] in "GQSULT" and interior_run(r,siblings)]
    shared = [end for end in (0,-1) if any(min(math.dist(run[3][end],r[3][k]) for k in (0,-1)) < .02 for r in marks)]
    return shared[0] if len(shared) == 1 and math.dist(run[3][0],run[3][-1]) > .02 else None


def shrunk(op, pts, delta, held=None):
    """`invar_inset_symbol`: a free mark in a frame draws in as the pen grows past the usual one, towards its middle or the end
    of it that is held."""
    if delta <= 0:
        return pts
    if op in "CHDKO":
        return [pts[0], (pts[1][0]-delta, 0)] if pts[1][0] > 2*delta else pts
    xs, ys = zip(*pts)
    (cx, cy), reach = ((min(xs)+max(xs))/2, (min(ys)+max(ys))/2), max(max(xs)-min(xs), max(ys)-min(ys))/2
    if held is not None:
        (cx, cy), reach = pts[held], 2*reach
    k = 1-delta/reach if reach > 2*delta else 1.
    return [(cx+(x-cx)*k, cy+(y-cy)*k) for x, y in pts]


def arcs(op, pts, half, closed):
    """`invar_arc`."""
    leg = op == "Y"
    runs, out, inset = pts[1:-1] if leg else pts, [pts[0]] if leg else [], 0 if leg else half
    f = 1-inset/runs[1][0]
    (ox, oy) = runs[0]
    for (cx, cy), (rx, ry), (start, sweep) in zip(runs[::3], runs[1::3], runs[2::3]):
        x, y = ox+f*(cx-ox), oy+f*(cy-oy)
        out += [(x+rx*f*math.cos(start+sweep*k/64), y+ry*f*math.sin(start+sweep*k/64)) for k in range(65)]
    return out[:-1] if closed else out+([pts[-1]] if leg else [])


def barred(area, by):
    """A level or upright bar whose long sides move in by `by` while its tips stay: `invar_bar`."""
    import numpy as np
    from shapely import transform
    x0, y0, x1, y1 = area.bounds
    centre, reach = ((x0+x1)/2, (y0+y1)/2), ((x1-x0)/2, (y1-y0)/2)
    thick = min(reach)
    if not by or thick <= by:
        return area
    k = 1-by/thick

    def moved(points):
        out = points.copy()
        for axis in (0, 1):
            d, end = points[:, axis]-centre[axis], reach[axis]-thick
            tip = abs(d) > end
            out[tip, axis] = centre[axis]+(d*k if end <= 0 else np.sign(d)*(reach[axis]-(reach[axis]-abs(d))*k))[tip]
        return out
    return transform(area, moved)


def slimmed(area, side, pen, solid):
    """What a plate does as the pen changes: `invar_slim`, or what its `side` says (`HOLDS`, `BAR`)."""
    thin = (PEN-pen)/2
    if side:
        return barred(area, (side-HOLDS)*thin)
    if thin <= 0 or solid:
        return area
    # Its edge goes in as that of a line does, and by less where it is slim itself.
    return area.buffer(-min(thin, SLIM*4*area.area/area.length), join_style="mitre")


def drawn(drawing, solid=False, pen=PEN, only=None):
    """The ink of one icon as an area, or that of its run of this number alone, where the others put it."""
    from shapely import LineString, Point, Polygon
    from shapely.ops import unary_union

    half, replaced = pen/2, bool(drawing["solid"])
    solid = solid or bool(drawing.get("dark"))
    runs = drawing["solid"] if solid and replaced else drawing["parts"]
    hidden = drawing.get("hidden") or ()
    span, whole = FIT.get(drawing["family"], 14), lines_alone(runs)
    plates, strokes, cuts, body = Polygon(), [], [], any(op in "BCVHM" for op, *_ in runs) and solid

    def fill(area):
        nonlocal plates
        plates = plates.symmetric_difference(area)

    def carve():
        nonlocal plates
        if cuts:
            plates = plates.difference(unary_union(cuts))
            cuts.clear()
    for index, run in enumerate(runs):
        op, part, side, pts = run
        if part in hidden or only not in (None, index):
            continue
        free = interior_run(run, runs)
        inner = free or getattr(side, "crown", 1) == 0
        end = held_end(run, runs) if free and op not in "KHD" else None
        pts = reached(op, side, pts, pen, drawing["family"], whole)
        if op in "KD":
            r = pts[1][0]
            if pen < PEN and not (solid and body) and not plates.contains(Point(pts[0])):  # a disc gives up what a line does
                r = max(r-(PEN-pen)/2, min(r, .875))
            fill(Point(pts[0]).buffer(max(r, half*1.25 if pen > PEN and r > PEN/2 and not inner else half), 64))
            continue
        if op == "C" and not inner and not solid and pen > PEN and pts[1][0] <= 4.25:  # a small ring grows, or its hole closes
            pts = [pts[0], (pts[1][0]+(pen-PEN)/2, 0)]
        if inner and op not in "BCVHMP":  # a line draws in as it gets thicker, a mass keeps its size
            pts = shrunk(op, pts, half-PEN/2, end)
        if op in "CH":
            r = pts[1][0]
            if solid or 2*r-2*pen < pen/2:
                fill(Point(pts[0]).buffer(r, 64))
            else:
                line = wall(op, side, pts, pen)
                strokes.append(line+line[:1])
        elif op == "P":
            area = Polygon(curve(clockwise_shell(pts))).buffer(0)
            hole = not side and plates.contains(Point(pts[0]))
            fill(area if hole else slimmed(area, side, pen, solid and body))
        elif op in "BVM":
            line = wall(op, side, pts, pen) if op != "M" else arcs(op, pts, half, True)
            if solid:
                fill(Polygon(line).buffer(0).buffer(half, 32))
            else:
                strokes.append(line+line[:1])
        elif op == "A":
            ring = any(k == "J" and p == part for k, p, *_ in runs)
            line = rounded(pts, ring, max(half, RATIO*side), half, getattr(side, "crown", 1.))
            strokes.append(line+line[:1] if ring else line)
        elif op in "EY":
            line = arcs(op, pts, half, False)
            strokes += fitted([line], side, pen, True) if op == "E" and side else [line]
        elif op in "IO":  # a mark with a second place for the bolder pens
            way = 0 if solid else heavier(pen)
            mix = lambda a, b: tuple(u+(v-u)*way for u, v in zip(a, b))
            if op == "O":
                (x, y), (r, _) = mix(pts[0], pts[2]), mix(pts[1], pts[3])
                fill(Point(x, y).buffer(r, 64))
            elif not solid and not way:  # ink, on a plate as well
                strokes.append(pts[:2])
            else:
                line = [mix(a, b) for a, b in zip(pts[:2], pts[4:])]
                fill(LineString(line).buffer((PEN+(side-PEN)*way if way else pen)/2, 32))
        elif op in "XZJ":
            carve()
            if op == "Z":
                pts = fitted([pts[:2]], span, pen)[0]
            strokes, plates = struck(op, pts, side, pen, solid, body, strokes, plates)
        elif op in "GQ" and solid:
            line = list(pts) if op == "G" else curve(pts)
            if op == "Q" and math.dist(line[0], line[-1]) < 1e-6:
                cuts.append(Polygon(line).buffer(0))
                continue
            joined = False
            for end, back in ((0, 1), (-1, -2)) if not inner else ():
                if plates.boundary.distance(Point(line[end])) < WALL:
                    joined, (x, y), (u, v) = True, line[end], line[back]
                    d = math.dist((x, y), (u, v))
                    line[end] = (x+(x-u)/d*OVERRUN, y+(y-v)/d*OVERRUN)
            cuts.append(LineString(line).buffer(half*SEAM, cap_style="flat", join_style="mitre") if joined
                        else LineString(line).buffer(half, 32))
        elif op == "F" and solid:
            fill(Polygon(curve(pts)).buffer(half, 32))
        else:
            line = list(pts) if op in "LSG" else curve(pts)
            strokes += fitted([line], side, pen) if op == "U" and side else [line]
    carve()
    if strokes and brought(drawing):
        strokes = fitted(strokes, span, pen)
    return unary_union([plates, *(LineString(s).buffer(half, 32) for s in strokes)])


def struck(op, pts, side, pen, solid, body, strokes, plates):
    """`invar_clip`: a strike keeps the outline on its left as far as its own axis and leaves air on the right."""
    from shapely import LineString, Polygon
    a, b = pts[:2]
    side = side if op == "J" else strike_air(pen, side)
    length = math.dist(a, b)
    ux, uy = (b[0]-a[0])/length, (b[1]-a[1])/length
    left = lambda p: (p[0]-a[0])*uy-(p[1]-a[1])*ux
    if op == "J":
        far = 40
        keep = Polygon([(a[0]-ux*far+uy*s, a[1]-uy*far-ux*s) for s in (side, far)]+[(b[0]+ux*far+uy*s, b[1]+uy*far-ux*s) for s in (far, side)])
        test = lambda p: left(p) >= side
    else:
        band = LineString([a, b]).buffer(pen/2+side, 32)  # a plate keeps clear of the strike, a line on the left runs into it
        far = 40
        front = Polygon([(a[0]-ux*far, a[1]-uy*far), (b[0]+ux*far, b[1]+uy*far), (b[0]+ux*far-uy*far, b[1]+uy*far+ux*far), (a[0]-ux*far-uy*far, a[1]-uy*far+ux*far)])
        plates = plates.difference(band if solid and body else band.intersection(front))
        reach = pen+side
        test = lambda p: segment(p, a, b) >= reach or (not (solid and body) and left(p) >= 0)
    kept = []
    for line in strokes:
        run = []
        for p in LineString(line).segmentize(.02).coords:
            if test(p):
                run.append(p)
            else:
                kept += [run] if len(run) > 1 else []
                run = []
        kept += [run] if len(run) > 1 else []
    if op == "J":
        return kept, plates.intersection(keep)
    return kept+[[a, b]], plates


if __name__ == "__main__":
    import argparse

    import numpy as np

    import gen_invar_icons as gen
    from icon_proof import picture
    from icon_sheet import cells
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("render")
    parser.add_argument("pen", nargs="?", type=float, default=PEN)
    parser.add_argument("--filled", action="store_true")
    parser.add_argument("--least", type=float, default=.06, help="share of the ink that may differ")
    args = parser.parse_args()
    sheet, off = cells(args.render).astype(float), []
    assert sheet.shape[1] == 192, "a native overview at 24 pt has 4 pixels to a point"
    for (name, drawing), cell in zip(gen.masters().items(), sheet):
        ours = (255-picture(drawn(drawing, args.filled, args.pen), 96).astype(float))/235
        theirs = (255-cell[48:144, 48:144])/(255-22)
        gap = np.abs(ours-theirs)
        gap[gap < .25] = 0
        off.append((gap.sum()/max(ours.sum(), 1), name))
    off.sort(reverse=True)
    for share, name in off:
        if share > args.least:
            print(f"{name}: {share:.1%} of the ink differs")
    print(f"{sum(s <= args.least for s, _ in off)} of {len(off)} icons as the renderer draws them")
