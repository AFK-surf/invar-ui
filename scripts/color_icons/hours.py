"""What tells the time."""
from icon_cut import bar, box, disc, grow, poly, turn

from .kit import Layer, Rim, bent, cast, common, crown, cut, fine, lit, plate, seam, small, swell, thing, tick


def draw(add):
    under = box(1.9, 6, 14.1, 15, 2)
    page = box(1.25, 2.5, 14.75, 14.2, 2.1)
    head = common(page, box(0, 0, 16, 5.75, 0))
    days = [(x, y) for y in (0, 1, 2) for x in range(5) if (x, y) not in ((0, 0), (4, 2), (3, 2))]
    day = lambda x, y: box(2.95+x*2.12, 7+y*2.2, 2.95+x*2.12+1.6, 7+y*2.2+1.6, .42)
    holes = [disc(x, 4.25, .7) for x in (4.75, 11.25)]
    pegs = [bar((x, 1), (x, 4.6), .8) for x in (4.75, 11.25)]
    today = day(3, 1)
    add("calendar", *plate(under, "paper_deep"), *cast(page, under), *plate(page, "paper", False), Layer(head, "red"), crown(head),
        Rim(head, "red"), *seam((0, 5.75), (16, 5.75), page), Rim(cut(page, box(0, 0, 16, 5.75, 0))), *fine(*[Layer(h, "well_red") for h in holes]),
        *[l for p in pegs for l in plate(p, "chrome")],
        *fine(*[Layer(day(*d), "day") for d in days if d != (3, 1)], *plate(today, "red")),
        *small(Layer(disc(8, 10, 1.6), "red")))

    face = disc(8, 8, 5.85)
    hour, minute = bar((8, 8), (5.5, 6.55), .8), bar((8, 8), (11.05, 4.95), .62)
    hand = turn(bar((8, 6.6), (8, 12.6), .24), 42)
    add("clock", *plate(disc(8, 8, 7), "iron"), crown(disc(8, 8, 7)), Layer(cut(disc(8, 8, 6.25), disc(8, 8, 6.0)), "gleam"), Layer(disc(8, 8, 6), "slot"),
        *plate(face, "paper"),
        *fine(*[Layer(tick(8, 8, 5.3, 1 if a % 90 == 0 else .55, .34 if a % 90 == 0 else .22, a), "ink" if a % 90 == 0 else "text") for a in range(0, 360, 30)],
              *cast(hour, face), Layer(hour, "ink"), *cast(minute, face), Layer(minute, "ink"), *cast(hand, face), Layer(hand, "red"),
              Layer(disc(8, 8, .62), "red"), Layer(disc(8, 8, .24), "white")),
        *small(Layer(bent([(8, 4.5), (8, 8.25), (10.4, 9.65)]), "ink")))

    c = (8, 8.25)
    bells = [turn(common(disc(8, 2.65, 2.7), box(0, -3, 16, 2.35, 0)), a, c) for a in (-41, 41)]
    feet = [turn(bar((8, 13), (8, 16.1), 1.7), a, c) for a in (-37, 37)]
    face = disc(*c, 4.7)
    hands = bent([(8, 5.45), (8, 8.5), (10.1, 9.8)], 1.05)
    add("alarm-clock", *[l for f in feet for l in plate(f, "iron")], *[l for b in bells for l in (*plate(b, "yellow"), lit(b))], *thing(disc(*c, 6.45), "red"),
        *cast(face, disc(*c, 6.45), "red"), *plate(face, "paper"), *cast(hands, face), Layer(hands, "ink"))

    glass = poly([(3.3, 2), (12.7, 2), (12.7, 5.2), (9.2, 8), (12.7, 10.8), (12.7, 14), (3.3, 14), (3.3, 10.8), (6.8, 8), (3.3, 5.2)], [0, 0, 1.9, .8, 1.9, 0, 0, 1.9, .8, 1.9])
    room = grow(glass, -.75)
    top, heap = common(room, box(0, 5, 16, 8.2, 0)), common(room, poly([(8, 9.6), (14, 13), (14, 16), (2, 16), (2, 13)], [1.2, 0, 0, 0, 0]))
    caps = [box(1.9, y, 14.1, y+2.6, 1.1) for y in (1, 12.4)]
    add("hourglass", Layer(glass, "glass"), *swell(glass, "sky"), Layer(top, "yellow"), lit(top), *plate(heap, "yellow"), lit(heap), Rim(glass, "sky"),
        *[l for k in caps for l in (*plate(k, "kraft"), lit(k))])
