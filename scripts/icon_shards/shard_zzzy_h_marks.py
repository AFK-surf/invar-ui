"""Marks on tiles, a funnel, rings, brackets, a puzzle piece, a gift and a flag, and a triangle of knots."""

from icon_bodies import CORNER, RING, carved, cross, lightning, low_bang, note, play_mark, plus, spanner, tick
from icon_cut import box, cut, disc, ease, grow, join, pen, plates, poly, rails, shell, trim
from icon_geom import chase, fillet_chain, line, polar
from icon_parts import bend, yielding
from icon_shards.shard_zc_text_math import SQUARE


def _light_and_vector(add):
    # vector-triangle: the knots of `vector-anchor-straight`, open as there, and the lines that end in their walls.
    spots = (8, 3.25), (3.25, 12.75), (12.75, 12.75)
    knots = [box(x-2.25, y-2.25, x+2.25, y+2.25, 1) for x, y in spots]
    sides = [('U', 0, 0, run) for i, j in ((0, 1), (0, 2), (1, 2)) for run in trim(line(spots[i], spots[j]), grow(join(*knots), -.75))]
    add('vector-triangle', 'square', *sides, *[p for knot in knots for p in shell(0, knot)], pivots=[(8, 8)],
        solid=(*sides, *plates(0, *knots)))


def _apps_and_filters(add):
    # apps-{plus,x,check}: 2x2 rounded squares matching layout-grid, bottom-right replaced by mark.
    tiles = [box(x, y, x + 5.75, y + 5.75, 1.5)
             for x, y in ((1.5, 1.5), (8.75, 1.5), (1.5, 8.75))]
    for name, mark in (('plus', plus(11.75, 11.75, 2.25)),
                       ('x', cross(11.75, 11.75, 2.0)),
                       ('check', tick(11.75, 11.75, 1.0))):
        add('apps-' + name, 'square',
            *shell(0, tiles[0]), *shell(0, tiles[1]), *shell(0, tiles[2]), *mark,
            pivots=[(8, 8), (11.75, 11.75)],
            solid=(*plates(0, *tiles), *mark))

    # funnel-check: the body of `funnel-plus`. A tick is wider than a plus, so it stands a little further off the spout.
    f_body = poly([(0, 2.25), (11.75, 2.25), (8, 9), (8, 14.75), (3.75, 14.75), (3.75, 9)],
                  [1.25, 1.25, 1.5, 1.25, 1.25, 1.5])
    add('funnel-check', 'square', *shell(0, f_body), *tick(12.5, 12.25),
        pivots=[(8, 8), (12.5, 12.25)], solid=(*plates(0, f_body), *tick(12.5, 12.25)))


def _refresh_circles_squares(add):
    # in-progress: eight short spokes round an open middle, a third of the way in. `loader` has six long ones, which at 14 px are a star.
    add('in-progress', 'disc', *(('L', 0, 0, [polar(8, 8, r, a) for r in (4.25, 6.25)]) for a in range(-90, 270, 45)))

    # refresh-alert: reuse chase() matching refresh-sparkle.
    arcs, heads = chase()
    add('refresh-alert', 'disc',
        *[('U', 1, 0, a) for a in arcs], *[('S', 1, 0, h) for h in heads],
        *low_bang(8, 8, 2.75, part=0), pivots=[(8, 8)] * 2)

    # A ring and a square hold a mark as large as `circle-play` does.
    add('circle-zap', 'disc', RING, *carved(lightning(8, 8, .9), True), pivots=[(8, 8)] * 2)
    add('circle-music', 'disc', RING, *carved(note(8, 10), True), pivots=[(8, 8)] * 2)

    add('square-play', 'square', SQUARE, *plates(1, play_mark(5.75, 8, 5.75, 6.25)),
        pivots=[(8, 8)] * 2)


def _signs_tools_badges(add):
    # wrench-circle: RING + spanner inside.
    sp_c = spanner(9.0, 7.0, 2.25, 1.0, 4.25, 1.0, .5, 44, .75, .75)
    add('wrench-circle', 'disc', RING, *plates(1, sp_c),
        pivots=[(8, 8), (9.0, 7.0)],
        solid=(RING, *plates(1, sp_c)))

    # code-check / code-x: exact code-plus brackets with tick/cross in center.
    br_l = ('S', 0, 0, [(4.5, 4.25), (1.75, 8), (4.5, 11.75)])
    br_r = ('S', 0, 0, [(11.5, 4.25), (14.25, 8), (11.5, 11.75)])
    add('code-check', 'tray', br_l, br_r, *tick(8, 8, .9), pivots=[(8, 8)] * 2)
    add('code-x', 'tray', br_l, br_r, *cross(8, 8, 1.75), pivots=[(8, 8)] * 2)

    # puzzle-plus: a piece with its knob on its head and its hole on the left, so that both stay whole beside the plus.
    blank = ease(cut(box(1.25, 4, 13.25, 15, 2.25), disc(2, 9.5, 1.75)), 1)
    piece, room = ease(join(blank, disc(7.25, 4, 2.5)), .5), box(9.25, 9.25, 20, 20, 1)
    add('puzzle-plus', 'square', *rails(0, yielding(piece, room)), *plus(*CORNER), pivots=[(8, 8), CORNER],
        solid=(*plates(0, ease(cut(piece, grow(room)), .5)), *plus(*CORNER)))

    # gift-check / gift-x: the lid and the bow of `gift`. The box is open at its corner for the mark, and has no ribbon: beside a mark that was a third upright.
    lid = pen((1.75, 5.75), (14.25, 5.75))
    loop = [(8, 5.75), (6.25, 1.75), (3, 1.75), (3, 5.75), (6.5, 5.75)]
    bows = [('U', 0, 0, fillet_chain([(8+s*(x-8), y) for x, y in loop], [0, 1, 2, 2, 0])) for s in (1, -1)]
    for name, mark, at in (('check', tick, (12, 12.25)), ('x', cross, CORNER)):
        add('gift-' + name, 'square', bend([(3, 5.75), (3, 14.25), (7, 14.25)], [0, 1.5, 0]), lid, *bows, *mark(*at),
            pivots=[(8, 12), at], solid=(*plates(0, box(2.25, 7.5, 7.5, 15, [.25, .25, .5, 2.25])), lid, *bows, *mark(*at)))

    # flag-check / flag-plus: exact flag-off pole/cloth with mark at CORNER.
    pole, cloth = pen((2.75, 2.75), (2.75, 14.25)), [(2, 1), (14, 1), (11.5, 4.75), (14, 8.5)]
    cloth_out = ('A', 0, 6, [(2, 7.75), *cloth, (3.25, 8.5)])
    cloth_sol = ('B', 0, 6, [*cloth, (2, 8.5)])
    for name, mark in (('check', tick(*CORNER)), ('plus', plus(*CORNER))):
        add('flag-' + name, 'square', pole, cloth_out, *mark,
            pivots=[(2.75, 14.25), CORNER], solid=(pole, cloth_sol, *mark))


def draw(add):
    _light_and_vector(add)
    _apps_and_filters(add)
    _refresh_circles_squares(add)
    _signs_tools_badges(add)
