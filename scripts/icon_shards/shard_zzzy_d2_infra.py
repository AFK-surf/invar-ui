"""Server, database and cloud icons."""
from icon_bodies import (
    CLOUD_BODY, CORNER, bang, crest, cross, lightning, little_heart, loupe, minus, open_frame, padlock, plus, small_cog, sparkle)
from icon_cut import box, cut, disc, ease, grow, pen, plates, rails, shell
from icon_parts import star, yielding
from icon_shards.shard_n_files_stores import SKY
from icon_shards.shard_zj_sparkles import BAY, ROOM, STAR
from icon_shards.shard_zl_charts_data import database
from icon_shards.shard_zs_phones_servers import CABINET, SHELF, served
from icon_shards.shard_zzzc_people_homes import pencil_at


def servers(add):
    upper = box(1, 1, 15, 7, [2.75, 2.75, .5, .5])
    lower = lambda edge, r=.5: box(1, 8, edge, 14.5, [.5, r, r, 2.75])
    # The wall may end where its bend does, which `open_frame` takes for a stump: so it is asked for a smaller corner and draws the whole.
    kept = lambda room: [(k, p, 11, run) for k, p, _, run in open_frame(CABINET, 7, room)]

    # server-plus: simple corner badge following server-check / server-alert
    served(add, 'server-plus', plus(*CORNER), [('A', 0, 11, [(8, 14.5), (1, 14.5), (1, 1), (15, 1), (15, SHELF)])], 14.25, (upper, lower(8.75)))

    # server-zap: a bolt low enough for the upper unit to stay whole, so the cabinet keeps its corner and is no letter E
    zp_at, zp_room = (12.25, 11.5), box(9.5, 7.75, 20, 20, 1)
    served(add, 'server-zap', lightning(*zp_at, .8), kept(zp_room), 8, (upper, lower(8.75)), zp_at)

    # server-lock: padlock over lower right
    lk_room = box(9.0, 7.0, 17, 17, 1.0)
    served(add, 'server-lock', padlock(12.0, 11.0), open_frame(CABINET, 11, lk_room), 7.25,
           [ease(cut(u, grow(lk_room)), .5) for u in (upper, lower(11.0, 0))], (12.0, 11.0))

    # server-search: loupe over lower right
    grip = (14.25, 14.25)
    served(add, 'server-search', loupe(11.25, 11.25, 2.25, grip),
           open_frame(CABINET, 11, disc(11.25, 11.25, 3.25)), 7,
           [ease(cut(u, grow(disc(11.25, 11.25, 3.25))), .5) for u in (upper, lower(11.25, 0))], grip)

    # server-shield: the shield of `cloud-shield`, low enough for the upper unit to stay whole
    served(add, 'server-shield', shell(1, crest(11.75, 8.25, 15, half=3)), kept(box(8.75, 8.25, 20, 20, 1)), 7.25, (upper, lower(7.75)), (11.75, 11.5))

    # server-sparkle: opened for the sparkle as `database-sparkle` is; the shelf ends before its lower point
    gem = plates(1, sparkle(*STAR))
    add('server-sparkle', 'square', *open_frame(CABINET, 11, ROOM), pen((2, SHELF), (9.75, SHELF)),
        *[('O', 0, 0, [(4.75, y), (1, 0)] * 2) for y in (4.5, 10.5)], *gem, pivots=[(8, 8), STAR],
        solid=(*plates(0, cut(ease(cut(upper, BAY), .5), disc(4.5, 4, 1)), cut(box(1, 8, 15, 14.5, [.5, .5, 2.75, 2.75]), disc(4.5, 11, 1))), *gem))


def clouds(add):
    # cloud-server: the cloud gives way as that of `cloud-lock`, and before it stand the two units of `server`, solid
    room = box(8, 8, 20, 20, .75)
    units = [cut(box(8, y, 15, y + 3, .75), disc(9.75, y + 1.5, .75)) for y in (8, 12)]
    add('cloud-server', 'square', *rails(0, yielding(SKY.shape(), room)), *plates(1, *units), pivots=[(8, 8), (11.5, 11.5)],
        solid=(*plates(0, ease(cut(SKY.shape(), grow(room)), .5)), *plates(1, *units)))

    SKY.holds(add, 'cloud-plus', *plus(8.5, 8.25))
    SKY.holds(add, 'cloud-minus', *minus(8.5, 8.25))
    # In the roomier cloud of `cloud-x`, or it runs into the clefts.
    CLOUD_BODY.holds(add, 'cloud-heart', *plates(1, little_heart(8.5, 7.5, 1.25, 6, .5)))


def databases(add):
    database(add, 'alert', bang(9.75, 11.25, 14, 1, CORNER[0]), 10.5, (8.75, 8.75))
    database(add, 'x', cross(*CORNER), 9.75, (8.25, 8.25))
    database(add, 'minus', minus(*CORNER), 9.75, (8.25, 8.25))
    pencil, full, _ = pencil_at(7.75, 15, 7.25)
    database(add, 'pen', pencil, 7.75, (6.25, 6.25), (11, 11.5), full)
    sh = crest(11.75, 7.5, 15.0, 3.25, 6.0, .75)
    database(add, 'shield', shell(1, sh), 8.25, (6.75, 7.0), (11.75, 11.25))
    database(add, 'star', plates(1, star(11.75, 11.75, 3.5, .5)), 8.0, (6.5, 6.75), (11.75, 11.75))
    database(add, 'settings', small_cog(11.25, 11.25), 7.25, (6.0, 6.0), (11.25, 11.25))


def draw(add):
    servers(add)
    clouds(add)
    databases(add)
