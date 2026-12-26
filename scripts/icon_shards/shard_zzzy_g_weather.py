"""Weather, temperature, water, umbrella and brightness icons."""
from math import sqrt

from icon_bodies import carved, cross, lightning, plus
from icon_cut import SLASH, apart, bar, box, common, cut, disc, ease, join, pen, plates, poly, shell, turn
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, curve, drop, mercury, ring_, tube
from icon_shards.shard_zf_sky_garden import LOW, flake
from icon_shards.shard_zzzc_people_homes import HOME


def _mini_umbrella(cx=8, top=7.25, r=5, part=0, tilt=0):
    """Scaled-down copy of `umbrella` leaving room above for a weather mark."""
    cy = top + r
    dip = cy + sqrt(r * r - (r * 0.5) ** 2)
    shade = ease(cut(common(disc(cx, cy, r), box(0, 0, 16, cy, 0)),
                     disc(cx - r * 0.5, dip, r), disc(cx + r * 0.5, dip, r)), .5)
    handle_pts = fillet_chain([(cx, cy - .5), (cx, 14.25), (cx + 2.25, 14.25), (cx + 2.25, 13)], [0, 1, 1, 0])
    nib = bar((cx, top - 1.25), (cx, top + .5))
    if tilt:
        shade = turn(shade, tilt, (cx, 11))
        nib = turn(nib, tilt, (cx, 11))
        handle_pts = spin(handle_pts, tilt, (cx, 11))
    stick = ('U', part, 0, handle_pts)
    return shade, nib, stick


def _mini_deg_c(x, y, part=1):
    """Small °C mark: solid degree dot + C arc."""
    return [bead(x - 2.5, y - 2, .75, part), curve(part, circle_arc(x + 1.25, y + .25, 1.75, -45, -315))]


def _mini_deg_f(x, y, part=1):
    """Small °F mark: solid degree dot + F."""
    return [bead(x - 2.5, y - 2, .75, part),
            ('S', part, 0, [(x + 2.5, y - 1.75), (x + .25, y - 1.75), (x + .25, y + 2)]),
            pen((x + .25, y + .25), (x + 2, y + .25), part=part)]


