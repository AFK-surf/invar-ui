"""Batch h: apps-*, funnel-*, refresh-*, circle-*, square-*, vector-*, signs, tools, puzzle, gift, flag."""

from math import dist

from icon_bodies import CORNER, RING, carved, cross, lightning, loupe, low_bang, note, padlock, play_mark, plus, query, spanner, tick
from icon_cut import AIR, HALO, PEN, SLASH, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, shell, solid, trim
from icon_geom import chase, circle_arc, fillet_chain, gear_from_circles, line
from icon_parts import bend, yielding
from icon_shards.shard_zc_text_math import SQUARE
from icon_shards.shard_ze_people_hands import small_key


def _light_and_vector(add):
    # vector-triangle: triangle with 3 solid square anchor nodes.
    nodes = [box(6.0, 1.25, 10.0, 5.25, .75),
             box(1.0, 10.5, 5.0, 14.5, .75),
             box(11.0, 10.5, 15.0, 14.5, .75)]
    n_room = join(*[grow(n, .25) for n in nodes])
    edges = [r for a, b in (((8, 3.25), (3, 12.5)), ((8, 3.25), (13, 12.5)), ((3, 12.5), (13, 12.5)))
             for r in trim(line(a, b), n_room)]
    add('vector-triangle', 'square',
        *[e for run in edges for e in rails(0, [run])],
        *[p for n in nodes for p in plates(0, n)],
        pivots=[(8, 8)],
        solid=(*[e for run in edges for e in rails(0, [run])],
               *[p for n in nodes for p in plates(0, n)]))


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

    # funnel-check / funnel-off: reuse exact funnel-plus body.
    f_body = poly([(0, 2.25), (11.75, 2.25), (8, 9), (8, 14.75), (3.75, 14.75), (3.75, 9)],
                  [1.25, 1.25, 1.5, 1.25, 1.25, 1.5])
    add('funnel-check', 'square', *shell(0, f_body), *tick(*CORNER),
        pivots=[(8, 8), CORNER], solid=(*plates(0, f_body), *tick(*CORNER)))
    f_full = poly([(1, 2.25), (15, 2.25), (10, 9), (10, 14.75), (6, 14.75), (6, 9)],
                  [1.25, 1.25, 1.5, 1.25, 1.25, 1.5])
    # What the strike leaves of the right side of its neck is a crumb, so that is not drawn.
    kept = [run for run in trim(rail(f_full[0], True), join(bar((0, 0), (16, 16), PEN+2*AIR), box(8.25, 10.5, 12, 17, 0))) if sum(map(dist, run[::3], run[3::3])) > 4]
    add('funnel-off', 'square', *rails(0, kept), SLASH, pivots=[(8, 8)], solid=(*plates(0, ease(cut(f_full, poly([(-1, .5), (7.5, 9), (-1, 9)], 0)), .25)), SLASH))


def _refresh_circles_squares(add):
    # refresh-alert: reuse chase() matching refresh-sparkle.
    arcs, heads = chase()
    add('refresh-alert', 'disc',
        *[('U', 1, 0, a) for a in arcs], *[('S', 1, 0, h) for h in heads],
        *low_bang(8, 8, 2.75, part=0), pivots=[(8, 8)] * 2)

    # circle-zap / circle-music: RING + carved mark.
    add('circle-zap', 'disc', RING, *carved(lightning(8, 8, .8), True), pivots=[(8, 8)] * 2)
    add('circle-music', 'disc', RING, *carved(note(8.25, 10.5, k=.85), True), pivots=[(8, 8)] * 2)

    # square-play / square-fx / square-lock / square-key: SQUARE + mark.
    add('square-play', 'square', SQUARE, *plates(1, play_mark(6.5, 8, 4.0, 4.75)),
        pivots=[(8, 8)] * 2, solid=(SQUARE, *plates(1, play_mark(6.5, 8, 4.0, 4.75))))
    # Italic fx inside SQUARE.
    f_stem = bend([(8, 4.5), (6.5, 4.5), (5.5, 11.5)], [0, 1, 0], 1)
    f_bar = ('S', 1, 0, [(4.5, 7.5), (6.75, 7.5)])
    x_a = ('S', 1, 0, [(9, 7.75), (11.5, 11.25)])
    x_b = ('S', 1, 0, [(11.5, 7.75), (9, 11.25)])
    add('square-fx', 'square', SQUARE, *carved([f_stem, f_bar, x_a, x_b], True), pivots=[(8, 8)] * 2)
    add('square-lock', 'square', SQUARE, *carved(padlock(8, 8.25), True), pivots=[(8, 8)] * 2)
    add('square-key', 'square', SQUARE, *carved(small_key(9.75, 6.25), True), pivots=[(8, 8)] * 2)

    # font-question: letter A + question mark (missing font).
    a_v = ('S', 0, 0, [(1.75, 12.25), (4.75, 3.75), (7.75, 12.25)])
    a_b = pen((2.75, 9.75), (6.75, 9.75))
    add('font-question', 'square', a_v, a_b, *query(11.75, 6.5, 1.75),
        pivots=[(8, 8), (11.75, 6.5)])


