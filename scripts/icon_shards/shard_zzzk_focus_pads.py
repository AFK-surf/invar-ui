"""Players, focus, pads, charts and time."""
from math import asin, degrees, pi

from icon_bodies import MONITOR, RING, Body, carved, cross, dot, lightning, padlock, play_mark
from icon_cut import (box, cut, disc, ease, join, pen, plates, poly, trim, turn)
from icon_geom import circle_arc, fillet_chain, polar, round_arrow, stadium
from icon_parts import CORNER_MARKS, bead, bend, curve, ring_, steady, wall
from icon_shards.shard_v_code import AXIS
from icon_shards.shard_zc_text_math import SQUARE
from icon_shards.shard_zw_games_signs import five


def g(*pts, part=1):
    return 'S', part, 0, list(pts)


def skips(add):
    three = lambda x: [curve(0, circle_arc(x, 9.75, 1.5, -165, 90)), curve(0, circle_arc(x, 12.75, 1.5, -90, 165))]
    for name, left, x in (('back', True, 4.5), ('forward', False, 5)):
        run, head = round_arrow(start=188, left=left)
        way = ('U', 1, 0, run), ('S', 1, 0, head)
        add(name+'-5', 'disc', *five(8, 14.25, 6), *way, pivots=[(8, 8)]*2)
        add(name+'-30', 'disc', *three(x), ('U', 0, 0, stadium((x+5.75, 10.25), (x+5.75, 12.25), 2)), *way, pivots=[(8, 8)]*2)


def waves(add):
    for name, hs in (('low', (.75, .75, 1.5, .75, .75)), ('medium', (.75, 2.25, 3.75, 2, .75))):
        add('waveform-'+name, 'square', *[pen((x, 8-h), (x, 8+h), part=i) for i, (x, h) in enumerate(zip((1.75, 4.875, 8, 11.125, 14.25), hs))])


def focus(add):
    hold = lambda name, *mark: add('focus-'+name, 'square', *CORNER_MARKS, *mark, pivots=[(8, 8)]*2)
    hold('auto', g((5.25, 10.75), (8, 4.75), (10.75, 10.75)), g((6, 9.25), (10, 9.25)))
    hold('x', *cross(8, 8, 2))
    hold('zap', *lightning(8, 8))
    hold('lock', *padlock(8, 7.75))
    petals = [disc(*polar(8, 8, 2.25, 72*i-90), 1.5) for i in range(5)]
    hold('macro', *plates(1, ease(cut(join(petals[0], *petals[1:], disc(8, 8, 2)), disc(8, 8, 1)), .25)))


def pictures(add):
    front = Body('square', [(1, 4), (15, 4), (15, 14.5), (1, 14.5)], (8, 9.25), 11, (pen((4.25, 1.75), (11.75, 1.75)),))
    front.holds(add, 'videos', *plates(1, play_mark(6.25, 9.25)))


def round_picture(add):
    hill = trim(fillet_chain([(-2, 14.5), (6, 6.75), (15, 15.75)], [0, 1.25, 0]), cut(disc(8, 8, 20), disc(8, 8, 6.25)))
    add('image-circle', 'disc', RING, *[('U', 1, 0, r) for r in hill], bead(10.5, 5.5, 1.25, 1), pivots=[(8, 8)]*2, solid=(RING, *[('Q', 1, 0, r) for r in hill], bead(10.5, 5.5, 1.25, 1)))


def desktop(add):
    MONITOR.holds(add, 'wallpaper', bend([(2.5, 9.25), (5.75, 6), (10.25, 10.5)], [0, 1.25, 0], 1), *dot(10.5, 5, 1.25))


def lamp(add):
    add('spotlight', 'square', *plates(0, poly([(6, 1), (10, 1), (11, 5), (5, 5)], [1, 1, .75, .75])), pen((5.75, 7), (3, 12.25), part=1), pen((10.25, 7), (13, 12.25), part=1),
        pen((5, 14.25), (11, 14.25), part=1), pivots=[(8, 3), (8, 3)])


def described(add):
    frame = [(1, 1), (15, 1), (15, 10), (1, 10)]
    hill = bend([(2.5, 8.75), (5.5, 5.75), (9, 9.25)], [0, 1.25, 0], 0)
    add('image-text', 'square', ('B', 0, 11, frame), hill, *dot(10.75, 4.5, 1.25, 0), pen((1.75, 13.5), (9.5, 13.5), part=1), pivots=[(8, 5), (8, 13)],
        solid=(('B', 0, 11, frame), ('Q', *hill[1:]), *dot(10.75, 4.5, 1.25, 0), pen((1.75, 13.5), (9.5, 13.5), part=1)))


def still(add):
    lid = circle_arc(8, 1.5, 7.75, 146, 34)
    lashes = [pen(polar(8, 1.5, 7.75, a), polar(8, 1.5, 11, a), part=1) for a in (90, 125, 55)]
    add('eye-closed', 'strip', curve(0, lid), *lashes, pivots=[(8, 6)]*2)


