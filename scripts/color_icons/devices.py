"""What holds, reckons and shows."""
from icon_cut import bar, box, disc

from .kit import HAIR, Layer, Rim, bent, cast, common, crown, fine, glow, join, lit, master, oval, plate, seam, small, swell, thing


def screen(view, paint, sun):
    """What a screen shows: a deep colour, and a large round light that comes up from below."""
    return [Layer(view, paint), *glow(*sun[:2], sun[2]*.3, sun[2], view, "gleam_faint", 24), Rim(view, "blue"), lit(view)]


def draw(add):
    pane = box(1, 2, 15, 14, 1.75)
    head = common(pane, box(0, 0, 16, 4.9, 0))
    lamps = [(2.75, "red"), (4.15, "yellow"), (5.55, "green")]
    prompt = lambda y: Layer(bent([(2.9, y-.85), (3.75, y), (2.9, y+.85)], .6), "green")
    add("terminal", Layer(pane, "graphite"), Layer(head, "chrome_dark"), *seam((0, 4.9), (16, 4.9), pane), Rim(pane, "graphite"), crown(pane),
        *fine(*[Layer(disc(x, 3.45, .47), c) for x, c in lamps], prompt(6.95), Layer(bar((4.9, 6.95), (9.3, 6.95), .6), "white"),
              Layer(bar((2.75, 8.75), (11.9, 8.75), .5), "text"), Layer(bar((2.75, 10.05), (8.6, 10.05), .5), "text"),
              prompt(11.85), Layer(box(4.95, 11.1, 5.85, 12.6, .1), "white")),
        *small(Layer(bent([(4.4, 6.75), (6.4, 8.75), (4.4, 10.75)], 1.4), "white"), Layer(bar((8, 10.75), (11.8, 10.75), 1.4), "white")))

    pins = [p for x in (4.9, 8, 11.1) for p in (box(x-.65, 1, x+.65, 15, .5), box(1, x-.65, 15, x+.65, .5))]
    pack, lid = box(2.4, 2.4, 13.6, 13.6, 2), box(4.7, 4.7, 11.3, 11.3, 1.2)
    add("cpu", *[l for p in pins for l in plate(p, "brass")], *thing(pack, "graphite"), *cast(lid, pack), *plate(lid, "silver"), lit(lid))

    drums = []
    for y in (10.6, 6.8, 3):
        top = oval(8, y, 6.4, 2)
        side = join(top, box(1.6, y, 14.4, y+2.4, 0), oval(8, y+2.4, 6.4, 2))
        drums += [*plate(side, "blue"), Layer(top, "blue_lit"), lit(top, -HAIR), Layer(disc(11.3, y+2.75, .6), "white")]
    add("database", *drums)

    units = [box(1, y, 15, y+6.2, 1.8) for y in (1.6, 8.2)]
    add("server", *[l for u, y in zip(units, (4.7, 11.3)) for l in (*thing(u, "graphite"), Layer(bar((3.2, y), (8.2, y), 1.2), "slot"), Layer(disc(12.1, y, .85), "green"))])

    case = master("hard-drive")
    front = common(case, box(0, 8, 16, 16, 0))
    add("hard-drive", *plate(case, "silver"), crown(case), Layer(front, "alloy"), *swell(front, "alloy"), *seam((0, 8), (16, 8), case), Rim(front),
        Layer(bar((3.4, 10.9), (7.2, 10.9), 1.1), "slot"), *glow(12.1, 10.9, .7, 1.5, case, "glow_green", 6), Layer(disc(12.1, 10.9, .8), "green"))

    shell, tip = box(1, 3.6, 13.4, 12.4, 2.4), box(12.4, 6, 15, 10, [0, 1.2, 1.2, 0])
    room, fill = box(2.4, 5, 12, 11, 1.2), box(2.9, 5.5, 9.4, 10.5, .8)
    add("battery", *plate(tip, "steel"), *thing(shell, "alloy"), Layer(room, "slot"), *plate(fill, "green"), lit(fill))

    lid, view = box(2, 2.25, 14, 12.4, [1.7, 1.7, 0, 0]), box(2.8, 3.05, 13.2, 11.6, [1, 1, 0, 0])
    deck = box(.9, 11.4, 15.1, 13.8, [.5, .5, 1.8, 1.8])
    add("laptop", *plate(lid, "graphite"), crown(lid), *screen(view, "dusk", (8, 13, 7)), *plate(deck, "silver"), lit(deck))

    panel, view = box(1, 1.5, 15, 11.9, 1.8), box(1.8, 2.3, 14.2, 11.1, 1.1)
    neck, foot = box(6.2, 11, 9.8, 14.2, 0), box(4.2, 13.2, 11.8, 14.8, .8)
    add("monitor", *plate(neck, "steel"), *cast(panel, neck), *plate(foot, "silver"), lit(foot), *plate(panel, "graphite"), crown(panel), *screen(view, "deep", (8, 12.4, 8)))

    frame, view = box(3.2, 1, 12.8, 15, 2.4), box(3.75, 1.55, 12.25, 14.45, 1.9)
    add("smartphone", *thing(frame, "graphite"), *screen(view, "dusk", (8, 15.4, 8.4)), Layer(bar((6.4, 3.05), (9.6, 3.05), 1.2), "slot"))

    body, lcd = box(2, 1, 14, 15, 2.2), box(3.5, 2.5, 12.5, 5.7, .9)
    key = lambda x, y: disc(4.75+x*3.25, 8.1+y*2.55, 1.05)
    add("calculator", *thing(body, "graphite"), Layer(lcd, "lcd"), Rim(lcd, "green"),
        *[l for y in range(3) for x in range(3) for l in (*cast(key(x, y), body), *plate(key(x, y), "amber" if x == 2 else "paper_deep"))])