def _signs_tools_badges(add):
    # closed-sign: exact open-sign hanging board with a cross inside.
    add('closed-sign', 'square',
        ('B', 0, 9, [(1, 6.5), (15, 6.5), (15, 14.5), (1, 14.5)]),
        bend([(3.5, 7.0), (8, 3.0), (12.5, 7.0)], [0, .5, 0]),
        pen((8, 1.75), (8, 3.25)),
        *carved(cross(8, 10.5, 1.75), True),
        pivots=[(8, 1.75)])

    # earth-search: earth-americas ring + continent silhouette yielding to loupe.
    room = disc(11.5, 11.5, 3.5)
    glass = loupe(11.5, 11.5, 2.25, hold=(14.25, 14.25), part=1)
    land = ease(cut(poly([(3.5, 3.0), (8.25, 3.25), (9.0, 6.25), (6.5, 8.75), (5.5, 11.5), (3.25, 9.0)], 1.0), grow(room)), .5)
    add('earth-search', 'disc',
        *rails(0, trim(circle_arc(8, 8, 6.25, 0, 360), grow(room, HALO))),
        *plates(0, land), *glass,
        pivots=[(8, 8), (14.25, 14.25)],
        solid=(*plates(0, ease(cut(disc(8, 8, 7), grow(room), land), .5)), *glass))

    # settings-wrench: exact `settings` gear body with unified icon_bodies.spanner carved cleanly in solid.
    cog = solid(gear_from_circles(8, 8, 6, 7, 5.6, .5, 1.75))
    sp = spanner(8.75, 7.25, 2.25, 1.0, 3.5, 1.0, .5, 44, .75, .75)
    add('settings-wrench', 'disc', *shell(0, cog), *plates(1, sp),
        pivots=[(8, 8), (8.75, 7.25)],
        solid=plates(0, cut(cog, sp)))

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

    # puzzle-off / puzzle-plus: reuse exact `puzzle` body.
    blank = ease(cut(box(1, 2, 11, 14, 2), disc(2.5, 8, 2)), 1)
    piece = ease(join(blank, disc(12.5, 8, 2.5)), .5)
    # puzzle-off: exact `puzzle` piece with full diagonal SLASH, pre-parted cleanly across all pens.
    p_off = ease(join(ease(cut(box(1, 2, 11, 14, 2), disc(2.5, 8, 2)), 1), disc(12.5, 8, 2.5)), .5)
    p_halves = apart(ease(cut(p_off, bar((0, 0), (16, 16), PEN + AIR)), .25))
    add('puzzle-off', 'square',
        *rails(0, [run for run in trim(rail(p_off[0], True), bar((0, 0), (16, 16), PEN + 2 * AIR)) if sum(map(dist, run[::3], run[3::3])) > 5.5]),
        SLASH,
        pivots=[(8, 8)],
        solid=(*plates(0, *p_halves), SLASH))
    add('puzzle-plus', 'square', *rails(0, yielding(piece, disc(*CORNER, 3.25))), *plus(*CORNER),
        pivots=[(8, 8), CORNER],
        solid=(*plates(0, ease(cut(piece, grow(disc(*CORNER, 3.25))), .5)), *plus(*CORNER)))

    # gift-check / gift-x / gift-lock: `gift` with its left half whole, its lid and its bow, and the mark where the right half was.
    lid = pen((1.75, 5.75), (14.25, 5.75))
    loop = [(8, 5.75), (6.25, 1.75), (3, 1.75), (3, 5.75), (6.5, 5.75)]
    bows = [('U', 0, 0, fillet_chain([(8+s*(x-8), y) for x, y in loop], [0, 1, 2, 2, 0])) for s in (1, -1)]
    for name, mark in (('check', tick(12.5, 11.75, .9)), ('x', cross(12.25, 11.75)), ('lock', padlock(12.5, 11.25))):
        add('gift-' + name, 'square',
            bend([(3, 5.75), (3, 14.25), (8, 14.25), (8, 5.75)], [0, 1.5, .25, 0]), lid, *bows, *mark,
            pivots=[(8, 12), (12.25, 11.75)],
            solid=(*plates(0, box(2.25, 7.5, 7.5, 15, [.25, .25, .25, 2.25])), lid, *bows, *mark))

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
