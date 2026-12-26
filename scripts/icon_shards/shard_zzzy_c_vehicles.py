"""Two-wheelers, work vehicles, vans, boats and planes (batch c)."""

from icon_bodies import TYRE, crest, cross, loupe, padlock, plus, tick
from icon_cut import SLASH, apart, box, cut, disc, ease, grow, join, mirror, plates, poly, rails, round_, shell
from icon_geom import polar
from icon_parts import bend, moored, ring_, spokes, star, steady
from icon_shards.shard_z_traffic import SPOTS, TYRES, WHEELS


def _plane_shape():
    # Clean upright top-down jet silhouette within 12.5..14.75 stature
    wing = round_((8.25, 5.75, .5), (14.0, 9.75, 1.0), (8.25, 8.25, .5))
    return ease(join(round_((8, 2.0, 1.0), (8, 12.5, .75)), wing, mirror(wing),
                     round_((5.5, 13.75, .75), (8, 12.25, .5), (10.5, 13.75, .75))), .75)


def _plane_mini(nose=1.25):
    # Slightly smaller plane shifted upper-left so a lower-right badge has clean white
    wing = round_((7.0, 4.75, .5), (11.75, 8.25, .75), (7.0, 6.75, .5))
    return ease(join(round_((6.75, nose, 1.0), (6.75, 11.0, .75)), wing, mirror(wing, 6.75),
                     round_((4.5, 12.0, .5), (6.75, 10.5, .5), (9.0, 12.0, .5))), .5)


def vehicles(add):

    # van: tall boxy van side profile (truck solid style)
    van_body = poly([(1.0, 12.5), (1.0, 3.25), (10.25, 3.25), (12.5, 7.0), (15.0, 7.75), (15.0, 12.5)],
                    [1.25, 2.0, 1.5, .75, 1.5, 1.0])
    van_win = box(7.0, 5.0, 10.25, 7.5, [.5, 1.0, .5, .5])
    van_solid = apart(ease(cut(van_body, box(0, 9.5, 16, 16, 0), *[grow(t) for t in TYRES], van_win), .5))
    add('van', 'square',
        *rails(0, moored(van_body, *TYRES)), *[ring_(*p, TYRE) for p in SPOTS], *steady(0, van_win),
        *spokes(*WHEELS), hidden=(1, 2),
        pivots=[(8, 8), *SPOTS],
        solid=(*plates(0, *van_solid, *TYRES), *spokes(*WHEELS, full=True)))

    # dirt-bike: off-road motorcycle with high raised front/rear fenders
    d_axles = [(3.75, 11.5, 2.75), (12.25, 11.5, 2.75)]
    d_fork = bend([(8.0, 3.25), (10.25, 3.25), (12.25, 9.25)], [0, .75, 0])
    d_fender_f = bend([(11.25, 6.25), (14.5, 6.75)], [0, 0])
    d_seat = bend([(1.75, 6.25), (4.75, 6.25), (6.75, 7.75), (11.5, 7.25)], [0, .75, .25, 0])
    d_arm = ('S', 0, 0, [(6.75, 7.75), polar(3.75, 11.5, 2.25, -52)])
    add('dirt-bike', 'tray', d_fork, d_fender_f, d_seat, d_arm, *[ring_(*a) for a in d_axles],
        *spokes(*d_axles), hidden=(1, 2), pivots=[(8, 8), *[a[:2] for a in d_axles]],
        solid=(d_fork, d_fender_f, d_seat, d_arm, *plates(0, *[disc(*a) for a in d_axles]), *spokes(*d_axles, full=True)))


def planes(add):
    # plane-up: straight-up top-down airplane (airplane mode)
    jet = _plane_shape()
    add('plane-up', 'square', *plates(0, jet), pivots=[(8, 8)], solid=plates(0, jet))

    mini = _plane_mini()

    def plane_with(name, mark, room, piv, body=mini, filled=None):
        cut_body = ease(cut(body, room), .25)
        add(name, 'square', *plates(0, cut_body), *mark,
            pivots=[(6.75, 6.75), piv],
            solid=(*plates(0, cut_body), *(filled or mark)))

    plane_with('plane-plus', plus(12.0, 12.0), box(8.5, 8.5, 20, 20, 2.5), (12.0, 12.0))
    plane_with('plane-check', tick(12.25, 12.25, .9), box(8.5, 8.5, 20, 20, 2.5), (12.25, 12.25))
    plane_with('plane-x', cross(12.0, 12.0), box(8.5, 8.5, 20, 20, 2.5), (12.0, 12.0))
    plane_with('plane-lock', padlock(12.25, 11.0), box(8.25, 6.75, 20, 20, 3.0), (12.25, 11.0))
    add('plane-off', 'square', *plates(0, jet), SLASH, pivots=[(8, 8)], solid=(*plates(0, jet), SLASH))
    plane_with('plane-search', loupe(12.0, 11.25, 2.0, hold=(14.25, 14.0)), box(8.25, 7.0, 20, 20, 3.0), (14.25, 14.0))
    guard = crest(12, 7.5, 14.75, 3, 5.75, .75)
    plane_with('plane-shield', shell(1, guard), box(8.0, 6.5, 20, 20, 3.0), (12.0, 11.25), filled=plates(1, guard))
    plane_with('plane-star', plates(1, star(12, 12, 3, .5)), box(8.5, 8.5, 20, 20, 2.5), (12, 12))


def draw(add):
    vehicles(add)
    planes(add)
