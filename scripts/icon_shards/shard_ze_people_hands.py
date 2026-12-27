"""People with a mark, faces, and what hands do."""
from math import asin, degrees, sqrt

from icon_bodies import BESIDE, arrow, bang, calendar, hours, little_heart, minus, padlock, person, plus, query, small_cog
from icon_cut import (
    AIR, HALO, PEN, SLASH, apart, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, ribbon, round_, solid, trim)
from icon_geom import belt, chain, circle_arc, circle_line_tangent, fillet_chain, line, spin
from icon_parts import bead, curve, dome, drop


def small_key(x, y, part=1):
    """`key` as a mark: ring, shaft and one tooth, on the same diagonal. `x`, `y` is the middle of its ring, which is an open line that
    begins under the shaft, so that it stays a ring in the solid."""
    down = lambda d, side=0: (x+(side-d)*sqrt(.5), y+(side+d)*sqrt(.5))
    return [curve(part, circle_arc(x, y, 1.75, 135, 494)), pen(down(1.75), down(7), part=part), pen(down(5), down(5, 2.25), part=part)]


def small_card(x0, y0, x1, y1, part=1):
    """A bank card as a mark: one plate with its stripe. The stripe ends a unit before the edge, or the card is two slabs and a burger; drawn as
    a frame it was a window. It is a quarter wider than the air of the set and lies where it fills one row of pixels at 12 and at 16 px: a unit
    of it was grey, and the card a dark block."""
    return plates(part, cut(box(x0, y0, x1, y1, 1.25), box(x0+1, y0+1.75, x1-1, y0+3, .25)))


def shoulders(x, top, r, foot):
    return chain(line((x-r, foot), (x-r, top+r)), circle_arc(x, top+r, r, 180, 360), line((x+r, top+r), (x+r, foot)))


CROWN, REACH = disc(6, 4, 2.5), shoulders(6, 8.75, 4.25, 14.25)
TORSO = solid(chain(shoulders(6, 8, 5, 15), line((11, 15), (1, 15)), closed=True))


def before(add, name, mark, seat, turn, plate=None, filled=None):
    """The figure of `user-shield` with a sign that has a body of its own. The sign stands so far out that the shoulders come over their
    crown. `seat` is what they stand clear of, `plate` the same for the solid, where a hollow under the shoulder would end in a point."""
    add(name, 'square', *plates(0, CROWN), *rails(0, trim(REACH, grow(seat, HALO))[:1]), *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, CROWN, *apart(ease(cut(TORSO, grow(plate or seat)), .5))[:1]), *(filled or mark)))


def bust(floor):
    """The person of `square-user` on a lower card, whose lower wall begins at `floor`: a head and shoulders that end in the wall, and the
    holes for the solid, where the shoulders have no line round them and so are smaller."""
    head, low = (8, floor-5.25), degrees(asin(.75/3.25))
    return [bead(*head, 1.5), ('U', 0, 0, circle_arc(8, floor+1.25, 3.25, 180+low, 360-low))], [disc(8, head[1]-.25, 1.5), dome(8, floor, 3)]


def way(points, *radii, part=0):
    """An open line of the pen, every bend a circle of its own."""
    return 'U', part, 0, fillet_chain(points, [0, *radii, 0])


def lay(parts, angle, dx=0, dy=0):
    """Parts leant about the middle of the square, then moved."""
    return [(kind, part, side, [(x+dx, y+dy) for x, y in spin(run, angle)]) for kind, part, side, run in parts]


def palm(tops, x0, step, seam, thumb, at, foot, ball, part=0):
    """An open hand of four lines. A finger is one stroke of the pen: with a wall on either side four of them were five walls, and grey
    at 12 px. The little finger runs on round the ball of the hand into the thumb, the other three stand free in the palm."""
    *xs, last = [x0+i*step for i in range(len(tops))]
    rim = way([thumb, (at, foot), (last, foot), (last, tops[-1])], step, ball, part=part)
    return [rim, *[pen((x, y), (x, seam), part=part) for x, y in zip(xs, tops)]]


