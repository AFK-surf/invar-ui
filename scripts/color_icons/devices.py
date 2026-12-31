"""What holds, reckons and shows."""
from icon_cut import bar, box, disc, grow, poly, round_, shift

from .foldable import held
from .kit import HAIR, Layer, Rim, bent, cast, common, crown, fine, glow, join, lit, master, oval, plate, seam, small, swell, thing


def screen(view, paint, sun):
    """What a screen shows: a deep colour, and a large round light that comes up from below."""
    return [Layer(view, paint), *glow(*sun[:2], sun[2]*.3, sun[2], view, "gleam_faint", 24), Rim(view, "blue"), lit(view)]


def desktop(width, height, y, studio=False):
    """A single piece of aluminium. The light rolls round the two sides and the lower lip overhangs a dark foot."""
    left, right = 8-width/2, 8+width/2
    top, floor = 8-height/2, 8+height/2
    base = floor-(.48 if studio else .65)
    foot = poly([(left+.55, base-.32), (right-.55, base-.32), (right-1.7, floor), (left+1.7, floor)], [.18, .18, .32, .32])
    # Three sets of tangent arcs keep the top, the front lip and the bottom of the wall in the same perspective.
    corner, depth, r = (2, 1.2, .3) if studio else (1.8, 1, .25)
    back = (left+corner, top+5, 5), (right-corner, top+5, 5)
    front = lambda low: ((right-corner, low-5, 5), (left+corner, low-5, 5))
    west, east = (left+r, top+depth/2, r), (right-r, top+depth/2, r)
    shell = round_(*back, east, (right-r, base-depth/2, r), *front(base), (left+r, base-depth/2, r), west)
    roof = round_(*back, east, *front(top+depth), west)

    def sides(shape, width, a="turn_to", b="light_right"):
        return [Layer(common(shape, box(0, 0, left+width, 16, 0)), a),
                Layer(common(shape, box(right-width, 0, 16, 16, 0)), b)]

    body = [*plate(foot, "slot"), *sides(foot, 2.9), *cast(shell, foot), Layer(shell, "alloy"),
            *sides(shell, 3.55), *sides(shell, 2.6), *sides(shell, 1.06, "alloy_left", "alloy_right"),
            Layer(roof, "fold"), lit(roof, -HAIR), *swell(shell, most=.48), Rim(shell), crown(shell),
            lit(shell, .02, "gleam_soft", dx=HAIR), lit(shell, -HAIR, "seam")]

    xs = (3.23, 4.33) if studio else (4.5, 5.88)
    lamp = 12.77 if studio else 10.3

    def ports(w, h):
        last = bar((5.3, y), (7.35, y), w*.78) if studio else disc(11.45, y, w*.71)
        return join(*(bar((x, y-h/2), (x, y+h/2), w) for x in xs), last)

    holes = ports(.3, .8) if studio else ports(.33, .88)
    return [*body, *fine(Layer(shift(grow(holes, .055), 0, .045), "glint"), Layer(holes, "slot"),
                          *[Layer(bar((x, y-.25), (x, y+.25), .1), "iron") for x in xs],
                          *glow(lamp, y, .14, .31, shell, "glow_white", 3), Layer(disc(lamp, y, .145), "white")),
            *small(Layer(ports(.54, 1.05), "slot"), Layer(disc(lamp, y, .24), "white"))]


def display(view, paint, hue, *reflections):
    """Broad sweeps of colour under the glass."""
    return [Layer(view, paint), *[Layer(common(view, disc(x, y, r)), tint) for x, y, r, tint in reflections],
            Rim(view, hue), lit(view)]


