"""Charts, the tiles of a dashboard, and what is done with data."""
from math import acos, asin, atan2, cos, degrees, dist, radians, sin, sqrt, tan

from icon_bodies import (CLIPBOARD, CORNER, MONITOR, RING, arrow, bang, calendar, carved, cross, loupe, minus, padlock, percent, plus, sparkle,
                         tick)
from icon_cut import HALO, PEN, apart, area, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell, solid, trim, turn
from icon_geom import arrowhead, chain, circle_arc, ellipse_arc, fillet_chain, gear_from_circles, line, polar
from icon_parts import bead, bend, curve, steady
from icon_quality import BAR
from icon_shards.shard_q_struck_marked import SQUARE
from icon_shards.shard_v_code import AXIS
from icon_shards.shard_zc_text_math import LIST


# The axis under plates. Among lines alone `AXIS` goes with the edge of the box as the pen changes; beside a mass it does so where it is given its
# span, and lies on the same pixels in every chart.
FLOOR = 'U', 0, 14, AXIS[3]
# Where the three columns of `chart-bar` stand, and the foot they share.
COLUMNS, GROUND = (5.25, 8.75, 12.25), 11


def columns(*tops, still=False):
    """The columns of `chart-bar` with other heights, each a part of its own unless they stand still."""
    return [pen((x, GROUND), (x, y), part=0 if still else i) for i, (x, y) in enumerate(zip(COLUMNS, tops), 1)]


# The two tiles of `tiles-plus`, one part: whatever is not part 0 acts with the mark.
TILES = ('B', 0, 7, [(1.5, 1.5), (7, 1.5), (7, 14.5), (1.5, 14.5)]), ('B', 0, 7, [(9, 1.5), (14.5, 1.5), (14.5, 7), (9, 7)])


def bars_in(foot, *highs):
    """The three bars of `file-chart`, each a part that grows out of its foot, and the pivots of a drawing that has them. The highest is in
    the middle: three that rise are the strength of a signal. They stand as far from each other as from the wall."""
    feet = [(x, foot) for x in (5.125, 8, 10.875)]
    return [('G', i, 0, [(x, y), (x, y-h)]) for i, ((x, y), h) in enumerate(zip(feet, highs), 1)], [(8, 8), *feet]


def beat(y, left=4.75, rise=3):
    """The line of `activity`, once, as in `file-pulse`: from wall to wall in the outline, free and as wide as the pen in the solid. In a
    square it rises as high as the bars of `square-chart`; on a screen, which is lower than a page, it has the air of the tick there."""
    return [('U', 1, 0, fillet_chain([(left, y), (5.375, y), (6.75, y-rise), (9.25, y+rise), (10.625, y), (16-left, y)], [0, .5, .5, .5, .5, 0]))]


# ---------------------------------------------------------------- the drum of `database`
# It stands a unit further to the left, so that a mark over its corner stays on the square. The axis of its wall is the one that is seen: a
# closed wall is fitted into its box and is rounder than its record, an open one is not.
LEFT, WIDE, HIGH = 7, 5.25, 2.25
CROWN, SEAM, FOOT = 4, 8, 12


def edge(y, start, end):
    """A round plate about the height y, seen from the side: from one angle to another, in degrees."""
    return ellipse_arc(LEFT, y, WIDE, HIGH, start, end)


def down_to(x):
    """The angle at which the front edge of a plate has come to x."""
    return degrees(acos((x-LEFT)/WIDE))


def drum(half=6, high=3, first=26):
    """Its silhouette for the solid, of true circles, so that a mark can be cut out of it. Four to a quarter are within a hundredth of a unit of
    the ellipse. `oval` has two: as large as this it had shoulders. Each circle lies in the next and touches it, the first at the angle
    `first`, and the last has its middle under the middle of the drum."""
    r, s, t, u = 1.5, 2.75, 6.5, 11.5
    inwards = lambda p, by, way: (p[0]-by*cos(way), p[1]-by*sin(way))
    one = half-r, 0
    two = inwards(one, s-r, radians(first))
    far = dist(two, (0, high-u))
    three = inwards(two, t-s, atan2(two[1]-high+u, two[0])-acos(((t-s)**2+far**2-(u-t)**2)/(2*(t-s)*far)))
    quarter = [(*one, r), (*two, s), (*three, t)]
    foot = [*quarter, (0, high-u, u), *[(-x, y, k) for x, y, k in reversed(quarter)]]
    return round_(*[(LEFT+x, FOOT+y, k) for x, y, k in foot], *[(LEFT-x, CROWN-y, k) for x, y, k in foot])


