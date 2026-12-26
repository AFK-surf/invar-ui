"""Expression and face icons."""
from icon_bodies import carved, little_heart
from icon_cut import HALO, apart, box, cut, disc, ease, grow, join, pen, plates, poly, rails, shell, trim, turn
from icon_geom import circle_arc
from icon_parts import bowl, curve, drop, ring_


def draw(add):
    ball = disc(8, 8, 7)

    # Smile hearts: full-size face yielding to 3 varied hearts (top-right, left, bottom).
    h1 = little_heart(12.75, 2.75, 1.25, 6)
    h2 = little_heart(2.5, 8.25, 1.0, 5)
    h3 = little_heart(9.5, 13.25, 1.0, 5)
    h_room = [grow(h, HALO) for h in (h1, h2, h3)]
    h_ring = [circle_arc(8, 8, 6.25, 0, 360)]
    for hr in h_room:
        h_ring = [run for w in h_ring for run in trim(w, hr)]
    h_eyes = [disc(6.5, 6.25, 1), disc(9.75, 6.5, 1)]
    h_smile = curve(0, circle_arc(8, 7.75, 2.5, 145, 35))
    h_solid_body = apart(ease(cut(ball, *h_eyes, *[grow(h, .75) for h in (h1, h2, h3)]), .25))
    add('smile-hearts', 'disc', *rails(0, h_ring), *plates(1, *h_eyes), *carved([h_smile], True),
        *plates(1, h1, h2, h3), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *h_solid_body), *carved([h_smile], True), *plates(1, h1, h2, h3)))

    # Tears of joy: full-size laughing face with teardrops biting into both sides.
    tl = turn(drop(2.25, 9.75, 1.25, 7.25, .5), 25, (2.25, 9.25))
    tr = turn(drop(13.75, 9.75, 1.25, 7.25, .5), -25, (13.75, 9.25))
    tj_ring = [circle_arc(8, 8, 6.25, 0, 360)]
    for td in (tl, tr):
        tj_ring = [run for w in tj_ring for run in trim(w, grow(td, HALO))]
    tj_eyes = [curve(0, circle_arc(5.75, 6.25, 1, 200, 340)), curve(0, circle_arc(10.25, 6.25, 1, 200, 340))]
    tj_mouth = bowl(8, 8.25, 3.25, .75)
    add('tears-of-joy', 'disc', *rails(0, tj_ring), *carved(tj_eyes, True), *plates(0, tj_mouth),
        *plates(1, tl, tr), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *apart(ease(cut(ball, tj_mouth, grow(tl, .75), grow(tr, .75)), .5))),
               *carved(tj_eyes, True), *plates(1, tl, tr)))

    # Upside down: eyes below, smile curving above.
    u_eyes = [disc(5.5, 10, 1), disc(10.5, 10, 1)]
    u_smile = curve(0, circle_arc(8, 8.5, 3.25, 210, 330))
    add('upside-down', 'disc', ring_(8, 8, 7), *plates(0, *u_eyes), *carved([u_smile], True), pivots=[(8, 8)],
        solid=(*plates(0, cut(ball, *u_eyes)), *carved([u_smile], True)))

    # Anguished: raised worried brows and open oval mouth.
    a_eyes = [disc(5.5, 7.5, 1), disc(10.5, 7.5, 1)]
    a_brows = [pen((5.4, 5), (6.75, 4.25)), pen((10.6, 5), (9.25, 4.25))]
    a_mouth = box(6, 9.75, 10, 12.25, 1.25)
    add('anguished', 'disc', ring_(8, 8, 7), *plates(0, *a_eyes, a_mouth), *carved(a_brows, True), pivots=[(8, 8)],
        solid=(*plates(0, cut(ball, *a_eyes, a_mouth)), *carved(a_brows, True)))

    # Confounded: > < eyes and wavy mouth.
    c_eyes = [('S', 0, 0, [(4.25, 4.75), (6.5, 6.25), (4.25, 7.75)]),
              ('S', 0, 0, [(11.75, 4.75), (9.5, 6.25), (11.75, 7.75)])]
    c_mouth = ('S', 0, 0, [(4.75, 10.25), (6.5, 9), (8, 10.25), (9.5, 9), (11.25, 10.25)])
    add('confounded', 'disc', ring_(8, 8, 7), *carved(c_eyes, True), *carved([c_mouth], True), pivots=[(8, 8)],
        solid=(*plates(0, ball), *carved(c_eyes, True), *carved([c_mouth], True)))

    # Squint laugh: > < eyes and wide open laughing mouth.
    sq_mouth = bowl(8, 8.75, 3.25, .75)
    add('squint-laugh', 'disc', ring_(8, 8, 7), *carved(c_eyes, True), *plates(0, sq_mouth), pivots=[(8, 8)],
        solid=(*plates(0, cut(ball, sq_mouth)), *carved(c_eyes, True)))


    # Imp: large face with smooth horns growing straight out of top of head.
    imp_c = disc(8, 8.75, 6)
    hl = poly([(3.25, 5.25), (2, 1.25), (6.25, 3.5)], [.25, .75, .25])
    hr = poly([(12.75, 5.25), (14, 1.25), (9.75, 3.5)], [.25, .75, .25])
    imp_body = ease(join(imp_c, hl, hr), .25)
    i_eyes = [disc(6, 7.75, .75), disc(10, 7.75, .75)]
    i_smile = curve(0, circle_arc(8, 9, 2.75, 145, 35))
    add('imp', 'square', *shell(0, imp_body), *plates(0, *i_eyes), *carved([i_smile], True),
        pivots=[(8, 8.75)],
        solid=(*plates(0, cut(imp_body, *i_eyes)), *carved([i_smile], True)))
