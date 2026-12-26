"""Batch h: head-*, brain-*, and *-sparkle icons."""
from math import sqrt

from icon_bodies import carved, lightning, little_heart, loupe, query, small_bulb, sparkle
from icon_cut import (
    AIR, HALO, PEN, apart, bar, box, cut, disc, ease, grow, pen, plates,
    poly, rail, rails, round_, shell, solid, trim, turn,
)
from icon_geom import (
    arrowhead, belt, chain, circle_arc, circle_circle_intersect, line,
)
from icon_parts import bead, bend, spark, yielding
from icon_shards.shard_b_agent_state_comm import CLAPPER
from icon_shards.shard_o_dates_talk import OPEN_BELL
from icon_shards.shard_p_people_body import PROFILE
from icon_shards.shard_zk_minds_code import LOBES, lobed


STAR = (12.25, 3.75)
STAR_GEM = plates(1, sparkle(*STAR))
STAR_ROOM = disc(*STAR, 3.0)


def _head_mark(add, name, out_parts, sol_parts, pivot=(7.25, 6.75), **more):
    add(name, 'square', ('F', 0, 14, PROFILE), *out_parts,
        pivots=[(8, 8), pivot],
        solid=(('F', 0, 14, PROFILE), *sol_parts), **more)


def _heads(add):
    _head_mark(add, 'head-bulb', small_bulb(7.25, 6.75), small_bulb(7.25, 6.75))

    # head-question: question mark carved inside the profile.
    q = query(7.25, 5.75, 1.5, part=1)
    _head_mark(add, 'head-question', q, carved(q, True))

    # head-zap: lightning bolt carved inside the profile.
    bolt = lightning(7.25, 6.75, .7, part=1)
    _head_mark(add, 'head-zap', bolt, carved(bolt, True))

    # head-heart: solid little heart in outline, cut out in solid.
    ht = little_heart(7.25, 5.75, 1.25, 5.5, .5)
    _head_mark(add, 'head-heart',
        plates(1, ht),
        [('Q', 1, 0, rail(ht[0], True))])

    # head-lock: wide short lock body matching `lock` proportions with open thin bow above.
    lk_body = box(4.5, 6.75, 10.0, 10.0, .75)
    lk_bow = ('U', 1, 0, chain(line((5.75, 7.0), (5.75, 5.25)), circle_arc(7.25, 5.25, 1.5, 180, 360), line((8.75, 5.25), (8.75, 7.0))))
    _head_mark(add, 'head-lock',
        [*plates(1, lk_body), lk_bow],
        [('Q', 1, 0, rail(lk_body[0], True)), ('Q', 1, 0, lk_bow[3])])

    # head-code: angle brackets carved inside the profile.
    c_l = ('S', 1, 0, [(6.0, 5.25), (4.5, 6.75), (6.0, 8.25)])
    c_r = ('S', 1, 0, [(8.5, 5.25), (10.0, 6.75), (8.5, 8.25)])
    _head_mark(add, 'head-code', [c_l, c_r], carved([c_l, c_r], True))

    # head-network: three clearly spaced nodes connected by lines; carved as discs in solid.
    p_top, p_l, p_r = (7.25, 4.75), (4.75, 8.5), (9.75, 8.5)
    edges = [pen(p_l, p_top, part=1), pen(p_top, p_r, part=1)]
    n_dots = [bead(*p, 1.25, part=1) for p in (p_top, p_l, p_r)]
    n_cuts = [('Q', 1, 0, rail(disc(*p, 1.25)[0], True)) for p in (p_top, p_l, p_r)]
    _head_mark(add, 'head-network', [*edges, *n_dots], [*carved(edges, True), *n_cuts])


def _brain_shape():
    from icon_shards.shard_zk_minds_code import cleft
    return solid(belt(*lobed([*LOBES, *[(16 - x, y, r) for x, y, r in reversed(LOBES)]]),
                      cleft((10.25, 12.25, 2.75), LOBES[0])))


