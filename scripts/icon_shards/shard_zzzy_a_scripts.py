"""Greek letters, ampersand, headings 4-6, text direction and om."""

from functools import partial
from math import acos, degrees, hypot, sqrt

from icon_cut import pen, plates, poly
from icon_geom import arrowhead, bearing, chain, circle_arc, circle_line_tangent, line, polar
from icon_parts import bead, bend, curve
from icon_shards.shard_zw_games_signs import five


def _s(part, *pts):
    return 'S', part, 0, list(pts)


def greek(add):
    seat = partial(add, seated=True)
    # δ delta: the line leaves the bowl on its tangent, turns over in one round and ends in a wide shoulder.
    (x, y), r, (u, v), hook = (8, 10.25), 4, (7, 3.5), 1.75
    off = degrees(acos((r+hook)/hypot(x-u, y-v)))+bearing((u, v), (x, y))
    add('delta', 'square', curve(0, circle_arc(x, y, r, 0, 360)),
        curve(0, circle_arc(u, v+1.5, hook+1.5, -45, -90), circle_arc(u, v, hook, -90, off-360),
              line(polar(u, v, hook, off), polar(x, y, r, off-180)), circle_arc(x, y, r, off-180, 0)))
    # ε epsilon
    seat('epsilon', 'square',
        curve(0, circle_arc(8.75, 5.0, 3.0, -35, -270)),
        curve(0, circle_arc(8.75, 11.0, 3.0, -90, -325)))
    # θ theta
    add('theta', 'square',
        curve(0, line((12.0, 5.75), (12.0, 10.25)), circle_arc(8.0, 10.25, 4.0, 0, 180), line((4.0, 10.25), (4.0, 5.75)), circle_arc(8.0, 5.75, 4.0, 180, 360)),
        _s(0, (4.0, 8.0), (12.0, 8.0)))
    # λ lambda
    seat('lambda', 'square',
        _s(0, (4.0, 14.0), (8.75, 6.25)),
        _s(0, (5.25, 2.25), (6.75, 2.25), (12.0, 14.0)))
    # μ mu: the right stem ends in the foot of `pi`.
    add('mu', 'square', _s(0, (3.75, 1.75), (3.75, 14.25)), curve(0, circle_arc(7.25, 7.5, 3.5, 180, 0)), bend([(10.75, 1.75), (10.75, 11), (13.25, 11)], [0, 1.75, 0]))
    # φ phi
    add('phi', 'square',
        _s(0, (8.0, 1.75), (8.0, 14.25)),
        curve(0, circle_arc(8.0, 8.0, 4.25, 0, 360)))
    # ψ psi
    add('psi', 'square',
        _s(0, (8.0, 1.75), (8.0, 14.25)),
        curve(0, line((2.75, 3.5), (2.75, 6.25)), circle_arc(8.0, 6.25, 5.25, 180, 0), line((13.25, 6.25), (13.25, 3.5))))