def stack(*rooms, slit=10.5):
    """Three plates, each parted from the one over it by two circles about one middle, and for each what stands before it. They keep their size
    at every pen, as the one body of `database` does."""
    whole, front = drum(), lambda foot, r: disc(LEFT, foot-10, r)
    layers = common(whole, front(6, 10)), cut(common(whole, front(slit, 10)), front(6, 11)), cut(whole, front(slit, 11))
    return steady(0, *[ease(cut(layer, *room), .5) for layer, room in zip(layers, rooms)])


def database(add, name, mark, x, ends, turn=CORNER, filled=None):
    """The drum with a mark over its lower right, as `hard-drive-plus` has it: the lid is the part it is known by and stays whole, and of what is
    under it only the left half is there. A right wall would be a stump over an arrow or a glass and has no room over a lock, so none of them
    has one. `x` is where the ink of the mark begins; the seam and the foot end at the two `ends`."""
    left = LEFT-WIDE
    lines = [curve(0, edge(CROWN, 180, -180), line((left, CROWN), (left, FOOT)), edge(FOOT, 180, down_to(ends[1]))),
             curve(0, edge(SEAM, 180, down_to(ends[0])))]
    side = [box(x-1, -2, 18, 18, 0)]
    add('database-'+name, 'square', *lines, *mark, pivots=[(8, 8), turn], solid=(*stack([], side, side), *(filled or mark)))


def databases(add):
    database(add, 'plus', plus(*CORNER), 9.5, (8.25, 8.25))
    database(add, 'check', tick(11.875, CORNER[1]), 8.75, (7.5, 7.5))
    at = 11.75, 11.75
    for name, way in (('up', -90), ('down', 90)):
        database(add, name, arrow(*at, way), 8.5, (7.25, 7.25), at)
    at, grip = (11.25, 11.25), (14.25, 14.25)
    database(add, 'search', loupe(*at, 2.25, grip), 8.25, (6.5, 7.25), grip)
    database(add, 'lock', padlock(12, 11), 9, (7.25, 7.25), (12, 11))
    # The bolt of `ev-charger`, `smartphone-charging` and `laptop-charging`, one line of the pen. The plate of `car-electric` was a star at 12 px.
    x, y = 12.75, 10.75
    database(add, 'zap', [('L', 1, 0, [(x+1.25, y-3.5), (x-1.5, y), (x+1.5, y), (x-1.25, y+3.5)])], 10.25, (8.5, 8.5), (x, y))
    # The sparkle stands where it does beside every other thing. Over the lower right it was the plus at 12 px. Here it is the lid that opens.
    # Its right wall begins at the seam, which leaves its curve there on the tangent: up in the bend itself there was a horn on it.
    star, gem, end, leave = (12.25, 3.75), plates(1, sparkle(12.25, 3.75)), down_to(8.25), radians(32)
    left, right = LEFT-WIDE, LEFT+WIDE
    off = LEFT+WIDE*cos(leave), SEAM+HIGH*sin(leave)
    corner = right, off[1]-(right-off[0])*HIGH/WIDE/tan(leave)
    wall = curve(0, line(corner, (right, FOOT)), edge(FOOT, 0, 180), line((left, FOOT), (left, CROWN)), edge(CROWN, 180, 360-end))
    front = curve(0, edge(CROWN, 180, end)), curve(0, edge(SEAM, 180, degrees(leave)), line(off, corner))
    # The plate under the lid does not rise again beside the sparkle: from the middle of the drum its upper edge runs on in one large circle, with
    # a unit of air to the lowest point. The slit under it is half a unit lower, or its right end was a beak.
    past = cut(box(LEFT, -4, 20, 14, 0), disc(LEFT, 30, 23))
    add('database-sparkle', 'square', wall, *front, *gem, pivots=[(8, 8), star],
        solid=(*stack([box(8.5, -4, 20, 9, 0)], [past], [], slit=11), *gem))


