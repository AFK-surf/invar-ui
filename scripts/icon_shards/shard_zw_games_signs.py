"""Chessmen and dice, the signs of the zodiac, two signs in a ring, and the figures."""
from icon_bodies import RING
from icon_cut import PEN, apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, ribbon, round_, shell, solid
from icon_cut import pen
from icon_geom import arrowhead, bearing, belt, circle_arc, line, spin, two_circle_tangent
from icon_geom import bearing, belt, chain, circle_circle_intersect, line, polar
from icon_geom import bearing, circle_arc, circle_line_tangent, line, round_arrow, spin, stadium
from icon_parts import bead, bend, steady
from icon_parts import bend, curve
from icon_parts import curve, numeral
from math import acos, degrees, sqrt

# The foot of `chess`, as it is in the outline and in the solid. All pieces are as high as that one, so in a row they stand on one line.
FOOT, SOLE = box(2, 12, 14, 15, .75), box(2, 12.75, 14, 15, .75)
LEFT, RIGHT = (4.75, 13), (11.25, 13)
BALL = 1.5


def stood(run):
    """What an open line encloses that stands with both ends in the foot, out to the edge of its ink and one unit off the sole."""
    return cut(grow(solid(chain(run, line(run[-1], run[0]), closed=True)), PEN/2), box(-1, 11.75, 17, 18, 0))


def piece(add, name, run, *marks, on=(), out=()):
    """The body is an open line, for the foot is its floor. In the solid it is one plate with what stands `on` it, and `out` is cut from it."""
    add(name, 'upright', ('U', 0, 0, run), *marks, *plates(0, FOOT), pivots=[(8, 15)],
        solid=plates(0, ease(cut(join(stood(run), *on), *out)), SOLE))


def chess(add):
    cup = bend([LEFT, (3.25, 6.5), (12.75, 6.5), RIGHT], [0, 1.5, 1.5, 0])[3]
    piece(add, 'chess-king', cup, pen((8, 1.75), (8, 6.5)), pen((5.75, 3.5), (10.25, 3.5)),
          on=[bar((8, 1), (8, 7), PEN), bar((5, 3.5), (11, 3.5), PEN)])
    # `crown` lies on a band and has bare points. This one is narrow at its foot, and its balls are what is seen first.
    tips = (2.5, 4.75), (8, 2.5), (13.5, 4.75)
    points = bend([LEFT, tips[0], (5.75, 7.75), tips[1], (10.25, 7.75), tips[2], RIGHT], [0, .25, .5, .25, .5, .25, 0])[3]
    piece(add, 'chess-queen', points, *[bead(*t, BALL) for t in tips], on=[disc(*t, BALL) for t in tips])
    # Without the ball it was an egg in its cup. The mitre peaks right under the ball: any higher, and the ball hung into the white. The cut
    # goes to the middle and no further, or the mitre is two things.
    mitre = belt((5.25, 13, 0), (9, 8.5, 5), (8, 4, .75), (7, 8.5, 5), (10.75, 13, 0), closed=False)
    piece(add, 'chess-bishop', mitre, bead(8, 2.5, BALL), pen((11, 6), (8.25, 8.75)), on=[disc(8, 2.5, BALL)], out=[bar((14, 3), (7.75, 9.25))])
    # The head of `horse`. Its chest stands in the middle of the foot, so there is air under the jaw: further out the jaw was a hook.
    head = bend([(8, 13), (8.5, 7), (4.5, 10), (2.25, 8), (7.75, 1.75), (12.25, 4), (12.25, 13)], [0, 1.25, .75, .75, .5, 3.5, 0])[3]
    look = disc(8.25, 5, .75)
    piece(add, 'chess-knight', head, *plates(0, look), out=[look])
    # Built as the rook is: a solid head on two sides, and three plates in the solid. With a ring for its ball it was a man on a stand.
    y, ball = 5.75, (8, 3.75, 2.75)
    head = join(common(disc(*ball), box(0, 0, 16, y, 0)), box(4, y-.75, 12, y+.75, .75))
    add('chess-pawn', 'upright', bead(*ball), pen((4.75, y), (11.25, y)), pen((6.25, y), LEFT), pen((9.75, y), RIGHT), *plates(0, FOOT),
        pivots=[(8, 15)], solid=plates(0, ease(head), poly([(5.5, 7.5), (10.5, 7.5), (11.75, 11.75), (4.25, 11.75)]), SOLE))


