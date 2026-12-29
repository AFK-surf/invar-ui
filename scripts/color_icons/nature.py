"""Sky, fire and leaf."""
from icon_cut import bar, disc, ease, poly, round_, turn

from .kit import Layer, Rim, cast, common, crown, cut, fine, lit, master, plate, sized, star, swell, thing


def rays(cx, cy, r, length, w, n=8, start=0):
    return [turn(bar((cx, cy-r-length), (cx, cy-r), w), start+360*i/n, (cx, cy)) for i in range(n)]


def puffed(veil):
    """A cloud: white where it takes the light, blue in its own shade along the foot."""
    return [Layer(veil, "mist"), *fine(Rim(veil, None, [.17*i for i in range(1, 13)], "sink_cloud")), Rim(veil, "sky"), lit(veil)]


def draw(add):
    ball = disc(8, 8, 4)
    add("sun", *[l for s in rays(8, 8, 4.9, 2.1, 1.45) for l in plate(s, "amber")], *thing(ball, "yellow"))

    moon = ease(cut(disc(8.1, 7.9, 7.1), disc(12.1, 4.1, 5.9)), .7)
    spark = star(12.4, 4.2, 2.6, .42, .3, 4)
    add("moon", *thing(moon, "yellow"), *plate(spark, "yellow"))

    whole = master("cloud")
    front, behind = sized(whole, .84, (1, 13.5), (1, 13.6)), sized(whole, .62, (15, 3), (15, 2.7))
    add("cloud", *thing(behind, "sky"), *cast(front, behind, "sky"), *puffed(front))

    veil, c = master("cloud-sun"), (10.05, 6.1)
    ball = disc(*c, 3.1)
    add("cloud-sun", *[l for i, s in enumerate(rays(*c, 3.9, 1.1, 1.1)) if i not in (3, 4, 5) for l in plate(s, "amber")], *thing(ball, "yellow"), *cast(veil, ball, "yellow"), *puffed(veil))

    fire, core = master("flame"), round_((8, 11, 2.7), (8.4, 6.4, .5))
    add("flame", *thing(fire, "orange"), *cast(core, fire, "orange"), *plate(core, "yellow"))

    blade = ease(common(disc(12.96, 11.76, 10.5), disc(4.24, 3.04, 10.5)), 1.2)
    half = common(blade, poly([(17, -1), (17, 17), (-1, 17)], 0))
    vein = bar((4, 12), (10.8, 5.2), .95)
    add("leaf", *plate(bar((1.1, 14.9), (6, 10), 1.4), "green_deep"), Layer(blade, "green"), Layer(half, "half"), *swell(blade, "green"), Rim(blade, "green"), crown(blade), Layer(vein, "green_pale"))
