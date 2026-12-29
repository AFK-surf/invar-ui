"""What is locked, bought and paid."""
from icon_bodies import shield_line
from icon_cut import arc, bar, box, disc, grow, mirror, poly, ribbon, round_, shift, solid
from icon_geom import chain, circle_arc, line

from .kit import HAIR, Layer, Rim, bent, cast, common, crown, cut, fine, join, knob, lit, mark, plate, seam, small, thing


def draw(add):
    case = box(2, 6.75, 14, 15, 1.75)
    way = lambda foot: chain(line((4.75, foot), (4.75, 5.1)), circle_arc(8, 5.1, 3.25, 180, 360), line((11.25, 5.1), (11.25, foot)))
    bow, sheen = ribbon(way(9), 1.7, False), ribbon(way(6.75), .3, False)
    cups = [box(x-1.3, 6.1, x+1.3, 7.6, .35) for x in (4.75, 11.25)]
    hole = join(disc(8, 10.35, .72), box(7.66, 10.4, 8.34, 12.1, [0, 0, .3, .3]))
    add("lock", *plate(bow, "steel"), *fine(Layer(sheen, "gleam")), *[l for c in cups for l in plate(c, "iron")],
        *plate(case, "amber"), lit(case), *fine(*seam((0, 13.4), (16, 13.4), case, "amber")),
        *fine(*knob(8, 10.85, 2.15, case, "amber", "brass", "brass_lit", .8), Layer(hole, "well")),
        *small(Layer(join(disc(8, 10.1, 1.15), box(7.4, 10.2, 8.6, 12.4, [0, 0, .5, .5])), "well")))

    guard = solid(shield_line())
    field = grow(guard, -1.05)
    half = common(field, box(8, 0, 16, 16, 0))
    add("shield-check", *plate(guard, "alloy"), crown(guard), Layer(grow(field, HAIR), "seam"), Layer(field, "green"), Layer(half, "half"), Rim(field, "green"),
        *mark(bent([(5.35, 7.9), (7.25, 9.8), (10.65, 6.4)]), field, "green"))

    card = box(1, 3, 15, 13, 1.5)
    art = [common(card, disc(13.2, 14.6, 7.6)), common(card, disc(15.4, 9.2, 6.2))]
    chip = box(2.6, 5.4, 5.6, 7.7, .55)
    waves = [arc(5.9, 6.55, r, -38, 38, .3) for r in (.95, 1.6, 2.25)]
    digits = [bar((x+.0, 10.05), (x+1.75, 10.05), .5) for x in (2.6, 5.05, 7.5, 9.95)]
    add("credit-card", Layer(card, "cyan"), *[l for a in art for l in (Layer(a, "moonlight"), lit(a))], Rim(card, "cyan"), crown(card),
        *cast(chip, card, "cyan"), *plate(chip, "brass"),
        *fine(Layer(cut(box(3.55, 5.95, 4.65, 7.15, .3), box(3.55+HAIR, 5.95+HAIR, 4.65-HAIR, 7.15-HAIR, .2)), "brass_dark"),
              *[Layer(bar(a, b, HAIR, False), "brass_dark") for a, b in (((2.6, 6.55), (3.55, 6.55)), ((4.65, 6.55), (5.6, 6.55)))],
              *[Layer(w, "white") for w in waves], *[l for d in digits for l in mark(d, card, "cyan")], Layer(bar((2.6, 11.5), (5.6, 11.5), .35), "gleam")),
        *small(Layer(bar((2.75, 10.2), (8, 10.2), 1.2), "white")))

    c, hole = (10.5, 5.5), disc(11.5, 4.5, 1.7)
    teeth = [bar((5.3, 10.7), (7.8, 13.2), 1.9), bar((3.15, 12.7), (5, 14.55), 1.7)]
    whole = cut(join(disc(*c, 4.5), bar((9.5, 6.5), (1.45, 14.55), 2.5), *teeth), hole)
    add("key", *thing(whole, "brass"))

    body, strap = box(1, 4, 15, 14.25, 2.1), box(9.2, 7, 15, 11.4, [2.2, 0, 0, 2.2])
    card = box(2.6, 1.75, 13.4, 8, 1.3)
    add("wallet", *plate(card, "green"), lit(card), *cast(body, card, "green"), *thing(body, "kraft"), *cast(strap, body, "kraft"), *plate(strap, "kraft_deep"), lit(strap),
        *cast(disc(11.6, 9.2, 1), strap, "kraft"), *plate(disc(11.6, 9.2, 1), "brass_lit"))

    bag = poly([(2.2, 5), (13.8, 5), (14.9, 15), (1.1, 15)], [1.3, 1.3, 2.2, 2.2])
    grip = lambda foot, top: ribbon(chain(line((5, foot), (5, top)), circle_arc(8, top, 3, 180, 360), line((11, top), (11, foot))), 1.3)
    add("shopping-bag", *thing(bag, "orange"), *cast(grip(8.8, 4.65), bag, "orange"), *plate(grip(8.8, 4.65), "orange_deep"), lit(grip(8.8, 4.65)))

    chest, lid = box(2, 7, 14, 15, [0, 0, 2, 2]), box(1.1, 4.7, 14.9, 8.6, 1.2)
    band = lambda on: common(on, box(6.6, 0, 9.4, 16, 0))
    loop = cut(round_((4.4, 2.9, 1.9), (7.6, 4.5, .6)), round_((4.6, 2.98, .75), (6.2, 3.8, .3)))
    knot = box(6.5, 2.9, 9.5, 5.6, 1)
    add("gift", *plate(chest, "red"), *plate(band(chest), "yellow"), *cast(lid, chest, "red"), *plate(lid, "red_lit"), lit(lid), *plate(band(lid), "yellow_lit"),
        *[l for s in (loop, mirror(loop, 8)) for l in (*plate(s, "yellow"), lit(s))], *cast(knot, join(loop, lid), "yellow"), *plate(knot, "yellow_lit"), lit(knot))

    label = cut(poly([(1.2, 1.2), (8.4, 1.2), (15.5, 8.3), (8.3, 15.5), (1.2, 8.4)], [2.4, 1.6, 1.7, 1.7, 1.6]), disc(5.1, 5.1, 1.1))
    eye = cut(disc(5.1, 5.1, 2.1), disc(5.1, 5.1, 1.1))
    add("tag", *thing(label, "green"), *cast(eye, label, "green"), *plate(eye, "chrome"))

    teeth = [(13.2-i*1.3, 15-(1.3 if i % 2 else 0)) for i in range(9)]
    slip = poly([(2.8, 1), (13.2, 1), *teeth], [1.8, 1.8]+[.45]*9)
    s_ = ribbon(chain(circle_arc(8, 4.75, 1.25, -25, -270), circle_arc(8, 7.25, 1.25, -90, 155)), 1)
    sign = join(s_, bar((8, 2.6), (8, 9.4), .85))
    add("receipt", *plate(slip, "paper"), Layer(sign, "green"), Layer(bar((5.1, 11.3), (10.9, 11.3), 1), "print"))

    edge, top = disc(8, 8.4, 6.6), disc(8, 7.6, 6.6)
    dish = disc(8, 7.6, 5.1)
    s_ = ribbon(chain(circle_arc(8, 6.1, 1.5, -25, -270), circle_arc(8, 9.1, 1.5, -90, 155)), 1.3)
    sign = join(s_, bar((8, 3.4), (8, 11.8), 1.05))
    add("coin", *plate(join(edge, top), "yellow_deep"), *plate(top, "yellow"), lit(top), Layer(dish, "yellow_warm"), Layer(cut(dish, shift(dish, 0, .3)), "sink_soft"), lit(dish, -HAIR), *mark(sign, top, "yellow"))
