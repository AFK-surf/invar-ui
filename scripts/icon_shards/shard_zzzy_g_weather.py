"""Weather, temperature, water, umbrella and brightness icons."""
from math import sqrt

from icon_bodies import carved, cross
from icon_cut import apart, box, common, cut, disc, ease, oval, pen, plates, poly, rail, rails, shell, trim
from icon_geom import arrowhead, belt, circle_arc, fillet_chain, line, polar
from icon_parts import curve, drop, mercury, ring_, tube, wall
from icon_shards.shard_zf_sky_garden import LOW


def _wide_umbrella():
    """`umbrella` under a sky: nearly as wide as that, its cloth a flatter bow. Its nib is left out, for the rain is there."""
    top, r, hem, half = 4.75, 6.5, 11, 3.5
    dip = hem+sqrt(r*r-half*half)
    shade = ease(cut(common(disc(8, top+r, r), box(0, 0, 16, hem, 0)), disc(8-half, dip, r), disc(8+half, dip, r)), .75)
    return shade, ('U', 0, 0, fillet_chain([(8, hem-1), (8, 14.5), (11.25, 14.5), (11.25, 13)], [0, 1.5, 1.5, 0]))


def draw(add):
    # Three drops, the outer two lower, as the cloth falls away under them.
    shade, stick = _wide_umbrella()
    falls = (3.75, 2.25), (8, 1.25), (12.25, 2.25)
    rain = [pen((x+.35, y), (x-.35, y+1.75), part=i) for i, (x, y) in enumerate(falls, 1)]
    add('umbrella-rain', 'square', *shell(0, shade), stick, *rain, pivots=[(8, 14), *falls], solid=(*plates(0, shade), stick, *rain))

    # One large drop under the low cloud.
    dr = drop(8, 12.75, 2, 9.5, .5)
    add('cloud-drop', 'square', *shell(0, LOW), *plates(1, dr), pivots=[(8, 5), (8, 12)],
        solid=(*plates(0, LOW), *plates(1, dr)))

    # The glass is a line, as in `thermometer`, so the white in its bulb is round. What stands beside it fills the height of the tube.
    glass, bulb = tube(4.75), plates(1, disc(4.75, 11.25, 1.25))
    filled = (*plates(0, cut(glass, mercury(4.75))), *plates(1))
    for name, *mark in (('up', pen((11.75, 9), (11.75, 2.65)), pen(*arrowhead((11.75, 1.75), -90, 2.5))),
                        ('down', pen((11.75, 1.75), (11.75, 8.1)), pen(*arrowhead((11.75, 9), 90, 2.5))),
                        ('celsius', curve(0, circle_arc(12, 4.5, 2.75, -45, -315))),
                        ('fahrenheit', ('S', 0, 0, [(14, 1.75), (10, 1.75), (10, 7.25)]), pen((10, 4.75), (13, 4.75)))):
        add('thermometer-'+name, 'square', wall(0, glass), *bulb, *mark, pivots=[(8, 8), (4.75, 11.25)], solid=(*filled, *mark), turned=[(4.75, 5)])

    # Sun off: `sun` with the lower-right ray replaced by `cross` (matches `zap-off`/`snowflake-off`).
    sun_off_rays = [pen(polar(7, 7, 5.25, a), polar(7, 7, 6.0, a)) for a in (0, 90, 135, 180, 225, 270, 315)]
    add('sun-off', 'disc', ring_(7, 7, 3.25), *sun_off_rays, *cross(12.5, 12.5), pivots=[(7, 7), (12.5, 12.5)])

    # A strike would run along the mouth of the moon, so the cross stands in it, where `moon-stars` has its star.
    moon_o = 'M', 0, 0, [(8.5, 7.5), (6.75, 6.75), (0.2617993877991494, 4.1887902047863905),
                         (13.273, 2.727), (6.75, 6.75), (3.4033920413889427, -2.0943951023931953)]
    add('moon-off', 'disc', moon_o, *cross(12.25, 3.75), pivots=[(8, 8), (12.25, 3.75)])

    # A drop over the ring it makes, seen from the side: the far edge of the ring is open where the drop comes down.
    ring = rail(oval(8, 10.5, 6.25, 9, 3)[0], True)
    add('water-ripple', 'square', *plates(1, drop(8, 5.25, 2.25, 1, .5)), *rails(0, trim(ring, box(4.5, 0, 11.5, 10, 0))),
        curve(0, circle_arc(8, 6.25, 5, 62, 118)), pivots=[(8, 11), (8, 1.5)])

    # One glass, with a drop in it or a cross in its place: a strike would leave loose strokes of its walls.
    sides = 'A', 0, 7, [(2.75, 1.75), (3.75, 14.75), (12.25, 14.75), (13.25, 1.75)]
    full = poly([(2.5, 1.25), (13.5, 1.25), (12.25, 14.75), (3.75, 14.75)], [.25, .25, 1.75, 1.75])
    ddrop, no = drop(8, 9.25, 2, 5.5, .5), cross(8, 7)
    add('drinking-water', 'upright', sides, *plates(1, ddrop), pivots=[(8, 8), (8, 8)], solid=plates(0, *apart(ease(cut(full, ddrop), .25))))
    add('drinking-water-off', 'upright', sides, *no, pivots=[(8, 8), (8, 7)], solid=(*plates(0, full), *carved(no, True)))

    # The two letters as large as the square allows, and of the sun only three rays.
    add('uv-index', 'square', curve(0, line((1.75, 7.5), (1.75, 12)), circle_arc(4, 12, 2.25, 180, 0), line((6.25, 12), (6.25, 7.5))),
        ('S', 0, 0, [(8.75, 7.5), (11.5, 14.25), (14.25, 7.5)]), *[pen(polar(8, 10, 7, a), polar(8, 10, 8.25, a), part=1) for a in (-130, -90, -50)],
        pivots=[(8, 11), (8, 10)])

    # Brightness high (8 rays matching brightness-low, stature <= 14.75).
    add('brightness-high', 'disc', ring_(8, 8, 3),
        *[pen(polar(8, 8, 4.75, a), polar(8, 8, 6.5, a), part=1) for a in range(0, 360, 45)],
        pivots=[(8, 8), (8, 8)])
    # The letter of `zap-auto` in its place, and the sun without the three rays that would run into it.
    letter = ('U', 1, 0, belt((9, 14.25, 0), (11.625, 10, 1.25), (14.25, 14.25, 0), closed=False)), pen((9.5, 12.75), (13.75, 12.75), part=1)
    add('brightness-auto', 'square', ring_(6.5, 6.5, 3.25), *[pen(polar(6.5, 6.5, 5, a), polar(6.5, 6.5, 5.5, a)) for a in range(135, 316, 45)],
        *letter, pivots=[(6.5, 6.5), (11.75, 11.5)])