def _draw_brains(add):
    mind = _brain_shape()
    # brain-zap: lower-right lightning badge matching brain-cog placement.
    x, y = 11.75, 11.5
    room = disc(x, y, 3.75)
    seam = y - sqrt(max(0.0, (3.75 + HALO) ** 2 - (x - 8) ** 2))
    bolt = lightning(x, y, .75, part=1)
    add('brain-zap', 'square', *rails(0, yielding(mind, room)), pen((8, 2.75), (8, seam)), *bolt,
        pivots=[(8, 8), (x, y)],
        solid=(*plates(0, *apart(ease(cut(mind, grow(room), bar((8, -4), (8, 20), AIR, False)), .25))), *bolt))

    # brain-search: loupe over lower-right corner matching brain-cog.
    gx, gy = 11.5, 11.5
    g_room = disc(gx, gy, 3.75)
    g_seam = gy - sqrt(max(0.0, (3.75 + HALO) ** 2 - (gx - 8) ** 2))
    glass = loupe(gx, gy, 2.25, hold=(14.25, 14.25), part=1)
    add('brain-search', 'square', *rails(0, yielding(mind, g_room)), pen((8, 2.75), (8, g_seam)), *glass,
        pivots=[(8, 8), (14.25, 14.25)],
        solid=(*plates(0, *apart(ease(cut(mind, grow(g_room), bar((8, -4), (8, 20), AIR, False)), .25))), *glass))

    # brain-bulb: small lightbulb badge at lower-right corner.
    bx, by = 11.75, 11.25
    b_room = disc(bx, by, 3.75)
    b_seam = by - sqrt(max(0.0, (3.75 + HALO) ** 2 - (bx - 8) ** 2))
    bulb = small_bulb(bx, by + .25)
    add('brain-bulb', 'square', *rails(0, yielding(mind, b_room)), pen((8, 2.75), (8, b_seam)), *bulb,
        pivots=[(8, 8), (bx, by)],
        solid=(*plates(0, *apart(ease(cut(mind, grow(b_room), bar((8, -4), (8, 20), AIR, False)), .25))), *bulb))


