"""Monitors, laptops, power, phones, earbuds and headphones icons."""

from icon_bodies import (
    LAPTOP, MONITOR, POLE, Body, carved, crest, cross, lightning, little_heart, loupe, note, open_frame, small_plug, small_refresh,
    small_swap, sparkle)
from icon_cut import SLASH, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, shell
from icon_geom import circle_arc
from icon_parts import bead, bend, curve, lean, leaned, yielding
from icon_shards.shard_c_files_ui_media_type import HEADSET
from icon_shards.shard_za_phones_screens import over as phone_over


def monitors(add):
    # monitor-curved: widescreen with concave inward top and bottom edges + stand/base
    c_scr = ease(cut(box(1.0, 1.25, 15.0, 11.25, 0), disc(8.0, -14.0, 16.5), disc(8.0, 26.5, 16.5)), 1.0)
    c_stand = pen((8.0, 9.5), (8.0, 14.25))
    c_base = pen((4.75, 14.25), (11.25, 14.25))
    add('monitor-curved', 'square', *shell(0, c_scr), c_stand, c_base,
        pivots=[(8, 8)],
        solid=(*plates(0, c_scr), c_stand, c_base))

    # monitor-4k: compact 4K inside MONITOR (T-stand as one plate so total marks = 6)
    t_stand = ease(join(box(7.25, 11.0, 8.75, 14.25, 0), box(4.75, 13.5, 11.25, 15.0, .75)), .25)
    m4 = [('S', 1, 0, [(4.25, 4.25), (4.25, 6.75), (6.75, 6.75)]),
          ('S', 1, 0, [(6.75, 4.25), (6.75, 8.5)])]
    mk = [('S', 1, 0, [(9.25, 4.25), (9.25, 8.5)]),
          ('S', 1, 0, [(12.0, 4.25), (9.5, 6.5), (12.0, 8.5)])]
    add('monitor-4k', MONITOR.family, MONITOR.wall(), *plates(0, t_stand), *carved(m4 + mk),
        pivots=[MONITOR.pivot, MONITOR.middle], solid=(*plates(0, ease(join(MONITOR.shape(), t_stand), .25)), *carved(m4 + mk, True)))

    # monitor-gamepad: crisp D-pad (one merged plate) and two buttons inside MONITOR (<= 6 marks)
    gp_dpad = ease(join(box(4.75, 5.5, 7.75, 7.0, 0), box(5.5, 4.75, 7.0, 7.75, 0)), .25)
    gp_btns = [bead(10.5, 5.0, .75, 1), bead(10.5, 7.5, .75, 1)]
    MONITOR.holds(add, 'monitor-gamepad', *plates(1, gp_dpad), *gp_btns)
    grip = (10, 8.5)
    MONITOR.holds(add, 'monitor-search', *loupe(7.25, 5.75, 1.75, grip), turn=grip)
    x, y = MONITOR.middle
    add('monitor-code', MONITOR.family, MONITOR.wall(), *MONITOR.rest,
        *carved([('S', i, 0, [(x + s * 1.25, y - 1.75), (x + s * 2.75, y), (x + s * 1.25, y + 1.75)])
                 for i, s in ((1, -1), (2, 1))]),
        pivots=[MONITOR.pivot, (x - 2.0, y), (x + 2.0, y)])

    # monitor-sparkle: sparkle free in upper right
    sp = (12.25, 3.75)
    sp_room = box(8.5, -2, 17, 7.0, 1.0)
    add('monitor-sparkle', MONITOR.family, *open_frame(MONITOR.outline, MONITOR.side, sp_room),
        *MONITOR.rest, *plates(1, sparkle(*sp)), pivots=[MONITOR.pivot, sp],
        solid=(*plates(0, ease(cut(MONITOR.shape(), grow(sp_room)), .5)), *MONITOR.rest, *plates(1, sparkle(*sp))))


def laptops(add):
    LAPTOP.holds(add, 'laptop-x', *cross(*LAPTOP.middle))
    src = (8.0, 8.5)
    waves = [curve(1, circle_arc(*src, r, 232, 308)) for r in (2.25, 4.5)]
    LAPTOP.holds(add, 'laptop-wifi', *waves, bead(*src, .75, 1), turn=src)


