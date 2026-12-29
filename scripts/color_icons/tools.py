"""Tools."""
from math import cos, radians, sin

from icon_cut import arc, bar, box, disc, grow, poly, ribbon, turn
from icon_geom import chain, circle_arc, line

from .kit import Layer, Rim, cast, common, crown, cut, fine, groove, inked_line, lit, master, plate, seam, sized, swell, thing, track


def draw(add):
    glass, rim = disc(6.75, 6.75, 4.6), cut(disc(6.75, 6.75, 5.75), disc(6.75, 6.75, 4.6))
    hold, neck = bar((10.6, 10.6), (14.7, 14.7), 2), bar((10.1, 10.1), (12, 12), 1.35, False)
    shine = cut(common(glass, disc(6.75, 6.75, 4.0)), disc(8.1, 8.6, 4.7))
    add("search", *plate(neck, "chrome"), *plate(hold, "iron"), *fine(Layer(bar((11.55, 11.05), (13.95, 13.45), .25), "gleam")),
        Layer(glass, "glass"), Layer(shine, "glint"), *fine(Layer(arc(6.75, 6.75, 3.75, 20, 70, .35), "glint")),
        Layer(rim, "steel"), Rim(rim), crown(disc(6.75, 6.75, 5.75)))

    wheel = master("settings")
    hub = cut(wheel, disc(8, 8, 2.25))
    bearing = cut(disc(8, 8, 3.7), disc(8, 8, 2.25))
    add("settings", *plate(hub, "steel"), crown(wheel), *groove(8, 8, 4.75),
        *cast(disc(8, 8, 3.7), hub), *plate(bearing, "chrome"), *fine(Layer(track(8, 8, 2.9), "seam")),
        *fine(*[Layer(disc(8+4.2*cos(radians(a)), 8+4.2*sin(radians(a)), .21), "seam") for a in range(0, 360, 60)]))

    whole = cut(inked_line("wrench"), disc(3.25, 12.75, 1))
    add("wrench", *thing(whole, "steel"))

    at = lambda s: sized(turn(s, 45, (8, 8)), .86, (8.5, 6.6), (8, 8))
    grip = at(box(6.45, 3, 9.55, 17, 1.5))
    head = at(poly([(1.9, .2), (4.9, .2), (5.8, .8), (10.2, .6), (15, 4.5), (13.6, 6.2), (10.2, 4.7), (5.8, 4.7), (4.9, 5.3), (1.9, 5.3)], [.9, .4, .4, 2, .8, .6, 2, .4, .4, .9]))
    add("hammer", *plate(grip, "red"), *cast(head, grip, "red"), *thing(head, "steel"))

    glass, rim = master("flask"), box(4.2, 1, 11.8, 3.1, 1)
    wet = common(grow(glass, -1), poly([(0, 8.4), (16, 8.4), (16, 16), (0, 16)], 0))
    add("flask", Layer(glass, "glass"), *swell(glass, "sky"), *plate(wet, "cyan"), lit(wet), Rim(glass, "sky"),
        *[Layer(disc(x, y, r), "gleam") for x, y, r in ((6.7, 11.7, .95), (9.4, 10.5, .65))], *plate(rim, "sky_glass"), lit(rim))

    bow = ribbon(chain(line((3.6, 15), (3.6, 7.6)), circle_arc(8, 7.6, 4.4, 180, 360), line((12.4, 7.6), (12.4, 15))), 4.4, False)
    body = common(bow, box(0, 0, 16, 11.6, 0))
    add("magnet", *thing(body, "red"), *[l for x in (1.4, 10.2) for l in plate(box(x, 11.2, x+4.4, 15, [0, 0, .7, .7]), "silver")], *seam((0, 11.2), (16, 11.2), bow))
