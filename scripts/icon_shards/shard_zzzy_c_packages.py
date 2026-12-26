"""Parcels, the trucks that bring them and the sign on their boxes."""
from icon_bodies import LID, PARCEL, carved, cross, parcel, plus, small_pin
from icon_cut import AIR, bar, box, common, cut, ease, grow, pen, plates, rails, shell
from icon_geom import arrowhead
from icon_parts import bend, star, yielding
from icon_shards.shard_zq_money import OFFER, OFFERED, flesh
from icon_shards.shard_zr_shopping_parcels import laden
from icon_shards.shard_zzzc_people_homes import pencil_at


def draw(add):
    # The pencil of `file-pen` reaches up to the seam, so that turns up into the tape before it, as in `package-clock`.
    pencil, full, way = pencil_at()
    front = ease(cut(box(1, 6, 15, 14.5, [.5, .5, 2, 2]), grow(way)), .25)
    add('package-pen', 'square', *rails(0, yielding(PARCEL, common(way, box(0, 7.25, 30, 40, 0)))),
        bend([(1.75, 6.25), (8, 6.25), (8, 1.75)], [0, 2, 0]), *pencil, pivots=[(8, 8), (10.75, 11.25)], solid=(*plates(0, *LID, front), *full))
    parcel(add, 'package-pin', small_pin(12.25, 11.5, 2.5, 1), box(8.75, 8.25, 20, 20, 1), box(9, 8.0, 20, 20, 1.5), at=(12.25, 11))
    parcel(add, 'package-star', plates(1, star(12, 12, 3.25, .5)), box(8.25, 8.25, 20, 20, 1), box(8.5, 8.0, 20, 20, 1.5), at=(12, 12))

    # A parcel seen from above, open as the hand is, with the tape coming in over its edge.
    crate, tape = box(5.75, .75, 13.25, 7.25, 1.5), pen((9.5, 1.5), (9.5, 3.5), part=1)
    add('hand-package', 'square', OFFER, *shell(1, crate), tape, pivots=[(8, 8), (9.5, 7.5)],
        solid=(*plates(0, OFFERED), *plates(1, ease(cut(crate, bar((9.5, -1), (9.5, 3.5), AIR)), .25))), body=plates(0, flesh(OFFER)))

    laden(add, 'truck-plus', plus(6.125, 6.25, 2.0), low=carved(plus(5.75, 5.25, 1.75), True))
    laden(add, 'truck-x', cross(6.125, 6.25, 1.75), low=carved(cross(5.75, 5.25, 1.75), True))

    # Two arrows over the ground they stand on, a unit and a half between their heads.
    arrows = [line for x in (4.25, 11.75) for line in (pen((x, 10.25), (x, 2.5), part=1), ('L', 1, 0, arrowhead((x, 1.75), -90, 2.25)))]
    add('this-side-up', 'square', pen((1.75, 14.25), (14.25, 14.25)), *arrows, pivots=[(8, 14.25), (8, 6)])
