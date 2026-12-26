"""Server, database and cloud icons."""
from icon_bodies import (
    CORNER, ban, bang, crest, cross, lightning, little_heart, loupe, minus, open_frame, padlock, plus, small_cloud, small_cog,
    small_refresh, small_swap)
from icon_cut import box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, shell, shift
from icon_geom import circle_arc
from icon_parts import bead, cloud, curve, spark, star, yielding
from icon_shards.shard_n_files_stores import SKY
from icon_shards.shard_zl_charts_data import database
from icon_shards.shard_zs_phones_servers import CABINET, SHELF, served
from icon_shards.shard_zzzc_people_homes import pencil_at


def servers(add):
    # server-tree: rack unit with lamp branching to 3 nodes below (stem line keeps plates clear of rack)
    rack_box = box(1.5, 1.0, 14.5, 7.25, 2.0)
    stem = pen((8.0, 6.75), (8.0, 10.5))
    tree = ease(join(
        box(7.25, 10.5, 8.75, 13.25, 0),
        box(2.0, 9.75, 14.0, 11.25, .5),
        box(2.25, 10.5, 3.75, 13.25, 0),
        box(12.25, 10.5, 13.75, 13.25, 0),
        disc(3.0, 13.5, 1.5),
        disc(8.0, 13.5, 1.5),
        disc(13.0, 13.5, 1.5),
    ), .25)
    add('server-tree', 'square', ('B', 0, 8, [(1.5, 1.0), (14.5, 1.0), (14.5, 7.25), (1.5, 7.25)]),
        ('O', 0, 0, [(4.5, 4.125), (.75, 0)] * 2), stem, *plates(1, tree),
        pivots=[(8, 8), (8, 13.5)],
        solid=(*plates(0, rack_box), ('Q', 0, 0, rail(disc(4.5, 4.125, 1.0)[0], True)), stem, *plates(1, tree)))

    upper = box(1, 1, 15, 7, [2.75, 2.75, .5, .5])
    lower = lambda edge, r=.5: box(1, 8, edge, 14.5, [.5, r, r, 2.75])
    wall_open = lambda end: [('A', 0, 11, [(end, 14.5), (1, 14.5), (1, 1), (15, 1), (15, SHELF)])]

    # server-plus: simple corner badge following server-check / server-alert
    served(add, 'server-plus', plus(*CORNER), wall_open(8.0), 14, (upper, lower(8.75)))

    # server-zap: right wall & shelf stopped short so bolt keeps full AIR all round
    zp_room = box(8.75, 6.0, 17, 17, 1.0)
    served(add, 'server-zap', lightning(12.25, 11.5, k=.9),
           open_frame(CABINET, 11, zp_room), 7.75,
           [ease(cut(u, grow(zp_room)), .5) for u in (upper, lower(8.25, 0))], (12.25, 11.5))

    # server-lock: padlock over lower right
    lk_room = box(9.0, 7.0, 17, 17, 1.0)
    served(add, 'server-lock', padlock(12.0, 11.0), open_frame(CABINET, 11, lk_room), 7.25,
           [ease(cut(u, grow(lk_room)), .5) for u in (upper, lower(11.0, 0))], (12.0, 11.0))

    # server-search: loupe over lower right
    grip = (14.25, 14.25)
    served(add, 'server-search', loupe(11.25, 11.25, 2.25, grip),
           open_frame(CABINET, 11, disc(11.25, 11.25, 3.25)), 7,
           [ease(cut(u, grow(disc(11.25, 11.25, 3.25))), .5) for u in (upper, lower(11.25, 0))], grip)

    # server-refresh: right wall removed like server-zap so arrow has full AIR all round
    rf_at = (11.0, 11.25)
    rf_room = box(7.5, 5.5, 17, 17, 1.0)
    served(add, 'server-refresh', small_refresh(*rf_at),
           open_frame(CABINET, 11, rf_room), 6.5,
           [ease(cut(u, grow(rf_room)), .5) for u in (upper, lower(7.0, 0))], rf_at)

    # server-block: prohibition ring + slash over lower right (solid split cleanly)
    bk_at = (11.25, 11.25)
    bk_room = disc(*bk_at, 4.0)
    ban_out, ban_sol = ban(*bk_at)
    add('server-block', 'square', *open_frame(CABINET, 11, bk_room), pen((2, SHELF), (6.0, SHELF)),
        *[('O', 0, 0, [(4.75, y), (1, 0)] * 2) for y in (4.5, 10.5)],
        *ban_out, pivots=[(8, 8), bk_at],
        solid=(*plates(0, *[cut(ease(cut(u, grow(bk_room)), .5), disc(4.5, y, 1))
                            for u, y in zip((upper, lower(bk_at[0], 0)), (4, 11))]),
               *ban_sol))

    # server-shield: outline shield over lower right (solid filled)
    sh = crest(11.75, 7.5, 15.0, 3.25, 6.0, .75)
    sh_room = box(7.25, 6.25, 17, 17, 1.0)
    add('server-shield', 'square', *open_frame(CABINET, 11, sh_room), pen((2, SHELF), (7.25, SHELF)),
        *[('O', 0, 0, [(4.75, y), (1, 0)] * 2) for y in (4.5, 10.5)],
        *shell(1, sh), pivots=[(8, 8), (11.75, 11.25)],
        solid=(*plates(0, cut(ease(cut(upper, grow(sh_room)), .5), disc(4.5, 4, 1)),
                       cut(lower(7.0, .5), disc(4.5, 11, 1))),
               *plates(1, sh)))

    # server-cloud: small cloud over lower right
    mc = small_cloud(11.5, 12.0)
    mc_room = box(7.5, 8.75, 17, 17, 1.5)
    add('server-cloud', 'square', *open_frame(CABINET, 11, mc_room), pen((2, SHELF), (14, SHELF)),
        *[('O', 0, 0, [(4.75, y), (1, 0)] * 2) for y in (4.5, 10.5)],
        *mc, pivots=[(8, 8), (11.5, 12.0)],
        solid=(*plates(0, cut(upper, disc(4.5, 4, 1)), cut(lower(7.25, .5), disc(4.5, 11, 1))),
               *mc))

    # server-transfer: two arrows past each other over lower right
    tx_at = (11.75, 12.125)
    served(add, 'server-transfer', small_swap(*tx_at, dy=1.125),
           wall_open(7.0), 14,
           (upper, lower(7.25, .5)), tx_at)

    # server-sparkle: sparkle free in upper right, cabinet yields top right corner
    sp = (12.5, 3.25)
    sp_room = box(8.25, -2, 17, 12, 0)
    add('server-sparkle', 'square', ('A', 0, 11, [(15, SHELF), (15, 14.5), (1, 14.5), (1, 1), (7.25, 1)]), pen((2, SHELF), (14, SHELF)),
        *[('O', 0, 0, [(4.75, y), (1, 0)] * 2) for y in (4.5, 10.5)],
        *plates(1, spark(*sp, 2)), pivots=[(8, 8), sp],
        solid=(*plates(0, cut(ease(cut(upper, grow(sp_room)), .5), disc(4.5, 4, 1)),
                       cut(lower(15, 2.75), disc(4.5, 11, 1))),
               *plates(1, spark(*sp, 2))))