def pads(add):
    spots = dict(up=(8, 3.5), right=(12.5, 8), down=(8, 12.5), left=(3.5, 8))
    add('gamepad-buttons', 'square', *[ring_(*p, 2.5, i) for i, p in enumerate(spots.values())], pivots=list(spots.values()))
    a, b = 5, 11
    key = poly([(a, 1), (b, 1), (b, a), (15, a), (15, b), (b, b), (b, 15), (a, 15), (a, b), (1, b), (1, a), (a, a)], [1.5, 1.5, .75]*4)
    for i, (way, p) in enumerate(spots.items()):
        rest = [curve(0, circle_arc(*q, 1.75, 0, 360)) for w, q in spots.items() if w != way]
        add('gamepad-buttons-'+way, 'square', *rest, *steady(1, disc(*p, 2.5)), pivots=[(8, 8), p])
        arm = turn(box(5.375, 1.375, 10.625, 5.75, [1.25, 1.25, .5, .5]), 90*i)
        add('d-pad-'+way, 'square', wall(0, key), *plates(1, arm), pivots=[(8, 8), p])


def buttons(add):
    add('circle-triangle', 'disc', RING, *carved([curve(1, fillet_chain([(8.5, 10), (11.25, 10), (8, 4.5), (4.75, 10), (8.49, 10)], [0, .5, .5, .5, 0]))], True), pivots=[(8, 8)]*2)


def scratched(add):
    card = 'B', 0, 10, [(1, 3), (15, 3), (15, 13), (1, 13)]
    add('scratch-card', 'strip', card, *carved([bend([(4.25, 9.5), (6.5, 6.25), (7.5, 9.75), (9.75, 6.25), (10.5, 9.5), (11.75, 7.75)], [0, .5, .5, .5, .5, 0], 1)], True), pivots=[(8, 8)]*2)


def charts(add):
    v = lambda x, a, b, i: pen((x, a), (x, b), part=i)
    # Stacked waterfall (up, dip, up): each bar starts where the previous bar ended (11.5 -> 6.5 -> 9.5 -> 1.75).
    wf = ((5.25, 11.5, 6.5), (8.75, 6.5, 9.5), (12.25, 9.5, 1.75))
    add('chart-waterfall', 'square', AXIS, *[v(x, a, b, i) for i, (x, a, b) in enumerate(wf, 1)],
        pivots=[(8, 8), *[(x, a) for x, a, _ in wf]],
        solid=(AXIS, *[row for i, (x, a, b) in enumerate(wf, 1) for row in plates(i, box(x-1.25, min(a, b), x+1.25, max(a, b), .75))]))
    add('chart-step', 'square', AXIS, bend([(4.75, 10.75), (7.5, 10.75), (7.5, 7), (10.75, 7), (10.75, 3), (14, 3)], [0, .5, .5, .5, .5, 0], 1), pivots=[(8, 8)]*2)
    nodes = pen((1.75, 1.75), (1.75, 6.25)), pen((1.75, 9.75), (1.75, 14.25)), pen((14.25, 4.75), (14.25, 11.25))
    turned = degrees(asin(3.75/6.25))
    ways = [curve(1, circle_arc(4.25, 8-4*t+6.25*t, 6.25, -90*t, (-90+turned)*t), circle_arc(11.75, 8-1.5*t-6.25*t, 6.25, (90+turned)*t, 90*t)) for t in (1, -1)]
    add('chart-sankey', 'square', *nodes, *ways, pivots=[(8, 8)]*2)
    arc = lambda a, b, i: curve(i, circle_arc(8, 8, 6.25, a, b))
    add('chart-sunburst', 'disc', ring_(8, 8, 3), arc(-80, 20, 1), arc(60, 130, 1), arc(170, 240, 1), pivots=[(8, 8)]*2)


def times(add):
    add('clock-square', 'square', SQUARE, ('G', 1, 0, [(8, 8), (9.95, 9.125)]), ('G', 2, 0, [(8, 8), (8, 4.5)]), pivots=[(8, 8)]*3)
    x = 9.75
    add('time-flies', 'square', curve(0, circle_arc(x-.25, 8, 4.75, -120, 120)),
        *[pen((a, y), (b, y), part=0) for a, b, y in ((4.75, 2.75, 4.25), (4.75, 1.75, 8), (4.75, 2.75, 11.75))],
        g((x-.25, 5.5), (x-.25, 8.25), (x+1.5, 9.5), part=1), pivots=[(x-.25, 8), (x-.25, 8)])
    for name, a in (('low', 165), ('high', 15)):
        tip = polar(8, 9, 3.4, a)
        add('gauge-'+name, 'tray', ('E', 0, 0, [(8, 9), (7, 7), (.75*pi, 1.5*pi)]), ('L', 1, 0, [(8, 9), tip]), ('K', 1, 0, [(8, 9), (1.25, 0)]), pivots=[(8, 9)]*2)


def draw(add):
    parts = (
        skips, waves, focus, pictures, round_picture, desktop, lamp, described, still, pads, buttons, scratched, charts, times)
    for part in parts:
        part(add)
