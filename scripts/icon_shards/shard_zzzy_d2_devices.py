"""Monitors, laptops, power, phones, earbuds and headphones icons."""

from icon_bodies import CELL, CORNER, LAPTOP, MONITOR, POLE, carved, crest, cross, little_heart, loupe, open_frame, sparkle
from icon_cut import SLASH, box, cut, disc, ease, grow, join, pen, plates, poly, shell
from icon_geom import circle_arc
from icon_parts import bend, curve, lean, leaned, spark, steady
from icon_shards.shard_c_files_ui_media_type import HEADSET
from icon_shards.shard_za_phones_screens import over as phone_over
from icon_shards.shard_zj_sparkles import STAR, opened


def monitors(add):
    # monitor-curved: widescreen with concave inward top and bottom edges + stand/base
    c_scr = ease(cut(box(1.0, 1.25, 15.0, 11.25, 0), disc(8.0, -14.0, 16.5), disc(8.0, 26.5, 16.5)), 1.0)
    c_stand = pen((8.0, 9.5), (8.0, 14.25))
    c_base = pen((4.75, 14.25), (11.25, 14.25))
    add('monitor-curved', 'square', *shell(0, c_scr), c_stand, c_base,
        pivots=[(8, 8)],
        solid=(*plates(0, c_scr), c_stand, c_base))

    # monitor-search: the glass of `database-search` over the corner, the stand moved aside as in `monitor-lock`
    grip, room = (14.25, 14.25), box(7.75, 7.75, 20, 20, 3.25)
    aside = pen((4.5, 11), (4.5, 14.25)), pen((2.75, 14.25), (6.25, 14.25))
    add('monitor-search', MONITOR.family, *[(k, p, MONITOR.side, run) for k, p, _, run in open_frame(MONITOR.outline, 5, room)], *aside,
        *loupe(11, 11, 2.5, grip), pivots=[MONITOR.pivot, grip],
        solid=(*plates(0, ease(cut(MONITOR.shape(), grow(room)), .5)), *aside, *loupe(11, 11, 2.5, grip)))
    x, y = MONITOR.middle
    add('monitor-code', MONITOR.family, MONITOR.wall(), *MONITOR.rest,
        *carved([('S', i, 0, [(x + s * 1.25, y - 1.75), (x + s * 2.75, y), (x + s * 1.25, y + 1.75)])
                 for i, s in ((1, -1), (2, 1))]),
        pivots=[MONITOR.pivot, (x - 2.0, y), (x + 2.0, y)])

    # monitor-sparkle: in the screen as in `laptop-sparkle`, a tenth smaller, for a unit of white before each of its points
    MONITOR.holds(add, 'monitor-sparkle', *plates(1, spark(*MONITOR.middle, 2.25)))


def laptops(add):
    LAPTOP.holds(add, 'laptop-x', *cross(*LAPTOP.middle))


def power(add):
    # power-adapter: rounded square charger brick, two prongs on top, one cord out bottom
    brick = box(3.0, 4.75, 13.0, 11.75, 2.0)
    prongs = [pen((x, 1.75), (x, 5.25)) for x in (5.75, 10.25)]
    cord = bend([(8.0, 11.25), (8.0, 14.25), (12.25, 14.25)], [0, 1.5, 0])
    add('power-adapter', 'square', *shell(0, brick), *prongs, cord,
        pivots=[(8, 8)],
        solid=(*plates(0, brick), *prongs, cord))

    # plug-connected: the two halves of `unplug` pushed together, a unit of air for the seam and a cord on either side
    cords = [leaned(0, (8, 13), (8, 16.75)), leaned(1, (8, 3), (8, -.75))]
    halves = lambda gap: [lean(box(3.75, y, 12.25, y + 5.25, r)) for y, r in ((8 + gap, [1, 1, 4, 4]), (2.75 - gap, [4, 4, 1, 1]))]
    near, far = halves(.875)
    full_near, full_far = halves(.5)
    add('plug-connected', 'square', *shell(0, near), *shell(1, far), *cords, pivots=[(8, 8)] * 2,
        solid=(*plates(0, full_near), *plates(1, full_far), *cords))

    # plug-x: plug with cross badge in lower right (matching plug-charging)
    socket = box(1, 5, 9.0, 11.5, [.75, .75, 3.75, 3.75])
    lines = [pen((3.0, 1.75), (3.0, 5.5)), pen((7.0, 1.75), (7.0, 5.5)), pen((5.0, 11), (5.0, 14.25))]
    px_at = (12.75, 11.75)
    add('plug-x', 'square', *shell(0, socket), *lines, *cross(*px_at),
        pivots=[(8, 8), px_at],
        solid=(*plates(0, socket), *lines, *cross(*px_at)))

    # wireless-charger: the bolt as large as in `battery-charging`, a wave on either side of it and the pad below
    bolt = poly([(8 + x, 6 + y) for x, y in ((1.25, -6), (-3, 1), (-.25, 1), (-1.25, 6), (3, -1), (.25, -1))], .5)
    waves = [curve(0, circle_arc(8, 6, 6, a - 40, a + 40)) for a in (0, 180)]
    add('wireless-charger', 'square', *steady(1, bolt), *waves, pen((3, 14.25), (13, 14.25)), pivots=[(8, 8), (8, 6)])


