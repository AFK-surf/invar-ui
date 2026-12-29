"""What things are made with."""
from icon_cut import box, disc, grow, poly, round_, turn

from .kit import HAIR, Layer, Rim, cast, common, crown, cut, fine, glow, join, lit, master, plate, seam, thing


def draw(add):
    frame, view = box(1, 1.5, 15, 14.5, 1.75), box(2, 2.5, 14, 13.5, .9)
    ridge = lambda pts, r: common(view, poly(pts, r))
    far = ridge([(0, 10.6), (4.2, 7.0), (6.2, 8.7), (8.6, 6.2), (16, 12), (16, 16), (0, 16)], [0, .5, .4, .6, 0, 0, 0])
    mid = ridge([(-2, 9), (1.8, 9.6), (5.8, 11.8), (10.2, 8.4), (18, 13), (18, 18), (-2, 18)], [0, .6, .6, .8, 0, 0, 0])
    near = common(view, disc(4.4, 21.2, 9.6))
    add("image", *plate(frame, "paper"), Layer(grow(view, HAIR), "seam"), Layer(view, "sky_far"), *glow(11, 5.1, 1.3, 3.4, view), Layer(disc(11, 5.1, 1.35), "yellow"),
        Layer(far, "hill_far"), Layer(mid, "hill"), lit(mid), Layer(near, "meadow"), lit(near), Rim(view, "sky"))

    hull = master("camera")
    skin = common(hull, box(0, 5.7, 16, 11.9, 0))
    lens = lambda r: disc(8, 8.75, r)
    add("camera", Layer(hull, "silver"), Layer(skin, "leather"),
        *seam((0, 5.7), (16, 5.7), hull), *seam((0, 11.9), (16, 11.9), hull), Rim(hull), crown(hull),
        *fine(*plate(box(11.6, 3.95, 13.7, 5, .35), "glass_dark"), Layer(disc(3.2, 7.1, .38), "red")),
        *cast(lens(4), hull), *plate(lens(4), "chrome"), Layer(lens(3.25), "slot"), Layer(lens(2.7), "lens"), *fine(Layer(cut(lens(2.7), lens(2.7-HAIR)), "gleam")),
        Layer(lens(1.35), "pupil"), Layer(disc(6.95, 7.6, .5), "spark"), *fine(Layer(disc(9.15, 9.95, .25), "glint")))

    heads = [round_((3.4, 12.7, 2.1), (4.5, 12.1, 2.1)), round_((11.3, 10.9, 2.1), (12.4, 10.3, 2.1))]
    frame = poly([(4.9, 3.5), (14.5, 1.1), (14.5, 10.4), (12.8, 10.4), (12.8, 5.43), (6.6, 6.98), (6.6, 12.2), (4.9, 12.2)], [1, 1, 0, 0, .3, .3, 0, 0])
    add("music", *thing(frame, "pink"), *[l for h in heads for l in (*plate(h, "pink"), crown(h))])

    board = cut(master("palette"), disc(6.9, 11.8, 1.3))
    blobs = [(4.1, 8.2, "red"), (5.9, 4.7, "yellow"), (9.7, 4.1, "green"), (12.1, 7, "blue")]
    add("palette", *thing(board, "kraft"), *[l for x, y, c in blobs for l in (*cast(disc(x, y, 1.45), board, "kraft"), *plate(disc(x, y, 1.45), c), lit(disc(x, y, 1.45)))])

    grip, ferrule, hair = (turn(p, 45) for p in (round_((8, -.2, 1.2), (8, 6.4, 1.75)), box(5.85, 5.6, 10.15, 9, .7),
                                                 round_((8, 11.2, 2.95), (8, 17, .65))))
    add("brush", *thing(grip, "red"), *plate(hair, "blue"), crown(hair), *cast(ferrule, join(grip, hair)), *plate(ferrule, "chrome"), lit(ferrule))
