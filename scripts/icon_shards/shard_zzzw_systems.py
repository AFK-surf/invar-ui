"""The mark of Linux, taken over from an app that has shown it for its machines. The marks of companies are in `shard_zzzz_logos`.

It keeps the outline it had there, on a grid of 24, and takes the pen of the set.
"""
from math import dist

from icon_cut import _back, area, disc, first, inked, join, last, plates, rail, ribbon
from icon_trace import loops

GRID = 16/24      # the drawing was made on 24 units


def _run(d):
    """One path of lines and bends, as segments of the set's grid."""
    return loops(d, GRID, shut=False)[0]


def _body(d):
    """A closed path as a shape, its outside on the side the kit wants."""
    loop = _run(d)
    return [loop if area(loop) > 0 else [_back(s) for s in reversed(loop)]]


def _shut(shape):
    """A line drawn wide, the hair's breadth its sides leave open at a slight bend closed by a line."""
    return [[x for s, t in zip(loop, loop[1:]+loop[:1]) for x in (s, *([("L", last(s), first(t))] if dist(last(s), first(t)) > 1e-6 else []))]
            for loop in inked(shape)]


def draw(add):
    # The sitting penguin, line for line the one the app has shown: hood and wings, eyes, bill and feet are masses, and the belly is
    # a line between the wings.
    coat, bill, *feet = (_body(d) for d in (
        "M12 1.8C15.2 1.8 17.2 4.1 17.5 7.7C17.8 10.8 21.8 13.1 21.6 16.6C21.5 17.8 20 17.2 18.8 16.1C17.1 14.6 16.4 12.1 15.3 10.9C16.3 9.5 16 6.4 14.4 6"
        "C13.1 5.7 12.2 7 12.2 8.8C11.8 7.1 11.3 6.1 10.3 6.1C8.8 6.1 8.5 8.8 9.1 10.6C7.5 12.4 7 14.7 5.2 16.3C3.9 17.5 2.3 18 2.4 16.5C2.5 13.2 6.3 10.8 6.6 7.9"
        "C6.9 4.9 8.2 1.8 12 1.8Z",
        "M9.1 10.6Q11.8 8.7 14.9 10.3Q15.2 10.6 14.7 11Q13.5 11.8 12.3 12.2Q11.5 12.4 10.9 12L9.1 11Q8.8 10.8 9.1 10.6Z",
        "M8.1 17.2C7.5 16.3 6.5 16.5 5.9 17.3L5.1 18.2L3.4 18.8Q2.1 19.4 3.1 20.4L7.6 22Q9.9 22.6 9.6 20.5Q9.3 18.9 8.1 17.2Z",
        "M16.1 17.2Q17 15.9 18 17L19 18.1L20.7 18.6Q22 19.1 21.1 20.2L16.6 21.9Q14.3 22.6 14.5 20.6Q14.8 18.7 16.1 17.2Z"))
    eyes = [disc(x*GRID, y*GRID, r*GRID) for x, y, r in ((10.4, 8.5, .75), (14.1, 8.4, .8))]
    belly = _shut(ribbon(rail(_run("M6.3 13.6C4.9 17.8 7.8 20.4 11.8 20.5C16 20.6 19.1 18.2 17.7 13.7")), 1.75*GRID))
    add('linux-logo', 'square', *plates(0, join(coat, bill, belly, *feet), *eyes), pivots=[(8, 14)])
