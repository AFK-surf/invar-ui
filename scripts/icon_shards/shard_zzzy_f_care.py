"""The signs of a care label: washing, bleaching, drying, ironing. One tub, one frame and one iron, and a dot is as wide as the pen in all."""
from math import asin, cos, degrees, radians

from icon_bodies import CORNER, cross, seat
from icon_cut import AIR, HALO, apart, box, cut, disc, ease, grow, pen, plates, poly, rail, rails, ribbon, shell, trim
from icon_geom import chain, circle_arc, fillet_chain
from icon_parts import bend, ring_, yielding

ALL = box(-9, -9, 25, 25, 0)
# What is forbidden gives its lower right corner to a cross. A strike left each sign in loose pieces.
OFF = cross(*CORNER)
ROOM = seat(OFF)


def ripples(y, first, last, x=8, r=3, step=4):
    """The water: arcs of one circle that swing round `y`, from the `first` to the `last`. The one at `x` is a hollow."""
    a = degrees(asin(step/2/r))
    high = r*cos(radians(a))
    runs = [circle_arc(x+k*step, y+(high if k % 2 else -high), r, *((-90-a, -90+a) if k % 2 else (90+a, 90-a))) for k in range(first, last+1)]
    for one, two in zip(runs, runs[1:]):
        two[0] = one[-1]
    return chain(*runs)


def lowest(shape):
    return max(apart(shape), key=lambda s: max(y for _, y in rail(s[0], True)))


def spared(shape):
    """A solid with the corner of the cross cut out."""
    return ease(cut(shape, grow(ROOM)), .5)


def washed(add, name, dots=(), bars=(), top=2.75, foot=13, y=5):
    """A tub with its water. Filled, the water is a plate with a wavy edge and the walls stand over it as lines."""
    walls, under = bend([(1.5, top), (3, foot), (13, foot), (14.5, top)], [0, 2, 2, 0]), [pen((3, b), (13, b)) for b in bars]
    body = poly([(.75, top), (15.25, top), (13.75, foot+.75), (2.25, foot+.75)], [0, 0, 2.75, 2.75])
    water = max(trim(ripples(y, -1, 1), cut(ALL, grow(body, -1))), key=len)
    below = ease(lowest(cut(grow(body, -.5), ribbon(ripples(y, -3, 3), AIR))), .25)
    if name.endswith('off'):
        walls = rails(0, trim(walls[3], grow(ROOM, HALO)))
        return add(name, 'square', *walls, ('U', 0, 0, water), *OFF, pivots=[(8, 8), CORNER], solid=(*walls, *plates(0, spared(below)), *OFF))
    add(name, 'square', walls, ('U', 0, 0, water), *plates(0, *dots), *under, solid=(walls, *plates(0, cut(below, *dots)), *under))


def tubs(add):
    row = lambda y: [disc(x, y, .75) for x in (6.25, 9.75)]
    washed(add, 'care-wash', y=5.5)
    washed(add, 'care-wash-30', [disc(8, 9.25, .75)])
    washed(add, 'care-wash-40', row(9.25))
    washed(add, 'care-wash-60', row(7.75)+row(10.5), y=4.75)
    washed(add, 'care-wash-gentle', bars=[13.75], top=2, foot=11, y=4.5)
    washed(add, 'care-wash-delicate', bars=[11.25, 13.75], top=1.75, foot=8.75, y=3.75)
    washed(add, 'care-wash-off')


def bleach(add):
    # Both stripes run beside the left wall, and the three whites are about as wide as each other.
    corners, slope = [(8, .5), (15.5, 14.25), (.5, 14.25)], 13.75/7.5
    whole = poly(corners, 1.5)
    add('care-bleach-oxygen', 'triangle', *shell(0, whole),
        *[('G', 0, 0, [(x, 13.5), (e, 13.5-slope*(e-x))]) for x, e in ((5.25, 9.65), (8.75, 11.4))])
    add('care-bleach-off', 'triangle', *rails(0, yielding(whole, ROOM)), *OFF, pivots=[(8, 8), CORNER], solid=(*plates(0, spared(whole)), *OFF))


def dryers(add):
    square = box(1.5, 1.5, 14.5, 14.5, 3)
    frame = shell(0, square)
    for name, xs in (('', ()), ('-low', (8,)), ('-medium', (6.75, 9.25))):
        add('care-tumble-dry'+name, 'square', *frame, ring_(8, 8, 4.25), *plates(0, *[disc(x, 8, .75) for x in xs]))
    # The line hangs flat, so it meets the walls steeply.
    add('care-line-dry', 'square', *frame, ('Q', 0, 0, max(trim(circle_arc(8, -1.5, 9, 45, 135), cut(ALL, grow(square, -1))), key=len)))
    add('care-drip-dry', 'square', *frame, *[('G', 0, (0, 0), [(x, 5), (x, 11)]) for x in (5.25, 8, 10.75)])
    add('care-shade-dry', 'square', *frame, *[('G', 0, 0, [(2.25, d), (d, 2.25)]) for d in (8.5, 12.5)])


def irons(add):
    # The sign has no board under it, as `iron` has: so the sole is high and the dots stand in open white.
    sole = 'U', 0, 0, fillet_chain([(1.75, 13), (4.75, 6.5), (14.25, 6.5), (14.25, 13)], [.75, 3.5, .25, .75], True)
    grip = bend([(6.75, 6.5), (6.75, 2.25), (14.25, 2.25), (14.25, 6.5)], [0, 1.75, 1.75, 0])
    mass = lambda heel: cut(poly([(6, 1.5), (15, 1.5), (15, 13.75), (.58, 13.75), (4.27, 5.75), (6, 5.75)], [2.5, 2.5, heel, 1.5, 2.25, .25]),
                            box(7.5, 3, 13.5, 5.75, [1, 1, .25, .25]))
    for name, xs in (('low', (9,)), ('medium', (7.25, 10.75)), ('high', (5.75, 8.75, 11.75))):
        dots = [disc(x, 9.75, .75) for x in xs]
        add('iron-'+name, 'square', sole, grip, *plates(0, *dots), pivots=[(8, 13)], solid=plates(0, cut(mass(1.5), *dots)))
    add('iron-off', 'square', *rails(0, trim(sole[3], grow(ROOM, HALO))), grip, *OFF, pivots=[(8, 13), CORNER], solid=(*plates(0, spared(mass(0))), *OFF))


def draw(add):
    tubs(add)
    bleach(add)
    dryers(add)
    irons(add)
