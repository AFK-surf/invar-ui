"""Days, weeks and months, clocks and alarms, and what is done with a date or an hour."""
from math import acos, atan2, degrees, dist, hypot, radians, sqrt

from icon_bodies import (CORNER, PAD, RAISED, RING, arrow, before, calendar, carved, cross, dot, hours, little_heart, loupe, low_bang, minus,
                         open_frame, padlock, plus, small_cog, tick)
from icon_cut import AIR, HALO, PEN, SLASH, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, ribbon, shell, shift, turn
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar, round_arrow
from icon_parts import bend, clear_of, curve, numeral, star, steady
from icon_quality import HOLDS
from icon_shards.shard_zd_folders_editing import pad

# The page, the band and the pegs of `calendar-clock`, for a mark over the lower right: what is round there leaves the same plate of the solid as
# its clock does. No wall comes down from the right end of the band, so that end is round below as well, or it is the edge of a blade.
PAPER = [(1.5, 3), (14.5, 3), (14.5, 15), (1.5, 15)]
BAND = 'P', 0, HOLDS, rail(box(1.5, 3, 14.5, 6, [2.75, 2.25, .75, .25])[0], True)
PEGS = 'L', 0, 0, [(5.25, 1.75), (5.25, 4.25), (10.75, 4.25), (10.75, 1.75)]
HEAD = box(1.5, 3, 14.5, 5.75, [2.25, 2, .75, .25])
LEFT = box(1.5, 6.75, 8, 15, [.25, .75, .75, 2.75])  # what a square one leaves of the page in the solid


def bitten(x, y, r=4.25):
    """What a round mark leaves of the page in the solid."""
    return ease(cut(box(1.5, 6.75, 11, 15, [.25, .25, .25, 2.75]), grow(disc(x, y, r))), .75)


# Where the dates of a month stand: as far from each other as from the walls.
DAYS, WEEKS = (5.125, 8, 10.875), (8.25, 11.25)


def hole(mark):
    """A mark of the kit as a shape: what it takes out of a plate. A line that ends as near to the edge of its plate as here would part it."""
    h, out = PEN/2, []
    on = lambda p, q, d: (p[0]+(q[0]-p[0])*d/dist(p, q), p[1]+(q[1]-p[1])*d/dist(p, q))
    for kind, _, _, pts in mark:
        if kind == 'K':
            out.append(disc(*pts[0], pts[1][0]))
        elif len(pts) == 3:  # the head of an arrow: its arms stand square to each other
            (a, tip, b), at = pts, lambda u, v: tuple(p+q-t for p, q, t in zip(on(tip, a, u), on(tip, b, v), tip))
            far = dist(a, tip)+h
            out.append(poly([at(-h, -h), at(far, -h), at(far, h), at(h, h), at(h, far), at(-h, far)], [h, h, h, 0, h, h]))
        else:
            out.append(bar(on(pts[0], pts[1], -h), on(pts[1], pts[0], -h), PEN))
    return ease(join(*out))


def dated(add, name, *mark, shape=None, middle=(8, 9.75), carves=()):
    """`calendar` with a mark of the kit on its page. In the outline it stays lines and dots, so that it goes with the pen, and in the solid
    it is a part of its own too, or it would stand still there. `carves` is a mark that cuts itself out, for the solid."""
    def drawn(name, family, *parts, pivots, solid):
        add(name, family, *[p for p in parts if p[1] == 0], *mark, pivots=[pivots[0], middle], solid=solid)
    shape = shape or (box(6, 8, 10, 12, 1) if carves else hole(mark))
    calendar(drawn, name, shape, carves or plates(1, shift(shape, 0, .75)))


def gives_way(add, name, mark, pivot, *room, sheet, filled=None):
    """A calendar that gives way to a mark with a body of its own over its lower right, as it does to the clock."""
    add(name, 'square', *open_frame(PAPER, 11, *room), BAND, PEGS, *mark, pivots=[(8, 8), pivot], solid=(*plates(0, HEAD, sheet), PEGS, *(filled or mark)),
        body=clear_of(poly(PAPER, 2.75), *room))