def dice(add):
    die, low, mid, high = box(1.5, 1.5, 14.5, 14.5, 3), 5.25, 8, 10.75
    slant = [(high, low), (low, high)]
    # The six stands a quarter closer to the wall: on the lines of the four, its columns were two bars.
    for n, spots in ((1, [(mid, mid)]), (2, slant), (3, [*slant, (mid, mid)]), (4, [*slant, (low, low), (high, high)]),
                     (6, [(x, y) for x in (low, high) for y in (5, 8, 11)])):
        pips = [disc(*p, 1) for p in spots]
        add(f'dice-{n}', 'square', *shell(0, die), *plates(1, *pips), pivots=[(8, 8)], solid=(*plates(0, cut(die, *pips)), *plates(1)))


def leave(at, side):
    """How a mass leaves the white in RING at the angle `at`: along two circles, of which the first touches the ring's inner edge at the usual
    pen and the second at the lightest, where the mass itself gives up a quarter. It ends under the ring. Cut off square, it showed a notch
    there as soon as the ring got thin."""
    wide = polar(8, 8, -1.75, at)
    tight = circle_circle_intersect((8, 8), 1, wide, 2.5, side)[0]
    return (*wide, -7.25), (*tight, -4.75), (*polar(8, 8, 6.25, bearing((8, 8), tight)), .5)


def signs(add):
    # One half is a mass, as in `contrast`: of lines alone it closed up at 12 px. All of it is circles that touch, and the light half ends in
    # a round of its own: run out along the rim, it was a needle.
    high, low = (8, 5.25), (8, 10.75)
    end = circle_circle_intersect((8, 8), 5, low, 3.25, 1)[0]
    day = round_((8, 8, 5.5), (*high, 2.75), (*low, -2.75), (*end, .5))
    night = round_((8, 8, 6.75), *reversed(leave(bearing((8, 8), end), -1)), (*end, -.5), (*low, 2.75), (*high, -2.75), *leave(-90, 1))
    eyes = disc(*high, 1.25), disc(*low, 1.25)
    add('yin-yang', 'disc', RING, *plates(0, cut(night, eyes[1])), *steady(0, eyes[0]), pivots=[(8, 8)],
        solid=plates(0, cut(disc(8, 8, 7), cut(day, eyes[0]), eyes[1])))
    # The upright goes down to the rim, or the sign is three spokes.
    left, right = 135, 45
    add('peace', 'disc', RING, pen((8, 1.75), (8, 14.25)), pen(polar(8, 8, 6.25, left), (8, 8), polar(8, 8, 6.25, right)), pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(disc(8, 8, 7), join(bar((8, -1), (8, 17)), *[bar((8, 8), polar(8, 8, 9, a)) for a in (left, right)]))))))


def hoop(x, y, r):
    """A ring that is a stroke of the sign: a `C` would be a disc in the solid."""
    return curve(0, circle_arc(x, y, r, 0, 360))


def twice(*runs):
    """A sign that is the same when it stands on its head: its upper half, and that half turned round the middle."""
    return [('U', 0, 0, half) for *_, run in runs for half in (run, spin(run, 180))]


def two_arches(wide, foot, *tail):
    """Virgo and Scorpio are one letter m, and only what its last stem goes on into tells them apart. The m begins with its first
    arch: the serif some hands give it there was a knot at 12 px."""
    r, x = wide/2, 1.75+wide
    first = curve(0, line((1.75, foot), (1.75, 1.75+r)), circle_arc(1.75+r, 1.75+r, r, 180, 360), line((x, 1.75+r), (x, foot)))
    return first, curve(0, circle_arc(x+r, 1.75+r, r, 180, 360), *tail)


def five(mid, foot, high):
    """A 5 of the hand of `numeral`. Every 5 has the proportions of the one of `doc-heading-5`: given
    its height, the rest follows. Its stem leans a little and its bowl springs from the foot of the stem: with an upright stem and a level line
    from there to the bowl it was a snail. The shoulder is a wider circle that runs into the bowl on its tangent and falls away to the stem, so
    the white under the flag opens to the right and does not end in a wedge. The bowl ends as that of the 3 does, and the flag is a little
    shorter than the bowl."""
    wide, r = high*17/32, round(high*9/8)/4
    wider, turn, left, top = round(6.25*r)/4, -70, mid-wide/2, foot-high
    x, y = left+wide-r, foot-r
    hub = polar(x, y, r-wider, turn)
    crook = -degrees(acos((left-hub[0])/wider))
    return [('S', 0, 0, [(left+.95*wide, top), (left+.1*wide, top), polar(*hub, wider, crook)]),
            curve(0, circle_arc(*hub, wider, crook, turn), circle_arc(x, y, r, turn, 150))]


