"""Packages, trucks, shipping signs and smart contracts (batch c)."""
from icon_bodies import carved, cross, parcel, plus, small_package, small_pin
from icon_cut import AIR, bar, box, common, cut, disc, ease, pen, plates, shell
from icon_geom import arrowhead
from icon_parts import CORNER_MARKS, bend, star
from icon_shards.shard_zq_money import FILE, OFFER, OFFERED, flesh
from icon_shards.shard_zr_shopping_parcels import laden
from icon_shards.shard_zzzc_people_homes import pencil_at


def draw(add):
    # package-parachute: airdrop canopy holding a larger parcel with clean air
    canopy = ease(common(disc(8.0, 6.25, 6.25), box(0, -1, 16, 6.25, 0)), 1.0)
    cords = [pen((2.75, 6.0), (5.0, 9.75)), pen((13.25, 6.0), (11.0, 9.75)), pen((8.0, 6.0), (8.0, 9.75))]
    crate = box(4.5, 9.5, 11.5, 14.75, 1.0)
    add('package-parachute', 'square',
        *shell(0, canopy), *cords, *shell(1, crate),
        pivots=[(8, 2.0), (8, 9.5)],
        solid=(*plates(0, canopy), *cords, *plates(1, ease(cut(crate, bar((8.0, 9.0), (8.0, 12.25), AIR)), .25))))

    # package-{pen,pin,star}: each clear of the seam, which goes right across as on every other parcel
    pencil, full, _ = pencil_at(7.5, 15, 6.5)
    parcel(add, 'package-pen', pencil, box(6.5, 7.75, 20, 20, 1.5), box(7.75, 8.0, 20, 20, 1.5), at=(10.75, 11.75), filled=full)
    parcel(add, 'package-pin', small_pin(12.25, 11.5, 2.5, 1), box(8.75, 8.25, 20, 20, 1), box(9, 8.0, 20, 20, 1.5), at=(12.25, 11))
    gold = plates(1, star(12, 12, 3.25, .5))
    parcel(add, 'package-star', gold, box(8.25, 8.25, 20, 20, 1), box(8.5, 8.0, 20, 20, 1.5), at=(12, 12))

    # hand-package / scan-package: `package` in the hand of `OFFER`, and in the corners of a viewfinder
    add('hand-package', 'square', OFFER, *small_package(9.5, 4.25), pivots=[(8, 8), (9.5, 7.5)],
        solid=(*plates(0, OFFERED), *small_package(9.5, 4.25)), body=plates(0, flesh(OFFER)))
    add('scan-package', 'square', *CORNER_MARKS, *small_package(8, 8), pivots=[(8, 8)] * 2)

    laden(add, 'truck-plus', plus(6.125, 6.25, 2.0), low=carved(plus(5.75, 5.25, 1.75), True))
    laden(add, 'truck-x', cross(6.125, 6.25, 1.75), low=carved(cross(5.75, 5.25, 1.75), True))

    # this-side-up: two parallel upward arrows above a horizontal base bar
    a_l = [pen((4.25, 10.25), (4.25, 2.75), part=1), ('L', 1, 0, arrowhead((4.25, 1.75), -90, 2.5))]
    a_r = [pen((11.75, 10.25), (11.75, 2.75), part=1), ('L', 1, 0, arrowhead((11.75, 1.75), -90, 2.5))]
    base = pen((2.25, 13.75), (13.75, 13.75), part=0)
    add('this-side-up', 'square', base, *a_l, *a_r, pivots=[(8, 13.75), (8, 6.0)])

    # smart-contract: `FILE` with small `<>` code brackets + signature bar below
    sig = pen((5.25, 11.25), (10.75, 11.25), part=1)
    left_b = bend([(6.75, 5.5), (5.0, 7.25), (6.75, 9.0)], [0, .25, 0], 1)
    right_b = bend([(9.25, 5.5), (11.0, 7.25), (9.25, 9.0)], [0, .25, 0], 1)
    FILE.holds(add, 'smart-contract', sig, left_b, right_b)