def dial(add, name, mark, spot, r, face=(8, 8, 7), quick=3.5, slow=2.25, hub=None, bells=(), filled=None):
    """The clock of `clock-check` with a mark over its lower right, for which its ring is open. `r` is the disc the mark takes up. The hour
    hand points away from it, or the two would part the solid between them. In a small face the hands turn about a `hub` a little further off."""
    x, y, wide = face
    axis, far = wide-PEN/2, hypot(spot[0]-x, spot[1]-y)
    half = degrees(acos((axis**2+far**2-(r+HALO)**2)/(2*axis*far)))
    way, (u, v) = degrees(atan2(spot[1]-y, spot[0]-x)), hub or (x, y)
    hands = [polar(u, v, slow, 150), (u, v), (u, v-quick)]
    add(name, 'square' if bells else 'disc', ('E', 0, 0, [(x, y), (wide, wide), (radians(way+half), radians(360-2*half))]), ('G', 0, 0, hands),
        *bells, *mark, pivots=[(8, 8), spot],
        solid=(*plates(0, cut(ease(cut(disc(x, y, wide), grow(disc(*spot, r))), .5), ribbon(fillet_chain(hands, 1), PEN))), *bells, *(filled or mark)))


def clocks(add):
    for name, mark in (('plus', plus), ('minus', minus), ('x', cross)):
        dial(add, 'clock-'+name, mark(*CORNER), CORNER, 3.25)
    # The cog is as large as a clock on a page, so the clock is smaller: with the usual one the cog lay on its hands.
    dial(add, 'clock-settings', small_cog(11.5, 11.5), (11.5, 11.5), 4, (6.75, 6.75, 5.75), 2.5, 1.75)
    # The hour hand of `clock` lies along the strike and is a lump on it, so here it is three, and both hands leave the strike at the same angle.
    # Their corner stands on the strike and not in it: from the middle of the ring half of them is under it, and the rest is a knot.
    add('clock-off', 'disc', RING, ('G', 0, 0, [(8.75, 4.25), (8.75, 7.25), (11.75, 7.25)]), SLASH)

    # The body of `alarm-clock` and `snooze`, and the mark in the place of the hands.
    face, lugs = ('C', 0, 0, [(8, 8.75), (6.25, 0)]), [pen((14.25, 4), (12, 1.75)), pen((1.75, 4), (4, 1.75))]
    for name, mark in (('check', tick), ('plus', plus), ('minus', minus)):
        add('alarm-clock-'+name, 'square', face, *carved(mark(8, 8.75)), *lugs, pivots=[(8, 8.75)]*2)
    # A strike would take the left bell and the hands, and a ring with a strike is no alarm clock. So it stays whole and carries the cross,
    # as `hourglass-off` does.
    dial(add, 'alarm-clock-off', cross(*CORNER), CORNER, 3.25, (8, 8.75, 6.25), 2.5, 1.75, (7.75, 8.25), lugs)


def timers(add):
    crown = pen((6.5, 1.75), (9.5, 1.75)), pen((8, 1.75), (8, 4.75))
    # Without its hand, which would run across the strike.
    add('timer-off', 'upright', ('C', 0, 0, [(8, 9.5), (5.5, 0)]), *crown, SLASH)
    # Its ring is the arrow of `rotate-ccw`. It goes back under the stem, which stands. A hand beside the head of the arrow was a third arm of it.
    run, head = [[(x, y+1.5) for x, y in way] for way in round_arrow(4.75, 45, 12.75, 3.25, left=True)]
    add('timer-reset', 'upright', *crown, ('U', 1, 0, run), ('S', 1, 0, head), pivots=[(8, 9.5)]*2)
    # The waist lies on the strike, and what that left was a letter X between two bars. So the glass stays whole, a little smaller, and carries
    # the cross, as `pin-off` and `zap-off` do. Its neck is as open as that of `hourglass`: walls that met there were the X again.
    walls = [bend([(x, 1.75), (x, 4), (neck, 7), (x, 10), (x, 12.25)], [0, .75, 1, .75, 0]) for x, neck in ((2.25, 3.875), (8, 6.375))]
    caps = [pen((1.75, y), (8.5, y)) for y in (1.75, 12.25)]
    sand = poly([(1.75, 3.5), (8.5, 3.5), (8.5, 4), (6.25, 7), (8.5, 10), (8.5, 10.5), (1.75, 10.5), (1.75, 10), (4, 7), (1.75, 4)],
                [.25, .25, .5, .25, .5, .25, .25, .5, .25, .5])
    add('hourglass-off', 'square', *walls, *caps, *cross(*CORNER), pivots=[(8, 8), CORNER], solid=(*plates(0, sand), *caps, *cross(*CORNER)))


