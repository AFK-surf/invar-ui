"""Charts, trees, shopping bags/carts, warranty badges and percent arrows."""
from math import exp

from icon_bodies import LAPTOP, arrow, carved, plus, sparkle, tick
from icon_cut import bar, common, cut, disc, ease, join, pen, plates, poly, shell
from icon_geom import arrowhead, circle_arc, fillet_chain, polar, round_arrow
from icon_parts import bend, curve, star
from icon_shards.shard_q_struck_marked import SQUARE
from icon_shards.shard_v_code import AXIS
from icon_shards.shard_zl_charts_data import FLOOR
from icon_shards.shard_zq_money import low_percent
from icon_shards.shard_zr_shopping_parcels import RUN, bag_with


def charts_and_trees(add):
    # chart-rings: three concentric open activity rings of distinct arc lengths
    add('chart-rings', 'disc',
        curve(1, circle_arc(8, 8, 6.25, -90, 200)),
        curve(2, circle_arc(8, 8, 4.0, -90, 135)),
        curve(3, circle_arc(8, 8, 1.75, -90, 70)),
        pivots=[(8, 8)] * 4)

    # chart-lollipop: 3 unified lollipop marks (stem+dot joined & eased) + axis
    stems = [(5.0, 8.75), (8.5, 4.5), (12.0, 7.0)]
    parts = []
    for i, (x, top) in enumerate(stems, 1):
        lollipop = ease(join(bar((x, 11.75), (x, top), 1.5), disc(x, top, 1.5)), .25)
        parts.extend(plates(i, lollipop))
    add('chart-lollipop', 'square', FLOOR, *parts, pivots=[(8, 8), *[(x, 11.75) for x, _ in stems]])

    # chart-bell-curve: smooth normal distribution curve above baseline
    pts = []
    for i in range(13):
        t = -2.2 + 4.4 * i / 12.0
        x = 8.0 + t * 2.75
        y = 13.0 - 10.0 * exp(-0.85 * t * t)
        pts.append((round(x * 4) / 4, round(y * 4) / 4))
    pts[0], pts[-1] = (1.75, 13.0), (14.25, 13.0)
    bell_line = ('U', 1, 0, fillet_chain(pts, [0] + [1.0] * (len(pts) - 2) + [0]))
    add('chart-bell-curve', 'square', bell_line, pen((1.75, 13.0), (14.25, 13.0)),
        pivots=[(8, 8), (8, 13.0)])

    # chart-polar: four wedges, each as far out as what it counts. The least is full: hollow, its white is a pinhole
    def sector(r, a0, a1):
        far = 16.0
        poly_s = poly([(8, 8), polar(8, 8, far, a0), polar(8, 8, far, (a0 + a1) / 2), polar(8, 8, far, a1)], 0)
        return ease(cut(common(disc(8, 8, r), poly_s), bar((8, 8), polar(8, 8, far, a0), 1.0), bar((8, 8), polar(8, 8, far, a1), 1.0)), .25)
    wedges = [
        (1, sector(7.0, -90, 0)),
        (2, sector(6.0, 0, 90)),
        (3, sector(4.25, 90, 180)),
        (4, sector(6.0, 180, 270)),
    ]
    add('chart-polar', 'disc',
        *[p for part, w in wedges for p in (plates if part == 3 else shell)(part, w)],
        pivots=[(8, 8)] * 5,
        solid=[p for part, w in wedges for p in plates(part, w)])

    # binary-tree: root splitting to 2 children, left child splitting to 2 leaves (matching `org-chart` style)
    nodes = [disc(8.0, 2.5, 1.75), disc(4.0, 8.0, 1.5), disc(12.0, 8.0, 1.5), disc(2.25, 13.25, 1.5), disc(6.75, 13.25, 1.5)]
    e1 = bend([(4.0, 8.0), (4.0, 5.25), (12.0, 5.25), (12.0, 8.0)], [0, 1.25, 1.25, 0])
    e2 = pen((8.0, 3.5), (8.0, 5.25))
    e3 = bend([(2.25, 13.25), (2.25, 10.75), (6.75, 10.75), (6.75, 13.25)], [0, 1.25, 1.25, 0])
    e4 = pen((4.0, 8.75), (4.0, 10.75))
    add('binary-tree', 'square', *plates(0, *nodes), e1, e2, e3, e4, pivots=[(8, 8)])