def typography(add):
    # ampersand: exact circle-circle internal tangent and circle-line tangents.
    c1, r1 = (7.25, 4.5), 2.5
    c2, r2 = (6.5, 10.75), 3.25
    p_tail = (13.25, 14.0)
    dx, dy = c2[0] - c1[0], c2[1] - c1[1]
    d = sqrt(dx * dx + dy * dy)
    base_ang = bearing(c1, c2)
    off = degrees(acos((r1 + r2) / d))
    ang_r = base_ang - off
    p_t1_r = polar(*c1, r1, ang_r)
    p_t2_l = polar(*c2, r2, ang_r + 180)
    ang_tl = degrees(acos(r1 / sqrt((p_tail[0] - c1[0]) ** 2 + (p_tail[1] - c1[1]) ** 2)))
    a_t1_start = bearing(c1, p_tail) + ang_tl
    p_t1_l = polar(*c1, r1, a_t1_start)
    end_c1 = ang_r
    while end_c1 <= a_t1_start:
        end_c1 += 360
    p_cross = (13.25, 8.75)
    a_c2_start = ang_r + 180
    ang_cr = degrees(acos(r2 / sqrt((p_cross[0] - c2[0]) ** 2 + (p_cross[1] - c2[1]) ** 2)))
    a_c2_stop = bearing(c2, p_cross) + ang_cr
    while a_c2_stop >= a_c2_start:
        a_c2_stop -= 360
    p_t2_r = polar(*c2, r2, a_c2_stop)
    add('ampersand', 'square', curve(0, chain(
        line(p_tail, p_t1_l),
        circle_arc(*c1, r1, a_t1_start, end_c1),
        line(p_t1_r, p_t2_l),
        circle_arc(*c2, r2, a_c2_start, a_c2_stop),
        line(p_t2_r, p_cross),
    )))

    # The headings after `doc-heading-3`: figures as high as those, a part of their own, the 4 open at its top, the 5 and the 6 of the hand of
    # `digit-5` and `digit-6`.
    letter = (pen((1.75, 2.75), (1.75, 13.25)), pen((6.75, 2.75), (6.75, 13.25)), pen((1.75, 7.75), (6.75, 7.75)))
    top, foot, x, r = 5.25, 13.25, 12, 2.25
    tip, hub = (13.75, top), (x, foot-r)
    touch = min((circle_line_tangent(hub, r, tip, side) for side in (-1, 1)), key=lambda p: p[0])
    way = bearing(hub, touch)
    for n, figure in ((4, (_s(1, (12, top), (9.5, 10.75), (14.25, 10.75)), _s(1, (12.75, 8.5), (12.75, foot)))),
                      (5, [(kind, 1, side, run) for kind, _, side, run in five(10, foot, 4.25, foot-top, r)]),
                      (6, (curve(1, line(tip, touch), circle_arc(*hub, r, way, way-360)),))):
        add(f'doc-heading-{n}', 'square', *letter, *figure)

    # The mark of `pilcrow`, its bowl filled in the solid as there. It stands where the words begin, over the tail of the arrow: so the head
    # keeps the white round it, and the bowl is wide enough to stay open.
    for name, left, tail, tip, way in (('ltr', 1.75, 1.75, 14.25, 0), ('rtl', 6.25, 14.25, 1.75, 180)):
        a, b, top, low, foot = left+4.5, left+8, 1.75, 6.25, 7.5
        stems = pen((a, foot), (a, top)), _s(0, (a, top), (b, top), (b, foot))
        arrow = pen((tail, 12.25), polar(tip, 12.25, .9, way+180), part=1), ('L', 1, 0, arrowhead((tip, 12.25), way, 2.5))
        add('text-direction-'+name, 'square', bend([(a, top), (left, top), (left, low), (a, low)], [0, 2.25, 2.25, 0]), *stems, *arrow,
            pivots=[(left+4, 5), (8, 12.25)],
            solid=(*plates(0, poly([(left-.75, 1), (b+.75, 1), (b+.75, 2.5), (a+.5, 2.5), (a+.5, 7), (left-.75, 7)], [3, .75, .75, .25, .25, 3])), *[pen((x, foot), (x, top)) for x in (a, b)], *arrow))


def scripts(add):
    seat = partial(add, seated=True)
    # om ॐ: the dot has a unit of air over its crescent, and the tail leaves the 3 at its waist.
    root, hub = polar(4.75, 11, 2.75, -30), (11, 10.5)
    top = min((circle_line_tangent(hub, 2.75, root, side) for side in (-1, 1)), key=lambda p: p[1])
    seat('om', 'square', bead(11.75, 1.5, .75), curve(0, circle_arc(11.75, 1.5, 2.75, 35, 145)),
        curve(0, circle_arc(4.75, 6, 2.25, -145, 90)), curve(0, circle_arc(4.75, 11, 2.75, -90, 155)),
        curve(0, line(root, top), circle_arc(*hub, 2.75, bearing(hub, top), 70)))


def draw(add):
    greek(add)
    typography(add)
    scripts(add)
