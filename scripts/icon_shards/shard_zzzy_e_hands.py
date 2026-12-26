"""Hand gesture icons (E shard, reusing OFFER, pointing, and native flame silhouette)."""

from icon_bodies import arrow, little_heart, small_flame
from icon_cut import plates
from icon_geom import circle_arc
from icon_parts import bend, curve, drop
from icon_shards.shard_ze_people_hands import flesh, pointing
from icon_shards.shard_zq_money import OFFER, OFFERED


def draw(add):
    # hand-double-tap: pointing finger + two concentric tap arcs
    line_, full = pointing(4.75, 6.25, 9.25, 10.5, 11, 2.75)
    tip = 6.25, 7.75
    a1 = curve(1, circle_arc(*tip, 4, 195, 345))
    a2 = curve(2, circle_arc(*tip, 6.25, 205, 335))
    add('hand-double-tap', 'square', *line_, a1, a2,
        pivots=[tip, tip, tip], solid=(*full, a1, a2))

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


    # hands-heart: two cupped hands cradling a heart
    cup_l = bend([(2, 7.5), (2, 12.25), (6.5, 14.5)], [0, 2, 0])
    cup_r = bend([(14, 7.5), (14, 12.25), (9.5, 14.5)], [0, 2, 0])
    ht = plates(1, little_heart(8, 5.25, 1.75, 8, .75))
    add('hands-heart', 'square', cup_l, cup_r, *ht,
        pivots=[(8, 12), (8, 6.5)], solid=(cup_l, cup_r, *ht))

    # hand-droplets: OFFER palm with 2 water drops above
    drops = plates(1, drop(8, 5.75, 1.25, 2.5), drop(11.75, 7, 1, 4.5))
    add('hand-droplets', 'square', OFFER, *drops,
        pivots=[(8, 8), (9.5, 5)],
        solid=(*plates(0, OFFERED), *drops),
        body=plates(0, flesh(OFFER)))

    # hand-flame: OFFER palm cradling native `flame` silhouette
    fire = small_flame(10.25, 4.25, .52)
    add('hand-flame', 'square', OFFER, *fire,
        pivots=[(8, 8), (10.5, 7.5)],
        solid=(*plates(0, OFFERED), *fire),
        body=plates(0, flesh(OFFER)))