def draw_charts(add):
    # Two wide columns and not the three of the pen: parted, those are six dashes. A column is round at its two ends and square at the slit:
    # round there too, it was two tiles that lie about. The slit is a quarter wider than between other plates, or it is grey at 12 px and
    # the column whole.
    stacks = (4.5, 5, 8.5), (10, 2, 6.25)
    add('chart-bar-stacked', 'square', FLOOR, *[p for i, (x, top, seam) in enumerate(stacks, 1) for p in plates(
        i, box(x, seam+.625, x+3.5, 11.75, [.25, .25, 1, 1]), box(x, top, x+3.5, seam-.625, [1, 1, .25, .25]))])
    # The three lengths of `chart-bar` in their order. The axis stays on the left in both: it is where one begins to read.
    tops = 8.25, 5.5, 2.75
    add('chart-bar-rising', 'square', AXIS, *columns(*tops))
    add('chart-bar-falling', 'square', AXIS, *columns(*tops[::-1]))

    # Solid in both: a ring this thick has no white of its own as an outline. Beside lines it is slimmer, or it is the darkest chart of the row.
    # The quarter lies where `chart-pie` has its slice, with its slit; the two others are a third and what is left.
    gaps = [turn(box(8, 7.25, 17, 8.75, 0), a) for a in (-90, 0, 150)]
    shares = [sorted(apart(ease(cut(disc(8, 8, 7), disc(8, 8, hole), *gaps), .5)), key=lambda p: area(p[0])) for hole in (4.5, 3.75)]
    slim, broad = [(*plates(0, *rest), *plates(1, quarter)) for quarter, *rest in shares]
    add('chart-donut', 'disc', *slim, pivots=[(8, 8), (8, 8)], solid=broad, body=())

    # The web is `pentagon`, and the field in it is uneven and has the same five corners: with fewer it was a needle or an arrow, and spokes
    # in the web made it a wheel. At 2.5 the low corner lay on the line between its neighbours. The field is a mass, a line in it would close.
    hub = 8, 8.75
    web, field = ([polar(*hub, r, 72*i-90) for i, r in enumerate(rs)] for rs in ([7.75]*5, (3, 4.5, 2.75, 4.5, 3.25)))
    add('chart-radar', 'square', *shell(0, poly(web, 1.25)), *plates(1, poly(field, .5)), pivots=[(8, 8), hub])

    # Beside the four equal dots of `chart-scatter`: three, and each clearly of another size.
    add('chart-bubble', 'square', FLOOR, *[p for i, spot in enumerate(((11.5, 4.5, 2.75), (5.75, 6.25, 1.75), (9, 10.25, 1.25)), 1)
                                          for p in plates(i, disc(*spot))])
    # Two equal circles that meet on their tangent, level at both ends. The zigzag of `chart-line` with round bends was that icon again.
    r, low, high, x = 4.5, 10.5, 3.5, 9.5
    run = sqrt(r*(low-high)-((low-high)/2)**2)
    sweep = degrees(asin(run/r))
    add('chart-spline', 'square', AXIS, ('U', 1, 0, chain(circle_arc(x-run, low-r, r, 90, 90-sweep), circle_arc(x+run, high+r, r, 270-sweep, 270))))
    # The lanes of `roadmap` on the rows of `chart-bar-horizontal`.
    lanes = (4.25, 9.25, 2.75), (6.75, 12.75, 6.25), (10.25, 14.75, 9.75)
    add('chart-gantt', 'square', FLOOR, *[(kind, i, BAR, pts) for i, (a, b, y) in enumerate(lanes, 1)
                                         for kind, _, _, pts in plates(i, box(a, y, b, y+2, 1))])
    # The line keeps to the heads of the columns: high over the high one.
    add('chart-combo', 'square', AXIS, *columns(9, 6.75, 8), bend([(5, 5.5), (8.5, 2.75), (10.75, 4.25), (13.75, 1.75)], .25, 4))
    # Four fields, each parted from what the last one left. Three were the plan of a page. The two small ones are narrow, so they are high:
    # as squares of two units they were the greyest spot of the row at 12 px.
    add('chart-treemap', 'square', ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        *[('G', 0, 0, list(line)) for line in (((6.25, 2), (6.25, 14)), ((6.25, 8.25), (14, 8.25)), ((10.25, 8.25), (10.25, 14)))])

    # The glass is that of `image-search`. It stands where columns have their feet, and columns without feet hang in the air; a line has none
    # and goes over it. What is left of the axis on its right is a crumb.
    c, grip = 10.75, (14.25, 14.25)
    ground = trim(AXIS[3], grow(disc(c, c, 3.5), HALO))[0]
    add('chart-search', 'square', *rails(0, [ground]), bend([(5, 8.25), (7.25, 4.25), (9.25, 5.75), (13.25, 1.75)], .25), *loupe(c, c, hold=grip),
        pivots=[(8, 8), grip])
    # The highest is the one beside the star, and the one under it is the lowest: a middle one, as in `chart-bar`, was its stalk at 12 px.
    add('chart-sparkle', 'square', FLOOR, *columns(8.25, 6, 9.25, still=True), *plates(1, sparkle()), pivots=[(8, 8), (12.25, 3.75)])