def flesh(hand, *back):
    """The pale of a hand that is one open line: what lies in it when it is shut from its end over `back` to its start."""
    run = hand[3]
    ways = [run[-1], *back, run[0]]
    return solid(chain(run, *map(line, ways, ways[1:]), closed=True))


def fingers(tops, x0, step, seam, r):
    """The upper edge of the same hand as a plate: round tips, and a unit of air between them."""
    return [w for i, y in enumerate(tops) for w in ((x0+i*step, y-.75+r, r), (x0+(i+.5)*step, seam, -.5))][:-1]


def pointing(x, top, lip, thumb, deep, ball):
    """A fist with one finger up: the finger is a strip that stands in the palm as those of the open hand do, and the fist a line from the
    thumb round to its side. And its plate, where the finger is parted from the fist: without the slit the two were a thumb that says yes."""
    edge, foot, side = 13.75, 14.25, x+3
    finger = way([(x, deep), (x, top), (side, top), (side, deep)], 1.5, 1.5)
    fist = way([(x-3, thumb), (x+1, foot), (edge, foot), (edge, lip), (side, lip)], 3, ball, 2)
    body = round_((x+1.5, top+1.5, 2.25), (side+1.25, deep, -.5), (side+2.75, lip+.25, 1), (edge-2, lip+2, 2.75), (edge-ball, foot-ball, ball+.75),
                  (x+2.25, foot-3, 3.75), (x-3, thumb, .75), (x-1.25, deep, -.5))
    return [finger, fist], plates(0, body)