def fifteen(y):
    """A 15 about the height y, for the middle of a ring, as plates: a stem is 1 to 1.25 wide. With the pen these figures were two blots, for a
    ring leaves them half the height of a letter. The 1 is cut from circles all round, and its flag comes over a round shoulder. The 5 is
    `five`, its lines 1 wide: any wider, its bowl fills in."""
    at = lambda x, v, r: (x, y+v, r)
    # From the shoulder down to the foot, up to the crook, and round the flag.
    one = round_(at(5.925, -1.8, .75), at(6.175, 2.15, .5), at(6.05, 2.15, .5), at(5.55, -1.36, 0), at(4.81, -1.4, .5), at(6, -1.3, 1.25))
    ((*_, ((end, top), (left, _), crook)), (*_, bowl)) = five(9.7, y+2.15, 4.25)
    # The flag and the stem half a unit to each side of their line, the foot of the stem open under the end of the bowl.
    way = bearing((left, top), crook)
    over, under = ((polar(*crook, .5, way+a), polar(left, top, .5, way+a)) for a in (90, -90))
    side = lambda p, q, level: (p[0]+(q[0]-p[0])*(level-p[1])/(q[1]-p[1]), level)
    stem = poly([side(*over, top-.5), (end+.5, top-.5), (end+.5, top+.5), side(*under, top+.5), under[0], over[0]], [.5, .5, .5, 0, 0, 0])
    return plates(0, one, join(stem, ribbon(bowl, 1)))


def figures(top=2, foot=14, r=3.25):
    """0 and 2 to 9 about the middle of the square. The 2 and the 3 are those of the headings. The bowls of the others are of one circle, a
    little wider than those of the 3. The 6 leaves its bowl as the 2 does, on the tangent and at the same slant, and the 9 is the 6 turned round."""
    tip, bowl = (10.5, top), (8, foot-r)
    touch = min((circle_line_tangent(bowl, r, tip, side) for side in (-1, 1)), key=lambda p: p[0])
    a = bearing(bowl, touch)
    six = [line(tip, touch), circle_arc(*bowl, r, a, a-360)]
    return {
        0: [('U', 0, 0, stadium((8, top+r), (8, foot-r), r))],
        2: numeral(2, 5, foot, 6, foot-top, 0),
        3: numeral(3, 5, foot, 6, foot-top, 0),
        # Open at its top, as in `clock-24`. Shut, it was the darkest of the ten.
        4: [('S', 0, 0, [(8, top), (4.75, foot-3.25), (11.25, foot-3.25)]), ('S', 0, 0, [(9.5, foot-6.5), (9.5, foot)])],
        5: five(8, foot, foot-top),
        6: [curve(0, *six)],
        7: [('S', 0, 0, [(5, top), (11, top), (7, foot)])],
        8: [curve(0, circle_arc(8, top+2.75, 2.75, 90, 450)), curve(0, circle_arc(8, foot-r, r, -90, 270))],
        9: [curve(0, *[spin(run, 180) for run in six])]}


def draw_chess_and_dice(add):
    for part in (chess, dice, signs):
        part(add)


