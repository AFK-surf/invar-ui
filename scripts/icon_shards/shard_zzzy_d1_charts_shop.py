"""Charts, bags and carts, the return within seven days and percent signs with an arrow."""
from math import cos, radians, sin

from icon_bodies import CORNER, LAPTOP, plus, sparkle, tick
from icon_cut import disc, pen, plates
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar, round_arrow
from icon_parts import bend, curve, star
from icon_shards.shard_v_code import AXIS
from icon_shards.shard_zr_shopping_parcels import RUN, bag_with


def bell(x, top, foot, crown, hollow, lean, end):
    """A bell curve about `x` from `top` to `foot`, axis to axis: a `crown` and two `hollow`s, and flanks that `lean` so many degrees."""
    a = radians(lean)
    down, out = (sin(a), cos(a)), (cos(a), -sin(a))
    middle = x, top+crown
    p = middle[0]+crown*out[0], middle[1]+crown*out[1]
    run = (foot-hollow-p[1]-hollow*out[1])/down[1]
    q = p[0]+run*down[0], p[1]+run*down[1]
    hub = q[0]+hollow*out[0], q[1]+hollow*out[1]
    right = [line(p, q), circle_arc(*hub, hollow, 180-lean, 90), line((hub[0], foot), (end, foot))]
    left = [[(2*x-u, v) for u, v in reversed(piece)] for piece in reversed(right)]
    return curve(1, *left, circle_arc(*middle, crown, 180+lean, 360-lean), *right)


def charts(add):
    # Two rings of unlike length, as far apart as a pen is wide.
    add('chart-rings', 'disc', curve(1, circle_arc(8, 8, 6.25, -90, 180)), curve(2, circle_arc(8, 8, 3.25, -90, 90)), pivots=[(8, 8)]*3)

    # Crown, flanks and feet are true circles and their tangents, on the axis its relatives have.
    add('chart-bell-curve', 'square', AXIS, bell(9.25, 2.5, 10.75, 2, 1.75, 12, 14.25), pivots=[(8, 8)]*2)

    # The points are more than twice as wide as the line, or it only looks thicker there.
    points = [(5.5, 9.75), (8.75, 4), (13.25, 7.75)]
    add('chart-line-dots', 'square', AXIS, pen(*points[:2], part=1), pen(*points[1:], part=1), *plates(1, *[disc(*p, 1.75) for p in points]),
        pivots=[(8, 8)]*2)

    # The axis and the line of `chart-search`, with a mark in the place of its glass.
    trend = bend([(5, 8.25), (7.25, 4.25), (9.25, 5.75), (13.25, 1.75)], .25)
    for name, mark, end, at in (('plus', plus(*CORNER), 7.5, CORNER), ('check', tick(12, 12.25), 7.25, (12, 12.25))):
        add('chart-'+name, 'square', bend([(1.75, 1.75), (1.75, 14.25), (end, 14.25)], [0, 1.5, 0]), trend, *mark, pivots=[(8, 8), at])

    tip = (14.25, 5.25)
    trend = bend([(1.75, 11.75), (6.0, 7.5), (9.0, 10.5), polar(*tip, -.9, -45)], [0, .5, .5, 0], 0)
    add('trending-up-sparkle', 'square', trend, ('L', 0, 0, arrowhead(tip, -45, 2.75)), *plates(1, sparkle(4.25, 3.75)),
        pivots=[(8, 8), (4.25, 3.75)])

    # The line of `monitor-chart`.
    LAPTOP.holds(add, 'laptop-chart',
                 ('Q', 1, 0, fillet_chain([(5.25, 8.0), (7.0, 5.75), (8.75, 7.25), (10.75, 5.25)], .75)),
                 turn=LAPTOP.middle)


def shopping(add):
    bag_with(add, 'star', *plates(1, star(8, 9.75, 3.25, .5)))

    # The mark stands free in the open basket, as the clock of `shopping-cart-clock` does.
    wheels = plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1))
    basket_out = bend(RUN, [0, .75, .75, 0])
    sp = plates(1, sparkle(9.75, 4.75))
    add('shopping-cart-sparkle', 'square', basket_out, *wheels, *sp,
        pivots=[(8, 8), (9.75, 4.75)], solid=(basket_out, *wheels, *sp))

    run, head = round_arrow(r=6.5, start=36, tip=14, arm=3.25)
    seven = pen((5.75, 6.75), (9.25, 6.75), (7, 11.5), part=1)
    add('return-7', 'disc', ('U', 0, 0, run), ('S', 0, 0, head), seven, pivots=[(8, 8)] * 2)

    # Sign and arrow side by side, both as high as the square.
    sign = pen((7, 1.75), (2.25, 14.25)), *plates(0, disc(2.75, 4, 1.5), disc(6.5, 12, 1.5))
    for name, way, f in (('up', -90, lambda y: y), ('down', 90, lambda y: 16-y)):
        add('percent-'+name, 'square', *sign, pen((12.25, f(14.25)), (12.25, f(2.5)), part=1),
            ('L', 1, 0, arrowhead((12.25, f(1.75)), way, 2.25)), pivots=[(5, 8), (12.25, 8)])


def draw(add):
    charts(add)
    shopping(add)
