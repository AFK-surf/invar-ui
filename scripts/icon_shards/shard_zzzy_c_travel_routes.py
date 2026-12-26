"""Tents, luggage, roads, maps and routes (batch c)."""
from icon_bodies import small_pin, tick
from icon_cut import AIR, apart, bar, box, cut, disc, ease, pen, plates, poly, shell
from icon_geom import chain, circle_arc, line
from icon_parts import bend, curve, steady
from icon_shards.shard_zt_maps import PIN


def draw(add):
    # teepee: conical tent with crossed poles protruding at apex
    poles_l = pen((6.25, 1.75), (13.75, 14.25))
    poles_r = pen((9.75, 1.75), (2.25, 14.25))
    ground = pen((2.25, 14.25), (13.75, 14.25))
    door = poly([(8.0, 9.25), (10.0, 14.0), (6.0, 14.0)], [.5, .25, .25])
    cone = poly([(8.0, 4.0), (14.5, 14.5), (1.5, 14.5)], [.5, .75, .75])
    add('teepee', 'upright',
        poles_l, poles_r, ground, *steady(0, door),
        solid=(pen((6.25, 1.75), (8.0, 4.5)), pen((9.75, 1.75), (8.0, 4.5)), *plates(0, cut(cone, door))))


    # suitcase: horizontal hard-shell case with two vertical straps and top handle
    case = box(1.25, 5.0, 14.75, 14.0, 1.75)
    handle = bend([(6.0, 5.0), (6.0, 2.0), (10.0, 2.0), (10.0, 5.0)], [0, 1.0, 1.0, 0], 1)
    straps = [pen((x, 6.0), (x, 13.0)) for x in (4.25, 11.75)]
    add('suitcase', 'tray', *shell(0, case), handle, *straps,
        pivots=[(8, 9.5), (8, 2.0)],
        solid=(*plates(0, *apart(ease(cut(case, bar((4.25, 4.5), (4.25, 14.5), AIR), bar((11.75, 4.5), (11.75, 14.5), AIR)), .25))), handle))

    # road-fork: road splitting into two lanes with median V and center dash
    left_edge = bend([(5.25, 14.25), (5.25, 9.75), (2.0, 2.25)], [0, 2.0, 0])
    right_edge = bend([(10.75, 14.25), (10.75, 9.75), (14.0, 2.25)], [0, 2.0, 0])
    median = bend([(5.5, 2.0), (8.0, 7.75), (10.5, 2.0)], [0, .5, 0])
    dash = pen((8.0, 11.25), (8.0, 14.25))
    add('road-fork', 'square', left_edge, right_edge, median, dash)

    # map-pin-wifi: map pin holding one clear wifi arc + dot
    w_arc = curve(1, circle_arc(8.0, 8.25, 2.75, 225, 315))
    PIN.holds(add, 'map-pin-wifi', w_arc, *plates(1, disc(8.0, 8.25, .75)), turn=(8.0, 8.25))

    # route-pin & route-check: sibling of `route` and `route-off`
    way = chain(line((5.5, 12.5), (12, 12.5)), circle_arc(12, 10.25, 2.25, 90, -90),
                line((12, 8), (4, 8)), circle_arc(4, 5.75, 2.25, 90, 270), line((4, 3.5), (7.5, 3.5)))
    add('route-pin', 'square', ('C', 0, 0, [(3.5, 12.5), (2.5, 0)]), ('U', 0, 0, way),
        *small_pin(12.25, 3, 2.5, 1), pivots=[(8, 8), (12.25, 3)])
    add('route-check', 'square', ('C', 0, 0, [(3.5, 12.5), (2.5, 0)]), ('U', 0, 0, way),
        *tick(12.25, 3.75, .9), pivots=[(8, 8), (12.25, 3.75)])