def draw_dashboards(add):
    # The sister of `layout-grid`: its square, its corner and its air. The air on the left begins where that on the right ends. Lower tiles
    # than these close up with the bold pen, and solid ones made it the darkest icon of its row.
    low, tall = 5, 7
    tile = lambda part, x, top, high: ('B', part, 8, [(x, top), (x+6, top), (x+6, top+high), (x, top+high)])
    add('dashboard', 'square', tile(0, 1, 1, tall), tile(1, 1, 15-low, low), tile(2, 9, 1, low), tile(3, 9, 15-tall, tall),
        pivots=[(4, 4.5), (4, 12.5), (12, 3.5), (12, 11.5)])
    for name, mark in (('minus', minus), ('check', tick)):
        add('tiles-'+name, 'square', *TILES, *mark(11.75, 11.75), pivots=[(8, 8), (11.75, 11.75)])

    bars, feet = bars_in(10.875, 2.5, 5.75, 4)
    add('square-chart', 'square', SQUARE, *bars, pivots=feet)
    add('square-activity', 'square', SQUARE, *beat(8, 2.25, 3.5), pivots=[(8, 8), (8, 8)], solid=(SQUARE, *carved(beat(8, 4.25, 3.5))))
    # Not the bars of the others: on this screen three bars are the voice of `screen-reader`. It is the line of `presentation`, wider as the
    # screen is, and the same from either end.
    screen = MONITOR.wall(), *MONITOR.rest
    add('monitor-chart', MONITOR.family, *screen, ('Q', 1, 0, fillet_chain([(4.75, 8), (7, 5.25), (9, 7.25), (11.25, 4.5)], .75)),
        pivots=[(8, 8), MONITOR.middle])
    add('monitor-pulse', MONITOR.family, *screen, *beat(6.25, 1.75, 2.5), pivots=[(8, 8), MONITOR.middle],
        solid=(*screen, *carved(beat(6.25, 4, 2.5))))

    # The bars of the solid are shorter, or they run into the slit, and stand on the line of the others, or they would leave their foot as
    # they grow: so it is in `clipboard-chart`. They are holes: a line that ends as near to a slit as here would part the plate. The pegs are
    # one line, as in `calendar-clock`, that runs from the one to the other inside the band.
    bars, feet = bars_in(11.5, 1.75, 3.5, 2.5)
    short = [box(x-PEN/2, top, x+PEN/2, y+PEN/2, PEN/2) for (x, y), top in zip(feet[1:], (9.5, 8, 8.75))]
    pegs, bare = pen((5.25, 1.75), (5.25, 4.25), (10.75, 4.25), (10.75, 1.75)), lambda parts: [p for p in parts if p[0] != 'L']
    page = lambda name, family, *parts, pivots, solid: add(name, family, *[p for p in bare(parts) if p[1] == 0], pegs, *bars, pivots=feet,
                                                           solid=(*bare(solid), pegs))
    calendar(page, 'calendar-chart', join(*short), [p for i, hole in enumerate(short, 1) for p in plates(i, hole)])

    # `merge-cells` with its arrows turned round, each in its own box, so that nothing else changes from one to the other.
    ways = [(p, [(8-s*1.75, 12), (8-s*5.65, 12)], arrowhead((8-s*6.25, 12), 90+s*90, 2.25)) for p, s in ((1, 1), (2, -1))]
    add('split-cells', 'square', ('B', 0, 8, [(1, 1), (15, 1), (15, 8), (1, 8)]), ('G', 0, 0, [(8, 2), (8, 7)]),
        *[('L', p, 0, run) for p, *way in ways for run in way], pivots=[(8, 8), (4, 12), (12, 12)])
    # A heading ends where its words do, and the pages stand in a column at the edge. Rows of one length were `list` seen in a mirror.
    # The shortest is in the middle, or it is an order.
    add('table-of-contents', 'strip', *[p for i, (y, x) in enumerate(zip(LIST, (10, 6.25, 8.25)))
                                        for p in (bead(13.75, y, 1.25), pen((1.75, y), (x, y), part=i+1))])
    add('percent-circle', 'disc', RING, *carved(percent(8, 8)), pivots=[(8, 8), (8, 8)])


