"""The letters B to Y in a square, and the trademark."""


from math import cos, radians, sqrt

from icon_bodies import carved
from icon_geom import bearing, circle_arc, line, polar
from icon_parts import curve
from icon_shards.shard_zc_text_math import SQUARE


def _s(part, *pts):
    return 'S', part, 0, list(pts)


def letter_s(mid, shoulder=2.25, side=1.25, spine=3.0, slope=9, high=3.0, turn=30, mouth=-42):
    """An S 2*`high` tall, the same turned about its middle: a wide shoulder, a tight side and a flat spine, each circle inside the next."""
    d = shoulder-side
    y = mid-high+shoulder-d*cos(radians(turn))
    hub = polar(8, mid, spine, slope-90)
    x = hub[0]-sqrt((spine-side)**2-(y-hub[1])**2)
    top = polar(x, y, d, 90-turn)
    leaves = bearing(hub, (x, y))
    half = [circle_arc(*top, shoulder, mouth, -90-turn), circle_arc(x, y, side, -90-turn, leaves-360 if leaves > 0 else leaves),
            circle_arc(*hub, spine, leaves, slope+90)]
    return half+[[(16-u, 2*mid-v) for u, v in run[::-1]] for run in half[::-1]]


def round_o(x, top, foot, r=2.5):
    """The ring of the O and the Q. It stops a hair before it is shut: a line that is shut is a plate where it is cut out of a solid."""
    mid = (top+foot)/2
    return curve(1, line((x+r, mid), (x+r, foot-r)), circle_arc(x, foot-r, r, 0, 180), line((x-r, foot-r), (x-r, top+r)),
                 circle_arc(x, top+r, r, 180, 360), line((x+r, top+r), (x+r, mid-.01)))


