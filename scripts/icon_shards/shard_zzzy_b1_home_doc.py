"""Batch 1: home-*, note-*, file-*, clipboard-pin and folder-* icons."""
from icon_bodies import CLIPBOARD, DIRECTORY, FILE, carved, cross, dot, little_heart, medical_cross, small_pushpin
from icon_cut import box, cut, disc, ease, fold, pen, plates, poly, shell, solid
from icon_geom import arrowhead, circle_arc, fillet_chain, gear_from_circles, line, polar
from icon_parts import bend, curve, spark, star
from icon_shards.shard_zzzc_people_homes import HOME


def _dollar_mark(x, y, part=1, r=1.25, stub=0.75):
    """Open-bowl dollar sign matching `coin-dollar` (top/bottom stubs keep both bowls open at 12 px, all radii on 0.25 ladder)."""
    sx = r + 0.5
    s_path = curve(
        part,
        line((x + sx, y - 2 * r), (x - 0.25, y - 2 * r)),
        circle_arc(x - 0.25, y - r, r, -90, -270),
        line((x - 0.25, y), (x + 0.25, y)),
        circle_arc(x + 0.25, y + r, r, -90, 90),
        line((x + 0.25, y + 2 * r), (x - sx, y + 2 * r)),
    )
    g = lambda *pts: ('S', part, 0, list(pts))
    return [s_path, g((x, y - 2 * r - stub), (x, y - 2 * r)), g((x, y + 2 * r), (x, y + 2 * r + stub))]


def homes(add):
    x, y = 8, 8.75
    HOME.holds(add, 'home-star', *plates(1, star(x, y + .25, 3.5, .5)))
    cog_s = plates(1, cut(solid(gear_from_circles(x, 9.25, 6, 3.25, 2.5, .5, .75)), disc(x, 9.25, 1.0)))
    HOME.holds(add, 'home-settings', *cog_s, turn=(x, 9.25))
    # home-chart: three compact vertical bars inside the house
    bars = [pen((x + dx, y + 2.25), (x + dx, y + 2.25 - h), part=1)
            for dx, h in ((-2.5, 2.25), (0, 4.25), (2.5, 3.25))]
    HOME.holds(add, 'home-chart', *bars)
    # home-smile: small smile arc + 2 eye dots with clean gap
    smile = [
        *dot(x - 1.75, 7.25, .75, 1),
        *dot(x + 1.75, 7.25, .75, 1),
        ('U', 1, 0, circle_arc(x, 9.0, 2.25, 30, 150)),
    ]
    HOME.holds(add, 'home-smile', *smile)
    # home-key: horizontal key inside the wide lower half of the house
    h_key = [
        curve(1, circle_arc(5.75, 9.5, 1.5, 0, 359)),
        pen((7.25, 9.5), (11.25, 9.5), part=1),
        pen((11.25, 9.5), (11.25, 11.25), part=1),
    ]
    HOME.holds(add, 'home-key', *h_key, turn=(8.0, 9.5))
    # home-medical: crisp medical cross inside house body
    HOME.holds(add, 'home-medical', *medical_cross(x, y + .25))
    # home-trending-up / home-trending-down: straight final approach into open arrowhead
    up_tip = (10.75, 7.5)
    dn_tip = (10.75, 11.25)
    up_line = ('U', 1, 0, fillet_chain([(5.0, 11.25), (6.75, 9.5), (7.75, 10.5), polar(*up_tip, -.9, -45)], [0, .5, .5, 0]))
    dn_line = ('U', 1, 0, fillet_chain([(5.25, 8.0), (6.75, 9.5), (7.75, 8.5), polar(*dn_tip, -1.5, 45)], [0, .5, .5, 0]))
    HOME.holds(add, 'home-trending-up', up_line, ('S', 1, 0, arrowhead(up_tip, -45, 2.25)))
    HOME.holds(add, 'home-trending-down', dn_line, ('S', 1, 0, arrowhead(dn_tip, 45, 2.75)))
    # home-sparkle: house yielding upper-right corner to sparkle (matching other *-sparkle)
    sp = spark(12.75, 3.25, 2.0)
    h_roof = bend([(1.75, 8.25), (8.0, 2.0), (8.75, 2.75)], [0, .5, 0])
    h_walls = bend([(1.75, 8.25), (1.75, 14.25), (14.25, 14.25), (14.25, 8.25)], [0, 2, 2, 0])
    h_door = bend([(6.0, 14.25), (6.0, 9.75), (10.0, 9.75), (10.0, 14.25)], [0, 1, 1, 0])
    h_body = poly([(1, 8), (8, 1), (15, 8), (15, 15), (1, 15)], [.75, 1.5, .75, 2.25, 2.25])
    h_room = disc(12.75, 3.25, 3.5)
    h_door_cut = box(6.0, 10.0, 10.0, 16, [1, 1, 0, 0])
    add('home-sparkle', 'square', h_roof, h_walls, h_door, *plates(1, sp),
        pivots=[(8, 8.75), (12.75, 3.25)],
        solid=(*plates(0, ease(cut(h_body, h_room, h_door_cut), .5)), *plates(1, sp)))