def power(add):
    # power-adapter: rounded square charger brick, two prongs on top, one cord out bottom
    brick = box(3.0, 4.75, 13.0, 11.75, 2.0)
    prongs = [pen((x, 1.75), (x, 5.25)) for x in (5.75, 10.25)]
    cord = bend([(8.0, 11.25), (8.0, 14.25), (12.25, 14.25)], [0, 1.5, 0])
    add('power-adapter', 'square', *shell(0, brick), *prongs, cord,
        pivots=[(8, 8)],
        solid=(*plates(0, brick), *prongs, cord))

    # plug-connected: plug & socket mated together on 45 deg diagonal with clean seam line
    mated = box(4.25, 2.25, 11.75, 13.75, 3.25)
    s_pts = leaned(0, (4.75, 8.0), (11.25, 8.0))[3]
    seam = ('G', 0, 0, [s_pts[0], s_pts[1]])
    c_a = leaned(0, (8.0, 13.25), (8.0, 16.25))
    c_b = leaned(0, (8.0, 2.75), (8.0, -0.25))
    add('plug-connected', 'square',
        *shell(0, lean(mated)), seam, c_a, c_b,
        pivots=[(8, 8)],
        solid=(*plates(0, lean(mated)), seam, c_a, c_b))

    # plug-x: plug with cross badge in lower right (matching plug-charging)
    socket = box(1, 5, 9.0, 11.5, [.75, .75, 3.75, 3.75])
    lines = [pen((3.0, 1.75), (3.0, 5.5)), pen((7.0, 1.75), (7.0, 5.5)), pen((5.0, 11), (5.0, 14.25))]
    px_at = (12.75, 11.75)
    add('plug-x', 'square', *shell(0, socket), *lines, *cross(*px_at),
        pivots=[(8, 8), px_at],
        solid=(*plates(0, socket), *lines, *cross(*px_at)))

    # wireless-charger: circular charging pad, bolt in center, one cable at bottom
    pad_c = (8.0, 6.5)
    pad = disc(*pad_c, 5.5)
    w_bolt = lightning(8.0, 6.5, k=.65, part=1)
    w_cord = bend([(8.0, 11.5), (8.0, 14.25), (12.75, 14.25)], [0, 1.5, 0])
    add('wireless-charger', 'square',
        *shell(0, pad), *carved(w_bolt, whole=True), w_cord,
        pivots=[(8, 8), pad_c],
        solid=(*plates(0, pad), *carved(w_bolt, whole=True), w_cord))


def batteries(add):
    # battery-off: battery case with diagonal strike (solid cut clean)
    bat_pts = [(1, 3.5), (12.5, 3.5), (12.5, 12.5), (1, 12.5)]
    strike = ('X', 0, SLASH[2], [(2.5, 2.0), (13.5, 14.0)])
    add('battery-off', 'strip', ('B', 0, 10, bat_pts), *POLE, strike,
        pivots=[(8, 8)],
        solid=(('B', 0, 10, bat_pts), *POLE, strike))

    # battery-search: loupe inside whole battery case (matching battery-alert / battery-plus)
    bat_whole = ('B', 0, 10, [(1, 3), (12.5, 3), (12.5, 13), (1, 13)])
    bs_grip = (8.75, 9.75)
    add('battery-search', 'strip', bat_whole, *POLE,
        *carved(loupe(6.0, 7.75, 1.5, bs_grip), whole=True),
        pivots=[(8, 8), bs_grip])

    add('battery-plug', 'strip', bat_whole, *POLE, *small_plug(6.75, 8, lying=True), pivots=[(8, 8), (6.75, 8)])


def phones(add):
    # smartphone-search / refresh / heart / shield / gamepad using phone_over helper
    phone_over(add, 'smartphone-search', loupe(11.5, 4.5, 2.0, (14.0, 7.0)), (14.0, 7.0), disc(11.5, 4.5, 3.0))
    phone_over(add, 'smartphone-refresh', small_refresh(11.5, 4.5), (11.5, 4.5), disc(11.5, 4.5, 3.5))
    phone_over(add, 'smartphone-heart', plates(1, little_heart(12.0, 3.5, 1.5, 6.5, .5)), (12.0, 4.0), box(8.75, -2, 18, 7.25, .75))
    sh = crest(12.0, 1.0, 7.75, 3.0, 5.5, .75)
    phone_over(add, 'smartphone-shield', shell(1, sh), (12.0, 4.25), box(8.25, -2, 18, 8.25, .75))
    # smartphone-gamepad: landscape phone (matching smartphone-landscape) with D-pad + buttons
    lp_body = box(1.25, 3.25, 14.75, 12.75, 1.75)
    lp_dpad = ease(join(box(3.75, 7.25, 6.75, 8.75, 0), box(4.5, 6.5, 6.0, 9.5, 0)), .25)
    add('smartphone-gamepad', 'strip', *shell(0, lp_body),
        *carved([*plates(1, lp_dpad), bead(10.5, 6.5, .75, 1), bead(10.5, 9.5, .75, 1)], whole=True),
        pivots=[(8, 8), (8, 8)])


