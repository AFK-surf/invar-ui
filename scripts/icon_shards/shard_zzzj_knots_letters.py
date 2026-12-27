"""Frames and panes, knots of a path, code, letters, figures and proportions."""

from icon_bodies import CORNER, FRAME, RING, Body, carved, cross, cursor_mark, little_heart, minus, open_frame, plus
from icon_cut import (box, cut, disc, ease, grow, pen, plates, poly, rails, shell, trim)
from icon_geom import arrowhead, bearing, chain, circle_arc, circle_line_tangent, fillet_chain, line, polar, spin
from icon_parts import CORNER_MARKS, HOLDS, bead, bend, curve, numeral, ring_
from icon_shards.shard_zc_text_math import SQUARE
from icon_shards.shard_zw_games_signs import five


def g(*pts, part=1):
    return 'S', part, 0, list(pts)


def arrows(add):
    box_ = [('B', 0, 9, [(1, 8), (8, 8), (8, 15), (1, 15)])]
    way = pen((9.75, 6.25), polar(14.25, 1.75, .9, 135), part=1), ('L', 1, 0, arrowhead((14.25, 1.75), -45, 3.25))
    add('scale-up', 'square', *box_, *way, pivots=[(8, 8), (14.25, 1.75)])


def badges(add):
    for name, (x, y) in (('top-left', (3, 3)), ('bottom-right', (13, 13)), ('bottom-left', (3, 13))):
        a, b = (3, 15) if x == 3 else (1, 13), (3, 15) if y == 3 else (1, 13)
        app, count = [(a[0], b[0]), (a[1], b[0]), (a[1], b[1]), (a[0], b[1])], disc(x, y, 2)
        add('app-badge-'+name, 'square', *open_frame(app, 12, count), *plates(1, count), pivots=[(8, 8), (x, y)],
            solid=(*plates(0, ease(cut(poly(app, 3), grow(count)), .5)), *plates(1, count)))


def corners(add):
    add('resize-handle', 'square', pen((13.75, 2.5), (2.5, 13.75)), pen((13.75, 8.25), (8.25, 13.75)))
    add('scan-heart', 'square', *CORNER_MARKS, *plates(1, little_heart(8, 7, 1.75, 7.75)), pivots=[(8, 8)]*2)
    add('scan-cursor', 'square', *CORNER_MARKS, *cursor_mark(5, 5, .55), pivots=[(8, 8)]*2)


def panes(add):
    for name, panes_ in (('panel-left-right', ((4, 5, 5.5, 11), (10.5, 5, 12, 11))), ('panel-top-bottom', ((4, 5, 12, 6.5), (4, 9.5, 12, 11)))):
        add(name, 'tray', ('B', 0, 12, FRAME), *[(k, i+1, HOLDS+1, run) for i, p in enumerate(panes_) for k, _, _, run in plates(1, box(*p, .75))],
            pivots=[(8, 8), *[((a+c)/2, (b+d)/2) for a, b, c, d in panes_]])
    slide = Body('tray', [(1, 2), (15, 2), (15, 14), (1, 14)], (8, 8), 12, (('G', 0, 0, [(4.5, 5.75), (8.5, 5.75)]),))
    slide.yields(add, 'slide-plus', *plus(*CORNER))


def eases(add):
    start, stop = (3.5, 12.5), (13, 3)
    ring, end = curve(0, circle_arc(*start, 1.75, 0, 360)), bead(*stop, 2)
    keep = lambda run: rails(1, trim(run, disc(*start, 1.75)))
    piv = [(8, 8), start]
    add('ease-step', 'square', ring, end, *keep(fillet_chain([start, (8.25, 12.5), (8.25, 3), stop], [0, 1, 1, 0])), pivots=piv)


def knots(add):
    knot = lambda x, y: box(x-2.25, y-2.25, x+2.25, y+2.25, 1)
    def one(name, at, paths, handles=(), more=()):
        k = knot(*at)
        lines = [('U', 0, 0, r) for p in paths for r in trim(p, grow(k, -.75))]
        bars = [('U', 1, 0, r) for p in handles for r in trim(line(*p), grow(k, -.75))]
        tips = [bead(*p[1], 1.25, 1) for p in handles]
        add(name, 'square', *lines, *bars, *tips, *shell(0, k), *more, pivots=[(8, 8), at] if handles else [(8, 8)], solid=(*lines, *bars, *tips, *plates(0, k), *more))
    one('vector-anchor-straight', (8, 4.25), [line((8, 4.25), (1.9, 13.75)), line((8, 4.25), (14.1, 13.75))])
    arch = lambda s: chain(line((8, 4), (8+s*.01, 4)), circle_arc(8+s*.01, 7.75, 3.75, -90, -90+s*90), line((8+s*3.76, 7.75), (8+s*3.76, 14.25)))
    one('vector-anchor-mirrored', (8, 4), [arch(1), arch(-1)], [((8, 4), (2.25, 4)), ((8, 4), (13.75, 4))])
    one('vector-anchor-disconnected', (8, 11.25), [], [((8, 11.25), (2.5, 3.5)), ((8, 11.25), (13.5, 3.5))])


