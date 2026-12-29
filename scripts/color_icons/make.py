"""What things are made with."""
from math import cos, hypot, pi, sin

from icon_cut import box, disc, grow, poly, round_, turn

from .kit import HAIR, Layer, Rim, cast, common, crown, cut, fine, glow, join, lit, master, oval, plate, seam, sized, thing


def note(x=8, y=8.05, k=1, n=4):
    """Two notes under one beam, in the middle of (x, y) and `k` times 13.5 high: the beam with its stems, and the two heads. The outside of a stem
    runs into the round of its head."""
    a, b, stem, deep, apart, rise, top, foot = 2.55, 2.15, 1.95, 3, 7.3, 1.5, 1.2, 14.9
    c, s = cos(24*pi/180), sin(24*pi/180)
    out, tall = hypot(a*c, b*s), hypot(a*s, b*c)
    left = 8-apart/2, foot-tall
    right = left[0]+apart, left[1]-rise
    p, q, up = left[0]+out-.002, right[0]+out-.002, (a*a-b*b)*s*c/out
    edge = lambda x: top+(q-x)*rise/apart
    beam = poly([(p-stem, edge(p-stem)), (q, top), (q, right[1]-up), (q-stem, right[1]-up), (q-stem, edge(q-stem)+deep), (p, edge(p)+deep), (p, left[1]-up), (p-stem, left[1]-up)],
                [.65, .65, 0, 0, .25, .25, 0, 0])
    return [sized(part, k, ((left[0]-out+q)/2, (top+foot)/2), (x, y)) for part in (beam, *(turn(oval(*h, a, b, n), -24, h) for h in (left, right)))]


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

    # (a note weighs more on its right: it stands a little to the left of the middle, by itself and on the sleeve)
    beam, *heads = note(7.7)
    add("music", *thing(beam, "pink"), *[l for h in heads for l in (*cast(h, beam, "pink", .1, (.02, .05, .08)), *plate(h, "pink"), crown(h))])

    # A record half out of its sleeve, and the same note on it.
    record, sleeve, label = disc(9.95, 8, 5.05), box(1, 2.5, 11.4, 13.5, .9), disc(9.95, 8, 2.35)
    sheen = lambda a, b: cut(common(record, poly([(9.95, 8), (9.95+20*cos(a), 8+20*sin(a)), (9.95+20*cos(b), 8+20*sin(b))], 0)), label)
    # (its shadow of fewer circles: where the short ones of a head meet a stem they do not grow)
    sign, under = (join(*note(5.8, 7.97, .58, n)) for n in (4, 2))
    add("music-album", *thing(record, "graphite"), *fine(*[Layer(sheen(-1.12+i*.05, -.42-i*.05), "glow_white") for i in range(4)], *plate(label, "yellow")),
        *cast(sleeve, record, "graphite"), *thing(sleeve, "pink"), *cast(under, sleeve, "pink", .13, (.02, .05, .08, .11)), Layer(sign, "white"))

    board = cut(master("palette"), disc(6.9, 11.8, 1.3))
    blobs = [(4.1, 8.2, "red"), (5.9, 4.7, "yellow"), (9.7, 4.1, "green"), (12.1, 7, "blue")]
    add("palette", *thing(board, "kraft"), *[l for x, y, c in blobs for l in (*cast(disc(x, y, 1.45), board, "kraft"), *plate(disc(x, y, 1.45), c), lit(disc(x, y, 1.45)))])

    grip, ferrule, hair = (turn(p, 45) for p in (round_((8, -.2, 1.2), (8, 6.4, 1.75)), box(5.85, 5.6, 10.15, 9, .7),
                                                 round_((8, 11.2, 2.95), (8, 17, .65))))
    add("brush", *thing(grip, "red"), *plate(hair, "blue"), crown(hair), *cast(ferrule, join(grip, hair)), *plate(ferrule, "chrome"), lit(ferrule))
