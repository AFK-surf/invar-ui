"""A van, and the plane with its marks."""
from icon_bodies import cross, plus, tick
from icon_cut import cut, ease, join, mirror, plates, poly, round_
from icon_parts import bend
from icon_shards.shard_z_traffic import side_view


def jet(x, soft, wing, fuselage, fin):
    """`plane`, upright: its fuselage from the nose to the end, one wing and one fin, each a run of circles, mirrored about `x`, `soft` where they meet."""
    return ease(join(round_(*fuselage), round_(*wing), mirror(round_(*wing), x), round_(*fin)), soft)


def draw(add):
    # One slope from roof to nose: with a bonnet it is a car, and with a lower slope the ambulance. The window is the cab's alone.
    van = poly([(1, 12.5), (1, 2), (11.25, 2), (15, 7.5), (15, 12.5)], [1, 2.25, 2.25, 1.5, 1])
    pane = poly([(7.75, 4), (10.75, 4), (12.75, 6.75), (7.75, 6.75)], .5)
    side_view(add, 'van', van, bend([(8, 3), (8, 7.25), (14, 7.25)], [0, .25, 0]), plate=cut(van, pane))

    whole = jet(8, .75, [(8.25, 5.5, .5), (14, 9.75, 1), (8.25, 8.25, .5)], [(8, 1.75, 1.25), (8, 13, 1)],
                [(5.25, 14, .75), (8, 12.5, .5), (10.75, 14, .75)])
    add('plane-up', 'square', *plates(0, whole), pivots=[(8, 8)], solid=plates(0, whole))

    # The plane is whole and so small that a mark has room between wing and tail. A strike would lie along its wing, so off is a cross.
    small = jet(6.25, .5, [(6.5, 5, .5), (11, 8.25, .75), (6.5, 7.25, .5)], [(6.25, 2, 1.25), (6.25, 11, .75)],
                [(4.25, 12, .5), (6.25, 10.75, .5), (8.25, 12, .5)])
    for name, mark, at in (('plus', plus(12.25, 12.25), (12.25, 12.25)), ('check', tick(12.5, 12.5, .9), (12.5, 12.5)),
                           ('off', cross(12.5, 12.25), (12.5, 12.25))):
        add('plane-'+name, 'square', *plates(0, small), *mark, pivots=[(6.75, 6.75), at], solid=(*plates(0, small), *mark))