def one_plug(tail):
    """`plug` as a mark in one plate that lies: half a disc, two pins to the right, and the cord to the left as far as `tail`."""
    pins = [box(5.5, 8 + s * 1.25 - .75, 9.25, 8 + s * 1.25 + .75, [0, .75, .75, 0]) for s in (-1, 1)]
    return ease(join(box(3.5, 5.5, 6.5, 10.5, [2.5, 0, 0, 2.5]), *pins, box(tail, 7.25, 4.5, 8.75, [.75, 0, 0, .75])), .25)


def batteries(add):
    # battery-off: struck as `video-off` is, the strike through the straights of the case and not through its corners
    strike = ('X', 0, SLASH[2], [(1.75, 2.75), (12.75, 13.75)])
    add('battery-off', 'strip', bend([(1.75, 6.25), (1.75, 11.75), (7.25, 11.75)], [0, 1.75, 0]),
        bend([(4, 5), (4.75, 4.25), (11.75, 4.25), (11.75, 9.25)], [0, 1, 1.75, 0]), *POLE, strike,
        pivots=[(8, 8)], solid=(CELL, *POLE, strike))

    # battery-plug: the case is open on the left and the plug comes in there, its cord out through the gap. The solid case is whole and the plug cut out.
    case = [(1, 3), (12.5, 3), (12.5, 13), (1, 13)]
    add('battery-plug', 'strip', ('A', 0, 10, [(4, 3), *case[1:3], (4, 13)]), *POLE, *steady(1, one_plug(1)), pivots=[(8, 8), (6.75, 8)],
        solid=(*plates(0, ease(cut(poly(case, 2.5), one_plug(-2)), .25)), *POLE))


def phones(add):
    # each mark before the upper right, as in `smartphone-lock`, and the bar stays
    phone_over(add, 'smartphone-search', loupe(11.5, 4.5, 2.0, (14.0, 7.0)), (14.0, 7.0), disc(11.5, 4.5, 3.0))
    phone_over(add, 'smartphone-heart', plates(1, little_heart(12.0, 3.5, 1.5, 6.5, .5)), (12.0, 4.0), box(8.75, -2, 18, 7.25, .75))
    sh = crest(12.0, 1.0, 7.75, 3.0, 5.5, .75)
    phone_over(add, 'smartphone-shield', shell(1, sh), (12.0, 4.25), box(8.25, -2, 18, 8.25, .75))


def others(add):
    # webcam-off: the eye stays whole and the ring opens for a cross, as `tv-off` does; without its eye a struck one is a hand mirror
    eye, room, stand = disc(6.5, 6.5, 2), box(9.75, 9.75, 20, 20, .75), [pen((6.5, 11.25), (6.5, 14.25)), pen((5, 14.25), (8, 14.25))]
    add('webcam-off', 'square', curve(0, circle_arc(6.5, 6.5, 4.75, 90, 380)), *plates(0, eye), *stand, *cross(*CORNER), pivots=[(8, 8), CORNER],
        solid=(*plates(0, ease(cut(disc(6.5, 6.5, 5.5), eye, grow(room)), .5)), *stand, *cross(*CORNER)))

    # tablet-sparkle: opened as `smartphone-sparkle` is, and the bar at the height it has in `tablet`
    frame = [(2, 1), (14, 1), (14, 15), (2, 15)]
    opened(add, 'tablet-sparkle', open_frame(frame, 10, disc(*STAR, 3)), poly(frame, 2.5), ('G', 0, 0, [(6.5, 11), (9.5, 11)]),
           holes=[box(5.75, 10.25, 10.25, 11.75, .75)])


def audio(add):
    # headphones-waveform: three bars with more air between them than they are wide
    hw_bars = [pen((x, 7.25 - h), (x, 7.25 + h), part=i)
               for i, (x, h) in enumerate(((5.25, .75), (8.0, 2.25), (10.75, .75)), 1)]
    add('headphones-waveform', 'square', *HEADSET, *hw_bars,
        pivots=[(8, 8), (5.25, 7.25), (8.0, 7.25), (10.75, 7.25)])

    # headphones-sparkle: HEADSET with sparkle between cups
    sp = (8.0, 7.25)
    add('headphones-sparkle', 'square', *HEADSET, *plates(1, sparkle(*sp)),
        pivots=[(8, 8), sp])


def draw(add):
    monitors(add)
    laptops(add)
    power(add)
    batteries(add)
    phones(add)
    others(add)
    audio(add)