def others(add):
    # webcam-off: struck through, as whatever is off
    eye, foot = disc(8, 6.5, 5.5), [pen((4.75, 14.25), (11.25, 14.25)), pen((8, 11.5), (8, 14.25))]
    add('webcam-off', 'square', *shell(0, eye), *plates(0, disc(8, 6.5, 2)), *foot, SLASH, pivots=[(8, 8)],
        solid=(*plates(0, cut(eye, disc(8, 6.5, 2))), *foot, SLASH))

    # sim-card-off / sim-card-swap (matching sim-card-x)
    sim_pts = [(2, 1), (8.25, 1), (12, 4.75), (12, 14), (2, 14)]
    sim_body = Body('upright', rail(poly(sim_pts, [2, .75, .75, 2, 2])[0], True), (7, 8))
    add('sim-card-off', 'upright', *shell(0, poly(sim_pts, [2, .75, .75, 2, 2])),
        ('X', 0, SLASH[2], [(2.5, 1.5), (13.5, 14.0)]),
        solid=(*plates(0, poly(sim_pts, [2, .75, .75, 2, 2])),
               ('X', 0, SLASH[2], [(2.5, 1.5), (13.5, 14.0)])))

    sim_body.yields(add, 'sim-card-swap', *small_swap(11.75, 11.25), turn=(11.75, 11.25), room=[box(8.5, 7.25, 20, 20, 1)])

    # tablet-sparkle: tablet body yielding upper right to sparkle
    t_pts = [(2, 1), (14, 1), (14, 15), (2, 15)]
    t_bar = ('G', 0, 0, [(6.5, 11.75), (9.5, 11.75)])
    sp = (12.25, 3.75)
    sp_room = box(8.5, -2, 17, 7.25, 1.0)
    add('tablet-sparkle', 'upright', *open_frame(t_pts, 10, sp_room), t_bar,
        *plates(1, sparkle(*sp)), pivots=[(8, 8), sp],
        solid=(*plates(0, ease(cut(box(2, 1, 14, 15, 2.5), grow(sp_room)), .5)), t_bar,
               *plates(1, sparkle(*sp))))


def audio(add):
    # earbuds-charging / earbuds-music: `earbuds-case` open at the lower right, with the bolt of `smartwatch-charging` and the note of
    # `folder-music`. Within the case either was half its size, and the note a blot.
    eb_case, eb_seam = box(1, 1, 13, 15, 4.5), ('G', 0, 0, [(2, 5), (12.217, 5)])
    for name, mark, left, at in (('charging', lightning(12.25, 11.5, .75), 8.5, (12.25, 11.5)), ('music', note(12, 12.75), 8.75, (12, 12.75))):
        add('earbuds-' + name, 'upright', *rails(0, yielding(eb_case, box(left, 6.75, 20, 20, [3.5, 0, 0, 0]))), eb_seam, *mark,
            pivots=[(8, 8), at], soft=True,
            solid=(*plates(0, *apart(ease(cut(eb_case, bar((-3, 5), (17, 5)), box(left - .75, 5, 21, 21, 0)), .5))), *mark))

    # headphones-waveform: HEADSET with 3-bar waveform between cups (like headphones-off)
    hw_bars = [pen((x, 7.5 - h), (x, 7.5 + h), part=i)
               for i, (x, h) in enumerate(((5.75, 1.0), (8.0, 2.5), (10.25, 1.25)), 1)]
    add('headphones-waveform', 'square', *HEADSET, *hw_bars,
        pivots=[(8, 8), (5.75, 7.5), (8.0, 7.5), (10.25, 7.5)])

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