def draw(add):
    # Umbrella weather family (umbrella part 0 stays still while rain/zap act).
    for name, marks, pivs in (
        ('umbrella-rain',
         [pen((5, 1.25), (4.25, 3.25), part=1), pen((8.25, 1.25), (7.5, 3.25), part=2), pen((11.5, 1.25), (10.75, 3.25), part=3)],
         [(8, 14), (5, 1.25), (8.25, 1.25), (11.5, 1.25)]),
        ('umbrella-snow',
         [r for i, x in enumerate((4.75, 8, 11.25), 1) for r in plates(i, disc(x, 2.25, 1))],
         [(8, 14), (4.75, .25), (8, .25), (11.25, .25)]),
        ('umbrella-zap',
         lightning(8, 2.75, .5, part=1),
         [(8, 14), (8, 2.75)]),
    ):
        shade, nib, stick = _mini_umbrella()
        add(name, 'square', *shell(0, shade), *plates(0, nib), stick, *marks,
            pivots=pivs,
            solid=(*plates(0, ease(join(shade, nib))), stick, *marks))

    # Cloud variants sharing `LOW` cloud body.
    over = shell(0, LOW)
    add('cloud-celsius', 'square', *over, *_mini_deg_c(8, 12.25), pivots=[(8, 5), (8, 12.25)])
    add('cloud-snowflake', 'square', *over, *flake(8, 12.25, part=1, r=2.25), pivots=[(8, 5), (8, 12.25)])
    dr = drop(8, 12.75, 2, 9.5, .5)
    add('cloud-drop', 'square', *over, *plates(1, dr), pivots=[(8, 5), (8, 12)],
        solid=(*plates(0, LOW), *plates(1, dr)))

    # Home temperature variants sharing `HOME`.
    HOME.holds(add, 'home-celsius', *_mini_deg_c(8, 9.25), turn=(8, 9.25))
    HOME.holds(add, 'home-fahrenheit', *_mini_deg_f(8, 9.25), turn=(8, 9.25))

    # Thermometer variants sharing `tube(4.75)` / `mercury(4.75)`.
    glass, bulb = tube(4.75), plates(1, disc(4.75, 11.25, 1.25))
    filled = (*plates(0, cut(glass, mercury(4.75))), *plates(1))

    def _therm(name, mark):
        add(f'thermometer-{name}', 'square', *shell(0, glass), *bulb, *mark,
            pivots=[(8, 8), (4.75, 11.25)], solid=(*filled, *mark), turned=[(4.75, 5)])

    _therm('celsius', _mini_deg_c(11.75, 5.5, part=0))
    _therm('fahrenheit', _mini_deg_f(11.75, 5.5, part=0))
    _therm('down', [pen((11.75, 2.25), (11.75, 7.5), part=0), pen(*arrowhead((11.75, 8.25), 90, 2.25), part=0)])
    _therm('up', [pen((11.75, 8.25), (11.75, 3), part=0), pen(*arrowhead((11.75, 2.25), -90, 2.25), part=0)])
    _therm('minus', [pen((9.75, 5.5), (13.75, 5.5), part=0)])
    _therm('plus', plus(11.75, 5.5, 2, part=0))
    _therm('droplet', plates(0, drop(11.75, 6.25, 1.75, 2.75, .5)))

    # Celsius / Fahrenheit swap.
    c_arc = curve(0, circle_arc(4.5, 8, 1.75, -45, -315))
    f_all = ('S', 0, 0, [(13, 6.25), (10.25, 6.25), (10.25, 9.75)])
    f_bar = pen((10.25, 8), (12.25, 8))
    sw_t = ('S', 1, 0, [(5, 3.25), (11, 3.25), (9.25, 1.5)])
    sw_b = ('S', 1, 0, [(11, 12.75), (5, 12.75), (6.75, 14.5)])
    add('celsius-fahrenheit', 'square', c_arc, f_all, f_bar, sw_t, sw_b,
        pivots=[(8, 8), (8, 8)])

    # Kelvin: degree ring + K.
    k_ring = curve(0, circle_arc(3.5, 4, 1.75, 0, 360))
    k_stem = pen((8, 2.25), (8, 13.75))
    k_arm = ('S', 0, 0, [(13.75, 2.25), (8.25, 8), (13.75, 13.75)])
    add('kelvin', 'square', k_ring, k_stem, k_arm, pivots=[(8, 8)])

    # Fog: four staggered horizontal lines.
    add('fog', 'square',
        pen((1.75, 3.25), (9.5, 3.25), part=1),
        pen((5.5, 6.5), (14.25, 6.5), part=2),
        pen((1.75, 9.75), (11.5, 9.75), part=1),
        pen((6.25, 13), (13.25, 13), part=2),
        pivots=[(8, 8), (8, 8), (8, 8)])

    # Sun off: `sun` with the lower-right ray replaced by `cross` (matches `zap-off`/`snowflake-off`).
    sf_rays = [pen(polar(8, 8, 6.0, a), polar(8, 8, 6.5, a)) for a in range(0, 360, 45)]
    sun_off_rays = [pen(polar(7, 7, 5.25, a), polar(7, 7, 6.0, a)) for a in (0, 90, 135, 180, 225, 270, 315)]
    add('sun-off', 'disc', ring_(7, 7, 3.25), *sun_off_rays, *cross(12.5, 12.5), pivots=[(7, 7), (12.5, 12.5)])

    # Icicles: eaves bar with three hanging icicles.
    eave = pen((1.75, 2.5), (14.25, 2.5))
    ic1 = poly([(2.75, 3.25), (5.5, 3.25), (4.125, 12.25)], [.25, .25, .5])
    ic2 = poly([(6.75, 3.25), (9.25, 3.25), (8, 14.25)], [.25, .25, .5])
    ic3 = poly([(10.5, 3.25), (13.25, 3.25), (11.875, 10)], [.25, .25, .5])
    add('icicles', 'square', eave, *plates(0, ic1, ic2, ic3), pivots=[(8, 2.5)])

    # Moon off.
    moon_o = 'M', 0, 0, [(8.5, 7.5), (6.75, 6.75), (0.2617993877991494, 4.1887902047863905),
                         (13.273, 2.727), (6.75, 6.75), (3.4033920413889427, -2.0943951023931953)]
    add('moon-off', 'disc', moon_o, SLASH, pivots=[(8, 8)])

    # Sun zap: sun with lightning bolt lower right.
    zbolt = lightning(12, 11, .75, part=1)
    add('sun-zap', 'square', ring_(7, 7, 4),
        *[pen(polar(7, 7, 5.75, a), polar(7, 7, 6.5, a)) for a in (-135, -90, -45, 180)],
        *zbolt, pivots=[(7, 7), (12, 11)])

    # Rain: four angled rain streaks (no cloud).
    add('rain', 'square',
        *[pen((x + .75, y), (x - .75, y + 4.5), part=i)
          for i, (x, y) in enumerate(((3.25, 2.5), (7.25, 1.75), (11.25, 3.25), (6.5, 9.5)), 1)],
        pivots=[(8, 8), (3.25, 2.5), (7.25, 1.75), (11.25, 3.25), (6.5, 9.5)])

    # Water ripple: falling drop above two circular ripple arcs.
    rdrop = drop(8, 4.75, 1.5, 1.25, .5)
    add('water-ripple', 'square', *shell(1, rdrop),
        curve(0, circle_arc(8, 6, 5.25, 45, 135)),
        curve(0, circle_arc(8, 5, 9, 45, 135)),
        pivots=[(8, 11), (8, 1.5)],
        solid=(*plates(1, rdrop),
               curve(0, circle_arc(8, 6, 5.25, 45, 135)),
               curve(0, circle_arc(8, 5, 9, 45, 135))))

    # Drinking water & drinking water off.
    glass_d = [(2.5, 1.25), (13.5, 1.25), (12.25, 14.75), (3.75, 14.75)]
    ddrop = drop(8, 9.25, 2, 5.5, .5)
    add('drinking-water', 'upright',
        ('A', 0, 7, [(2.75, 1.75), (3.75, 14.75), (12.25, 14.75), (13.25, 1.75)]),
        *plates(1, ddrop),
        pivots=[(8, 8), (8, 8)],
        solid=plates(0, *apart(ease(cut(poly(glass_d, [.25, .25, 1.75, 1.75]), ddrop), .25))))
    # The rim lies a little lower than in the whole glass: at its height the corner stood out over the end of the strike.
    low = poly([(2.75, 2.25), (13.25, 2.25), (12.25, 14.75), (3.75, 14.75)], [.25, .25, 1.75, 1.75])
    add('drinking-water-off', 'upright',
        ('A', 0, 7, [(3.5, 7.0), (4.25, 14), (11.75, 14), (12.75, 3)]),
        SLASH, pivots=[(8, 8)], solid=(*plates(0, low), SLASH))

    # UV index: half-sun above smooth rounded U and V.
    uv_sun = curve(0, circle_arc(8, 6.5, 3.25, 180, 360))
    uv_rays = [pen(polar(8, 6.5, 4.75, a), polar(8, 6.5, 5.5, a)) for a in (-135, -90, -45)]
    u_arc = curve(0, line((2.75, 9.5), (2.75, 12.25)), circle_arc(4.5, 12.25, 1.75, 180, 0), line((6.25, 12.25), (6.25, 9.5)))
    v_let = ('S', 0, 0, [(9.25, 9.5), (11.25, 14), (13.25, 9.5)])
    add('uv-index', 'square', uv_sun, *uv_rays, u_arc, v_let, pivots=[(8, 6.5)])

    # Brightness high and auto (8 rays matching brightness-low, stature <= 14.75).
    add('brightness-high', 'disc', ring_(8, 8, 3),
        *[pen(polar(8, 8, 4.75, a), polar(8, 8, 6.5, a), part=1) for a in range(0, 360, 45)],
        pivots=[(8, 8), (8, 8)])
    ba_a = [('S', 1, 0, [(6.75, 9.25), (8, 6.25), (9.25, 9.25)]), ('S', 1, 0, [(7.25, 8), (8.75, 8)])]
    glints = [bead(*polar(8, 8, 6.25, a), .75) for a in range(0, 360, 45)]
    add('brightness-auto', 'disc', ring_(8, 8, 4.75), *glints, *carved(ba_a, True), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, disc(8, 8, 4.75)), *glints, *carved(ba_a, True)))