def paths(add):
    k = [box(1, 9, 6, 14, 1.25), box(9, 1, 14, 6, 1.25)]
    path = ('U', 0, 0, fillet_chain([(3.5, 9.5), (3.5, 3.5), (9.5, 3.5)], [0, 4.5, 0]))
    for name, mark in (('plus', plus(*CORNER)), ('minus', minus(*CORNER)), ('x', cross(*CORNER)), ('cursor', cursor_mark(9, 9))):
        add('vector-'+name, 'square', path, *shell(0, k[0]), *shell(0, k[1]), *mark, pivots=[(8, 8), CORNER], solid=(path, *plates(0, *k), *mark))


def code(add):
    add('code-plus', 'tray', g((4.5, 4.25), (1.75, 8), (4.5, 11.75), part=0), g((11.5, 4.25), (14.25, 8), (11.5, 11.75), part=0), *plus(8, 8, 1.75), pivots=[(8, 8)]*2)
    fork = bend([(3, 11), (3, 9), (13, 9), (13, 11)], [0, 1.25, 1.25, 0])
    add('condition', 'square', *plates(0, poly([(8, .5), (11.5, 4), (8, 7.5), (4.5, 4)], .75)), pen((8, 6.5), (8, 9)), fork, bead(3, 13, 2, 1), bead(13, 13, 2, 2),
        pivots=[(8, 4), (3, 13), (13, 13)])


def effects(add):
    # A sheet that is pulled at its corners.
    R, sag = 20, 1.5
    sheet = ease(cut(box(.75, .75, 15.25, 15.25, 0), *[disc(8+(R+7.25-sag)*u, 8+(R+7.25-sag)*v, R) for u, v in ((0, -1), (1, 0), (0, 1), (-1, 0))]), .75)
    add('distortion', 'square', *shell(0, sheet), ('G', 0, 0, [(8, 3.5), (8, 12.5)]), ('G', 0, 0, [(3.5, 8), (12.5, 8)]))
    # Light runs over what is not there yet.
    add('shimmer', 'square', SQUARE, *carved([g((4.75, 8), (8, 4.75)), g((4.75, 11.25), (11.25, 4.75)), g((8, 11.25), (11.25, 8))], True), pivots=[(8, 8)]*2)


def letters(add):
    add('markdown', 'tray', g((1.75, 12.25), (1.75, 3.75), (4.5, 7.25), (7.25, 3.75), (7.25, 12.25), part=0), pen((12, 3.75), (12, 11.35), part=1),
        g((9.75, 10), (12, 12.25), (14.25, 10)), pivots=[(8, 8)]*2)
    add('copyright', 'disc', RING, *carved([curve(1, circle_arc(8, 8, 2.75, -45, -315))], True), pivots=[(8, 8)]*2)
    four = [('L', 0, 0, [(4.75, 3.5), (1.75, 9.75), (7.25, 9.75)]), ('S', 0, 0, [(6, 7), (6, 12.5)])]
    kay = [('S', 0, 0, [(9.75, 3.5), (9.75, 12.5)]), ('S', 0, 0, [(14.25, 3.5), (9.75, 8.5)]), ('S', 0, 0, [(11.25, 6.85), (14.25, 12.5)])]
    add('resolution-4k', 'tray', *four, *kay)
    add('versus', 'square', g((1.75, 2.5), (4.5, 9.5), (7.25, 2.5), part=0),
        curve(1, line((14, 6.25), (11.5, 6.25)), circle_arc(11.5, 8, 1.75, -90, -270), line((11.5, 9.75), (12.25, 9.75)), circle_arc(12.25, 11.5, 1.75, -90, 90), line((12.25, 13.25), (9.5, 13.25))), pivots=[(8, 8)]*2)
    # A bowl whose line crosses over itself and runs out.
    add('alpha', 'square', curve(0, *alpha()))
    add('beta', 'upright',
        bend([(4.75, 14.25), (4.75, 1.75), (10.5, 1.75), (10.5, 7.25), (7.5, 7.25)], [0, 2.75, 2.75, 2.75, 0]), bend([(7.5, 7.25), (11.75, 7.25), (11.75, 12.75), (4.75, 12.75)], [0, 2.75, 2.75, 0]))


