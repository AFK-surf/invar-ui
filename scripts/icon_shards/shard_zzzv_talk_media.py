"""Communication, media, clouds, ratios and shapes."""
from icon_bodies import RING, arrow, carved, cursor_mark, open_frame, play_mark, small_cog, small_pushpin
from icon_cut import AIR, PEN, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rails, ribbon, round_, shell, shift
from icon_geom import arrowhead, chain, circle_arc, fillet_chain, line, polar
from icon_parts import CORNER_MARKS, bead, bend, curve, gust, ring_, spark, yielding
from icon_shards.shard_c_files_ui_media_type import _speaker
from icon_shards.shard_n_files_stores import SKY
from icon_shards.shard_o_dates_talk import letter
from icon_shards.shard_q_struck_marked import PICTURE, SHEET
from icon_shards.shard_zt_maps import map_with, pin
from icon_shards.shard_zzzc_people_homes import pencil_at


def draw(add):
    # mail-block: envelope with ban badge matching folder-block
    small, crease, slit = (1, 1.5, 14.5, 12), (3.75, 7.0), (3.5, 6.5)
    bx, by, br = 11.25, 11.25, 3.75
    ban_out = [
        ring_(bx, by, br, part=1),
        ('S', 1, 0, [polar(bx, by, br - 1.0, 225), polar(bx, by, br - 1.0, 45)]),
    ]
    ban_sol = plates(1, *apart(ease(cut(disc(bx, by, br + .75), bar((bx - br, by - br), (bx + br, by + br), PEN)), .5)))
    left, up, right, base = small
    room = disc(bx, by, br)
    room_sol = disc(bx, by, br + .5)

    def fold(rim, low, near, far):
        a, b = (rim - (out - 1) * (low - rim) / ((right - left) / 2 - 1) for out in (near, far))
        return fillet_chain([(left + 2 - near, a), ((left + right) / 2, low), (right - 2 + far, b)], [0, 1.5, 0])

    plate = cut(box(left, up, right, base, [1.25, 1.25, .25, 2.75]), grow(room_sol), ribbon(fold(*slit, 3, 3)))
    add('mail-block', 'tray', *open_frame([(left, up), (right, up), (right, base), (left, base)], 11, room),
        ('T', 0, 0, fold(*crease, 1, 1)), *ban_out,
        pivots=[(8, 8), (bx, by)],
        solid=(*plates(0, *apart(ease(plate, .5))), *ban_sol))

    # mail-megaphone: envelope with small megaphone in lower right
    horn = poly([(9, 11.25), (14, 9.25), (14, 14.75), (9, 12.75)], [.5, .5, .5, .5])
    grip = pen((10.25, 12.75), (10.25, 14.75), part=1)
    mega = [*plates(1, horn), grip]
    letter(add, 'mail-megaphone', small, crease, slit, mega, box(8.25, 8.5, 20, 20, 1), turn=(11.5, 12))

    # chat-dashed: dashed rounded-rect speech bubble with crisp lower-left tail matching chat-*
    tail_cd = bend([(4.75, 12.25), (1.75, 14.25), (1.75, 10.5)], [0, .5, 0])
    segs_cd = [
        ('U', 0, 0, fillet_chain([(1.75, 7.5), (1.75, 1.75), (4.5, 1.75)], [0, 2.5, 0])),
        ('L', 0, 0, [(7.25, 1.75), (10.0, 1.75)]),
        ('U', 0, 0, fillet_chain([(12.5, 1.75), (14.25, 1.75), (14.25, 5.25)], [0, 1.5, 0])),
        ('L', 0, 0, [(14.25, 8.0), (14.25, 10.0)]),
        ('U', 0, 0, fillet_chain([(14.25, 10.75), (14.25, 12.25), (8.25, 12.25)], [0, 1.25, 0])),
    ]
    add('chat-dashed', 'tray', *segs_cd, tail_cd, pivots=[(2, 14)])

    # mic-video: microphone (left) and video camera (right) side-by-side
    mic = box(1.5, 2.5, 5.75, 8.25, 2)
    mic_stem = pen((3.625, 11.5), (3.625, 13.25))
    mic_u = curve(0, circle_arc(3.625, 7, 3.25, 18, 162))
    cam = box(8.25, 5, 12, 11, 1)
    lens = poly([(11.75, 6.75), (14.25, 5.5), (14.25, 10.5), (11.75, 9.25)], [.25, .5, .5, .25])
    cam_all = ease(join(cam, lens), .25)
    add('mic-video', 'square', *shell(0, mic), mic_u, mic_stem, *shell(1, cam_all),
        pivots=[(3.625, 13.25), (11.25, 8)],
        solid=(*plates(0, mic), mic_u, mic_stem, *plates(1, cam_all)))

    # seed-phrase: card with two columns of short word bars
    bars = [pen((x0, y), (x1, y), part=1)
            for y in (6.25, 9.75) for x0, x1 in ((4.25, 6.75), (9.25, 11.75))]
    add('seed-phrase', 'tray', ('B', 0, 11, [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]),
        *carved(bars, True), pivots=[(8, 8), (8, 8)])

    # laptop-cast: laptop matching sibling geometry with wireless arcs pulled cleanly inside the box
    screen = [(2, 2), (14, 2), (14, 11), (2, 11)]
    base = pen((1.75, 13.25), (14.25, 13.25))
    room = disc(12.5, 3.75, 3.5)
    w_dot = bead(9.5, 6.5, .75, 0)
    w1 = curve(1, circle_arc(9.5, 6.5, 2.25, -88, 2))
    w2 = curve(2, circle_arc(9.5, 6.5, 4.5, -88, 2))
    add('laptop-cast', 'square', *open_frame(screen, 9, room), base, w_dot, w1, w2,
        pivots=[(8, 8), (9.5, 6.5), (9.5, 6.5)],
        solid=(*plates(0, ease(cut(poly(screen, 2.25), grow(room)), .5)), base, w_dot, w1, w2))

    # image-illustration: picture frame holding a solid leaf with carved vein (normal gap in solid)
    leaf = poly([(4.75, 4.75), (11.25, 4.75), (11.25, 11.25), (4.75, 11.25)], [4.25, .5, 4.25, .5])
    vein_cut = bar((5.25, 10.75), (9.0, 7.0), AIR)
    vein_bar = pen((5.75, 10.25), (8.75, 7.25), part=1)
    add('image-illustration', 'square', ('B', 0, 13, PICTURE), *plates(1, ease(cut(leaf, vein_cut), .25)),
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(SHEET, grow(leaf, .75))), vein_bar),
        soft=(1,))

    # video-timeline: screen frame with play mark + trim timeline below
    screen = [(1.5, 1.25), (14.5, 1.25), (14.5, 9.25), (1.5, 9.25)]
    play_t = play_mark(6.75, 5.25, 2.5, 2.75)
    track_bar = pen((1.75, 12.75), (14.25, 12.75), part=1)
    h1 = pen((5, 11.25), (5, 14.25), part=1)
    h2 = pen((11, 11.25), (11, 14.25), part=1)
    add('video-timeline', 'square', ('B', 0, 8, screen), *plates(0, play_t),
        track_bar, h1, h2,
        pivots=[(8, 5.125), (8, 12.75)],
        solid=(*plates(0, cut(poly(screen, 2), play_t)), track_bar, h1, h2))

    # scan-pin: four-corner viewfinder framing a map pin (for Aim)
    p_shape = pin(8, 6.5, 2.75, 11.75, .75)
    eye_1 = disc(8, 6.5, .75)
    add('scan-pin', 'square', *CORNER_MARKS, *plates(1, cut(p_shape, eye_1)),
        pivots=[(8, 8), (8, 8)])

    # circle-pin: `pin` in a ring
    add('circle-pin', 'disc', RING, *small_pushpin(8.75, 7.25), pivots=[(8, 8), (8, 8)], solid=(RING, *carved(small_pushpin(8.75, 7.25), True)))

    # map-pen: reuse map-search's exact folded map/short clearance and pencil shifted clear of fold
    mark_p, _, _ = pencil_at(7.75, 15, 7.25)
    room_p = poly([(8.25, 15.25), (8.25, 11.25), (11.75, 7.25), (20, 7.25), (20, 20), (8.25, 20)], [0, 1.0, 1.0, 0, 0, 0])
    map_with(add, 'map-pen', mark_p, (11.0, 11.5), room_p, short=True)

    # albums: upright square record sleeve in slight perspective with two receding spines behind
    front_s = poly([(1.5, 3.75), (9.5, 5.0), (9.5, 14.25), (1.5, 13.0)], [.75, .75, .75, .75])
    inner_disc = disc(5.5, 9.0, 1.75)
    sleeve_mid = bend([(11.75, 3.25), (11.75, 13.5)], [0, 0], 1)
    sleeve_back = bend([(14.25, 2.0), (14.25, 12.5)], [0, 0], 2)
    add('albums', 'square', *shell(0, front_s), *plates(0, inner_disc), sleeve_mid, sleeve_back,
        pivots=[(5.5, 9.0), (11.75, 8.25), (14.25, 7.25)],
        solid=(*plates(0, cut(front_s, inner_disc)), sleeve_mid, sleeve_back))

    # volume-sparkle: speaker cone (part 0) with two sparkles (parts 1-2 for Twinkle)
    sp1 = plates(1, spark(12.25, 5, 2.25))
    sp2 = plates(2, spark(13, 11, 1.5))
    add('volume-sparkle', 'tray', _speaker(), *sp1, *sp2,
        pivots=[(4, 8), (12.25, 5), (13, 11)])

    # play-circle-dashed: play circle with dense-to-sparse left dots
    right_arc = ('U', 0, 0, circle_arc(8, 8, 6.25, -90, 90))
    left_dots = [bead(*polar(8, 8, 6.25, a), r, 0)
                 for a, r in ((125, 1.25), (165, 1), (205, .75), (242, .75))]
    tri = play_mark(6.5, 8, 4.25, 5)
    add('play-circle-dashed', 'disc', right_arc, *left_dots, *plates(1, tri),
        pivots=[(8, 8), (8, 8)],
        solid=(right_arc, *left_dots, *plates(1, tri)))

    # waveform-record: waveform bars + record dot badge in lower right
    bars_r = [pen((x, 8 - h), (x, 8 + h))
              for x, h in ((1.75, 1.5), (4.875, 4.25), (8, 6.25), (11.125, 2.25))]
    bars_r[3] = pen((11.125, 3.75), (11.125, 7.25))
    rec = bead(12.25, 12.25, 2.25, 1)
    add('waveform-record', 'square', *bars_r, rec,
        pivots=[(8, 8), (12.25, 12.25)])

    # waveform-settings: waveform bars (part 0) + small cog badge (part 1 for Spin)
    bars_s = [pen((1.75, 6.5), (1.75, 9.5)),
              pen((4.875, 3.5), (4.875, 12.5)),
              pen((8, 1.75), (8, 7.25)),
              pen((11.125, 4), (11.125, 5.75))]
    cog = small_cog(11.75, 11.75)
    add('waveform-settings', 'square', *bars_s, *cog,
        pivots=[(8, 8), (11.75, 11.75)])

    # waveform-share: waveform bars (part 0) + share arrow (part 1 for Go)
    bars_sh = [pen((1.75, 6.5), (1.75, 9.5)),
               pen((4.875, 3.5), (4.875, 12.5)),
               pen((8, 1.75), (8, 8.75))]
    sh_shaft = pen((10.5, 14), polar(14.25, 10.25, .9, 135), part=1)
    sh_head = ('S', 1, 0, arrowhead((14.25, 10.25), -45, 2.25))
    add('waveform-share', 'square', *bars_sh, sh_shaft, sh_head,
        pivots=[(8, 8), (12.5, 12)])

    # voice-isolation: glass cloche jar (part 0) enclosing 3-bar waveform (parts 1-3 for Sound)
    dome_jar = curve(0, line((2, 13.5), (2, 8.75)), circle_arc(8, 8.75, 6, 180, 360), line((14, 8.75), (14, 13.5)))
    base_line = pen((1.75, 14.25), (14.25, 14.25))
    knob = bead(8, 1.75, .75, 0)
    w_in = [pen((x, 9.5 - h), (x, 9.5 + h), part=i)
            for i, (x, h) in enumerate(((5.5, 1), (8, 2.5), (10.5, 1)), 1)]
    jar_shape = box(1.25, 2.25, 14.75, 14.5, [6.75, 6.75, .5, .5])
    add('voice-isolation', 'square', dome_jar, base_line, knob, *w_in,
        pivots=[(8, 14.25), (5.5, 9.5), (8, 9.5), (10.5, 9.5)],
        solid=(*plates(0, cut(jar_shape, *[bar((x, 9.5 - h), (x, 9.5 + h), AIR) for x, h in ((5.5, 1.25), (8, 2.75), (10.5, 1.25))])),
               base_line, knob))

    # presentation-play: presentation easel with play triangle inside
    easel = [('L', 0, 0, [(1.75, 1.75), (14.25, 1.75)]),
             ('L', 0, 0, [(6.75, 10.5), (5, 14.25)]),
             ('L', 0, 0, [(9.25, 10.5), (11, 14.25)])]
    tri = play_mark(6, 6.25, 4.25, 4.5)
    add('presentation-play', 'square', *easel, ('A', 0, 9, [(2, 2), (2, 11), (14, 11), (14, 2)]),
        *plates(1, tri),
        pivots=[(8, 6.5), (8, 6.5)],
        solid=(*easel, *plates(0, cut(box(2, 1.75, 14, 11, [.25, .25, 2.25, 2.25]), tri))))

    # calendar-tear: calendar page with jagged torn bottom edge
    band = box(1.5, 3, 14.5, 6, [2.75, 2.75, .25, .25])
    pegs = [('L', 0, 0, [(x, 1.75), (x, 4)]) for x in (5.25, 10.75)]
    tear_pts = [(1.75, 5.5), (1.75, 13.75), (4.25, 11.75), (6.75, 14), (9.25, 11.75), (11.75, 14), (14.25, 11.75), (14.25, 5.5)]
    tear_line = bend(tear_pts, [0, .5, .5, .5, .5, .5, .5, 0])
    sheet_s = poly([(1.5, 6.75), (14.5, 6.75), (14.5, 12), (11.75, 14.75), (9.25, 12.5), (6.75, 14.75), (4.25, 12.5), (1.5, 14.5)],
                   [.25, .25, .5, .5, .5, .5, .5, .5])
    add('calendar-tear', 'square', *plates(0, band), *pegs, tear_line,
        pivots=[(8, 8)],
        solid=(*plates(0, box(1.5, 3, 14.5, 5.75, [2.25, 2.25, .25, .25]), sheet_s), *pegs))

    # cloud-node: compact cloud above connected to a network node circle below
    c_small = ease(join(box(3.25, 4.25, 12.75, 8.25, 2), disc(6.75, 4, 2.5), disc(9.75, 4.5, 2)), .25)
    stem = pen((8, 8.5), (8, 10.25), part=1)
    node = ('C', 1, 0, [(8, 12.5), (2.25, 0)])
    lead_l = pen((2.5, 12.5), (6, 12.5), part=1)
    lead_r = pen((10, 12.5), (13.5, 12.5), part=1)
    add('cloud-node', 'square', *shell(0, c_small), stem, node, lead_l, lead_r,
        pivots=[(8, 5), (8, 12.5)],
        solid=(*plates(0, c_small), stem, node, lead_l, lead_r))

    # cloud-cursor: cloud with arrow cursor over lower-right corner
    room = box(8.5, 7, 20, 20, 1.5)
    c_up = shift(SKY.shape(), 0, -1)
    add('cloud-cursor', 'square', *rails(0, yielding(c_up, room)), *cursor_mark(9.25, 8.25, .48),
        pivots=[(8, 7), (9.5, 8.5)],
        solid=(*plates(0, ease(cut(c_up, grow(room)), .5)), *cursor_mark(9.25, 8.25, .48)))

    # cloud-right: match cloud-download directly — whole cloud with right-pointing arrow inside
    SKY.holds(add, 'cloud-right', *arrow(8.5, 8.0, 0, 2.0, 2.25))

    # 55-56. wind-up / wind-down: use wind's gust helper with curls facing away so clean space separates them
    w1 = curve(0, gust(1.75, 9.0, 12.25, 1.5, True))
    w2 = curve(0, gust(1.75, 11.75, 9.0, 1.25, False))
    for name, dir_a, tail, tip in (
        ('up', -90, (5.75, 6.75), (5.75, 1.75)),
        ('down', 90, (5.75, 1.75), (5.75, 6.75)),
    ):
        arr = [pen(tail, polar(*tip, -.75, dir_a), part=1), ('S', 1, 0, arrowhead(tip, dir_a, 2.5))]
        add('wind-' + name, 'square', w1, w2, *arr,
            pivots=[(8, 10.5), (5.75, 4.25)])

    # rhombus: tall vertical lozenge (distinct from 1:1 diamond)
    add('rhombus', 'upright', ('B', 0, 10, [(8, 1), (13, 8), (8, 15), (3, 8)]),
        pivots=[(8, 8)], seated=False)
