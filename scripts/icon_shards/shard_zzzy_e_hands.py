"""Hand gesture icons (E shard)."""
from icon_bodies import arrow
from icon_geom import circle_arc
from icon_parts import curve
from icon_shards.shard_ze_people_hands import pointing


def draw(add):
    # hand-double-tap: the finger of `hand-tap` and two short waves to one side of it. Both of them over the finger closed up on it
    line_, full = pointing(4.25, 4.5, 8.75, 10, 10.25, 3)
    tip = 5.75, 6
    felt = [curve(1, circle_arc(*tip, 4, -54, -4)), curve(2, circle_arc(*tip, 6.5, -46, -9))]
    add('hand-double-tap', 'square', *line_, *felt, pivots=[tip, tip, tip], solid=(*full, *felt))

    # hand-swipe-{left,up,down} (hand-swipe already points right!)
    sw_line, sw_full = pointing(4.25, 2.75, 8.75, 10, 10.25, 3)
    arr_l = arrow(12, 4, 180, 2.25)
    add('hand-swipe-left', 'square', *sw_line, *arr_l,
        pivots=[(8, 14.25), (12, 4)], solid=(*sw_full, *arr_l))
    arr_u = arrow(12, 4.25, -90, 2.25)
    add('hand-swipe-up', 'square', *sw_line, *arr_u,
        pivots=[(8, 14.25), (12, 4.25)], solid=(*sw_full, *arr_u))
    arr_d = arrow(12, 4.25, 90, 2.25)
    add('hand-swipe-down', 'square', *sw_line, *arr_d,
        pivots=[(8, 14.25), (12, 4.25)], solid=(*sw_full, *arr_d))

