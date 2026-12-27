"""Faces."""
from math import dist

from icon_bodies import carved, little_heart
from icon_cut import HALO, apart, box, common, cut, disc, ease, grow, join, mirror, plates, poly, rail, rails, trim, turn
from icon_geom import circle_arc, circle_circle_intersect, polar
from icon_parts import curve, ring_


def horn(face, tip, a, b, full, hollow):
    """A horn that grows out of a round face between the angles `a` and `b`: full on its outer side, hollow on its inner one."""
    foot, root = polar(*face, a), polar(*face, b)
    out = max((circle_circle_intersect(foot, full, tip, full, s)[0] for s in (1, -1)), key=lambda c: c[0])
    in_ = max((circle_circle_intersect(root, hollow, tip, hollow, s)[0] for s in (1, -1)), key=lambda c: c[0]-c[1])
    parts = apart(cut(common(disc(*out, full), box(-3, -3, 8, 9, 0)), disc(*in_, hollow)))
    return ease(min(parts, key=lambda s: min(dist(q, tip) for q in rail(s[0], True))), .5)


def draw(add):
    ball = disc(8, 8, 7)

    # The face of `smile-plus`, a little aside for one heart of the usual size. Three were crumbs, and broke the ring in three.
    room, heart = disc(12.5, 3.25, 3), plates(1, little_heart(12.5, 2.75, 1.5, 6.75))
    look, smile = [disc(5.25, 7.5, 1), disc(8.75, 7.5, 1)], carved([curve(0, circle_arc(7, 9, 2.5, 145, 35))], True)
    add('smile-hearts', 'disc', *rails(0, trim(circle_arc(8, 8, 6.25, 45, 405), grow(room, HALO))), *plates(0, *look), *smile, *heart, pivots=[(8, 8), (12.5, 3.25)],
        solid=(*plates(0, cut(ease(cut(turn(ball, 45), grow(room)), .5), *look)), *smile, *heart))

    # `smile`, turned over.
    u_eyes = [disc(5.5, 10, 1), disc(10.5, 10, 1)]
    u_smile = curve(0, circle_arc(8, 8.5, 3.25, 210, 330))
    add('upside-down', 'disc', ring_(8, 8, 7), *plates(0, *u_eyes), *carved([u_smile], True), pivots=[(8, 8)],
        solid=(*plates(0, cut(ball, *u_eyes)), *carved([u_smile], True)))

    # Imp: a whole round face, and two horns that grow out of it. Drawn in one line with the head they were the ears of a cat.
    face = 8, 9, 5.75
    left = horn(face, (2.25, .5), -165, -118, 6, 5)
    horns, eyes = (left, mirror(left)), [disc(6, 7.75, 1), disc(10, 7.75, 1)]
    # In the outline a horn ends on a straight line inside the wall of the face.
    (x, y), (u, v) = [polar(8.25, 9.25, 5.75, a) for a in (-165, -118)]
    root = ease(cut(left, poly([(2*x-u, 2*y-v), (3*u-2*x, 3*v-2*y), (16, 16), (0, 16)], 0)), .25)
    roots = root, mirror(root)
    grin = carved([curve(0, circle_arc(8, 9, 2.5, 150, 30))], True)
    add('imp', 'square', ring_(*face), *plates(0, *roots, *eyes), *grin, pivots=[(8, 8.75)],
        solid=(*plates(0, cut(ease(join(disc(*face), *horns), .5), *eyes)), *grin))
