"""What people reach each other with."""
from icon_cut import arc, bar, box, disc, ease, poly, ribbon, ring, shift, solid, turn
from icon_geom import chain, circle_arc, fillet_chain, line

from .kit import HAIR, Layer, Rim, cast, common, crown, cut, fine, join, lit, master, melted, plate, seam, sized, small, swell, thing


def draw(add):
    body = box(1, 2.5, 15, 13.5, 1.9)
    pocket = common(body, poly([(-2.4, 16), (8, 6.9), (18.4, 16)], [0, 1.5, 0]))
    flap = common(body, poly([(-2.2, 0), (18.2, 0), (18.2, .8), (8, 9.4), (-2.2, .8)], [0, 0, 0, 1.6, 0]))
    add("mail", *small(Layer(body, "blue")), *fine(Layer(body, "blue_deep"), *cast(pocket, body, "blue"), Layer(pocket, "blue"), lit(pocket)), *cast(flap, body, "blue"),
        Layer(flap, "blue_lit"), lit(flap, -HAIR), *small(lit(flap, -.4)), Rim(body, "blue"))

    other = solid(fillet_chain([(5.2, 1), (15, 1), (15, 11.2), (12, 9.4), (5.2, 9.4)], [2.25, 2.25, .6, .75, 2.25], closed=True))
    bubble = solid(fillet_chain([(1, 4.3), (12.5, 4.3), (12.5, 13), (4.4, 13), (1, 15)], [2.5, 2.5, 2.5, .75, .6], closed=True))
    balls = [(x, 8.65) for x in (3.85, 6.75, 9.65)]
    add("chat", *plate(other, "silver"), crown(other), *fine(Layer(bar((7.2, 2.75), (12.9, 2.75), .45), "print_deep")), *cast(bubble, other),
        *plate(bubble, "indigo"), lit(bubble), *[l for x, y in balls for l in cast(disc(x, y, .95), bubble, "indigo")],
        *[l for x, y in balls for l in (Layer(disc(x, y, .95), "chrome"), Layer(disc(x, y-.08, .72), "white"))])

    dome, clapper = shift(master("bell"), 0, .9), disc(8, 13.05, 1.95)
    loop, lip = ring(8, 2.25, 1.25, .6), common(dome, box(0, 11, 16, 16, 0))
    add("bell", *plate(loop, "amber_deep"), *plate(clapper, "amber_deep"), *cast(dome, clapper, "amber"), Layer(dome, "yellow"), Layer(lip, "yellow_lit"),
        *seam((0, 11), (16, 11), dome, "yellow"), Rim(dome, "yellow"), crown(dome))

    tray = poly([(3.3, 1.75), (12.7, 1.75), (15, 14.25), (1, 14.25)], [1.6, 1.6, 2, 2])
    sheet = box(3.7, 3.6, 12.3, 11, .9)
    lip = cut(common(tray, box(0, 7.7, 16, 16, 0)), box(5.2, 6, 10.8, 10, [0, 0, 1.4, 1.4]))
    add("inbox", *thing(tray, "blue_deep"), *cast(sheet, tray, "blue"), *plate(sheet, "paper"), *cast(lip, sheet), *plate(lip, "blue"), lit(lip))

    # A handset: one bowed body with a cup at each end, and in each cup the dark plate one speaks or listens through.
    at = lambda s: sized(turn(s, 225, (8, 8)), .93, (9.85, 6.15), (8, 8))
    ends = lambda s: (turn(s, 37, (8, 18.5)), turn(s, -37, (8, 18.5)))
    grip = ribbon(circle_arc(8, 18.5, 11.2, 270-36, 270+36), 4, False)
    cups, pads = ends(box(5.4, 5, 10.6, 10, [0, 0, 1, 1])), ends(box(6, 9, 10, 10.95, [0, 0, .8, .8]))
    whole = at(ease(common(melted(join(grip, *cups), .9), disc(8, 18.5, 12.9)), 1.3))
    add("phone", *[l for p in pads for l in plate(at(p), "graphite")], *thing(whole, "green"))

    head = box(4.9, 1, 11.1, 10, 3.09)
    cap = common(head, box(0, 0, 16, 6, 0))
    yoke = ribbon(chain(line((2.7, 6.6), (2.7, 6.9)), circle_arc(8, 6.9, 5.3, 180, 0), line((13.3, 6.9), (13.3, 6.6))), 1.4)
    foot = box(4.3, 13.4, 11.7, 15, .8)
    add("mic", *plate(bar((8, 11.6), (8, 14.4), 1.6, False), "steel"), *plate(yoke, "steel"), *plate(foot, "steel"), lit(foot), *plate(head, "graphite"),
        Layer(cap, "chrome"), *swell(cap, "chrome"), *seam((0, 6), (16, 6), head), Rim(cap), crown(head))

    band = ribbon(chain(line((2.6, 9.5), (2.6, 7.4)), circle_arc(8, 7.4, 5.4, 180, 360), line((13.4, 7.4), (13.4, 9.5))), 2, False)
    add("headphones", *thing(band, "graphite"), *[l for x in (3.7, 10.3) for l in plate(box(x, 8.5, x+2, 13.9, .9), "steel")],
        *[l for x in (1, 11.1) for l in (*plate(box(x, 7.6, x+3.9, 14.8, 1.8), "pink"), lit(box(x, 7.6, x+3.9, 14.8, 1.8)))])

    horn = poly([(5, 4.7), (11, 1.9), (11, 11.9), (5, 9.1)], 0)
    back, rim = box(1, 4.3, 5.9, 9.5, [2.5, 0, 0, 2.5]), box(10.2, 1.2, 12.6, 12.6, 1.2)
    grip = poly([(2.6, 8), (6, 8), (6.9, 14.8), (3.5, 14.8)], [0, 0, 1.2, 1.2])
    add("megaphone", *plate(grip, "graphite"), *cast(back, grip, "graphite"), *plate(horn, "orange"), *plate(back, "chrome"), lit(back), *plate(rim, "orange_lit"), lit(rim),
        *plate(arc(8.5, 6.9, 6, -24, 24, 1.05), "amber"))
