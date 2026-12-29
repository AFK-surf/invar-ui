"""What a colour icon is made of: layers of one shape and one paint, laid from the back to the front.

The shapes are those of the outline set (`icon_cut`, `icon_bodies`): straight lines and true circles on the 16-unit square.
What is added here is light. A thing is a `plate`: a fill that is lighter at the top, and an even line along the inside of its
edge. A sign on it is a `mark`: white, with a small soft shadow that never leaves the plate it lies on.
"""
from math import atan2, ceil, cos, floor, hypot, pi, sin, tan

import icon_cut
from icon_cut import PEN, _at, bar, box, disc, first, grow, inked, last, poly, ribbon, shift, solid
from icon_geom import fillet_chain
import gen_invar_icons as mono

from .paints import HUES

RIM = (.05, .1, .16, .23, .31, .42)  # the edge of a plate turns away from the light: these steps from its outside in
HAIR = .13      # the finest line there is: a seam, the light on an edge
DROP = .22      # how far a shadow falls
SWELL = 8       # and how many steps the light on a body takes to die away
SOFT = (.02, .05, .09, .14, .2, .27)  # a shadow is these steps of its shape on each other, so it needs no blur


ALWAYS, FINE, SMALL = range(3)  # drawn at every size; from 24 pt; only under it, in place of what is fine


def _eased(op):
    """`op` where an edge of the one may lie on an edge of the other: the second gives way by less than can be seen."""
    def run(a, b, *more):
        for d in (0, .003, .007):
            try:
                out = op(a, grow(inked(b), d) if d else b)
                return run(out, *more) if more else out
            except ValueError as e:
                if "lie on each other" not in str(e):
                    raise
                wrong = e
        raise wrong
    return run


common, cut, join = map(_eased, (icon_cut.common, icon_cut.cut, icon_cut.join))


class Layer:
    """One shape in one paint."""
    def __init__(self, shape, paint, when=ALWAYS):
        self.shape, self.paint, self.when = inked(shape), paint, when


def _own(kind, over):
    """The shade that belongs to a paint: a colour has its own, metal and paper share the grey one."""
    hue = (over or "").split("_")[0]
    return f"{kind}_{hue}" if hue in HUES else f"{kind}_dark" if hue in ("graphite", "leather") and kind in ("rim", "swell", "sink") else kind


class Rim(Layer):
    """The shade along the inside of a plate's edge, as even bands from the outside in, each over the one before."""
    def __init__(self, shape, over=None, steps=RIM, kind="rim"):
        super().__init__(shape, _own(kind, over))
        self.steps, last = [], _box(self.shape)
        for d in steps:
            try:
                inner = grow(self.shape, -d)
            except ValueError:  # a thin part closes: the bands before it are its whole depth
                break
            now = _box(inner)
            if now[0] < last[0] or now[1] < last[1] or now[2] > last[2] or now[3] > last[3]:  # it has closed, and turned inside out
                break
            last = now
            self.steps.append([_reversed(l) for l in inner])


def _reversed(loop):
    return [("L", s[2], s[1]) if s[0] == "L" else ("A", s[1], s[2], s[3]+s[4], -s[4]) for s in reversed(loop)]


def plate(shape, paint, rim=True):
    """A body: its colour, the light and the shade that bend round it, and its edge."""
    return [Layer(shape, paint), *(swell(shape, paint) if rim else []), *([Rim(shape, paint)] if rim else [])]


def swell(shape, over=None, most=1.5, n=SWELL):
    """What makes a body of a flat shape: from its edge inwards the light above dies away, and the shade below. A small part
    has none, it would be a blur, and paper is flat."""
    deep = min(most, _least(inked(shape))*.22)
    if deep < .35 or (over or "").startswith(("paper", "white", "tape")):
        return []
    steps = [deep*(i/n)**1.35 for i in range(1, n+1)]
    return fine(*[r for kind in ("swell", "sink") for r in (Rim(shape, over, steps, kind),) if r.steps])


def _box(shape):
    """What a shape takes up: left, top, right and bottom."""
    pts = []
    for s in (s for loop in shape for s in loop):
        if s[0] == "L":
            pts += s[1:3]
            continue
        a, b = sorted((s[3], s[3]+s[4]))
        pts += [_at(s[1], s[2], t) for t in (a, b, *(k*pi/2 for k in range(ceil(a/(pi/2)), floor(b/(pi/2))+1)))]
    return [f(p[i] for p in pts) for f in (min, max) for i in (0, 1)]


