"""Prizes, and what stands for a thing."""
from icon_cut import bar, box, disc, mirror, poly, ribbon, shift
from icon_geom import fillet_chain

from .kit import HAIR, Layer, Rim, cast, common, crown, cut, glow, inked_line, join, lit, mark, master, oval, plate, seam, star, swell, thing


def draw(add):
    whole = master("heart")
    add("heart", *thing(whole, "pink"))

    add("star", *thing(star(8, 8.63, 8.5, .53, 1.05), "yellow"))

    cup = poly([(3.7, 1), (12.3, 1), (12.3, 9.6), (3.7, 9.6)], [1.1, 1.1, 4.25, 4.25])
    ears = [ribbon(fillet_chain([(x, 3), (e, 3), (e, 7.4), (x, 7.4)], [0, 1.8, 2, 0]), 1.5) for x, e in ((4.6, 1.75), (11.4, 14.25))]
    stem, base = box(7, 9, 9, 13, 0), box(3.9, 12.1, 12.1, 15, [1.3, 1.3, .9, .9])
    add("trophy", *[l for e in ears for l in plate(e, "brass_deep")], *plate(stem, "brass_deep"), *thing(cup, "brass"), *mark(star(8, 5.5, 2.6, .5, .4), cup, "brass"), *plate(base, "graphite"), lit(base))

    tails = [poly([(2.2, 1), (6.6, 1), (9.6, 7), (5.4, 8.4)], [.9, .4, 0, 0])]
    tails.append(mirror(tails[0], 8))
    coin, dish = disc(8, 9.9, 5.1), disc(8, 9.9, 3.7)
    add("medal", *[l for t, p in zip(tails, ("blue", "blue")) for l in (*plate(t, p), lit(t))], *cast(coin, join(*tails), "blue"), *thing(coin, "yellow"),
        Layer(dish, "yellow_warm"), Layer(cut(dish, shift(dish, 0, .3)), "sink_soft"), lit(dish, -HAIR), *mark(star(8, 10.1, 2.7, .5, .45), coin, "yellow"))

    top, band = master("crown"), box(1.7, 10.4, 14.3, 14.8, 1.4)
    tips = [(2.3, 4.2), (8, 2.35), (13.7, 4.2)]
    add("crown", *thing(top, "yellow"), *[l for x, y in tips for l in plate(disc(x, y, 1.35), "amber")], *cast(band, top, "yellow"), *plate(band, "yellow_lit"), lit(band),
        *cast(disc(8, 12.6, 1.25), band, "yellow"), *plate(disc(8, 12.6, 1.25), "red"))

    glass, cap = master("light-bulb"), box(5.4, 11.3, 10.6, 14.9, [0, 0, 1.6, 1.6])
    add("light-bulb", *plate(cap, "steel"), *seam((5.4, 13), (10.6, 13), cap), *cast(glass, cap), *plate(glass, "yellow"), *glow(8, 7, .6, 4.2, glass, "glow_white", 24), crown(glass))

    add("puzzle", *thing(inked_line("puzzle"), "green"))

    can, lid = poly([(2.5, 4), (13.5, 4), (12.5, 15), (3.5, 15)], [0, 0, 2, 2]), box(1.1, 2.6, 14.9, 5.5, 1.2)
    handle = cut(box(5.2, 1, 10.8, 4, 1.4), box(6.6, 2.2, 9.4, 5, .5))
    add("trash", *plate(handle, "iron"), *plate(can, "steel"), *[Layer(bar(a, b, 1.1), "iron") for a, b in (((5.6, 7.5), (5.95, 12.4)), ((8, 7.5), (8, 12.4)), ((10.4, 7.5), (10.05, 12.4)))],
        *cast(lid, can), *plate(lid, "alloy"), lit(lid))

    # A portrait: the one icon that stands in a frame, for a person has no colour of the set.
    frame = box(1.5, 1.5, 14.5, 14.5, 3)
    trunk, head = common(frame, oval(8, 15.2, 5.1, 4.6)), disc(8, 6.5, 2.7)
    add("user", Layer(frame, "blue"), *swell(frame, "blue"), *cast(trunk, frame, "blue"), Layer(trunk, "paper"), lit(trunk), Rim(frame, "blue"), crown(frame), *cast(head, frame, "blue"), Layer(head, "paper"))
