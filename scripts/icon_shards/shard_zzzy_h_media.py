"""Batch h: media, video, film, audio, camera and editing icons."""
from icon_bodies import CORNER, carved, cross, hours, little_heart, loupe, play_mark, plus, tick
from icon_cut import AIR, PEN, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rails, shell, solid, turn
from icon_geom import arrowhead, chain, circle_arc, clockwise_shell, fillet_chain, line, polar
from icon_parts import bead, ring_, star, yielding
from icon_shards.shard_zd_folders_editing import lead


def _editing_and_video(add):
    # retouch-wand: angled capsule stylus with band and 3 small magic dots.
    wand = turn(box(0.75, 5.75, 15.25, 10.25, 2.25), -45, (8.0, 8.0))
    band_cut = turn(bar((7.0, 5.5), (7.0, 10.5), AIR), -45, (8.0, 8.0))
    band_line = turn(bar((7.0, 6.75), (7.0, 9.25)), -45, (8.0, 8.0))
    dots = [bead(x, y, .75, part=1) for x, y in ((2.5, 2.5), (6.5, 1.75), (1.75, 6.25))]
    add('retouch-wand', 'square',
        *shell(0, wand), *plates(0, band_line), *dots,
        pivots=[(12.5, 12.5), (3.5, 3.5)],
        solid=(*plates(0, *apart(ease(cut(wand, band_cut), .25))), *dots))

    # straighten: large tilted rounded frame and the level it is turned to.
    frame = turn(box(3.25, 3.25, 12.75, 12.75, 2.0), -14, (8, 8))
    guide = [pen((1.5, 8), (14.5, 8), part=0)]
    add('straighten', 'square',
        *shell(1, frame), *guide,
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(1, *apart(ease(cut(frame, bar((-9, 8), (25, 8), PEN + 2 * AIR)), .5))), *guide))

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

    # video-stand: video camera (body + lens cone) mounted on a 3-leg tripod.
    cam_body = box(2.5, 1.5, 9.75, 7.5, 1.25)
    cam_lens = poly([(9.5, 3.25), (13.25, 1.75), (13.25, 7.25), (9.5, 5.75)], [.25, .5, .5, .25])
    cam_all = ease(join(cam_body, cam_lens), .25)
    legs = [pen((7.25, 7.5), (7.25, 14.25)),
            pen((7.25, 8.25), (3.25, 14.25)),
            pen((7.25, 8.25), (11.25, 14.25))]
    add('video-stand', 'square',
        *shell(1, cam_all), *legs,
        pivots=[(7.25, 8.25), (7.25, 4.5)],
        solid=(*plates(1, cam_all), *legs))

    # video-slides: play frame flanked by vertical peeking slide bars.
    mid = box(3.5, 2.25, 12.5, 13.75, 2.0)
    tri = play_mark(6.25, 8, 3.75, 4.25)
    side_l = pen((1.75, 4.5), (1.75, 11.5), part=1)
    side_r = pen((14.25, 4.5), (14.25, 11.5), part=1)
    add('video-slides', 'square',
        *shell(0, mid), *plates(0, tri), side_l, side_r,
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(mid, tri)), side_l, side_r))

    # tv-stand: flat-panel widescreen TV on twin angled feet.
    scr = box(1.0, 2.25, 15.0, 11.25, 1.75)
    feet = [pen((4.5, 11.25), (3.0, 14.25)), pen((11.5, 11.25), (13.0, 14.25))]
    add('tv-stand', 'square',
        *shell(0, scr), *feet,
        pivots=[(8, 8)],
        solid=(*plates(0, scr), *feet))