def clouds(add):
    # cloud-server: exact library `cloud` proportions on the 0.25 ladder above a rack with clear AIR gap
    c_top = cloud((5.75, 5.25, 2.25), (8.5, 3.5, 2.75), (10.5, 5.75, 1.75))
    rack = box(1.5, 9.0, 14.5, 15.0, 1.75)
    add('cloud-server', 'square',
        *shell(0, c_top),
        *shell(1, rack),
        ('O', 1, 0, [(5.0, 12.0), (.75, 0)] * 2),
        pivots=[(8, 5), (8, 12.0)],
        solid=(*plates(0, c_top), *plates(1, rack), ('Q', 1, 0, rail(disc(5.0, 12.0, 1.0)[0], True))))

    SKY.holds(add, 'cloud-plus', *plus(8.5, 8.25))
    SKY.holds(add, 'cloud-minus', *minus(8.5, 8.25))
    SKY.holds(add, 'cloud-heart', *plates(1, little_heart(8.5, 7.75, 1.0, 5.0, .5)))

    # cloud-bookmark: small bookmark ribbon carved inside cloud
    bm = poly([(6.75, 5.5), (10.25, 5.5), (10.25, 11.0), (8.5, 9.5), (6.75, 11.0)], [.5, .5, .25, .25, .25])
    SKY.holds(add, 'cloud-bookmark', *plates(1, bm))

    # cloud-wifi: two wireless arcs and dot below cloud (cloud shifted up)
    c_hi = shift(SKY.shape(), 0, -2.75)
    src = (8.0, 13.5)
    waves = [curve(1, circle_arc(*src, r, 222, 318)) for r in (2.5, 5.0)]
    cw_room = disc(*src, 5.75)
    add('cloud-wifi', 'square', *rails(0, yielding(c_hi, cw_room)),
        *waves, bead(*src, 1.0, 1),
        pivots=[(8, 5), src],
        solid=(*plates(0, ease(cut(c_hi, grow(cw_room)), .5)),
               *waves, bead(*src, 1.0, 1)))


def databases(add):
    database(add, 'alert', bang(9.75, 11.25, 14, 1, CORNER[0]), 10.5, (8.75, 8.75))
    database(add, 'x', cross(*CORNER), 9.75, (8.25, 8.25))
    database(add, 'minus', minus(*CORNER), 9.75, (8.25, 8.25))
    pencil, full, _ = pencil_at(7.75, 15, 7.25)
    database(add, 'pen', pencil, 7.75, (6.25, 6.25), (11, 11.5), full)
    database(add, 'refresh', small_refresh(11.25, 11.25), 5.75, (4.25, 4.5), (11.25, 11.25))
    sh = crest(11.75, 7.5, 15.0, 3.25, 6.0, .75)
    database(add, 'shield', shell(1, sh), 8.25, (6.75, 7.0), (11.75, 11.25))
    database(add, 'heart', plates(1, little_heart(12.0, 10.75, 1.75, 7.5, .75)), 8.0, (6.5, 7.0), (12.0, 11.75))
    database(add, 'star', plates(1, star(11.75, 11.75, 3.5, .5)), 8.0, (6.5, 6.75), (11.75, 11.75))
    database(add, 'settings', small_cog(11.25, 11.25), 7.25, (6.0, 6.0), (11.25, 11.25))


def draw(add):
    servers(add)
    clouds(add)
    databases(add)