def draw_data(add):
    databases(add)

    # ------------------------------------------------------------ clipboards, filters, settings
    # As `clipboard-check`: the board of the solid gives way to its clip, so its white is lower.
    wall, clip = CLIPBOARD
    board = ease(cut(poly([(2, 2.5), (14, 2.5), (14, 15), (2, 15)], [1.5, 1.5, 2.5, 2.5]), grow(solid(clip[3]))), .25)
    for name, mark in (('plus', plus), ('x', cross)):
        add('clipboard-'+name, 'upright', wall, clip, *carved(mark(8, 9.25)), pivots=[(8, 8), (8, 9.25)],
            solid=(*steady(0, board), clip, *carved(mark(8, 10.5))))
    # The partner of `filter-x`, line for line.
    add('filter-plus', 'square', pen((1.75, 2.75), (14.25, 2.75)), pen((4.25, 6.75), (11.75, 6.75)), *plus(8, 12), pivots=[(8, 8), (8, 12)])
    # The wheel of `gears` with the six teeth of `settings`, as beside a sparkle. That gear itself, opened for the mark, was a crowd of bends at
    # 12 px, and in the solid a spanner. The exclamation mark stands beside the wheel and not under it, or its stem is no longer than its dot.
    axle = 6.25, 6.25
    wheel = solid(gear_from_circles(*axle, 6, 5.25, 4.1, .5, 1.25))
    for name, mark in (('check', tick(11.875, CORNER[1])), ('alert', bang(7.75, 11.25, 14, 1, 13.25))):
        add('settings-'+name, 'square', *plates(0, cut(wheel, disc(*axle, 2.25))), *mark, pivots=[(8, 8), CORNER],
            solid=(*plates(0, cut(wheel, disc(*axle, 1.75))), *mark))

    # ------------------------------------------------------------ charts
    # The tree of `network`, and what hangs in it are boxes, so small that they are solid.
    row = 2.75, 8, 13.25
    add('org-chart', 'square', *plates(0, box(5.25, 1, 10.75, 5, 1.25), *[box(x-1.75, 11.5, x+1.75, 15, 1) for x in row]), pen((8, 4), (8, 12)),
        ('U', 0, 0, fillet_chain([(row[0], 12), (row[0], 8.25), (row[2], 8.25), (row[2], 12)], [0, 1.5, 1.5, 0])))
    # The boxes of `workflow`, and in the place of its bend the question where the way parts.
    x, y, r = 4.5, 11.5, 3.5
    tile = lambda left, top: ('B', 0, 8, [(left, top), (left+5, top), (left+5, top+5), (left, top+5)])
    add('flowchart', 'square', tile(x-2.5, 1), tile(10, y-2.5), ('B', 0, 6, [(x, y-r), (x+r, y), (x, y+r), (x-r, y)]),
        pen((x, 5.25), (x, y-r+1)), pen((x+r-1, y), (10.75, y)))
    # Its floors run from wall to wall and share the white between them.
    top, base, half = .25, 14.5, 7.75
    side = poly([(8, top), (8+half, base), (8-half, base)], 1.5)
    reach = lambda y: (y-top)/(base-top)*half-1.5
    # In the solid it is the plates that are alike, so their slits lie elsewhere.
    add('pyramid-levels', 'square', *shell(0, side), *[pen((8-reach(y), y), (8+reach(y), y)) for y in (6.25, 10)],
        solid=steady(0, *apart(ease(cut(side, *[box(0, y-.5, 16, y+.5, 0) for y in (5.75, 10)]), .5))))


def draw(add):
    draw_charts(add)
    draw_dashboards(add)
    draw_data(add)
