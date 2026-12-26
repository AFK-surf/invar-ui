"""Astronomy and space icons."""
from icon_cut import apart, bar, common, cut, disc, ease, grow, pen, plates, poly, round_, shell
from icon_geom import circle_arc, polar, round_arrow
from icon_parts import bead, curve, ring_


def draw(add):
    # Jupiter: sphere with two horizontal bands and the Great Red Spot.
    ball = disc(8, 8, 7)
    b1 = pen((2, 5.25), (14, 5.25))
    b2 = pen((2, 10.75), (14, 10.75))
    spot = round_((8.75, 8, 1.25), (10.75, 8, 1.25))
    solid_parts = apart(ease(cut(ball, bar((0, 5.25), (16, 5.25)), bar((0, 10.75), (16, 10.75)), spot), .25))
    add('jupiter', 'disc', ring_(8, 8, 7), b1, b2, *plates(0, spot), pivots=[(8, 8)],
        solid=plates(0, *solid_parts))

    # Solar eclipse: dark moon blocking lower-right of sun, glowing crescent and 4 corona rays.
    moon = disc(8.75, 8.75, 3.5)
    cres = ease(cut(disc(7.5, 7.5, 4.25), grow(moon, .75)), .5)
    rays = [pen(p0, p1, part=1) for p0, p1 in (
        ((3, 3), (2, 2)),
        ((8, 1.75), (8, 1)),
        ((13, 3), (14, 2)),
        ((1.75, 8), (1, 8)),
    )]
    add('solar-eclipse', 'disc', *shell(0, moon), *plates(0, cres), *rays, pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, moon), *plates(0, cres), *rays))

    # Moon flag: lunar horizon arc with two craters and a planted flag.
    horizon = curve(0, circle_arc(8, 17, 9, -135, -45))
    craters = [bead(4.5, 12.25, 1, 0), bead(11.75, 12.5, .75, 0)]
    pole = pen((8, 1.75), (8, 8), part=0)
    flag = poly([(8, 1.75), (13.25, 3.25), (8, 5.25)], [.25, .5, .25])
    add('moon-flag', 'square', horizon, *craters, pole, *plates(1, flag),
        pivots=[(8, 14), (8, 3.5)],
        solid=(horizon, *craters, pole, *plates(1, flag)))

    # Earth rotate: centered globe inside the arrows of `refresh`, with shorter heads.
    eb = disc(8, 8, 2.5)
    el = ease(common(disc(7.25, 6.75, 1.25), disc(8, 8, 1.75)), .25)
    one = round_arrow(start=193, arm=3.25)
    way = [(kind, 1, 0, end) for kind, run in zip('US', one) for end in (run, [(16 - x, 16 - y) for x, y in run])]
    add('earth-rotate', 'disc', *plates(0, cut(eb, el)), *way,
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(eb, el)), *way))

    # Planets: big striped planet lower-left and small planet upper-right.
    p1 = disc(6, 10, 4.5)
    p2 = disc(12.25, 3.75, 2.5)
    p1_band = pen((2.25, 10), (9.75, 10))
    p1_sol = apart(ease(cut(p1, bar((0, 10), (12, 10))), .25))
    add('planets', 'square', *shell(0, p1), p1_band, *shell(1, p2),
        pivots=[(6, 10), (12.25, 3.75)],
        solid=(*plates(0, *p1_sol), *plates(1, p2)))

    # North star: eight-point starburst with four long cardinal and four short diagonal points.
    card = [pen((8, 1.5), (8, 14.5)), pen((1.5, 8), (14.5, 8))]
    diag = [pen(polar(8, 8, 4.25, a), polar(8, 8, 4.25, a + 180)) for a in (45, 135)]
    add('north-star', 'disc', *card, *diag, *plates(0, disc(8, 8, 1.5)), pivots=[(8, 8)])
