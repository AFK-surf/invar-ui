"""Places and the ways to them."""
from icon_cut import bar, box, disc, ease, mirror, poly, round_, turn

from .kit import HAIR, Layer, Rim, bent, cast, common, crown, join, knob, lit, plate, sized, swell, thing


def draw(add):
    pin = round_((8, 5.35, 4.35), (8, 12.25, .65))
    folds = [(1, 10.1), (5.6, 9.1), (10.4, 10.1), (15, 9.1)]
    chart = poly([*folds, (15, 14), (10.4, 15), (5.6, 14), (1, 15)], [.6, 0, 0, .6, .6, 0, 0, .6])
    panes = [common(chart, box(x0, 0, x1, 16, 0)) for x0, x1 in ((0, 5.6), (5.6, 10.4), (10.4, 16))]
    river = common(chart, poly([(10.9, 8), (13.2, 8), (16, 12.4), (16, 15.4)], 0))
    road = common(chart, poly([(0, 11.9), (5.6, 11.2), (10.4, 13.1), (16, 12.2), (16, 13.1), (10.4, 14), (5.6, 12.1), (0, 12.8)], 0))
    add("map-pin", *[Layer(p, c) for p, c in zip(panes, ("map_lit", "map", "map_lit"))], Layer(river, "river"), Layer(road, "road"),
        *[Layer(common(chart, box(x, 0, x+HAIR, 16, 0)), "gleam", 1) for x in (5.6, 10.4)], Rim(chart, "green"),
        *cast(pin, chart, "green"), *plate(pin, "red"), crown(pin), *knob(8, 5.35, 1.95, pin, "red"))

    walls = poly([(8, 2.6), (13.1, 7.6), (13.1, 14.8), (2.9, 14.8), (2.9, 7.6)], [0, 0, 1.8, 1.8, 0])
    roof, door = bent([(2.1, 8.1), (8, 2.35), (13.9, 8.1)], 2.2), box(6, 9.4, 10, 14.8, [2, 2, 0, 0])
    add("home", *plate(walls, "paper"), *cast(roof, walls), *plate(roof, "red"), lit(roof), *plate(door, "blue"))

    tall, low = box(1.5, 1, 9.8, 15, [2, 2, 0, 2]), box(8.4, 6.2, 14.6, 15, [1.7, 1.7, 2, 0])
    panes = [box(x, y, x+1.9, y+2.2, .5) for y in (3.2, 6.9, 10.6) for x in (3.2, 6.2)]
    add("building", *thing(low, "sky"), Layer(box(11.1, 9, 13, 11.2, .5), "sky_glass"), *cast(tall, low, "sky"), *thing(tall, "blue"),
        *[Layer(p, "yellow_lit" if i == 3 else "sky_glass") for i, p in enumerate(panes)])

    sea = disc(8, 8, 7)
    lands = [poly([(-1, -1), (8.5, -1), (8.5, 3.3), (5.7, 4.9), (6.2, 9.4), (4.4, 9.4), (2.2, 7), (-1, 7)], [0, 0, 1.7, .9, 1, 1, 1, 0]),
             poly([(5.3, 9), (9.6, 9.9), (8.9, 12.4), (8, 17), (6.3, 17), (5.5, 12.4)], [1.3, 1.3, 1, 0, 0, 1]),
             poly([(13.2, -1), (9.3, 5.1), (11, 7.9), (15, 11), (18, 11), (18, -1)], [0, 1.7, 1.7, 0, 0, 0])]
    lands = [common(sea, s) for s in lands]
    add("globe", Layer(sea, "blue"), *[l for s in lands for l in (*cast(s, sea, "blue"), Layer(s, "green"), lit(s))], *swell(sea, "blue"), Rim(sea, "blue"), crown(sea))

    ring_, face = disc(8, 8, 7), disc(8, 8, 5.3)
    west, east = (turn(poly([(6.15, 8), (8, y), (9.85, 8)], [0, .4, 0]), 38) for y in (2.6, 13.4))
    add("compass", *thing(ring_, "steel"), *cast(face, ring_), *plate(face, "paper"), *cast(join(west, east), face), *plate(west, "red"), *plate(east, "blue"), *plate(disc(8, 8, .95), "chrome"))

    cab, pane = poly([(4, 2), (12, 2), (14, 8.4), (2, 8.4)], [1.9, 1.9, 0, 0]), poly([(4.9, 3.4), (11.1, 3.4), (12.3, 7.4), (3.7, 7.4)], [.8, .8, .5, .5])
    hull, wheels = box(1, 6.7, 15, 13, [2.4, 2.4, 1.9, 1.9]), [box(x, 10.8, x+3, 14.7, 1) for x in (1.8, 11.2)]
    add("car", *[l for w in wheels for l in plate(w, "graphite")], *thing(cab, "red"), *plate(pane, "sky_glass"), lit(pane), *plate(hull, "red"), lit(hull),
        *[l for x in (3.9, 12.1) for l in (*cast(disc(x, 9.8, 1.25), hull, "red"), *plate(disc(x, 9.8, 1.25), "yellow_lit"))], Layer(bar((6.2, 9.8), (9.8, 9.8), 1.2), "slot"))

    at = lambda s: sized(turn(s, 45, (8, 8)), 1, (7.62, 8.38), (8, 8))
    hull = common(ease(common(disc(3.2, 6, 8.6), disc(12.8, 6, 8.6)), 1.2), box(0, -4, 16, 11.4, 0))
    nose = common(hull, box(0, -4, 16, 2.2, 0))
    fins = [poly([(5.2, 6.4), (5.2, 11.2), (1.7, 13.2), (1.7, 9.8)], [0, 0, .9, 1.6])]
    fins.append(mirror(fins[0], 8))
    flame = poly([(5.7, 10.6), (10.3, 10.6), (8, 17)], [0, 0, 1])
    port = at(disc(8, 5.9, 1))[0][0][1]
    add("rocket", *plate(at(flame), "amber"), *[l for f in fins for l in (*plate(at(f), "red"), lit(at(f)))], *thing(at(hull), "silver"), *plate(at(nose), "red"),
        *cast(disc(*port, 1.9), at(hull)), *plate(disc(*port, 1.9), "steel"), *plate(disc(*port, 1.25), "blue"))