def computers(add):
    add("mini-pc", *desktop(12, 5, 8.6))
    add("mini-pc-studio", *desktop(14, 7.5, 10.12, studio=True))

    panel = box(.875, 2.1, 15.125, 10.7, .85)
    view = box(1.375, 2.6, 14.625, 10.05, .4)
    neck = poly([(6.95, 10.3), (9.05, 10.3), (9.55, 13.6), (6.45, 13.6)], 0)
    foot = poly([(4.85, 13), (11.15, 13), (11.9, 14.1), (4.1, 14.1)], [.34, .34, .48, .48])

    def windows(gap):
        half, centre = 1.725, (2.6+10.05)/2
        side = half-gap/2
        return join(*(box(x, y, x+side, y+side, 0) for x in (8-half, 8+gap/2) for y in (centre-half, centre+gap/2)))

    panes = windows(.28)
    add("monitor-windows", *plate(neck, "steel"), *cast(panel, neck), *thing(foot, "alloy"), lit(foot, -HAIR, "seam"),
        *thing(panel, "graphite"), Layer(view, "azure"), Layer(view, "bloom"), Rim(view, "blue"), lit(view),
        *fine(Layer(shift(panes, 0, HAIR), "shade_blue"), Layer(panes, "white")), *small(Layer(windows(.54), "white")))

    lid = box(1.5, 3.06, 14.5, 11.46, [.94, .94, 0, 0])
    view = box(2, 3.56, 14, 11.06, [.46, .46, 0, 0])
    notch = box(7.08, 3.5, 8.92, 4.15, [0, 0, .18, .18])
    hinge = bar((2.9, 11.38), (13.1, 11.38), .31)
    deck = poly([(1.5, 11.3), (14.5, 11.3), (15.1, 11.98), (15.1, 12.94), (.9, 12.94), (.9, 11.98)],
                [.2, .2, .25, .65, .65, .25])
    face = common(deck, box(0, 11.98, 16, 16, 0))
    grip = box(6.3, 11.98, 9.7, 12.44, [0, 0, .4, .4])
    add("laptop-pro", *held(lid), *display(view, "dusk", "indigo", (12.45, 13.3, 9.4, "iris"), (13, 14.35, 7.85, "violet")),
        Layer(notch, "slot"), *fine(Layer(disc(8, 3.83, .11), "lens")),
        *thing(deck, "silver"), Layer(hinge, "black"), lit(hinge, paint="moonlight"),
        Layer(face, "alloy"), Rim(face), lit(face), Layer(grip, "recess"), lit(grip, -HAIR), lit(face, -HAIR, "seam"))


def handsets(add):
    frame = box(4.375, 1, 11.625, 15, 1.7)
    island = bar((6.875, 2.25), (9.125, 2.25), .65)
    add("smartphone-island", *held(frame), lit(frame, .06, "glint", inset=.09, dx=.12),
        *display(grow(frame, -.54), "iris", "indigo", (4, 1, 7.85, "dusk"), (12, 15, 7.85, "violet")),
        *fine(Layer(island, "slot"), Layer(disc(8.72, 2.25, .17), "lens"), Layer(disc(8.67, 2.19, .06), "glint"),
              Layer(bar((6.6, 13.88), (9.4, 13.88), .24), "white")),
        *small(Layer(bar((6.8, 2.4), (9.2, 2.4), .8), "slot"), Layer(bar((6.6, 13.48), (9.4, 13.48), .35), "white")))

    frame = box(4.45, 1, 11.55, 15, 1)
    add("smartphone-android", *held(frame, "graphite"),
        *display(grow(frame, -.47), "lagoon", "green", (12.8, 14.6, 10.5, "lagoon"), (14, 16, 10.1, "bloom")),
        *fine(Layer(disc(8, 2.15, .3), "slot"), Layer(disc(8, 2.15, .15), "lens"), Layer(disc(7.95, 2.09, .06), "glint")),
        *small(Layer(disc(8, 2.2, .41), "slot")))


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

    computers(add)
    handsets(add)

    body, lcd = box(2, 1, 14, 15, 2.2), box(3.5, 2.5, 12.5, 5.7, .9)
    key = lambda x, y: disc(4.75+x*3.25, 8.1+y*2.55, 1.05)
    add("calculator", *thing(body, "graphite"), Layer(lcd, "lcd"), Rim(lcd, "green"),
        *[l for y in range(3) for x in range(3) for l in (*cast(key(x, y), body), *plate(key(x, y), "amber" if x == 2 else "paper_deep"))])