def more_clocks(add):
    # Two digits of straight lines, or there is no white between them. They are not alike: 1:1 is a ratio, and beside `aspect-ratio` it was
    # read as one. The 7 is open towards the colon, which has its air there.
    digits = pen((4.5, 5.5), (4.5, 10.5)), bend([(9.5, 5.5), (11.5, 5.5), (11.5, 10.5)], .25)
    colon = *dot(7, 6.25, .75), *dot(7, 9.75, .75)
    add('digital-clock', 'square', *shell(0, box(1, 2, 15, 14, 3)), *carved(digits), *colon, pivots=[(8, 8), (7, 8)])
    # The case with a gable, as the one with the bird has it. Its pendulum hangs from behind the hands.
    # Three o'clock: the slow hand lies level, so both can stand lower, and the quick one ends clear of the ridge and is still the long one.
    case, hub = poly([(8, .75), (13.75, 5.25), (13.75, 11), (2.25, 11), (2.25, 5.25)], [1.5, 1.5, 1.75, 1.75, 1.5]), (8, 7.75)
    add('wall-clock', 'upright', *shell(0, case), ('G', 0, 0, [(9.75, 7.75), hub, (8, 5)]),
        pen((8, 10.5), (8, 13), part=1), *dot(8, 13.5, 1.5), pivots=[hub]*2)


def plans(add):
    clock = disc(10.75, 10.75, 4.25)
    before(add, 'folder-clock', RAISED, hours(10.75, 10.75), clock, (10.75, 10.75))
    before(add, 'clipboard-clock', PAD, hours(10.75, 10.75), clock, (10.75, 10.75), None, pad(clock))
    # The hours, and what lies in them: a long thing, from one hour to the next, and a short one about the third. Both are open: a short one
    # that was solid was the darkest spot of the drawing. It has two units of white in it, or it is a bar as well at 12 px.
    long, short = box(6.5, 1, 15, 8, 2.25), box(6.5, 10, 15, 15, 1.75)
    add('agenda', 'square', *[pen((1.75, y), (3.75, y)) for y in (1.75, 7.25, 12.75)], *shell(0, long), *shell(0, short))


def lights(add):
    # Drawn upright and turned, so that the moon opens the way `moon` does. The rays begin a unit off the sun: any shorter, and under a thin pen
    # they are specks beside the moon.
    moon, sun = turn(ease(cut(disc(8, 8, 7), disc(5, 8, 6.5)), .5), 135), polar(8, 8, 1, -45)
    rays = [pen(polar(*sun, 4.75, a), polar(*sun, 5.5, a)) for a in (-90, -45, 0)]
    add('sun-moon', 'disc', *plates(0, moon), *shell(0, disc(*sun, 3)), *rays, solid=(*plates(0, moon, disc(*sun, 3)), *rays))


def figures(add):
    # The figures say it. An arrow round the hands is `history`, whichever way it goes. Here it goes with the clock, below them, and the 4 is open
    # at its top, or it has a pinhole. The foot of the 2 and the level arm of the head lie along each other, with more than a unit of white between.
    top, foot, four = 1.75, 7.75, 8.75
    end = circle_arc(8, 7.25, 7, 40, 135)
    tip = 1.75, end[-1][1]-(end[-1][0]-1.75)
    add('clock-24', 'square', *numeral(2, 2.5, foot, 3.5, foot-top, 0),
        pen((four+2, top), (four, foot-2), (four+5, foot-2)), pen((four+3.5, foot-3.75), (four+3.5, foot)),
        curve(0, end, line(end[-1], (tip[0]+.65, tip[1]+.65))), ('L', 0, 0, arrowhead(tip, -135, 2.5)))


