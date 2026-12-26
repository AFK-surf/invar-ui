"""What is looked for, networks, the globe of `globe-check` and the waves of `wifi-lock` with more marks."""
from icon_bodies import Body, carved, cross, loupe, open_frame, small_pin
from icon_cut import bar, box, cut, disc, ease, grow, pen, plates, solid as whole
from icon_geom import circle_arc, polar
from icon_parts import bead, star
from icon_shards.shard_zt_maps import globe_with
from icon_shards.shard_zzzc_people_homes import pencil_at


def looked_for(add):
    # A field with a word in it, and the glass before its corner as in `folder-search`. Inside the field its ring had a pinhole.
    x, y, hold = 11.25, 10.75, (14.25, 13.75)
    field = Body('tray', [(1, 2), (15, 2), (15, 11.5), (1, 11.5)], side=9)
    word, glass, room = [pen((4.75, 6.75), (6.5, 6.75))], loupe(x, y, 2.25, hold), box(x-3, y-3, 20, 20, [3, 0, 0, 0])
    walls = [(kind, part, field.side, pts) for kind, part, _, pts in open_frame(field.outline, field.side/2, room)]
    add('search-bar', field.family, *walls, *word, *glass, pivots=[(8, 8), hold],
        solid=(*plates(0, ease(cut(field.shape(), grow(room)), .5)), *carved(word, True), *glass))
    # Two bars whole, and two that end over the glass. All stand a unit and a half from each other.
    code = bar((1.75, 2.25), (1.75, 13.75)), box(4, 2.25, 6.5, 13.75, .75), bar((8.75, 2.25), (8.75, 6.75)), bar((11.75, 2.25), (11.75, 6.75))
    add('barcode-search', 'square', *plates(0, *code), *loupe(11, 11, 2.25), pivots=[(6.5, 8), (14.25, 14.25)])


def networks(add):
    # The line and the knot of `network-drive`, with a folder over them.
    folder = [(2.5, 1), (6.25, 1), (7.75, 2.5), (13.5, 2.5), (13.5, 8.5), (2.5, 8.5)]
    y, r = 12.25, 2.5
    add('folder-network', 'square', ('B', 0, 7, folder), pen((8, 8), (8, y-r+.75)), ('C', 0, 0, [(8, y), (r, 0)]),
        *[pen((8+s*6.25, y), (8+s*(r-.75), y)) for s in (-1, 1)], pivots=[(8, 8)])
    # Three nodes and not five, each large enough to stand out of the ring: smaller ones were bumps on it.
    hub, r = (8, 8.5), 5.25
    add('network-ring', 'disc', ('U', 0, 0, circle_arc(*hub, r, 0, 359.9)), *[bead(*polar(*hub, r, a), 2, 0) for a in (-90, 30, 150)], pivots=[hub])
    # The legs stand wide and the brace low, so that the white under the head stays open.
    top = 8, 5
    add('radio-tower', 'square', bead(*top, 1.5), pen((4.25, 14.25), top, (11.75, 14.25)), pen((5.75, 11), (10.25, 11)),
        *[('U', 1, 0, circle_arc(*top, 5, a-32, a+32)) for a in (0, 180)], pivots=[(8, 14), top])


def globes(add):
    pencil, full, way = pencil_at(7.75, 15, 7.25)

    def under_the_pencil(name, family, *parts, solid, **more):
        """The pencil reaches over the equator, where no other mark does, so the upper half of the ball gives way too. That of the solid has its band."""
        ball = [whole(run) for _, _, _, run in solid[:-len(pencil)]]
        ball = [ease(cut(part, grow(way)), .25) if i < 3 else part for i, part in enumerate(ball)]
        add(name, family, *parts, solid=(*plates(0, *ball), *full), **more)
    globe_with(under_the_pencil, 'globe-pen', pencil, (11, 11.5), way, box(7.25, 8, 16, 16, 0), box(0, 13.25, 16, 16, 0))
    globe_with(add, 'globe-star', plates(1, star(11.75, 11.75, 3.5, .5)), (11.75, 11.75), disc(11.75, 11.75, 3.5),
               box(8, 8.25, 16, 16, 0), box(0, 13.25, 16, 16, 0))
    globe_with(add, 'globe-pin', small_pin(12, 11.25), (12, 11.75), disc(12, 11.25, 3.5), box(8, 8.25, 16, 16, 0), box(0, 13.25, 16, 16, 0))


def waves(add):
    # As in `wifi-lock` the mark stands where the dot was.
    arcs = [('U', 0, 0, circle_arc(8, 12, r, 232.5, 307.5)) for r in (10.25, 7.25)]
    add('wifi-search', 'square', *arcs, *loupe(7.5, 10.5, 2.25, hold=(10.75, 13.75)), pivots=[(8, 8), (10.75, 13.75)])
    add('wifi-x', 'square', *arcs, *cross(8, 11.25, 1.75), pivots=[(8, 8), (8, 11.25)])


def draw(add):
    looked_for(add)
    networks(add)
    globes(add)
    waves(add)
