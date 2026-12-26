"""Geometric polygons, 3D solids, dashed shapes, Venn diagram, and lettered square badges."""

from math import cos, pi

from icon_bodies import carved
from icon_cut import pen, plates, poly, shell
from icon_geom import circle_arc, fillet_chain, line, polar
from icon_parts import bend, curve
from icon_shards.shard_zc_text_math import SQUARE


def _s(part, *pts):
    return 'S', part, 0, list(pts)


def polygons_and_solids(add):
    # heptagon: regular 7-gon matching hexagon and octagon.
    hepta = poly([polar(8, 8, 6.75 / cos(pi / 7), -90 + 360 * i / 7) for i in range(7)], 1.25)
    add('heptagon', 'disc', *shell(0, hepta), solid=plates(0, hepta))

    # hexagonal-prism: flat-top/bottom hex rotated so all 3 front faces are wide and clean.
    top_hex = [(x, 4.5 + (y - 4.5) * 0.45) for x, y in (polar(8, 4.5, 6.25, 60 * i) for i in range(6))]
    # indices: 0(right), 1(front-right), 2(front-left), 3(left), 4(back-left), 5(back-right)
    bot_hex = [(x, y + 7.5) for x, y in top_hex]
    hull = poly([top_hex[4], top_hex[5], top_hex[0], bot_hex[0], bot_hex[1], bot_hex[2], bot_hex[3], top_hex[3]], 0.5)
    add('hexagonal-prism', 'square',
        *shell(0, hull),
        pen((top_hex[3][0] + 0.5, top_hex[3][1]), top_hex[2], top_hex[1], (top_hex[0][0] - 0.5, top_hex[0][1])),
        pen(top_hex[2], (bot_hex[2][0], bot_hex[2][1] - 0.85)),
        pen(top_hex[1], (bot_hex[1][0], bot_hex[1][1] - 0.85)),
        solid=plates(0,
            poly([top_hex[4], top_hex[5], top_hex[0], top_hex[1], top_hex[2], top_hex[3]], 0.25),
            poly([(top_hex[3][0], top_hex[3][1] + 1.15), (top_hex[2][0] - 0.55, top_hex[2][1] + 1.15), (bot_hex[2][0] - 0.55, bot_hex[2][1]), (bot_hex[3][0], bot_hex[3][1])], 0.25),
            poly([(top_hex[2][0] + 0.55, top_hex[2][1] + 1.15), (top_hex[1][0] - 0.55, top_hex[1][1] + 1.15), (bot_hex[1][0] - 0.55, bot_hex[1][1]), (bot_hex[2][0] + 0.55, bot_hex[2][1])], 0.25),
            poly([(top_hex[1][0] + 0.55, top_hex[1][1] + 1.15), (top_hex[0][0], top_hex[0][1] + 1.15), (bot_hex[0][0], bot_hex[0][1]), (bot_hex[1][0] + 0.55, bot_hex[1][1])], 0.25)))

    # hemisphere: dome over circular-arc flat base (matching sphere).
    add('hemisphere', 'square',
        curve(0, circle_arc(8, 10.25, 6.25, 180, 360)),
        curve(0, circle_arc(8, -0.5, 12.5, 60, 120)),
        curve(0, circle_arc(8, 21.0, 12.5, -120, -60)))

    # tetrahedron: asymmetric triangular pyramid showing three edges.
    apex = (7.25, 1.0)
    left = (1.5, 12.25)
    front = (8.5, 14.5)
    right = (14.5, 11.5)
    th = poly([apex, right, front, left], 0.75)
    add('tetrahedron', 'square',
        *shell(0, th),
        pen((apex[0] + 0.25, apex[1] + 2.0), (front[0] - 0.1, front[1] - 1.25)),
        solid=plates(0,
            poly([apex, front, left], [.5, .5, .75]),
            poly([(apex[0] + .9, apex[1] + 1.5), right, (front[0] + .9, front[1] - .5)], [.5, .75, .5])))


def dashed_shapes(add):
    # circle-dashed: 6 evenly spaced arc segments around the circle (craft <= 6).
    dashes = [('E', 0, 0, [(8, 8), (6.5, 6.5), (q * pi / 3 - 0.25, 0.50)]) for q in range(6)]
    add('circle-dashed', 'disc', *dashes)

    # triangle-dashed: three corners and a dash between each two (6 marks).
    a, b, c = (8.0, 1.75), (14.25, 13.75), (1.75, 13.75)
    def seg(p, q, t0, t1):
        return (p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0), (p[0] + (q[0] - p[0]) * t1, p[1] + (q[1] - p[1]) * t1)
    parts = []
    for o, p, q in ((c, a, b), (a, b, c), (b, c, a)):
        parts.append(bend([seg(p, o, .22, 1)[0], p, seg(p, q, .22, 1)[0]], [0, 1, 0], 0))
        parts.append(pen(*seg(p, q, .43, .57)))
    add('triangle-dashed', 'triangle', *parts)


def badges(add):
    # square-3d: 3D inside SQUARE (matching square-ai / hd).
    three = (
        curve(1, circle_arc(5.5, 6.5, 1.5, -130, 90)),
        curve(1, circle_arc(5.5, 9.5, 1.5, -90, 130)),
    )
    d = [
        _s(1, (9.25, 5), (9.25, 11)),
        curve(1, line((9.25, 5), (9.5, 5)), circle_arc(9.5, 7, 2, -90, 0), line((11.5, 7), (11.5, 9)), circle_arc(9.5, 9, 2, 0, 90), line((9.5, 11), (9.25, 11))),
    ]
    add('square-3d', 'square', SQUARE, *carved([*three, *d], True), pivots=[(8, 8)] * 2)

    # square-ar, square-vr: two letters inside SQUARE. The A has a round top, as in `square-ai`: a pointed one closes at this width.
    r = [
        _s(1, (9.25, 11), (9.25, 5)),
        curve(1, line((9.25, 5), (9.75, 5)), circle_arc(9.75, 6.75, 1.75, -90, 90), line((9.75, 8.5), (9.25, 8.5))),
        _s(1, (10, 8.5), (11.5, 11)),
    ]
    a = [
        curve(1, line((4.5, 11), (4.5, 6.25)), circle_arc(5.75, 6.25, 1.25, 180, 360), line((7, 6.25), (7, 11))),
        _s(1, (4.5, 8.75), (7, 8.75)),
    ]
    v = [_s(1, (4.5, 5), (5.75, 11), (7, 5))]
    for name, first in (('square-ar', a), ('square-vr', v)):
        add(name, 'square', SQUARE, *carved([*first, *r], True), pivots=[(8, 8)] * 2)

    # option-key: ⌥ inside SQUARE.
    opt = [
        ('U', 1, 0, fillet_chain([(4.5, 5.75), (6.5, 5.75), (9.5, 10.25), (11.5, 10.25)], [0, 1, 1, 0])),
        _s(1, (9.5, 5.75), (11.5, 5.75)),
    ]
    add('option-key', 'square', SQUARE, *carved(opt, True), pivots=[(8, 8)] * 2)


def draw(add):
    polygons_and_solids(add)
    dashed_shapes(add)
    badges(add)