def charts_extra(add):
    # trending-up-sparkle: trending-up polyline + sparkle in upper-left open space
    tip = (14.25, 5.25)
    trend = bend([(1.75, 11.75), (6.0, 7.5), (9.0, 10.5), polar(*tip, -.9, -45)], [0, .5, .5, 0], 0)
    head = ('L', 0, 0, arrowhead(tip, -45, 2.75))
    add('trending-up-sparkle', 'square', trend, head, *plates(1, sparkle(4.25, 3.75)),
        pivots=[(8, 8), (4.25, 3.75)])

    # square-trending-up / down: `trending-up` in the square, with its own corner for a head.
    for name, f in (('up', lambda y: y), ('down', lambda y: 16 - y)):
        line_p = bend([(4.5, f(10.25)), (6.75, f(8)), (8.25, f(9.5)), (11, f(6.5))], [0, .5, .5, 0], 1)
        ah = ('S', 1, 0, [(8.25, f(6)), (11.5, f(6)), (11.5, f(9.25))])
        add('square-trending-' + name, 'square', SQUARE, *carved([line_p, ah], True), pivots=[(8, 8)] * 2)

    # chart-plus / check: matching chart-search
    for name, mark, at in (('plus', plus(12.25, 12.25), (12.25, 12.25)), ('check', tick(11.875, 12.25), (11.875, 12.25))):
        add('chart-' + name, 'square',
            pen((1.75, 1.75), (1.75, 14.25)),
            pen((1.75, 14.25), (7.5, 14.25)),
            bend([(4.75, 8.5), (7.25, 4.5), (9.5, 6.25), (13.75, 2.0)], [0, .5, .5, 0], 0),
            *mark, pivots=[(8, 8), at])

    # chart-line-dots: polyline with 3 solid vertex dots on top of AXIS
    pts = [(5.0, 9.25), (8.5, 4.75), (13.0, 7.75)]
    segs = [pen((5.0, 9.25), (8.5, 4.75), part=1), pen((8.5, 4.75), (13.0, 7.75), part=1)]
    dots = [p for x, y in pts for p in plates(1, disc(x, y, 1.25))]
    add('chart-line-dots', 'square', AXIS, *segs, *dots, pivots=[(8, 8)] * 2)

    # laptop-chart: matching monitor-chart inside LAPTOP body (shifted well clear of corners)
    LAPTOP.holds(add, 'laptop-chart',
                 ('Q', 1, 0, fillet_chain([(5.25, 8.0), (7.0, 5.75), (8.75, 7.25), (10.75, 5.25)], .75)),
                 turn=LAPTOP.middle)


def shopping_and_badges(add):
    # shopping-bag-star: star inside bag white
    bag_with(add, 'star', *plates(1, star(8, 9.75, 3.25, .5)))

    # shopping-cart-return: cart matching shopping-cart-clock with left-return arrow in basket
    wheels = plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1))
    basket_out = bend(RUN, [0, .75, .75, 0])
    ret_line = pen((12.75, 5.25), (7.75, 5.25), part=1)
    ret_head = ('S', 1, 0, arrowhead((7.0, 5.25), 180, 2.25))
    add('shopping-cart-return', 'square', basket_out, *wheels, ret_line, ret_head,
        pivots=[(8, 8), (9.75, 5.25)], solid=(basket_out, *wheels, ret_line, ret_head))

    # shopping-cart-sparkle: cart with sparkle in open basket
    sp = plates(1, sparkle(9.75, 4.75))
    add('shopping-cart-sparkle', 'square', basket_out, *wheels, *sp,
        pivots=[(8, 8), (9.75, 4.75)], solid=(basket_out, *wheels, *sp))

    # return-7: circular return arrow wrapping "7"
    run, head = round_arrow(r=6.5, start=36, tip=14, arm=3.25)
    seven = pen((5.75, 6.75), (9.25, 6.75), (7, 11.5), part=1)
    add('return-7', 'disc', ('U', 0, 0, run), ('S', 0, 0, head), seven,
        pivots=[(8, 8)] * 2)

    # percent-up / down: percent sign shifted upper-left, arrow in lower-right
    for name, way in (('up', -90), ('down', 90)):
        at = (12.25, 12.25)
        add('percent-' + name, 'square',
            *low_percent(6.0, 6.25, (2.25, 2.0), (1.75, 2.25), part=0),
            *arrow(*at, way, 2.25, 2.25),
            pivots=[(6.0, 6.25), at])


def draw(add):
    charts_and_trees(add)
    charts_extra(add)
    shopping_and_badges(add)