def _least(shape):
    """The lesser side of what a shape takes up."""
    x0, y0, x1, y1 = _box(shape)
    return min(x1-x0, y1-y0)


def cast(shape, on, over=None, drop=DROP, soft=SOFT):
    """The shadow of `shape`, cut to the plate `on` it falls on, which is painted `over`."""
    out = []
    k = min(1, max(.5, _least(inked(shape))/6))  # what is small lies closer: a wide shadow round it is dirt
    for d in reversed(soft):
        try:
            step = shift(inked(shape), 0, drop*k)
            step = grow(step, d*k if d > soft[0] else d)
        except ValueError:  # a neck of the shape closes: the steps nearer to it are enough
            continue
        out.append(Layer(common(step, inked(on)) if on else step, _own("shade", over), FINE if d > SOFT[0] else ALWAYS))
    return out


def mark(shape, on, over=None, paint="white"):
    """A sign that lies on a plate."""
    return cast(shape, on, over)+[Layer(shape, paint)]


def only(when, *layers):
    for l in layers:
        l.when = when
    return layers


def fine(*layers):
    return only(FINE, *layers)


def small(*layers):
    return only(SMALL, *layers)


def melted(shape, r):
    """Parts that are one piece: where they meet, the hollow between them is filled to a radius of `r`."""
    return grow(grow(shape, r), -r)


def lit(shape, dy=HAIR, paint="gleam", inset=0., dx=0.):
    """The light along the edges of a sheet that look up (`dy` under zero: that look down)."""
    s = grow(inked(shape), -inset) if inset else inked(shape)
    return Layer(cut(s, grow(shift(s, dx, dy), .004)), paint, FINE)


def crown(shape):
    """The faint light just inside the upper edge of a thing's outside, under the shade of the edge itself."""
    return lit(shape, paint="gleam_soft", inset=.12)


def seam(p, q, on=None, over=None, light=True):
    """Two parts that meet: a dark hair, and the light on the edge beside it."""
    d = hypot(q[0]-p[0], q[1]-p[1])
    nx, ny = -(q[1]-p[1])/d*HAIR, (q[0]-p[0])/d*HAIR
    if ny < 0 or (ny == 0 and nx < 0):
        nx, ny = -nx, -ny
    hair = lambda ox, oy: bar((p[0]+ox, p[1]+oy), (q[0]+ox, q[1]+oy), HAIR, False)
    out = [Layer(hair(0, 0), _own("seam", over)), *([Layer(hair(nx, ny), "gleam", FINE)] if light else [])]
    if on:
        for l in out:
            l.shape = common(l.shape, inked(on))
    return out


def knob(cx, cy, r, on, over=None, foot="silver", top="white", top_share=.66):
    """A turned piece: a bevel and the flat on it."""
    return [*cast(disc(cx, cy, r), on, over), Layer(disc(cx, cy, r), foot), Rim(disc(cx, cy, r)), Layer(disc(cx, cy, r*top_share), top)]


def glow(cx, cy, r0, r1, on, paint="glow", n=14):
    """Light that fades from a small round thing."""
    return [Layer(common(disc(cx, cy, r0+(r1-r0)*i/n), on), paint, FINE) for i in range(n, 0, -1)]


def thing(shape, paint):
    """A plate that is the outside of the icon: with the light on its upper edge."""
    return [*plate(shape, paint), crown(shape)]


# ---------------------------------------------------------------- shapes
def master(name):
    """The outside of an icon of the outline set."""
    parts = mono.master(name)["parts"]
    return solid(next(pts for op, _, _, pts in parts if op in "VP"))


def axis(name, i=0):
    """The `i`th pen line of an icon of the outline set, as the points it runs through."""
    return [pts for op, _, _, pts in mono.master(name)["parts"] if op == "U"][i]


def inked_line(name, i=0):
    """What a closed pen line of the outline set covers, filled."""
    return grow(solid(axis(name, i)), PEN/2)


def bent(points, w=1.25):
    """A line with a bend. Its elbow is round outside, as its ends are, and sharp inside."""
    thin = .02
    return grow(ribbon(fillet_chain(points, [0]+[2*thin]*(len(points)-2)+[0]), thin), (w-thin)/2)


def track(cx, cy, r, w=HAIR):
    """A hair round a circle, `r` to its inside."""
    return cut(disc(cx, cy, r+w), disc(cx, cy, r))


def groove(cx, cy, r, over=None):
    """A turned line: dark, and the light inside it."""
    return fine(Layer(track(cx, cy, r), _own("seam", over)), Layer(track(cx, cy, r-HAIR), "gleam"))


