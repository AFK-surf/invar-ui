"""Greek letters, ampersand, headings 4-6, text direction, line move, world scripts, and om."""

from functools import partial
from math import acos, degrees, sqrt

from icon_cut import pen
from icon_geom import arrowhead, bearing, belt, chain, circle_arc, line, polar
from icon_parts import bead, bend, curve


def _s(part, *pts):
    return 'S', part, 0, list(pts)


def greek(add):
    seat = partial(add, seated=True)
    # γ gamma: classic crossing lowercase gamma with bottom loop.
    add('gamma', 'square',
        curve(0, belt((3, 2.25, 0), (8, 12, 2), (13, 2.25, 0), closed=False)))
    # δ delta (lowercase, distinct from triangle)
    add('delta', 'square',
        curve(0, circle_arc(8, 10.25, 4, 0, 360)),
        curve(0, belt((11.75, 2.25, 0), (7.5, 3.5, -1.25), (8, 10.25, 4), (12, 10.25, 0), closed=False)))
    # ε epsilon
    add('epsilon', 'square',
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
    # μ mu
    add('mu', 'square',
        _s(0, (4.25, 3.25), (4.25, 14.25)),
        curve(0, circle_arc(8.0, 7.75, 3.75, 180, 0), line((11.75, 7.75), (11.75, 3.25))),
        _s(0, (11.75, 7.75), (11.75, 11.75)))
    # φ phi
    add('phi', 'square',
        _s(0, (8.0, 1.75), (8.0, 14.25)),
        curve(0, circle_arc(8.0, 8.0, 4.25, 0, 360)))
    # χ chi: lowercase Greek chi with hooked S-stroke crossing straight diagonal.
    add('chi', 'square',
        bend([(2.5, 4.0), (4.5, 2.5), (6.0, 2.5), (10.0, 13.5), (11.5, 13.5), (13.5, 12.0)], [0, 1.25, 1.25, 1.25, 1.25, 0]),
        _s(0, (12.5, 2.75), (3.5, 13.25)))
    # ψ psi
    add('psi', 'square',
        _s(0, (8.0, 1.75), (8.0, 14.25)),
        curve(0, line((2.75, 3.5), (2.75, 6.25)), circle_arc(8.0, 6.25, 5.25, 180, 0), line((13.25, 6.25), (13.25, 3.5))))
    # ρ rho
    add('rho', 'square',
        curve(0, line((4.25, 14.25), (4.25, 6.0)), circle_arc(8.5, 6.0, 4.25, 180, 450), line((8.5, 10.25), (4.25, 10.25))))
    # υ upsilon
    add('upsilon', 'square',
        curve(0, line((3.25, 2.25), (3.25, 9.0)), circle_arc(8.0, 9.0, 4.75, 180, 0), line((12.75, 9.0), (12.75, 2.25))))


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

    # doc-heading-4 / doc-heading-5 / doc-heading-6 (matching doc-heading-1..3; explicit 4/5/6 since numeral() stops at 3).
    letter = (pen((1.75, 2.75), (1.75, 13.25)), pen((6.75, 2.75), (6.75, 13.25)), pen((1.75, 7.75), (6.75, 7.75)))
    add('doc-heading-4', 'square', *letter,
        _s(0, (13.0, 7.25), (10.0, 11.25), (14.25, 11.25)),
        _s(0, (13.0, 7.25), (13.0, 13.25)))
    add('doc-heading-5', 'square', *letter,
        _s(0, (14.0, 7.25), (10.5, 7.25), (10.5, 10.25)),
        curve(0, line((10.5, 10.25), (12.5, 10.25)), circle_arc(12.5, 11.75, 1.5, -90, 90), line((12.5, 13.25), (10.25, 13.25))))
    add('doc-heading-6', 'square', *letter,
        curve(0, circle_arc(12.0, 9.25, 1.75, -35, -180), line((10.25, 9.25), (10.25, 11.5))),
        curve(0, circle_arc(12.0, 11.5, 1.75, 0, 360)))

    # text-direction-ltr / text-direction-rtl: pilcrow above horizontal arrow
    pilcrow_loop = bend([(11.25, 1.75), (5.5, 1.75), (5.5, 6.25), (8.25, 6.25)], [0, 2.25, 2.25, 0])
    pilcrow_stems = (_s(0, (8.25, 1.75), (8.25, 7.75)), _s(0, (11.25, 1.75), (11.25, 7.75)))
    add('text-direction-ltr', 'square', pilcrow_loop, *pilcrow_stems,
        _s(1, (1.75, 12.5), (13.35, 12.5)), ('L', 1, 0, arrowhead((14.25, 12.5), 0, 2.5)),
        pivots=[(8, 6), (8, 13)])
    add('text-direction-rtl', 'square', pilcrow_loop, *pilcrow_stems,
        _s(1, (14.25, 12.5), (2.65, 12.5)), ('L', 1, 0, arrowhead((1.75, 12.5), 180, 2.5)),
        pivots=[(8, 6), (8, 13)])

    # line-move-up / line-move-down: two short lines + vertical arrow beside them
    lines = (_s(0, (1.75, 5.25), (7.25, 5.25)), _s(0, (1.75, 10.75), (7.25, 10.75)))
    add('line-move-up', 'square', *lines,
        _s(1, (12.25, 13.75), (12.25, 3.15)), ('L', 1, 0, arrowhead((12.25, 2.25), -90, 2.25)),
        pivots=[(5, 8), (12.25, 8)])
    add('line-move-down', 'square', *lines,
        _s(1, (12.25, 2.25), (12.25, 12.85)), ('L', 1, 0, arrowhead((12.25, 13.75), 90, 2.25)),
        pivots=[(5, 8), (12.25, 8)])


def scripts(add):
    seat = partial(add, seated=True)
    # script-arabic ع
    c_ar1, r_ar1 = (8.5, 4.75), 2.5
    c_ar2, r_ar2 = (8.75, 10.5), 3.75
    seat('script-arabic', 'square',
        curve(0, circle_arc(*c_ar1, r_ar1, -45, -245)),
        curve(0, circle_arc(*c_ar2, r_ar2, -110, -280)),
        _s(0, polar(*c_ar2, r_ar2, -280), (12.5, 13.75)))

    # script-chinese 文: top dot, horizontal bar, two crossing flared legs.
    seat('script-chinese', 'square',
        _s(0, (8.0, 1.75), (8.0, 4.0)),
        _s(0, (2.25, 4.75), (13.75, 4.75)),
        _s(0, (11.25, 4.75), (3.0, 14.0)),
        _s(0, (4.75, 4.75), (13.0, 14.0)))

    # script-japanese あ
    seat('script-japanese', 'square',
        _s(0, (3, 4), (12, 4)),
        _s(0, (6.75, 1.75), (6.75, 11)),
        bend([(10.25, 6.25), (5.25, 13.5), (2.25, 11.5), (4.75, 7), (13.5, 7), (13.5, 14.25), (9, 14.25)], [0, 1, 1.25, 2.5, 3.5, 3.25, 0]))

    # script-korean 가
    seat('script-korean', 'square',
        bend([(2.0, 3.5), (7.5, 3.5), (7.5, 7.5), (2.25, 13.5)], [0, .75, 3.5, 0]),
        _s(0, (11.5, 2.0), (11.5, 14.0)),
        _s(0, (11.5, 7.75), (14.25, 7.75)))

    # script-devanagari अ
    seat('script-devanagari', 'square',
        _s(0, (2.25, 2.5), (13.75, 2.5)),
        _s(0, (12.75, 2.5), (12.75, 14.0)),
        _s(0, (5.25, 8.5), (12.75, 8.5)),
        curve(0, circle_arc(5.25, 6.5, 2, -145, 90)),
        curve(0, circle_arc(5.25, 11.25, 2.75, -90, 155)))

    # script-hebrew א
    seat('script-hebrew', 'square',
        _s(0, (3, 2.25), (13, 13.75)),
        bend([(12.25, 2.25), (12.25, 5), (9.25, 9.4375)], [0, 1.5, 0]),
        bend([(3.75, 13.75), (3.75, 11), (6.75, 6.5625)], [0, 1.5, 0]))

    # script-thai ก
    seat('script-thai', 'square',
        bend([(3.75, 14.25), (3.75, 9.25), (5.75, 7.75), (3.75, 6.25), (3.75, 1.75), (12.25, 1.75), (12.25, 14.25)], [0, .5, .5, .5, 3.5, 3.5, 0]))

    # script-bengali অ
    seat('script-bengali', 'square',
        _s(0, (2.0, 2.75), (14.0, 2.75)),
        _s(0, (12.25, 2.75), (12.25, 14.0)),
        _s(0, (9.0, 8.75), (12.25, 8.75)),
        curve(0, circle_arc(6.0, 7.75, 2.75, 0, 360)),
        curve(0, circle_arc(6.25, 11.0, 3.25, 130, 15)))

    # om ॐ
    seat('om', 'square',
        bead(11.75, 2.25, .75),
        curve(0, circle_arc(11.75, 2.0, 2.5, 30, 150)),
        curve(0, circle_arc(4.75, 6.0, 2.25, -145, 75)),
        curve(0, circle_arc(4.75, 11.0, 2.75, -75, 155)),
        curve(0, circle_arc(10.5, 10.75, 3.25, -145, 70)))


def draw(add):
    greek(add)
    typography(add)
    scripts(add)
