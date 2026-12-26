"""Batch h: user-*, users-*, id-card-lanyard and gender icons."""
from icon_bodies import ban, cross, little_heart, person, tick
from icon_cut import box, cut, disc, ease, grow, pen, plates, poly, shell, solid
from icon_geom import arrowhead, chain, circle_arc, line, polar
from icon_parts import bead, bend, ring_
from icon_shards.shard_ze_people_hands import before, shoulders


def _genders(add):
    # gender-both: combined male + female symbol on one circle.
    cx, cy, r = 7.25, 8.0, 4.0
    add('gender-both', 'square',
        ring_(cx, cy, r),
        pen((cx, cy + r - .5), (cx, 14.5)),
        pen((cx - 2.0, 12.75), (cx + 2.0, 12.75)),
        ('L', 0, 0, [polar(cx, cy, r - .5, -45), polar(13.75, 1.75, .9, 135)]),
        ('L', 0, 0, arrowhead((13.75, 1.75), -45, 2.75)),
        pivots=[(cx, cy)])

    # gender-couple: the two signs side by side. One through the other, the solid was a lump with a hole.
    c1, c2, r = (4.75, 9.0), (9.5, 5.75), 2.5
    tip = (14.5, 1.5)
    add('gender-couple', 'square',
        ring_(*c1, r),
        ring_(*c2, r),
        pen((c1[0], c1[1] + r - .5), (c1[0], 14.25)),
        pen((c1[0] - 1.75, 12.75), (c1[0] + 1.75, 12.75)),
        ('L', 0, 0, [polar(*c2, r - .5, -45), polar(*tip, -.9, -45)]),
        ('L', 0, 0, arrowhead(tip, -45, 2.5)),
        pivots=[(8, 8)])


def _users(add):
    fig = person(5.75, 2.25, 1.75, 9.75, base=13.75, legs=1)
    # user-into / user-out: arrow pointing in (left) or out (right) beside person.
    add('user-into', 'upright', *fig,
        ('L', 1, 0, [(14.75, 4.25), (11.5, 4.25)]),
        ('S', 1, 0, arrowhead((10.5, 4.25), 180, 2.25)),
        pivots=[(8, 8), (12.5, 4.25)])
    add('user-out', 'upright', *fig,
        ('L', 1, 0, [(10.5, 4.25), (13.75, 4.25)]),
        ('S', 1, 0, arrowhead((14.75, 4.25), 0, 2.25)),
        pivots=[(8, 8), (12.5, 4.25)])

    # user-gem: `gem` silhouette (flat top, wide shoulders, pointed base), solid.
    gem = poly([(10.75, 2.0), (14.0, 2.0), (15.25, 3.75), (12.375, 7.0), (9.5, 3.75)], [.5, .5, .5, .5, .5])
    add('user-gem', 'upright', *fig, *plates(1, gem),
        pivots=[(8, 8), (12.375, 4.5)])

    # user-block: ban circle over lower-right corner matching user-lock/user-clock.
    at = 11.25, 11.25
    ring, full = ban(*at)
    before(add, 'user-block', ring, disc(*at, 4), at, filled=full)

    # users-{check,x,heart}: exact users-plus two figures with mark in upper-right.
    front = (bead(7, 4.5, 1.75), ('F', 0, 0, shoulders(7, 8.75, 2.5, 14.25)))
    head2 = bead(2.5, 6.75, 1.5)
    arm2 = ('T', 0, 0, chain(line((1.5, 14.25), (1.5, 11.75)), circle_arc(3.5, 11.75, 2, 180, 222)))
    torso = lambda x, top, r, foot: solid(chain(shoulders(x, top, r, foot), line((x + r, foot), (x - r, foot)), closed=True))
    back_s = ease(cut(torso(3.5, 9, 2.75, 15), grow(torso(7, 8, 3.25, 18))), .75)
    for name, mark in (('check', tick(12.75, 4.25, .85)),
                       ('x', cross(12.75, 4.25, 1.75)),
                       ('heart', plates(1, little_heart(12.75, 3.75, 1.25, 5.5, .5)))):
        add('users-' + name, 'square', *front, head2, arm2, *mark,
            pivots=[(8, 8), (12.75, 4.25)],
            solid=(*front, head2, *plates(0, back_s), *mark))


def _lanyard(add):
    # id-card-lanyard: an upright badge with a photograph, that hangs in the clip of its band
    card, clip = box(3.25, 4.75, 12.75, 15, 2), box(6.25, 3.25, 9.75, 6.5, .75)
    band, line_ = bend([(5.5, 1.25), (8, 4.25), (10.5, 1.25)], [0, .25, 0]), pen((6.25, 12), (9.75, 12))
    add('id-card-lanyard', 'upright', *shell(0, card), *plates(0, clip), band, bead(8, 9.25, 1.25), line_, pivots=[(8, 2.5)],
        solid=(*plates(0, ease(cut(card, grow(clip), disc(8, 9.25, 1.25), box(5.5, 11.5, 10.5, 12.75, .5)), .25), clip), band))

def draw(add):
    _genders(add)
    _users(add)
    _lanyard(add)