def tick(cx, cy, r, length, w, angle):
    """A mark that ends on a circle."""
    c, s = cos(angle*pi/180), sin(angle*pi/180)
    return bar((cx+(r-length)*c, cy+(r-length)*s), (cx+r*c, cy+r*s), w)


def oval(cx, cy, a, b, n=9):
    """A round seen from the side: `a` wide and `b` high from its middle, each quarter `n` circles that touch."""
    t = [pi/2*i/n for i in range(n+1)]
    way = [atan2(a*sin(q), b*cos(q)) for q in t]
    radii = [hypot(a*(cos(p)-cos(q)), b*(sin(q)-sin(p)))/(2*sin((v-u)/2)) for p, q, u, v in zip(t, t[1:], way, way[1:])]
    # Those radii end a hair beside the top. Each gives way by its size until they meet it.
    run = [(cos(u)-cos(v), sin(v)-sin(u)) for u, v in zip(way, way[1:])]
    off = a-sum(r*x for r, (x, _) in zip(radii, run)), b-sum(r*y for r, (_, y) in zip(radii, run))
    m = [[sum(r*r*p[i]*p[j] for r, p in zip(radii, run)) for j in (0, 1)] for i in (0, 1)]
    d = m[0][0]*m[1][1]-m[0][1]*m[1][0]
    u, v = (off[0]*m[1][1]-off[1]*m[0][1])/d, (off[1]*m[0][0]-off[0]*m[1][0])/d
    radii = [r+r*r*(p[0]*u+p[1]*v) for r, p in zip(radii, run)]
    turns = [(r, q-p) for r, p, q in zip(radii, way, way[1:])]
    at, out, p = 0., [], (cx+a, cy)
    for r, sweep in turns+turns[::-1]+turns+turns[::-1]:
        c = p[0]-r*cos(at), p[1]-r*sin(at)
        out.append(("A", c, r, at, sweep))
        at += sweep
        p = _at(c, r, at)
    return [out]


def sized(shape, k, about=(8, 8), to=None):
    """A shape `k` times as large; what stood at `about` stands at `to`."""
    to = to or about
    at = lambda p: (to[0]+(p[0]-about[0])*k, to[1]+(p[1]-about[1])*k)
    return [[("L", at(s[1]), at(s[2])) if s[0] == "L" else ("A", at(s[1]), s[2]*k, s[3], s[4]) for s in loop] for loop in inked(shape)]


def star(cx, cy, r, inner=.48, round_=.2, points=5):
    at = lambda i: (cx+(r if i % 2 == 0 else r*inner)*sin(pi*i/points), cy-(r if i % 2 == 0 else r*inner)*cos(pi*i/points))
    return solid(fillet_chain([at(i) for i in range(2*points)], [round_, round_*.6]*points, True))


# ---------------------------------------------------------------- the record `draw.pion` reads
BASE, FIRST = 89, 35


def _char(v):
    return chr(FIRST+v)


def _word(v):
    # (one half goes up on every machine: their sines differ in the last place)
    v = floor(v+.5+1e-6)
    assert 0 <= v < BASE*BASE, v
    return _char(v//BASE)+_char(v % BASE)


def _point(p):
    return "".join(_word((v+6)*256) for v in p)


def _halves(s):
    """An arc of more than half a turn is two."""
    n = 1
    # (a hair over the bound: one right on it is whole on every machine)
    while abs(s[4])/n > pi*.75+1e-6:
        n += 1
    return [("A", s[1], s[2], s[3]+s[4]*i/n, s[4]/n) for i in range(n)]


def _loops(shape):
    out = [_char(len(shape))]
    for loop in shape:
        pieces = [p for s in loop for p in ([s] if s[0] == "L" else _halves(s))]
        out.append(_word(len(pieces))+_point(first(pieces[0])))
        for p in pieces:
            if p[0] == "L":
                out.append("#"+_point(last(p)))
            else:
                out.append("$"+_point(last(p))+_word((tan(p[4]/4)+1)*3960))
    return "".join(out)


def record(layers, paints):
    """How many layers; each its kind (when it is drawn, and 3 more for a rim), its paint and its loops, a rim's bands after them."""
    out = [_word(len(layers))]
    for l in layers:
        rim = isinstance(l, Rim)
        out.append(_char(l.when+(3 if rim else 0))+_word(paints.index(l.paint))+_loops(l.shape))
        if rim:
            out.append(_char(len(l.steps))+"".join(_loops(s) for s in l.steps))
    return "".join(out)