def small_letters(top=5.0, foot=11.0):
    """Capital letters B-Y matching square-letter-a and square-letter-z."""
    mid = (top + foot) / 2  # 8.0
    # From 5.75 to 10.25; the round ones, H, M, N, T, U, V, W and Y a little wider, the I narrower.
    return {
        'b': [
            _s(1, (5.75, top), (5.75, foot)),
            curve(1, line((5.75, top), (8.5, top)), circle_arc(8.5, top+1.5, 1.5, -90, 90), line((8.5, mid), (5.75, mid))),
            curve(1, line((5.75, mid), (8.75, mid)), circle_arc(8.75, foot-1.5, 1.5, -90, 90), line((8.75, foot), (5.75, foot))),
        ],
        'c': [
            curve(1, circle_arc(8.25, top+2.5, 2.5, -45, -180), line((5.75, top+2.5), (5.75, foot-2.5)), circle_arc(8.25, foot-2.5, 2.5, 180, 45)),
        ],
        'd': [
            _s(1, (5.75, top), (5.75, foot)),
            curve(1, line((5.75, top), (7.75, top)), circle_arc(7.75, top+2.5, 2.5, -90, 0), line((10.25, top+2.5), (10.25, foot-2.5)),
                  circle_arc(7.75, foot-2.5, 2.5, 0, 90), line((7.75, foot), (5.75, foot))),
        ],
        'e': [
            _s(1, (10.25, top), (5.75, top), (5.75, foot), (10.25, foot)),
            _s(1, (5.75, mid), (9.25, mid)),
        ],
        'f': [
            _s(1, (10.25, top), (5.75, top), (5.75, foot)),
            _s(1, (5.75, mid), (9.25, mid)),
        ],
        'g': [
            # A round letter is of circles of 2.5, a unit wider than the 0. The bar ends in the middle, so the mouth over it stays open.
            curve(1, circle_arc(8, top+2.5, 2.5, -50, -180), line((5.5, top+2.5), (5.5, foot-2.5)), circle_arc(8, foot-2.5, 2.5, 180, 0), line((10.5, foot-2.5), (10.5, mid))),
            _s(1, (10.5, mid), (8.5, mid)),
        ],
        'h': [
            _s(1, (5.75, top), (5.75, foot)),
            _s(1, (10.25, top), (10.25, foot)),
            _s(1, (5.75, mid), (10.25, mid)),
        ],
        'i': [
            # Serifed capital I to stay distinct from lowercase square-info.
            _s(1, (6.5, top), (9.5, top)),
            _s(1, (8.0, top), (8.0, foot)),
            _s(1, (6.5, foot), (9.5, foot)),
        ],
        'j': [
            _s(1, (6.75, top), (9.75, top)),
            curve(1, line((9.75, top), (9.75, foot - 1.75)), circle_arc(8.0, foot - 1.75, 1.75, 0, 175)),
        ],
        'k': [
            # The arm runs down at 45 degrees and the leg starts on its axis.
            _s(1, (5.75, top), (5.75, foot)),
            _s(1, (10.25, top), (5.75, top+4.5)),
            _s(1, (7.75, top+2.5), (10.25, foot)),
        ],
        'l': [
            _s(1, (6.25, top), (6.25, foot), (10.0, foot)),
        ],
        'm': [
            # Wider than the N, and its middle comes down no further than half its height: that is what keeps its three whites open.
            _s(1, (5.25, foot), (5.25, top), (8, mid), (10.75, top), (10.75, foot)),
        ],
        'n': [
            _s(1, (5.75, foot), (5.75, top), (10.25, foot), (10.25, top)),
        ],
        'o': [
            # A unit wider than the 0.
            round_o(8, top, foot),
        ],
        'p': [
            _s(1, (5.75, foot), (5.75, top)),
            curve(1, line((5.75, top), (8.5, top)), circle_arc(8.5, top+1.75, 1.75, -90, 90), line((8.5, top+3.5), (5.75, top+3.5))),
        ],
        'q': [
            # The O with a tail that crosses it once, square to its line.
            round_o(8, top, foot),
            _s(1, (9, foot-1.5), (10.5, foot)),
        ],
        'r': [
            _s(1, (5.75, foot), (5.75, top)),
            curve(1, line((5.75, top), (8.5, top)), circle_arc(8.5, top+1.75, 1.75, -90, 90), line((8.5, top+3.5), (5.75, top+3.5))),
            _s(1, (8.25, top+3.5), (10.25, foot)),
        ],
        's': [curve(1, *letter_s(mid))],
        't': [
            _s(1, (5.5, top), (10.5, top)),
            _s(1, (8.0, top), (8.0, foot)),
        ],
        'u': [
            curve(1, line((5.75, top), (5.75, foot - 2.25)), circle_arc(8.0, foot - 2.25, 2.25, 180, 0), line((10.25, foot - 2.25), (10.25, top))),
        ],
        'v': [
            _s(1, (5.5, top), (8.0, foot), (10.5, top)),
        ],
        'w': [
            # The widest letter: four strokes need a unit of white between them.
            _s(1, (4.75, top), (6.25, foot), (8, top+1.75), (9.75, foot), (11.25, top)),
        ],
        'x': [
            # Narrower taller X to stay distinct from x-circle / x-square.
            _s(1, (6.0, top), (10.0, foot)),
            _s(1, (10.0, top), (6.0, foot)),
        ],
        'y': [
            _s(1, (5.5, top), (8.0, mid), (10.5, top)),
            _s(1, (8.0, mid), (8.0, foot)),
        ],
    }


def letters_in_squares(add):
    for name, lines in small_letters().items():
        add(f'square-letter-{name}', 'square', SQUARE, *carved(lines, True), pivots=[(8, 8)] * 2)


def marks(add):
    # trademark: TM in small-cap height.
    add('trademark', 'strip',
        _s(0, (1.75, 4.75), (5.75, 4.75)),
        _s(0, (3.75, 4.75), (3.75, 11.25)),
        _s(0, (8.75, 11.25), (8.75, 4.75), (11.5, 8), (14.25, 4.75), (14.25, 11.25)))


def draw(add):
    letters_in_squares(add)
    marks(add)
