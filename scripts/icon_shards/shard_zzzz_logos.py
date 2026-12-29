"""The marks of companies and their products (`scripts/icon_logos.txt`), each as its owner draws it.

A mark is known by its exact outline, so none is redrawn, given the pen of the set or made to follow a style: it is one plate, the
same in the outline and in the solid. What the set gives it is its size and its place, by one rule for all of them.
"""
from math import dist, pi

from icon_cut import _at, first, rail
from icon_logos import LOGOS
from icon_parts import steady
from icon_trace import fewer, loops

# How far the long side of a mark reaches, by how much of the square on that side its silhouette fills: a full square would look
# the largest of all and stops first. A disc, and what fills less than one, goes to the margin.
NEAR = .02        # as far as a circle may lie from the outline: a tenth of a pixel in a mark 80 px wide
REACH = (pi/4, 14.), (1., 13.)
DUST = .003       # what is smaller was left there by whoever drew the file: a thirteenth of a pixel at 80 px
MOST = 533        # points of one way in the record of a drawing


def _band(points):
    """The tightest band around them."""
    points, band = sorted(set(points)), []
    for sweep in (points, points[::-1]):
        side = []
        for x, y in sweep:
            while len(side) > 1 and (side[-1][0]-side[-2][0])*(y-side[-2][1])-(side[-1][1]-side[-2][1])*(x-side[-2][0]) <= 0:
                side.pop()
            side.append((x, y))
        band += side[:-1]
    return band


def _seen(ways):
    """Points along lines and circles, close enough together to measure them by."""
    for way in ways:
        for s in way:
            n = max(1, int(abs(s[4])*16)) if s[0] == "A" else 1
            yield from (_at(s[1], s[2], s[3]+s[4]*i/n) if s[0] == "A" else s[1] for i in range(n))


def _area(points):
    points = [*points]
    return abs(sum(a*q-p*b for (a, b), (p, q) in zip(points, points[1:]+points[:1])))/2


def fitted(d):
    """The outline of an SVG path on the square of the set, its box in the middle."""
    # (measured on a square of its own first, for a circle that is near enough is near in units of the set)
    rough = _band(_seen(loops(d)))
    box = lambda points: [f(axis) for axis in zip(*points) for f in (min, max)]
    x0, x1, y0, y1 = box(rough)
    side = max(x1-x0, y1-y0)
    full = _area(rough)/side**2
    (disc, far), (square, near) = REACH
    scale = (far+(near-far)*max(0, full-disc)/(square-disc))/side
    # (a hair off the middle: what lies right between two steps of the record would go up or down by the last digit of a machine)
    x, y = (8+1e-6-scale*(a+b)/2 for a, b in ((x0, x1), (y0, y1)))
    return [fewer(way, NEAR) for way in loops(d, scale, x, y) if _area(_seen([way])) > DUST]


def _told(way):
    """A way that has more points than a record can tell, in two that share a short line across it: what lies in one of them and not in
    the other is what lay in the whole."""
    if len(rail(way, True)) <= MOST:
        return [way]
    n, a = len(way), first(way[0])
    cut = min(range(n//3, n-n//3), key=lambda i: dist(a, first(way[i])))
    b = first(way[cut])
    return _told(way[:cut]+[("L", b, a)])+_told(way[cut:]+[("L", a, b)])


def draw(add):
    for name, d in LOGOS.items():
        add(name, 'square', *steady(0, [part for way in fitted(d) for part in _told(way)]), pivots=[(8, 8)], body=(), given=True)