def draw_zodiac(add):
    # Each horn is one line with the stem and leaves it on its tangent.
    add('zodiac-aries', 'square', *[curve(0, circle_arc(8+3*s, 4.75, 3, 90-20*s, 90-270*s), line((8, 4.75), (8, 14.25))) for s in (1, -1)])
    # The horns are wider than the head, or it is an 8 that is open at the top.
    add('zodiac-taurus', 'square', hoop(8, 10, 4.25), curve(0, circle_arc(8, .5, 5.25, 10, 170)))
    add('zodiac-gemini', 'square', *twice(curve(0, circle_arc(8, -8, 11.5, 57, 123)), bend([(4.75, 3.25), (4.75, 12.75)], 0)))
    # The claw lies round its ring on the inside of a wider circle, and stops well short of the other ring. Longer, it closed the sign at 12 px.
    x = 4.25+sqrt(4.5**2-3.5**2)
    claw = curve(0, circle_arc(x, 8.75, 7, bearing((x, 8.75), (4.25, 5.25)), -33))
    add('zodiac-cancer', 'square', *twice(hoop(4.25, 5.25, 2.5), claw))
    # The mane leaves the ring on a tangent and comes down upright, as every stem of the row does, into the foot of `omega`.
    leaves = two_circle_tangent((4.25, 10.5), 2.5, (8, 5.25), 3.5, 1, inner=True)[0]
    add('zodiac-leo', 'square', hoop(4.25, 10.5, 2.5),
        curve(0, belt((*leaves, 0), (8, 5.25, 3.5), (13.25, 12.5, -1.75), (14.25, 14.25, 0), closed=False)))
    # The loop is one arch more, lower, that comes back across its stem at 45 degrees, high enough for white between the two feet.
    # With 4 from stem to stem, three pixels at 12 px, all of them are equally dark there, and the loop is hardly wider than an arch.
    turn = 12+2.25*sqrt(.5), 5.75+2.25*sqrt(.5)
    add('zodiac-virgo', 'square', *two_arches(4, 11, line((9.75, 3.75), (9.75, 10.75)), circle_arc(13.25, 10.75, 3.5, 180, 90)),
        curve(0, circle_arc(12, 5.75, 2.25, 180, 405), line(turn, (sum(turn)-14.25, 14.25))))
    # `omega`, half as high, over a line.
    dx = sqrt(5.5**2-2.75**2)
    add('zodiac-libra', 'square', pen((1.75, 14.25), (14.25, 14.25)),
        curve(0, belt((1.75, 10, 0), (8-dx, 8.5, -1.5), (8, 5.75, 4), (8+dx, 8.5, -1.5), (14.25, 10, 0), closed=False)))
    # Half a unit narrower than Virgo's: the arrow needs white between its upper arm and the stem.
    add('zodiac-scorpio', 'square', *two_arches(3.5, 11.75, line((8.75, 3.5), (8.75, 9.75)), circle_arc(10.75, 9.75, 2, 180, 90),
                                                line((10.75, 11.75), (13.35, 11.75))),
        ('S', 0, 0, arrowhead((14.25, 11.75), 0, 2.5)))
    add('zodiac-sagittarius', 'square', pen((1.75, 14.25), (13.6, 2.4)), ('S', 0, 0, arrowhead((14.25, 1.75), -45, 4)), pen((3, 8), (8, 13)))
    # The first stem is short and the ring low, or the sign is the letters n and b.
    add('zodiac-capricorn', 'square', hoop(10.75, 9.5, 3.5),
        curve(0, line((1.75, 8.5), (1.75, 4.5)), circle_arc(4.5, 4.5, 2.75, 180, 360), line((7.25, 4.5), (7.25, 11.25)),
              circle_arc(4.25, 11.25, 3, 0, 90)))
    # Straight slopes, for `waves` is water already.
    add('zodiac-aquarius', 'square', *[bend([(1.75+3.125*i, y-4*(i % 2)) for i in range(5)], .75) for y in (6.75, 13.25)])
    add('zodiac-pisces', 'square', *twice(curve(0, circle_arc(-2.5, 8, 8, -51, 51))), pen((1.75, 8), (14.25, 8)))


def draw_figures(add):
    # The renderer brings them to the height of the letters in the text toolbar.
    for n, lines in figures().items():
        add(f'digit-{n}', 'letter', *lines, seated=False)
    # In the middle of its box a 1 stands too far to the right, in the middle of its weight too far to the left. It stands between the two, and
    # its hinge keeps it there: a sign without one is brought to the middle of its box.
    add('digit-1', 'disc', *numeral(1, 9.25-5.25*7/8, 13.25, 5.25, 10.5, 0), pivots=[(8, 8)], seated=False)
    # A whole ring round the figures: `back-10` and `forward-10` are an arc over theirs, which is half as high as this in a row of players' signs.
    # The head is a solid one, for an open one has its lower arm in the figures. It stands at the top, where the ring is level. The figures have
    # a round field and are drawn for it.
    x, y, r = 8, 8.5, 6
    for name, s in (('back-15', 1), ('forward-15', -1)):
        side = lambda run: [(8+s*(u-8), v) for u, v in run]
        head = poly(side([(8.75, y-r-2.5), (8.75, y-r+2.5), (5.75, y-r)])[::s], .5)
        add(name, 'disc', *fifteen(y),
            ('U', 1, 0, side(circle_arc(x, y, r, -90, 222))), *plates(1, head), pivots=[(x, y), (x, y)], seated=False, body=())


def draw(add):
    draw_chess_and_dice(add)
    draw_zodiac(add)
    draw_figures(add)
