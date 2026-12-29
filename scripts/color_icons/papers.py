"""Paper, and what it is kept in."""
from icon_cut import bar, box, disc, poly, shift

from .kit import FINE, HAIR, Layer, Rim, cast, common, crown, cut, fine, join, lit, plate, seam, thing


def draw(add):
    back = poly([(1, 2), (6, 2), (7.75, 3.75), (15, 3.75), (15, 13.6), (1, 13.6)], [1.75, 1, 1, 1.75, 2, 2])
    front = box(1, 7.1, 15, 14, 1.75)
    far, near = box(2.9, 4.1, 13.1, 10, .6), box(2.2, 4.95, 13.8, 10, .7)
    lines = [bar((3.4, y), (x, y), .3) for y, x in ((5.8, 9.4), (6.5, 7.6))]
    add("folder", *plate(back, "sky_deep"), crown(back), *cast(far, back, "sky"), *plate(far, "paper_deep"), *cast(near, join(back, far)),
        *plate(near, "paper"), *fine(*[Layer(l, "print") for l in lines]), *cast(front, back, "sky"), *plate(front, "sky"), lit(front))

    box_ = poly([(3.6, 1.25), (12.4, 1.25), (15, 5.25), (15, 14.5), (1, 14.5), (1, 5.25)], [.75, .75, .6, 1.5, 1.5, .6])
    top = common(box_, box(0, 0, 16, 5.6, 0))
    strip = common(box_, poly([(6.85, 0), (9.15, 0), (9.75, 5.6), (6.25, 5.6)], 0))
    teeth = [(9.75-i*.35, 8.9+(.35 if i % 2 else 0)) for i in range(11)]
    fall = poly([(6.25, 5.6), (9.75, 5.6), *teeth], 0)
    label = box(9.1, 10.3, 13.5, 13.1, .4)
    code = [(9.6+x, w) for x, w in ((0, .3), (.5, .15), (.85, .3), (1.4, .15), (1.75, .15), (2.1, .4), (2.7, .15), (3.05, .3))]
    add("package", Layer(box_, "kraft"), Layer(top, "kraft_lit"), lit(top), *seam((0, 5.6), (16, 5.6), box_, "kraft"),
        *cast(fall, box_, "kraft"), Layer(strip, "tape"), Layer(fall, "tape"), *seam((6.25, 5.6), (9.75, 5.6), None, "kraft"),
        *fine(*cast(label, box_, "kraft"), *plate(label, "paper"), *[Layer(box(x, 10.8, x+w, 12, 0), "ink") for x, w in code],
              Layer(bar((9.6, 12.5), (11.9, 12.5), .25), "print")), Rim(box_, "kraft"))

    page = poly([(2, 1), (9, 1), (14, 6), (14, 15), (2, 15)], [1.8, 0, 0, 1.8, 1.8])
    fold = poly([(9, 1), (14, 6), (9, 6)], [0, 0, 1.4])
    add("file", *plate(page, "paper"), *cast(fold, page), Layer(fold, "fold"), Rim(fold),
        *[Layer(bar((4.4, y), (x, y), 1.05), "print") for y, x in ((8.9, 11.6), (11.6, 9))])

    cover, front = box(2, 1, 14, 15, [2.2, 1.3, 1.3, 2.2]), box(2, 1, 14, 11.9, [2.2, 1.3, 1.1, 1.6])
    pages, spine = box(3.3, 10.5, 13.4, 13.7, [0, 0, 0, 1.3]), common(front, box(0, 0, 4.6, 16, 0))
    mark_ = poly([(9, 1), (11.8, 1), (11.8, 8.2), (10.4, 6.9), (9, 8.2)], [0, 0, .25, .2, .25])
    add("book", *plate(cover, "indigo_deep"), *plate(pages, "paper"), *cast(front, pages), *plate(front, "indigo"), Layer(spine, "sink_wide"), crown(front),
        *cast(mark_, front, "indigo"), *plate(mark_, "yellow"))

    slip = poly([(3, 1), (13, 1), (13, 16.1), (8, 11.5), (3, 16.1)], [2, 2, .9, .9, .9])
    hem = common(slip, box(0, 0, 16, 4, 0))
    add("bookmark", *plate(slip, "red"), *cast(hem, slip, "red"), *plate(hem, "red_lit"), crown(hem))

    board, sheet = box(1.75, 2.2, 14.25, 15, 2), box(3.4, 4, 12.6, 13.4, .8)
    clip = box(4.9, 1, 11.1, 4.8, 1.5)
    add("clipboard", *thing(board, "kraft"), *cast(sheet, board, "kraft"), *plate(sheet, "paper"),
        *[Layer(bar((5.1, y), (x, y), 1.05), "print") for y, x in ((7.7, 10.9), (10.4, 8.7))], *cast(clip, sheet), *plate(clip, "steel"), lit(clip),
        Layer(bar((6.9, 2.9), (9.1, 2.9), .9), "slot"))

    chest, lid = box(1.8, 4.5, 14.2, 14.25, [0, 0, 2, 2]), box(1, 1.75, 15, 6, 1.4)
    grip = bar((5.6, 9.2), (10.4, 9.2), 1.7)
    add("archive", *plate(chest, "amber"), *cast(lid, chest, "amber"), *plate(lid, "amber_lit"), lit(lid), Layer(grip, "well"), Layer(cut(grip, shift(grip, 0, -HAIR)), "gleam", FINE))

    case, feed, out = box(1, 4.8, 15, 12.6, 2), box(3.9, 1, 12.1, 7, .9), box(3.9, 9.4, 12.1, 15, [0, 0, .9, .9])
    add("printer", *plate(feed, "paper"), *cast(case, feed), *thing(case, "alloy"), Layer(bar((2.7, 9.4), (13.3, 9.4), 1.3), "slot"), *cast(out, case), *plate(out, "paper"),
        Layer(bar((5.7, 12.2), (10.3, 12.2), 1.05), "print"), Layer(disc(12.4, 6.9, .6), "green"))