def draw_calendars(add):
    # The three views of a switch: a day is one date, a week is days side by side under their band, a month is rows of dates. A line over dots
    # for the week was the month again at 12 px, and one bar alone is `calendar-minus`. Solid, the three days are of one width.
    calendar(add, 'calendar-day', box(6, 7.75, 10, 11.75, 1))
    head, sheet = box(1.5, 3, 14.5, 5.75, [2.25, 2.25, .25, .25]), box(1.5, 6.75, 14.5, 15, [.25, .25, 2.75, 2.75])
    days = apart(ease(cut(sheet, *[box(x-AIR/2, 6, x+AIR/2, 16, 0) for x in (5.75, 10.25)]), .25))
    pegs = [('L', 0, 0, [(x, 1.75), (x, 4)]) for x in (5.25, 10.75)]
    add('calendar-week', 'square', *shell(0, box(1.5, 3, 14.5, 15, 2.75)), *plates(0, box(1.5, 3, 14.5, 6, [2.75, 2.75, .25, .25])), *pegs,
        *[('L', 0, 0, [(x, 5), (x, 14.25)]) for x in (6, 10)], solid=(*plates(0, head, *days), *pegs))
    dated(add, 'calendar-days', *[p for y in WEEKS for x in DAYS for p in dot(x, y, .75)])

    for name, sign, middle in (('heart', little_heart(8, 8.875, 1.5, 6.75), (8, 9.5)), ('star', star(8, 10, 3.75, .5), (8, 10))):
        dated(add, 'calendar-'+name, *plates(1, sign), shape=sign, middle=middle)
    dated(add, 'calendar-alert', *low_bang(8, 9.75), carves=low_bang(8, 10.5))
    # An arrow is as long as the white is high, and a shorter head leaves it air. To the side there is room for the usual length.
    for name, way in (('calendar-up', -90), ('calendar-down', 90)):
        dated(add, name, *arrow(8, 9.75, way, 2, 2.25))
    dated(add, 'calendar-next', *arrow(8, 9.75, 0, 2.5, 2.25))

    # No wall stands on the right, neither beside the glass nor beside the clock: a stump of it hung from the band as a hook.
    c, grip = 10.75, (14.25, 14.25)
    gives_way(add, 'calendar-search', loupe(c, c, hold=grip), grip, disc(c, c, 3.5), box(c, c-3.5, 20, 20), sheet=bitten(c, c))
    # The cog stands where that of a folder does, a unit under the band.
    gives_way(add, 'calendar-settings', small_cog(11, 11), (11, 11), disc(11, 11, 4.25), sheet=bitten(11, 11))
    # The lock is square, and so is the plate beside it.
    gives_way(add, 'calendar-lock', padlock(12, 11), (12, 11), box(9, 6.75, 20, 20, 3), sheet=LEFT)

    # The strike runs half a unit lower than elsewhere, through the middle of the lower right corner, and ends in its bend. Of the band
    # nothing is left on its lower side: that was a crumb. Solid, the band is one plate with its pegs, for the strike takes a corner of
    # both, and it keeps its size, or a thin pen would leave crumbs of the pegs.
    across, k = ('X', 0, AIR, [(2, 2.5), (13.125, 13.625)]), HALO*sqrt(2)
    way = poly([(-9, -8.5-k), (-9, k-8.5), (25, 25.5+k), (25, 25.5-k)], 0)
    head = join(box(4, 3, 14.5, 5.75, [0, 2.25, .25, .25]), *[bar((x, 1), (x, 4.75), PEN) for x in (5.25, 10.75)])
    sheet = box(1.5, 6.75, 14.5, 15, [.25, .25, 0, 2.75])
    add('calendar-off', 'square', ('A', 0, 11, [(1.5, 6), (1.5, 15), (12, 15)]), ('A', 0, 11, [(4, 3), (14.5, 3), (14.5, 15), (12, 15)]),
        *plates(0, box(3, 3, 14.5, 6, [.25, 2.75, .25, .25])), *[('L', 0, 0, [(x, 1.75), (x, 4)]) for x in (5.25, 10.75)], across,
        solid=(*steady(0, ease(cut(head, way))), *plates(0, *apart(ease(cut(sheet, way), .5))), across))

    # The one behind looks out at the lower right: at the upper left, where the back sheet of `copy` is, it met the pegs. Its bend runs
    # along that of the one in front. Both together fill the 14 units of `copy`, and the band is as high as on every other calendar.
    pegs = 'L', 0, 0, [(4.5, 1.75), (4.5, 3.75), (9, 3.75), (9, 1.75)]
    behind = bend([(14.25, 5.75), (14.25, 14.25), (4.25, 14.25)], [0, 2.75, 0], 1)
    head, sheet = box(1, 2.5, 12.5, 5.25, [2.25, 2.25, .25, .25]), box(1, 6.25, 12.5, 12.5, [.25, .25, 2.5, 2.5])
    add('calendars', 'square', *shell(0, box(1, 2.5, 12.5, 12.5, 2.5)), *plates(0, box(1, 2.5, 12.5, 5.5, [2.5, 2.5, .25, .25])), pegs,
        *dot(6.75, 8.25, part=0), behind, pivots=[(8, 8)]*2, solid=(*plates(0, head, cut(sheet, disc(6.75, 9.25, 1))), pegs, behind))


def draw_clocks(add):
    clocks(add)
    timers(add)
    more_clocks(add)
    plans(add)
    lights(add)
    figures(add)


def draw(add):
    draw_calendars(add)
    draw_clocks(add)
