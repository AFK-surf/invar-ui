"""Batch 1: search-* icons (mirroring search-check/search-alert and search-zap)."""
from math import radians, sin

from icon_bodies import carved, dot, little_heart, padlock, small_cog, small_refresh
from icon_cut import HALO, box, disc, grow, pen, plates, rails, shell, trim
from icon_geom import circle_arc, fillet_chain, line, polar
from icon_parts import cloud, curve
from icon_shards.shard_zzzc_people_homes import pencil_at
from icon_shards.shard_zzzy_b1_home_doc import _dollar_mark


def _in_lens(add, name, mark, turn=(6.75, 6.75)):
    """Standard `search-x` / `search-check` lens holding a carved mark."""
    lens, grip = disc(6.75, 6.75, 5.75), pen((10.25, 10.25), (14.25, 14.25))
    add('search-' + name, 'disc', *shell(0, lens), grip, *carved(mark, True),
        pivots=[(8, 8), turn])


def _small_query(x, y, r=1.25):
    """The question of a lens: the hook of `query` a step smaller and its dot nearer, or it leans on the ring above and below."""
    hook = circle_arc(x, y, r, -140, 60)
    end = x, y + r / sin(radians(60))
    return [curve(1, hook, line(hook[-1], end)), *dot(x, end[1] + 2.5, part=1)]


def _beside_lens(add, name, mark, room, turn):
    """Standard `search-zap` lens yielding lower-left/right to a larger mark."""
    cx, cy, r = 8.25, 6.75, 5.0
    handle = ('L', 0, 0, [polar(cx, cy, r, 45), (14.25, 12.75)])
    ring_arcs = rails(0, trim(circle_arc(cx, cy, r, 0, 360), grow(room, HALO)))
    add('search-' + name, 'square', *ring_arcs, handle, *mark,
        pivots=[(8, 8), turn])


def draw(add):
    cx, cy = 6.75, 6.75

    # Inside the lens
    _in_lens(add, 'heart', plates(1, little_heart(cx, cy - .75, 1.25, 5.5, .5)))
    _in_lens(add, 'dollar', _dollar_mark(cx, cy, r=1.0, stub=0.75))
    _in_lens(add, 'question', _small_query(cx, cy - 1.5))
    pulse = ('U', 1, 0, fillet_chain(
        [(4.25, cy), (5.25, cy), (6.0, cy - 2.0), (7.25, cy + 2.0), (8.0, cy), (9.25, cy)],
        [0, .25, .25, .25, .25, 0],
    ))
    _in_lens(add, 'pulse', [pulse])
    _in_lens(add, 'filter', [
        pen((cx - 1.5, cy - 2.25), (cx + 1.5, cy - 2.25), part=1),
        pen((cx - 1.0, cy), (cx + 1.0, cy), part=1),
        pen((cx - .25, cy + 2.25), (cx + .25, cy + 2.25), part=1),
    ])

    # Yielding lens (`search-zap` pattern) for larger marks
    _beside_lens(add, 'lock', padlock(4.0, 10.5), box(-1, 6.25, 8.25, 18, 1.5), (4.0, 11.0))

    _beside_lens(add, 'refresh', small_refresh(4.25, 11.5), disc(4.25, 11.5, 4.25), (4.25, 11.5))

    puff = cloud((2.5, 12.75, 1.75), (4.75, 11.25, 2.25), (6.5, 13.0, 1.5))
    _beside_lens(add, 'cloud', plates(1, puff), box(-1, 8.25, 8.5, 18, 2.0), (4.5, 12.25))

    _beside_lens(add, 'settings', small_cog(4.0, 11.75), disc(4.0, 11.75, 4.25), (4.0, 11.75))

    # search-pen: lens yielding lower-right to pencil_at
    pen_, filled, _ = pencil_at(7.5, 15, 7.0)
    p_room = box(7.5, 7.0, 20, 20, 1.5)
    lens_arcs = rails(0, trim(circle_arc(6.75, 6.75, 5.0, 0, 360), grow(p_room, HALO)))
    add('search-pen', 'disc', *lens_arcs, *pen_,
        pivots=[(8, 8), (10.5, 11.25)],
        solid=(*lens_arcs, *filled))
