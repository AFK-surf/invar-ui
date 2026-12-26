"""Cars, badges, engine parts and steering wheels (batch c)."""
from icon_bodies import carved, crest, cross, hours, loupe, padlock, small_cog, tick
from icon_cut import apart, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, shell, solid, trim
from icon_geom import belt, circle_arc, line, polar
from icon_parts import CORNER_MARKS, bead, bend, curve, spark, star
from icon_shards.shard_z_traffic import car_with


def _wifi_badge(x, y):
    # One clear arc + one dot (stays crisp at 12 px)
    return [curve(1, circle_arc(x, y, 3.0, 225, 315)), *plates(1, disc(x, y, .75))]


def _mini_car_front(cx, cy, part=1):
    # Compact front-facing car snapped to 0.25 ladder (used in scan-car)
    body = box(cx - 3.75, cy - 0.25, cx + 3.75, cy + 2.25, [.75, .75, .5, .5])
    roof = bend([(cx - 2.5, cy - 0.25), (cx - 1.75, cy - 2.5),
                 (cx + 1.75, cy - 2.5), (cx + 2.5, cy - 0.25)],
                [0, .75, .75, 0], part)
    return body, roof


def cars_badged(add):
    car_with(add, 'car-check', tick(11.875, 11.25, .9), 7.5, box(8.25, 7.75, 21, 21, [3, 0, 0, 0]))
    car_with(add, 'car-wifi', _wifi_badge(12.25, 13.25), 6.0, box(6.5, 7.5, 21, 21, 3.0), pivots=[(8, 8), (12.25, 13.25)])
    car_with(add, 'car-search', loupe(11.25, 11.25, 2.25, hold=(14.25, 14.25)), 6.25, box(7.5, 7.5, 21, 21, 3.25), pivots=[(8, 8), (14.25, 14.25)])
    guard = crest(11.75, 7.75, 15, 3, 5.75, .75)
    car_with(add, 'car-shield', shell(1, guard), 6.75, box(7.75, 6.75, 21, 21, 2.5), filled=plates(1, guard))
    car_with(add, 'car-settings', small_cog(11.5, 11.5), 5.75, box(6.75, 6.75, 21, 21, 4.0), pivots=[(8, 8), (11.5, 11.5)])
    car_with(add, 'car-sparkle', plates(1, spark(12, 11.5, 2.25)), 7.25, box(8.25, 8.0, 21, 21, 3.0), pivots=[(8, 8), (12, 11.5)])
    car_with(add, 'car-clock', hours(11.25, 11.5), 5.5, disc(11.25, 11.5, 5), pivots=[(8, 8), (11.25, 11.5)])
    car_with(add, 'car-star', plates(1, star(11.75, 11.5, 3.5, .5)), 7.0, box(8.0, 7.75, 21, 21, 3.0), pivots=[(8, 8), (11.75, 11.5)])

    # scan-car: viewfinder corner marks framing a compact front-facing car
    c_body, c_roof = _mini_car_front(8.0, 8.5, 1)
    add('scan-car', 'square', *CORNER_MARKS, *plates(1, c_body), c_roof, pivots=[(8, 8)] * 2,
        solid=(*CORNER_MARKS, *plates(1, c_body), c_roof))


def parts(add):
    # brake-disc: drilled rotor with rounded caliper hugging the right edge
    rotor = disc(7.25, 8.0, 6.25)
    hub = disc(7.25, 8.0, 1.5)
    hole_pts = [polar(7.25, 8.0, 3.25, a) for a in (110, 180, 250)]
    holes = [bead(*p, .75, 0) for p in hole_pts]
    cal_shape = box(11.5, 3.5, 14.75, 12.5, [1.25, 2.0, 2.0, 1.25])
    add('brake-disc', 'disc',
        *shell(0, rotor), *plates(0, hub), *holes, *plates(1, cal_shape),
        pivots=[(7.25, 8.0), (7.25, 8.0)],
        solid=(*plates(0, ease(cut(rotor, *[disc(*p, .75) for p in hole_pts], grow(cal_shape, .75)), .25)),
               *plates(1, cal_shape)))

    # timing-belt: two unequal pulleys wrapped in a tight belt
    c1, r1 = (5.0, 10.5), 4.0
    c2, r2 = (11.25, 4.75), 3.25
    strap = solid(belt((*c1, r1), (*c2, r2)))
    p1 = bead(*c1, 1.5, 1)
    p2 = bead(*c2, .75, 2)
    add('timing-belt', 'square',
        *shell(0, strap), p1, p2,
        pivots=[(8, 8), c1, c2],
        solid=(*plates(0, cut(strap, disc(*c1, 2.5), disc(*c2, 1.75))),
               *plates(1, disc(*c1, 1.5)), *plates(2, disc(*c2, .75))))

    # engine-oil: rectangular jug, handle slot, spout with cap, and oil drop
    jug = poly([(2.5, 14.5), (2.5, 7.25), (4.5, 4.75), (9.5, 4.75), (13.5, 6.25), (13.5, 14.5)],
               [1.5, 1.5, 1.25, .75, 1.5, 1.5])
    spout = pen((10.5, 5.25), (10.5, 2.0))
    cap = pen((9.0, 2.0), (12.0, 2.0))
    drop = solid(belt((8, 10.75, 1.25), (8, 8, .5)))
    add('engine-oil', 'square',
        *shell(0, jug), spout, cap, *plates(1, drop),
        pivots=[(8, 8), (8, 10)],
        solid=(*plates(0, cut(jug, grow(drop, .75))), spout, cap, *plates(1, drop)))

    # windshield & windshield-washer: same pane as `defrost` and `windshield-wiper`
    pane = ease(common(cut(disc(8, 16.25, 14), disc(8, 28, 16)),
                       poly([(3.75, -1), (12.25, -1), (15.95, 16), (.05, 16)], 0)), 1.25)
    glints = [pen((5, 9), (6.5, 6.75), part=1), pen((7.75, 9), (8.75, 7.5), part=1)]
    add('windshield', 'square', *shell(0, pane), *glints,
        pivots=[(8, 8), (6.5, 9.0)],
        solid=(*plates(0, pane), *carved(glints, True)))


def wheels(add):
    # steering-wheel-{check,x,lock}: rim + spokes + hub yielding lower-right corner
    rim = disc(8, 8, 7)
    hub = disc(8, 8, 1.75)
    def sw_with(name, mark, room, piv):
        lines = [
            circle_arc(8, 8, 6.25, 0, 360),
            line((2.1, 8), (8, 8)),
        ]
        keep = [run for w in lines for run in trim(w, grow(room, .75))]
        # Only the spoke that is whole: of the other two the mark left slivers. The hub stands before the cut.
        window = cut(disc(8, 8, 5), box(0, 7, 8, 9, 0), disc(8, 8, 1.5))
        body = ease(join(cut(rim, grow(room), window), hub), .25)
        add(name, 'disc', *rails(0, keep), *plates(0, hub), *mark,
            pivots=[(8, 8), piv],
            solid=(*plates(0, *apart(body)), *mark))

    sw_with('steering-wheel-check', tick(12.0, 12.0, .9), box(8.5, 8.5, 20, 20, 3.0), (12.0, 12.0))
    sw_with('steering-wheel-x', cross(12.25, 12.25, 1.75), box(8.25, 8.25, 20, 20, 3.0), (12.25, 12.25))
    sw_with('steering-wheel-lock', padlock(12.75, 11.25), box(9.0, 6.75, 20, 20, 2.75), (12.75, 11.25))


def draw(add):
    cars_badged(add)
    parts(add)
    wheels(add)