def notes(add):
    # Match note-plus / note-check in shard_zp_books_lists.py
    note = poly([(1.5, 1.5), (14.5, 1.5), (14.5, 10.75), (10.75, 14.5), (1.5, 14.5)], [2.25, 2.25, 1, 1, 2.25])
    fld = fold(0, 9.5, 9.5, 13.75, 13.75)
    add('note-x', 'square', *shell(0, note), fld, *carved(cross(6.25, 6.25)), pivots=[(8, 8), (6.25, 6.25)])
    add('note-heart', 'square', *shell(0, note), fld, *plates(1, little_heart(6.75, 5.75, 1.25, 5.75, .5)),
        pivots=[(8, 8), (6.75, 6.5)],
        solid=(*plates(0, note), fld, *carved(plates(1, little_heart(6.75, 5.75, 1.25, 5.75, .5)), True)))
    add('note-pin', 'square', *shell(0, note), fld, *carved(small_pushpin(7, 7, 3.25), True),
        pivots=[(8, 8), (7.0, 6.75)])


def files_and_more(add):
    # file-pin: folded page holding tilted pushpin
    FILE.holds(add, 'file-pin', *small_pushpin(8.5, 8))
    # file-dollar: folded page holding open-bowl dollar sign matching coin-dollar
    FILE.holds(add, 'file-dollar', *_dollar_mark(8.0, 8.25, r=1.25, stub=0.75))
    # file-dashed: dashed outline of the folded page (`FILE`), 6 marks total.
    fd = [
        bend([(2.0, 6.25), (2.0, 1.5), (7.5, 1.5)], [0, 1.75, 0]),
        bend([(9.75, 1.75), (13.75, 5.75), (13.75, 8.25)], [0, 1.0, 0]),
        bend([(13.75, 10.75), (13.75, 14.25), (10.5, 14.25)], [0, 1.75, 0]),
        pen((8.0, 14.25), (6.0, 14.25)),
        bend([(3.0, 14.25), (2.0, 14.25), (2.0, 11.5)], [0, 1.0, 0]),
        pen((2.0, 8.75), (2.0, 8.5)),
    ]
    add('file-dashed', 'upright', *fd, pivots=[(8, 8)])

    # clipboard-pin: clipboard holding tilted pushpin (matching clipboard-minus/check)
    wall, clip = CLIPBOARD
    board = ease(cut(poly([(2, 2.5), (14, 2.5), (14, 15), (2, 15)], [1.5, 1.5, 2.5, 2.5]),
                     box(4, -2, 12, 6, 2.25)), .25)
    add('clipboard-pin', 'upright', wall, clip, *carved(small_pushpin(8.5, 9), True),
        pivots=[(8, 8), (8.25, 9.25)],
        solid=(*plates(0, board), clip, *carved(small_pushpin(8.5, 9.75), True)))

    # folder-type: folder holding T mark (matching file-type)
    DIRECTORY.holds(add, 'folder-type',
                    pen((5.75, 7), (10.25, 7), part=1),
                    pen((8.0, 7), (8.0, 10.75), part=1))


def draw(add):
    homes(add)
    notes(add)
    files_and_more(add)