def draw_people(add):
    # ------------------------------------------------------------ one person and a sign
    figure = person(5.75, 2.25, 1.75, 9.75, base=14, legs=1)
    add('user-question', 'upright', *figure, *query(12.25, 3.75), pivots=[(8, 8), BESIDE])
    add('user-alert', 'upright', *figure, *bang(1.75, 5.5, 8.25, 1, 12.25), pivots=[(8, 8), BESIDE])
    dial = axle = 11.5, 11.5
    before(add, 'user-clock', hours(*dial), disc(*dial, 4.25), dial)
    before(add, 'user-lock', padlock(12, 11), box(9, 7, 20, 20, .75), (12, 11))
    # Leaning, as `key` does. Upright it was a small `passkey`.
    before(add, 'user-key', small_key(12.75, 9), round_((12.75, 9, 2.5), (20, 20, 1), (7.75, 20, .75), (7.75, 14, .75)), (12.75, 9))
    before(add, 'user-card', small_card(8, 9.5, 15.5, 15.25), box(8, 9.5, 20, 20, 1.25), (11.75, 12.25), box(8, 5, 20, 20, 1.25))
    before(add, 'user-settings', small_cog(*axle), disc(*axle, 4), axle)
    # Under the wide shoulders of `user` the strike runs along the right one for its whole length and was a swelling of it. A figure a
    # little to the right is struck through its breast: the head is clear of the strike, and the left arm still bends in under it, so there
    # are two shoulders to see. The right one ends well above the strike, which runs on alone: where the two met, they were a sail. In the
    # solid it is a plate in two with air on either side of the strike, and the upper one stops before it is a point.
    x, top, r, head = 9.25, 6.5, 4.5, bead(9.25, 2.75, 2)
    beside = lambda up, down: poly([(-9, -9-up*sqrt(2)), (-9, -9+down*sqrt(2)), (25, 25+down*sqrt(2)), (25, 25-up*sqrt(2))], 0)
    arms = shoulders(x, top, r, 14.25)
    left, right = trim(arms, beside(60, PEN+AIR))[0], trim(arms, join(beside(0, 60), box(10, 9.75, 20, 20, 0)))[0]
    whole = solid(chain(shoulders(x, top-.75, r+.75, 15), line((x+r+.75, 15), (x-r-.75, 15)), closed=True))
    parted = apart(ease(cut(whole, beside(PEN/2+AIR, PEN/2+AIR), box(12, 10.75, 20, 17, 0)), .5))
    add('user-off', 'square', head, *rails(0, [left, right]), SLASH, solid=(head, *plates(0, *parted), SLASH))

    # ------------------------------------------------------------ two people
    # `team` without its third: the sign stands where that was, as high as in `user-plus`. The one in front is a little narrower than there,
    # so that the arm behind has room to bend in and is a shoulder. In the solid that shoulder is a plate as in `users`: a line was the letter i.
    front, head = (bead(7, 4.5, 1.75), ('F', 0, 0, shoulders(7, 8.75, 2.5, 14.25))), bead(2.5, 6.75, 1.5)
    arm = 'T', 0, 0, chain(line((1.5, 14.25), (1.5, 11.75)), circle_arc(3.5, 11.75, 2, 180, 222))
    torso = lambda x, top, r, foot: solid(chain(shoulders(x, top, r, foot), line((x+r, foot), (x-r, foot)), closed=True))
    back = apart(ease(cut(torso(3.5, 9, 2.75, 15), grow(torso(7, 8, 3.25, 18))), .75))[:1]
    for name, mark in (('users-plus', plus), ('users-minus', minus)):
        sign = mark(12.75, 4.25)
        add(name, 'square', *front, head, arm, *sign, pivots=[(8, 8), (12.75, 4.25)], solid=(*front, head, *plates(0, *back), *sign))
    # The two are one line: it goes over the one, down, round a bay between them and over the other. A line that stood free between the heads was
    # a minus, and two dots there were specks. In the solid they are one body with the same bay.
    one, two, arch, low = 3.75, 12.25, 9.25, 12
    joined = lambda r, bay, foot: chain(
        line((one-r, foot), (one-r, arch)), circle_arc(one, arch, r, 180, 360), line((one+r, arch), (one+r, low)), circle_arc(8, low, bay, 180, 0),
        line((two-r, low), (two-r, arch)), circle_arc(two, arch, r, 180, 360), line((two+r, arch), (two+r, foot)))
    body = ease(solid(chain(joined(2.75, 1.5, 15), line((two+2.75, 15), (one-2.75, 15)), closed=True)), .5)
    heads = [bead(x, 3, 2) for x in (one, two)]
    add('users-link', 'square', *heads, ('U', 0, 0, joined(2, 2.25, 14.25)), solid=(*heads, *plates(0, body)))

    # ------------------------------------------------------------ in and on something
    calendar(add, 'calendar-user', [*disc(8, 8.25, 1.25), *dome(8, 12.75, 2.25)])
    # A pile as in `images`, with a person on its first card. Open shoulders that ran out in the lower wall left a slit of white on it. These
    # are low and wide, so that the head is as large as in `contacts` and all of it a unit off the wall. In the solid there is more room.
    person_, holes = (disc(8, 8, 1.5), ease(common(disc(8, 13.75, 3.25), box(4, 4, 12, 12.5, 0)), .5)), (disc(8, 7.5, 1.5), dome(8, 13, 3))
    frame, next_ = ('B', 0, 12, [(1.5, 4), (14.5, 4), (14.5, 15), (1.5, 15)]), pen((4.5, 1.75), (11.5, 1.75), part=1)
    add('user-stack', 'square', frame, *plates(0, *person_), next_, pivots=[(8, 8)]*2,
        solid=(*plates(0, cut(box(1.5, 4, 14.5, 15, 3), *holes)), next_))
    # Its cord says picture. A nail in the bend was a black knob, and left no white under it. In a second frame inside the first the person
    # had no room. The frame is as wide as that of `user-stack` and stands out beyond its cord on both sides: under a cord nearly as wide it
    # was a small house.
    person_, holes = bust(14)
    cord = 'U', 0, 0, fillet_chain([(4.5, 5.25), (8, 1.5), (11.5, 5.25)], 1)
    add('portrait', 'square', ('B', 0, 11, [(1.5, 4.75), (14.5, 4.75), (14.5, 15.5), (1.5, 15.5)]), *person_, cord, pivots=[(8, 1.75)],
        solid=(*plates(0, cut(box(1.5, 4.75, 14.5, 15.5, 2.75), *holes)), cord), turned=[(8, 13.5)])
    # The sound is all round the one who hears it. The waves near the head are the shorter ones and end above the shoulders.
    ear = 8, 6
    add('spatial-audio', 'square', *person(8, 1.75, 4.5, 11.5, legs=.75),
        *[('U', i, 0, circle_arc(*ear, r, a-half, a+half)) for i, r, half in ((1, 3.75, 28), (2, 6.5, 36)) for a in (0, 180)], pivots=[ear]*3)