def _sparkles(add):
    # bell-sparkle: reuse OPEN_BELL + CLAPPER (both part=0 so ONLY sparkle twinkles!).
    dome = solid(OPEN_BELL)
    sp = spark(12.75, 3.25, 2.25)
    bite = disc(12.75, 3.25, 2.75)
    clapper = [(kind, 0, *rest) for kind, _, *rest in CLAPPER]
    add('bell-sparkle', 'upright', *rails(0, yielding(dome, grow(bite, .25))), *clapper, *plates(1, sp),
        pivots=[(8, 1.75), (12.75, 3.25)],
        solid=(*plates(0, ease(cut(dome, grow(bite)), .75)), *clapper, *plates(1, sp)))

    # apps-sparkle: 2x2 rounded squares matching layout-grid, top-right replaced by sparkle.
    tiles_2 = [box(x, y, x + 5.75, y + 5.75, 1.5)
               for x, y in ((1.5, 1.5), (1.5, 8.75), (8.75, 8.75))]
    add('apps-sparkle', 'square', *shell(0, tiles_2[0]), *shell(0, tiles_2[1]), *shell(0, tiles_2[2]),
        *plates(1, spark(11.75, 4.25, 2.5)),
        pivots=[(8, 8), (11.75, 4.25)],
        solid=(*plates(0, *tiles_2), *plates(1, spark(11.75, 4.25, 2.5))))

    # graduation-cap-sparkle: cap lowered/left slightly so sparkle sits clear in upper right.
    rhomb = [(6.75, 4.75), (12.0, 7.25), (6.75, 9.75), (1.5, 7.25)]
    board = grow(poly(rhomb, 0), PEN / 2)
    robe = ease(cut(box(3.5, 7.75, 10.0, 14.0, [0, 0, 2.5, 2.5]), grow(board)), .5)
    tassel = ('L', 0, 0, [(12.0, 7.25), (12.0, 11.0)])
    add('graduation-cap-sparkle', 'tray',
        ('L', 0, 0, rhomb + rhomb[:1]),
        bend([(4.0, 8.75), (4.0, 13.25), (9.5, 13.25), (9.5, 8.75)], [0, 2.25, 2.25, 0]),
        tassel, *plates(1, spark(12.75, 3.0, 2.0)),
        pivots=[(6.75, 9.25), (12.75, 3.0)],
        solid=(*plates(0, board, robe), tassel, *plates(1, spark(12.75, 3.0, 2.0))))

    # shuffle-sparkle: shuffle arrows yielding upper-right corner to sparkle.
    add('shuffle-sparkle', 'square',
        bend([(1.75, 5.25), (4.25, 5.25), (9.5, 12.25), (13.5, 12.25)], [0, 2, 2, 0]),
        bend([(1.75, 12.25), (4.25, 12.25), (7.0, 8.5)], [0, 2, 0]),
        ('S', 0, 0, arrowhead((14.25, 12.25), 0, 2.25)),
        *plates(1, spark(12.0, 3.75, 2.5)),
        pivots=[(8, 8), (12.0, 3.75)])

    # film-sparkle: `film` frame yielding upper-right to sparkle (no fragmented right perforation column).
    frame = box(1, 2.0, 15, 14.5, 2.5)
    rungs = [pen((5, 2.75), (5, 13.75)), pen((1.75, 8.25), (5, 8.25))]
    f_holes = [box(2.25, 4.25, 4.0, 7.25, .5), box(2.25, 9.25, 4.0, 12.25, .5)]
    add('film-sparkle', 'square',
        *rails(0, yielding(frame, STAR_ROOM)), *rungs, *STAR_GEM,
        pivots=[(8, 8), STAR],
        solid=(*plates(0, ease(cut(frame, grow(STAR_ROOM), *f_holes), .5)), *STAR_GEM))

    # radar-sparkle: `radar` ring yielding upper-right to sparkle.
    add('radar-sparkle', 'disc',
        *rails(0, trim(circle_arc(8, 8, 6.25, 0, 360), grow(STAR_ROOM, HALO))),
        ('U', 0, 0, circle_arc(8, 8, 3.0, 30, 260)),
        bead(8, 8, 1.25, 0),
        *STAR_GEM,
        pivots=[(8, 8), STAR])

    # filter-sparkle: `filter` horizontal bars (NOT funnel), top bar shortened for sparkle.
    add('filter-sparkle', 'square',
        pen((1.75, 3.5), (8.25, 3.5)),
        pen((3.75, 8.0), (12.25, 8.0)),
        pen((6.0, 12.5), (10.0, 12.5)),
        *plates(1, spark(12.5, 3.25, 2.25)),
        pivots=[(8, 8), (12.5, 3.25)])

    # pen-nib-sparkle: `pen-nib` shifted slightly left/down with sparkle in upper-right.
    nib = poly([(4.5, 2.5), (8.5, 2.5), (11.0, 9.25), (6.5, 15.25), (2.0, 9.25)], [.25, .25, 2.25, .75, 2.25])
    collar = pen((3.75, 3.0), (8.75, 3.0))
    add('pen-nib-sparkle', 'square',
        *shell(0, nib), collar, pen((6.5, 9.25), (6.5, 14.0)), bead(6.5, 9.25, 1.0),
        *plates(1, spark(13.0, 3.0, 2.0)),
        pivots=[(6.5, 9.0), (13.0, 3.0)],
        solid=(collar, *plates(0, ease(cut(nib, disc(6.5, 9.25, 1.0), bar((6.5, 9.25), (6.5, 13.0)), box(0, 0, 16, 4.5, 0)), .25)),
               *plates(1, spark(13.0, 3.0, 2.0))))

    # paintbrush-sparkle: `paintbrush` kept clear below-left of upper-right sparkle.
    handle = round_((7.0, 8.5, 1.25), (9.75, 5.75, 1.0))
    back, tip = (4.5, 11.0, 2.0), (1.75, 13.75, .75)
    flank = [(*circle_circle_intersect(back[:2], 8 - back[2], tip[:2], 8 - tip[2], k)[0], 8) for k in (1, -1)]
    tuft = ease(round_(back, min(flank), tip, max(flank)), .25)
    add('paintbrush-sparkle', 'square',
        *plates(0, handle), *plates(0, ease(cut(tuft, grow(handle)), .25)),
        *plates(1, spark(13.0, 3.0, 2.0)),
        pivots=[(8, 8), (13.0, 3.0)])

    # tv-sparkle: `tv` frame yielding upper-right to sparkle (aerial shifted left).
    set_ = box(1, 5.0, 15, 14.75, 2.25)
    aerial = bend([(3.5, 2.25), (5.75, 5.25), (8.0, 2.25)], .25, 0)
    dials = [disc(11.5, 8.5, .75), disc(11.5, 11.5, .75)]
    add('tv-sparkle', 'square',
        *rails(0, yielding(set_, disc(12.75, 3.25, 3.25))), aerial, *plates(0, *dials),
        *plates(1, spark(12.75, 3.25, 2.25)),
        pivots=[(8, 10), (12.75, 3.25)],
        solid=(*plates(0, ease(cut(set_, disc(12.75, 3.25, 4.0), box(3, 7.0, 10, 12.75, 1), disc(12.25, 11.5, .75)), .5)),
               aerial, *plates(1, spark(12.75, 3.25, 2.25))))

    # compass-sparkle: `compass` ring yielding upper-right to sparkle.
    needle = turn(poly([(8, 3.5), (10.0, 8), (8, 12.5), (6.0, 8)], [.75, .75, .75, .75]), 45)
    add('compass-sparkle', 'disc',
        *rails(0, trim(circle_arc(8, 8, 6.25, 0, 360), grow(STAR_ROOM, HALO))),
        *plates(0, cut(needle, disc(8, 8, .75))),
        *STAR_GEM,
        pivots=[(8, 8), STAR],
        solid=(*plates(0, ease(cut(disc(8, 8, 7), grow(STAR_ROOM), needle), .5)),
               *plates(0, disc(8, 8, .75)), *STAR_GEM))


def draw(add):
    _heads(add)
    _draw_brains(add)
    _sparkles(add)
