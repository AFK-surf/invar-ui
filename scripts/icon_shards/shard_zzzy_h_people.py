"""Batch h: user-*, users-* and gender-both."""
from icon_bodies import ban, cross, person, tick
from icon_cut import cut, disc, ease, grow, pen, plates, solid
from icon_geom import arrowhead, chain, circle_arc, line, polar
from icon_parts import bead, ring_
from icon_shards.shard_ze_people_hands import before, shoulders


def _gender(add):
    # gender-both: the ring of `female` and the arrow of `male` on it, the ring as small as leaves both signs their own white.
    x, y, r, tip = 6.75, 6.75, 3.5, (11.75, 1.75)
    add('gender-both', 'square', ring_(x, y, r), pen((x, y+r-.5), (x, 14.25)), pen((x-2.5, 12.25), (x+2.5, 12.25)),
        ('L', 0, 0, [polar(x, y, r-.5, -45), polar(*tip, .9, 135)]), ('L', 0, 0, arrowhead(tip, -45, 2.75)), pivots=[(x, y)])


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

    # user-block: ban circle over lower-right corner matching user-lock/user-clock.
    at = 11.25, 11.25
    ring, full = ban(*at)
    before(add, 'user-block', ring, disc(*at, 4), at, filled=full)

    # users-{check,x}: exact users-plus two figures with mark in upper-right.
    front = (bead(7, 4.5, 1.75), ('F', 0, 0, shoulders(7, 8.75, 2.5, 14.25)))
    head2 = bead(2.5, 6.75, 1.5)
    arm2 = ('T', 0, 0, chain(line((1.5, 14.25), (1.5, 11.75)), circle_arc(3.5, 11.75, 2, 180, 222)))
    torso = lambda x, top, r, foot: solid(chain(shoulders(x, top, r, foot), line((x + r, foot), (x - r, foot)), closed=True))
    back_s = ease(cut(torso(3.5, 9, 2.75, 15), grow(torso(7, 8, 3.25, 18))), .75)
    for name, mark in (('check', tick(12.75, 4.25, .85)),
                       ('x', cross(12.75, 4.25, 1.75))):
        add('users-' + name, 'square', *front, head2, arm2, *mark,
            pivots=[(8, 8), (12.75, 4.25)],
            solid=(*front, head2, *plates(0, back_s), *mark))


def draw(add):
    _gender(add)
    _users(add)
