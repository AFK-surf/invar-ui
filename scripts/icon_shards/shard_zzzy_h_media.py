"""Film, video, notes and waveforms."""
from icon_bodies import CORNER, carved, cross, little_heart, loupe, plus, tick
from icon_cut import box, cut, disc, ease, grow, pen, plates, rails, shell
from icon_geom import arrowhead, circle_arc, clockwise_shell, fillet_chain, polar
from icon_parts import bead, curve, ring_, star, yielding


def _reel_and_screen(add):
    # film-reel: cinema reel disc with 4 clear round holes (solid dots on 0.25 ladder in outline) + trailing strip.
    rx, ry, rr = 7.25, 7.25, 6.25
    spots = [polar(rx, ry, 2.75, a) for a in (-90, 0, 90, 180)]
    holes = [disc(*p, 1.0) for p in spots]
    tail = pen((rx, ry + rr - .75), (14.25, ry + rr - .75))
    add('film-reel', 'square',
        ring_(rx, ry, rr),
        *[bead(*p, 1.0) for p in spots],
        tail,
        pivots=[(rx, ry)],
        solid=(*plates(0, cut(disc(rx, ry, rr), *holes)), tail))

    # tv-stand: flat-panel widescreen TV on twin angled feet.
    scr = box(1.0, 2.25, 15.0, 11.25, 1.75)
    feet = [pen((4.5, 11.25), (3.0, 14.25)), pen((11.5, 11.25), (13.0, 14.25))]
    add('tv-stand', 'square',
        *shell(0, scr), *feet,
        pivots=[(8, 8)],
        solid=(*plates(0, scr), *feet))


def _media_marked(add):
    # video-{x,check}: the body and lens of `video-plus`, the marks as large as its plus
    body, middle = [(1, 3), (11, 3), (11, 13), (1, 13)], (6, 8)
    lens = fillet_chain([(10.5, 6.75), (14.25, 4), (14.25, 12), (10.5, 9.25)], [0, .75, .75, 0])
    mass = clockwise_shell(fillet_chain([(11.75, 5.625), (15, 2.875), (15, 13.125), (11.75, 10.375)], [.5, 1, 1, .5], True))
    for name, mark in (('x', cross(*middle)), ('check', tick(*middle, .7))):
        add('video-' + name, 'strip', ('B', 0, 10, body), ('U', 0, 0, lens), *carved(mark, True),
            pivots=[(8, 8), middle],
            solid=(('B', 0, 10, body), ('P', 0, 0, mass), *carved(mark, True)))

    # film-{check,star,heart}: `film` frame yielding bottom-right (no fragmented right perforation column).
    f_box = box(1, 1.75, 15, 14.25, 2.5)
    f_rungs = [pen((5, 2.5), (5, 13.5)), pen((1.75, 8), (5, 8))]
    f_holes = [box(2.25, 4.0, 4.0, 7.0, .5), box(2.25, 9.0, 4.0, 12.0, .5)]
    for name, mark, room in (
        ('check', tick(*CORNER), disc(*CORNER, 3.25)),
        ('star', plates(1, star(12, 12, 3.5, .5)), disc(12, 12, 3.5)),
        ('heart', plates(1, little_heart(12.0, 11.0, 1.5, 6.25, .5)), disc(12.0, 12.0, 3.25)),
    ):
        add('film-' + name, 'square',
            *rails(0, yielding(f_box, room)), *f_rungs, *mark,
            pivots=[(8, 8), CORNER],
            solid=(*plates(0, ease(cut(f_box, grow(room), *f_holes), .5)), *mark))

    # music-{down,up,search,plus}: one large note, and the mark beside it from under its flag to its foot; the plus where `music-off` has its cross
    one = curve(0, fillet_chain([(9.25, 5.5), (5.5, 1.75), (5.5, 12.5)], [0, .5, 0]), circle_arc(3.75, 12.5, 1.75, 0, 359)), bead(3.75, 12.5, 1.75)
    x, hold = 12.25, (14.25, 14.25)
    for name, mark, at in (
        ('down', [pen((x, 6.75), (x, 13.5), part=1), ('S', 1, 0, arrowhead((x, 14.25), 90, 2.5))], (x, 10.5)),
        ('up', [pen((x, 14.25), (x, 7.5), part=1), ('S', 1, 0, arrowhead((x, 6.75), -90, 2.5))], (x, 10.5)),
        ('search', loupe(11.25, 11.25, 2.25, hold), hold),
        ('plus', plus(*CORNER), CORNER),
    ):
        add('music-' + name, 'square', *one, *mark, pivots=[(6, 10), at])

    # waveform-{check,x}: exact waveform-share bars + corner mark.
    bars_w = [pen((1.75, 6.5), (1.75, 9.5)),
              pen((4.875, 3.5), (4.875, 12.5)),
              pen((8, 1.75), (8, 8.75))]
    add('waveform-check', 'square', *bars_w, *tick(*CORNER), pivots=[(8, 8), CORNER])
    add('waveform-x', 'square', *bars_w, *cross(*CORNER), pivots=[(8, 8), CORNER])


def draw(add):
    _reel_and_screen(add)
    _media_marked(add)