def draw_hands(add):
    # ------------------------------------------------------------ The open hand
    tops, seat_ = (2.75, 1.75, 2.25, 4.25), dict(x0=5, step=3, seam=8.5, thumb=(1.75, 8.5), at=5.75, foot=14.25, ball=5)
    full = lambda seam, first=tops[0]: round_(
        *fingers((first, *tops[1:]), 5, 3, seam, 1), (9.25, 9.25, 5.75), (7, 11.25, 3.75), (2, 8.5, 1), (3.5, 9.375, -.5))
    add('hand', 'square', *palm(tops, **seat_), solid=plates(0, full(8.5)), body=plates(0, flesh(palm((8.5,)*4, **seat_)[0])))
    # The strike takes the first finger, which was a thorn on its upper end. The second ends on it, for what it left below was a crumb, and in
    # the solid a splinter. The two others and the heel are straight to their ends, a unit before it: the side of the palm bent into its foot
    # was a knot. In the solid the first finger is a knuckle under the strike, and the heel is cut here and not by the strike, which left it a point.
    heel, k = way([(1.75, 8.5), (5.75, 14.25), (10.5, 14.25)], 3), (PEN/2+AIR)*sqrt(2)
    shown = [pen((x, y), (x, end)) for x, y, end in ((8, 1.75, 8), (11, 2.25, 7.5), (14, 4.25, 10.5))]
    under = poly([(-9, -9), (25, 25), (25, 25+k), (-9, k-9)], 0)
    add('hand-off', 'square', heel, *shown, SLASH, solid=(*plates(0, *apart(ease(cut(full(7.5, 8.5), under), .75))), SLASH), body=())
    # Thumb and forefinger are a ring, which the wrist leaves on a tangent, and the three others stand up as they do in `hand`, as far from
    # each other. Half a unit nearer, two of them were one thick bar at 12 px. The ring lies lower than their feet: beside them it had no room.
    at, heel = (4, 9.25), (6.25, 14.25)
    ring, white = curve(0, circle_arc(*at, 2.25, 0, 359)), disc(*at, 1.5)
    rest = [pen((8.25, 1.75), (8.25, 7.5)), pen((11.25, 2.5), (11.25, 7.5))]
    fist = round_(*[w for x, y in ((8.25, 1.75), (11.25, 2.5)) for w in ((x, y, .75), (x+1.5, 7.25, -.75))], (14.25, 4.75, .75),
                  (9.25, 9.25, 5.75), (6.75, 11.25, 3.75), (*at, 3), (7, 7.25, -.5))
    add('hand-ok', 'square', ring, way([circle_line_tangent(at, 2.25, heel, 1), heel, (14.25, 14.25), (14.25, 4.75)], 2.75, 5), *rest,
        solid=plates(0, cut(fist, white)), body=plates(0, cut(flesh(way([circle_line_tangent(at, 2.25, heel, 1), heel, (14.25, 14.25), (14.25, 7.5)], 2.75, 5), (6, 7.5)), white)))
    # It turns about its wrist. The arcs beside it stand far enough off that it never reaches them.
    tops, lean, about = (3.25, 2.25, 2.75, 5), (-20,), (7.375, 8.25)
    open_ = palm(tops, 4, 2.75, 7, (1.25, 7.5), 4.75, 12, 4.5, 1)
    full = plates(1, round_(*fingers(tops, 4, 2.75, 7, .75), (7.75, 7.5, 5.25), (6, 9.5, 3.25), (1.25, 7.5, .75), (2.75, 7.625, -.5)))
    stir = [curve(0, circle_arc(*about, 8.25, -47, -29)), curve(0, circle_arc(*about, 7.5, 122, 141))]
    add('hand-wave', 'square', *stir, *lay(open_, *lean), pivots=[about, (9.625, 11.625)], solid=(*stir, *lay(full, *lean)), body=lay(plates(1, flesh(palm((7,)*4, 4, 2.75, 7, (1.25, 7.5), 4.75, 12, 4.5)[0])), *lean))

    # ------------------------------------------------------------ The hand that points
    line_, full = pointing(4.75, 1.75, 7.25, 9.25, 9.25, 4)
    add('hand-pointer', 'square', *line_, pivots=[(8, 14.25)], solid=full)
    line_, full = pointing(4.75, 4.25, 8.5, 10, 10, 3.25)
    tip = 6.25, 5.75
    felt = curve(1, circle_arc(*tip, 4, 190, 350))
    add('hand-tap', 'square', *line_, felt, pivots=[tip]*2, solid=(*full, felt))
    # The fist lies lower than that of its siblings, so that the arrow has the corner to itself.
    line_, full = pointing(4.25, 1.75, 8.75, 10, 10.25, 3)
    there = arrow(12, 4, 0, 2.25)
    add('hand-swipe', 'square', *line_, *there, pivots=[(8, 14.25), (12, 4)], solid=(*full, *there))

    # ------------------------------------------------------------ The hand that offers
    # One line again: the thumb, the wrist, the fingers. What lies over it is a mass, or the two are one tangle at 12 px.
    hold = way([(9.5, 11.25), (7.75, 11.25), (5.5, 9), (1.75, 9), (1.75, 14.25), (10, 14.25), (14.25, 10)], .75, 1, 1, 1, 2)
    under = round_((2.5, 9.75, 1.5), (5.25, 9.25, 1), (8, 10, -.5), (9.5, 11.25, .75), (8.25, 12.5, -.5), (9.75, 12.5, -.5), (14.25, 10, .75),
                   (9.75, 13, 2), (2.5, 13.5, 1.5))
    x, over = 10.25, plates(0, under)
    heart = plates(1, little_heart(x, 2.75))
    add('hand-heart', 'square', hold, *heart, pivots=[(8, 8), (x, 4.25)], solid=(*over, *heart), body=plates(0, flesh(hold)))
    # A drop alone could be cream or blood. Out of a tap it is water, and the hand is washed. It hangs over the hollow of the palm.
    x = 11.25
    tap, bead = way([(1.75, 1.75), (x, 1.75), (x, 3)], 1.25), plates(1, drop(x, 7.75, 1.5, 5.25))
    add('hand-wash', 'square', hold, tap, *bead, pivots=[(8, 8), (x, 3.5)], solid=(*over, tap, *bead), body=plates(0, flesh(hold)))

    # ------------------------------------------------------------ Two hands
    # The thumb of the one goes over the other and is the only line inside. In the solid it is the slit between the two.
    grip = [(4.75, 7.75), (7, 9.75), (9.25, 7.25)]
    over = way([(1.75, 4), (5.25, 3), (8.25, 4.25), (11, 3), (14.25, 4)], 2, 2, 2)
    below = way([(1.75, 10.25), (3.75, 10.25), (8, 14.25), (12.25, 10.25), (14.25, 10.25)], 1, 1.5, 1)
    both = poly([(1, 3.5), (5.25, 2.25), (8.875, 3.5), (11, 2.25), (15, 3.5), (15, 11), (12.5, 11), (8, 15), (3.5, 11), (1, 11)],
                [.5, 2, 0, 2, .5, .5, 0, 1.5, .5, .5])
    slit = ribbon(way([(10.5, 2), *grip, (14.7, 13.5)], 1, 1.25, 1)[3])
    add('handshake', 'square', over, below, way([(8.25, 4.25), *grip, (12.25, 10.25)], 1, 1.25, 1), pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(both, slit), .5))))

    # ------------------------------------------------------------ The nose
    # As `ear` is: one line, open where the face begins, that rolls up at the wing.
    add('nose', 'upright', ('U', 0, 0, belt((9.75, 1.75, 0), (-.1, 0, 10), (5, 11.5, -1.75), (10.5, 11.25, -2), (10.25, 9, 0), closed=False)))


def draw(add):
    draw_people(add)
    draw_hands(add)