def alpha():
    top = 13.25, 3.25
    r = 4
    hub = (5.75, 8)
    a = max((circle_line_tangent(hub, r, top, s) for s in (1, -1)), key=lambda p: p[1])
    b = (a[0], 16-a[1])
    end = (top[0], 16-top[1])
    way = bearing(hub, a) % 360
    return line(top, a), circle_arc(*hub, r, way, 360-way), line(b, end)


def in_a_box(add):
    for name, ys in (('top', (4.75, 7.75)), ('middle', (6.5, 9.5)), ('bottom', (8.25, 11.25))):
        add('text-align-'+name, 'square', SQUARE, *carved([pen((4.75, y), (x, y), part=1) for x, y in zip((11.25, 8.75), ys)], True), pivots=[(8, 8)]*2)


def sexes(add):
    add('female', 'upright', ring_(8, 5.75, 4.75), pen((8, 10), (8, 14.25)), pen((5.5, 12.25), (10.5, 12.25)))
    add('male', 'square', ring_(6, 10, 5), ('L', 0, 0, [(9.25, 6.75), polar(14.25, 1.75, .9, 135)]), ('L', 0, 0, arrowhead((14.25, 1.75), -45, 3.25)))


def shares(add):
    def frame(name, w, h, family, dx, dy, arm=2.25):
        c = [(8-w/2, 8-h/2), (8+w/2, 8-h/2), (8+w/2, 8+h/2), (8-w/2, 8+h/2)]
        elbows = [('Q', i, 0, fillet_chain([(8-s*dx, 8-s*(dy-arm)), (8-s*dx, 8-s*dy), (8-s*(dx-arm), 8-s*dy)], [0, .5, 0])) for i, s in ((1, 1), (2, -1))]
        add('aspect-ratio-'+name, family, ('B', 0, 11, c), *elbows, pivots=[(8, 8), (8-dx, 8-dy), (8+dx, 8+dy)])
    frame('1-1', 13, 13, 'square', 3, 3, 2.75)
    frame('3-4', 11, 14, 'upright', 2.25, 3.25)


def small_digits(top=4.75, foot=11.25):
    h = foot-top
    tip, r = (9.75, top), 2
    bowl_ = (8, foot-r)
    touch = min((circle_line_tangent(bowl_, r, tip, s) for s in (-1, 1)), key=lambda p: p[0])
    a = bearing(bowl_, touch)
    six = [line(tip, touch), circle_arc(*bowl_, r, a, a-359)]
    # A line that is shut is a plate where it is cut out of a solid, so each of these stops a hair before it is.
    side = top+2, foot-2
    ring = [line((10, 8), (10, side[1])), circle_arc(8, side[1], 2, 0, 180), line((6, side[1]), (6, side[0])), circle_arc(8, side[0], 2, 180, 360), line((10, side[0]), (10, 7.99))]
    return {0: [curve(0, *ring)], 1: numeral(1, 5.75, foot, 4, h, 0), 2: numeral(2, 6.25, foot, 3.5, h, 0),
            3: [curve(0, circle_arc(7.75, top+1.5, 1.5, -160, 90)), curve(0, circle_arc(7.75, foot-1.75, 1.75, -90, 155))],
            4: [('S', 0, 0, [(8, top), (5.5, foot-1.75), (10.5, foot-1.75)]), ('S', 0, 0, [(9.25, foot-3.75), (9.25, foot)])],
            5: five(8, foot, h), 6: [curve(0, *six)], 7: [('S', 0, 0, [(5.75, top), (10.25, top), (7.25, foot)])],
            8: [curve(0, circle_arc(8, top+1.5, 1.5, 90, 449)), curve(0, circle_arc(8, foot-1.75, 1.75, -90, 269))],
            9: [curve(0, *[spin(run, 180) for run in six])]}


def figures(add):
    for n, lines in small_digits().items():
        add(f'digit-{n}-circle', 'disc', RING, *carved([(k, 1, s, p) for k, _, s, p in lines], True), pivots=[(8, 8)]*2, seated=False)
        add(f'square-digit-{n}', 'square', SQUARE, *carved([(k, 1, s, p) for k, _, s, p in lines], True), pivots=[(8, 8)]*2, seated=False)


def initials(add):
    a = [g((5.5, 10.75), (8, 4.75), (10.5, 10.75)), g((6.25, 9.25), (9.75, 9.25))]
    z = [g((5.75, 5), (10.25, 5), (5.75, 11), (10.25, 11))]
    for name, lines in (('a', a), ('z', z)):
        add(f'letter-{name}-circle', 'disc', RING, *carved(lines, True), pivots=[(8, 8)]*2)
        add(f'square-letter-{name}', 'square', SQUARE, *carved(lines, True), pivots=[(8, 8)]*2)


def draw(add):
    parts = (
        arrows, badges, corners, panes, eases, knots, paths, code, effects, letters, in_a_box, sexes, shares, figures, initials)
    for part in parts:
        part(add)