def _media_marked(add):
    # camera-pen: camera-plus body yielding bottom-right to diagonal pencil badge.
    cam_b = solid(fillet_chain([(1, 3), (4.5, 3), (5.5, 1.5), (10, 1.5), (11, 3), (14.5, 3), (14.5, 13.5), (1, 13.5)],
                               [2.5, .5, .75, .75, .5, 2.5, 2.5, 2.5], True))
    p_body, p_edge, p_mass, p_slit = lead()
    p_tip, p_left = p_edge[:2]
    p_way = poly([p_tip, p_left, (p_left[0] + 20, p_left[1] - 20), (30, 30), (p_tip[0], 30)], [1, 1, 0, 0, 0])
    add('camera-pen', 'square',
        *rails(0, yielding(cam_b, grow(p_way, .25))),
        ('C', 0, 0, [(5.75, 7.75), (2.5, 0)]),
        ('B', 1, 5, p_body),
        pivots=[(8, 8), (10.25, 11.5)],
        solid=(*plates(0, ease(cut(cam_b, grow(p_way), disc(5.75, 7.75, 1.75)), .5)),
               *plates(1, *apart(ease(cut(p_mass, p_slit), .25)))))

    # subtitles-search: subtitles card yielding bottom-right to loupe.
    sub_box = box(1, 2.5, 15, 14.0, 2.5)
    sub_bars = [pen((4.25, 9.75), (6.0, 9.75)), pen((4.25, 6.25), (11.5, 6.25))]
    g_room = disc(11.75, 11.75, 3.25)
    glass = loupe(11.75, 11.75, 2.25, hold=(14.25, 14.25), part=1)
    add('subtitles-search', 'square',
        *rails(0, yielding(sub_box, g_room)), *sub_bars, *glass,
        pivots=[(8, 8), (14.25, 14.25)],
        solid=(*plates(0, ease(cut(sub_box, grow(g_room)), .5)), *carved(sub_bars, True), *glass))

    # video-{x,check,lock}: exact video-plus body & lens; compact lock matching video-x scale.
    body, middle = [(1, 3), (11, 3), (11, 13), (1, 13)], (6, 8)
    lens = fillet_chain([(10.5, 6.75), (14.25, 4), (14.25, 12), (10.5, 9.25)], [0, .75, .75, 0])
    mass = clockwise_shell(fillet_chain([(11.75, 5.625), (15, 2.875), (15, 13.125), (11.75, 10.375)], [.5, 1, 1, .5], True))
    small_lk = [*plates(1, box(3.5, 7.75, 8.5, 10.75, .75)),
                ('U', 1, 0, chain(line((4.75, 8.5), (4.75, 7.25)), circle_arc(6.0, 7.25, 1.25, 180, 360), line((7.25, 7.25), (7.25, 8.5))))]
    for name, mark in (('x', cross(*middle, 1.75)),
                       ('check', tick(*middle, .8)),
                       ('lock', small_lk)):
        add('video-' + name, 'strip', ('B', 0, 10, body), ('U', 0, 0, lens), *carved(mark, True),
            pivots=[(8, 8), middle],
            solid=(('B', 0, 10, body), ('P', 0, 0, mass), *carved(mark, True)))

    # film-{check,star,clock,heart}: `film` frame yielding bottom-right (no fragmented right perforation column).
    f_box = box(1, 1.75, 15, 14.25, 2.5)
    f_rungs = [pen((5, 2.5), (5, 13.5)), pen((1.75, 8), (5, 8))]
    f_holes = [box(2.25, 4.0, 4.0, 7.0, .5), box(2.25, 9.0, 4.0, 12.0, .5)]
    for name, mark, room in (
        ('check', tick(*CORNER), disc(*CORNER, 3.25)),
        ('star', plates(1, star(12, 12, 3.5, .5)), disc(12, 12, 3.5)),
        ('clock', hours(11.5, 11.5), disc(11.5, 11.5, 4.25)),
        ('heart', plates(1, little_heart(12.0, 11.0, 1.5, 6.25, .5)), disc(12.0, 12.0, 3.25)),
    ):
        add('film-' + name, 'square',
            *rails(0, yielding(f_box, room)), *f_rungs, *mark,
            pivots=[(8, 8), CORNER],
            solid=(*plates(0, ease(cut(f_box, grow(room), *f_holes), .5)), *mark))

    # music-{plus,search,down,up}: music note body (matching music-sparkle) + corner mark.
    notes = [bead(3, 13, 2), bead(8.5, 12, 2), pen((4.25, 13), (4.25, 7.75), (9.75, 6.75), (9.75, 12))]
    for name, mark, piv in (
        ('plus', plus(12.5, 3.5, 1.75), (12.5, 3.5)),
        ('search', loupe(12.25, 3.0, 1.75, hold=(14.5, 5.25), part=1), (12.25, 3.0)),
        ('down', [('L', 1, 0, [(12.5, 1.5), (12.5, 5.0)]), ('S', 1, 0, arrowhead((12.5, 6.0), 90, 2.25))], (12.5, 3.75)),
        ('up', [('L', 1, 0, [(12.5, 6.0), (12.5, 2.5)]), ('S', 1, 0, arrowhead((12.5, 1.5), -90, 2.25))], (12.5, 3.75)),
    ):
        add('music-' + name, 'square', *notes, *mark, pivots=[(6, 10), piv])

    # waveform-{check,x}: exact waveform-share bars + corner mark.
    bars_w = [pen((1.75, 6.5), (1.75, 9.5)),
              pen((4.875, 3.5), (4.875, 12.5)),
              pen((8, 1.75), (8, 8.75))]
    add('waveform-check', 'square', *bars_w, *tick(*CORNER), pivots=[(8, 8), CORNER])
    add('waveform-x', 'square', *bars_w, *cross(*CORNER), pivots=[(8, 8), CORNER])


def draw(add):
    _editing_and_video(add)
    _media_marked(add)
