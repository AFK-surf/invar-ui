"""Tents, luggage, roads, maps and routes."""
from icon_bodies import small_pin, tick
from icon_cut import box, common, cut, disc, ease, pen, plates, poly, shell
from icon_geom import chain, circle_arc, line
from icon_parts import bend, curve, steady
from icon_shards.shard_zt_maps import PIN


def draw(add):
    # The poles run on over the top and end in round feet. The door leans as they do, so the white beside it is even.
    walls = bend([(9.75, 1.75), (2.25, 14.25), (13.75, 14.25), (6.25, 1.75)], [0, .75, .75, 0])
    door = lambda foot, r: poly([(8, 9), (8+.63*(foot-9), foot), (8-.63*(foot-9), foot)], [.75, r, r])
    cone = poly([(8, 3.4), (15, 15), (1, 15)], [.5, 1.25, 1.25])
    flap = ease(common(door(14.5, 0), box(0, 0, 16, 13.25, 0)), .5)
    add('teepee', 'upright', walls, *steady(0, door(14.5, .25)),
        solid=(pen((6.25, 1.75), (8, 4.67)), pen((9.75, 1.75), (8, 4.67)), *plates(0, cut(cone, flap))))

    # One line goes over the case and comes back as its handle, so the straps have a reason. In the solid it holds the middle plate.
    case = box(1, 4.5, 15, 14, 2.25)
    handle = bend([(4.75, 5), (4.75, 1.75), (11.25, 1.75), (11.25, 5)], [0, 1.25, 1.25, 0], 1)
    straps = [pen((x, 5), (x, 13.5)) for x in (4.75, 11.25)]
    ends = [box(1, 4.5, 3, 14, [1.75, .25, .25, 1.75]), box(13, 4.5, 15, 14, [.25, 1.75, 1.75, .25])]
    middle = cut(box(4, 1, 12, 14, [2, 2, .25, .25]), box(5.5, 2.5, 10.5, 4.5, [.5, .5, .25, .25]))
    add('suitcase', 'tray', *shell(0, case), handle, *straps, pivots=[(8, 9.5), (8, 2)], solid=plates(0, *ends, middle))

    # The two ways part at a wide angle and are as broad as each other.
    kerbs = [bend([(8+s*6.25, 5.75), (8+s*3.5, 9.5), (8+s*3.5, 14.25)], [0, 4, 0]) for s in (-1, 1)]
    median = bend([(4, 1.75), (8, 7.25), (12, 1.75)], [0, 1, 0])
    add('road-fork', 'square', *kerbs, median, pen((8, 11.25), (8, 14.25)))

    # One wide arc over a full dot: a second arc has no white left in the round of the pin.
    PIN.holds(add, 'map-pin-wifi', curve(1, circle_arc(8, 8.75, 3.25, 222, 318)), *plates(1, disc(8, 8.5, 1)), turn=(8, 8.75))

    # The line of `route` and `route-off`.
    way = chain(line((5.5, 12.5), (12, 12.5)), circle_arc(12, 10.25, 2.25, 90, -90),
                line((12, 8), (4, 8)), circle_arc(4, 5.75, 2.25, 90, 270), line((4, 3.5), (7.5, 3.5)))
    add('route-pin', 'square', ('C', 0, 0, [(3.5, 12.5), (2.5, 0)]), ('U', 0, 0, way),
        *small_pin(12.25, 3, 2.5, 1), pivots=[(8, 8), (12.25, 3)])
    add('route-check', 'square', ('C', 0, 0, [(3.5, 12.5), (2.5, 0)]), ('U', 0, 0, way),
        *tick(12.25, 3.75, .9), pivots=[(8, 8), (12.25, 3.75)])
