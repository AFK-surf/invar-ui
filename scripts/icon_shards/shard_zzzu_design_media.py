"""AI, editing, search, media and control glyphs."""

from math import radians

from icon_bodies import (
    RING, carved, cross, cursor_mark, lightning, loupe, open_frame, plus, sparkle,
)
from icon_cut import (
    AIR, HALO, apart, bar, box, common, cut, disc, ease, grow, pen, plates, poly,
    rail, rails, round_, shell, trim,
)
from icon_geom import (
    arrowhead, belt, chain, circle_arc, fillet_chain, line, polar, round_arrow,
)
from icon_parts import bead, bend, curve, ring_, spark, steady
from icon_shards.shard_a_nav_edit import _quill
from icon_shards.shard_zc_text_math import SQUARE
from icon_shards.shard_zd_folders_editing import lead


def _play_tri(x, y, wide, high):
    return round_((x + .5, y - high / 2 + .5, .5), (x + wide - .5, y, .5), (x + .5, y + high / 2 - .5, .5))


def _ai_and_marks(add):
    # Rounded arch-top A + I inside SQUARE so counters hold at heaviest pen.
    cx, top, foot, half, beam, ix = 6.5, 4.75, 11.25, 2.0, 9.0, 11.25
    a_arch = ('U', 1, 0, chain(
        line((cx - half, foot), (cx - half, top + half)),
        circle_arc(cx, top + half, half, 180, 360),
        line((cx + half, top + half), (cx + half, foot)),
    ))
    a_bar = ('S', 1, 0, [(cx - half, beam), (cx + half, beam)])
    eye = ('S', 1, 0, [(ix, top), (ix, foot)])
    add('square-ai', 'square', SQUARE, *carved([a_arch, a_bar, eye], True), pivots=[(8, 8)], seated=False)

    sp = spark(8, 8, 2.75)
    add('circle-sparkle', 'disc', RING, *plates(1, sp), pivots=[(8, 8)] * 2, seated=False)
    add('square-sparkle', 'square', SQUARE, *plates(1, sp), pivots=[(8, 8)] * 2, seated=False)

    # Exact `languages` 文 strokes beside three waveform bars (mid tallest).
    add('voice-translate', 'square',
        ('S', 0, 0, [(4.25, 3.0), (4.25, 4.5)]),
        ('S', 0, 0, [(1.5, 4.5), (7.0, 4.5)]),
        *[('U', 0, 0, fillet_chain([(4.25 - 1.5 * s, 4.5), (4.25 - 1.5 * s, 6.5),
                                    (4.25 + 2.25 * s, 11.5)], 2.5)) for s in (1, -1)],
        pen((9.5, 8 - 1.75), (9.5, 8 + 1.75), part=1),
        pen((12.0, 8 - 4.0), (12.0, 8 + 4.0), part=2),
        pen((14.5, 8 - 1.75), (14.5, 8 + 1.75), part=3),
        pivots=[(4.25, 8), (9.5, 8), (12.0, 8), (14.5, 8)], seated=False)

    # Interlocking T and framed picture / video play mark.
    t_mark = [pen((1.75, 2.25), (8.25, 2.25)), pen((5, 2.25), (5, 8.75))]
    t_room = box(-2, -2, 6.75, 10.25, 1.25)
    img_frame = box(6.5, 6.5, 15, 14.5, 1.75)
    img_walls = open_frame([(6.5, 6.5), (15, 6.5), (15, 14.5), (6.5, 14.5)], 8, t_room)
    peak = poly([(5.5, 15), (10.5, 9.75), (15.5, 14.25)], [0, .75, 0])
    hill_out = ease(common(peak, grow(img_frame, -.75)), .25)
    hill_sol = ease(common(peak, grow(img_frame, -1.5)), .25)
    add('text-to-image', 'square',
        *t_mark, *img_walls, *steady(0, hill_out),
        solid=(*t_mark, *plates(0, cut(ease(cut(img_frame, grow(t_room)), .25), hill_sol))),
        pivots=[(8, 8)], seated=False)

    vid_frame = box(6.5, 6.5, 15, 14.5, 1.75)
    vid_walls = open_frame([(6.5, 6.5), (15, 6.5), (15, 14.5), (6.5, 14.5)], 8, t_room)
    tri = _play_tri(9.0, 10.5, 3.0, 3.5)
    add('text-to-video', 'square',
        *t_mark, *vid_walls, *steady(0, tri),
        solid=(*t_mark, *plates(0, cut(ease(cut(vid_frame, grow(t_room)), .25), tri))),
        pivots=[(8, 8)], seated=False)

    divider = pen((8, 1.75), (8, 14.25))
    film_wall = bend([(5.25, 2.25), (1.75, 2.25), (1.75, 13.75), (5.25, 13.75)], [0, 1.5, 1.5, 0])
    film_body = poly([(1, 1.5), (6.0, 1.5), (6.0, 14.5), (1, 14.5)], [2, .5, .5, 2])
    wave_bars = [pen((x, 8 - h), (x, 8 + h)) for x, h in ((11.25, 4.25), (14.25, 2.0))]
    add('video-voice-split', 'square',
        film_wall, divider, *wave_bars,
        ('G', 0, 0, [(2.5, 6.0), (5.25, 6.0)]), ('G', 0, 0, [(2.5, 10.0), (5.25, 10.0)]),
        solid=(*plates(0, ease(cut(film_body, bar((1.5, 6), (6.5, 6)), bar((1.5, 10), (6.5, 10))), .25)),
               divider, *wave_bars),
        seated=False)

    w_bars = [
        pen((9.75, 8.0 - 2.25), (9.75, 8.0 + 2.25), part=0),
        pen((12.0, 8.0 - 5.25), (12.0, 8.0 + 5.25), part=0),
        pen((14.25, 8.0 - 2.25), (14.25, 8.0 + 2.25), part=0),
    ]
    sw1 = [('L', 1, 0, [(1.75, 4.5), (5.65, 4.5)]), ('S', 1, 0, arrowhead((6.75, 4.5), 0, 2.25))]
    sw2 = [('L', 2, 0, [(6.75, 11.5), (2.85, 11.5)]), ('S', 2, 0, arrowhead((1.75, 11.5), 180, 2.25))]
    add('voice-switch', 'square', *w_bars, *sw1, *sw2,
        pivots=[(12.0, 8.0), (4.25, 4.5), (4.25, 11.5)], seated=False)


def _heads_and_lasso(add):
    # Exact `mind` right-facing profile (from shard_p_people_body.py).
    face = belt((4, 14.25, 0), (7.25, 7.25, 5.5), (13, 9.25, 1), (12.5, 11.25, -.5), (10.5, 11.75, 1.5), (9.5, 14.25, 0), closed=False)
    sp = spark(7.25, 6.75, 2.0)
    add('head-sparkle', 'square', ('F', 0, 14, face), *plates(1, sp),
        pivots=[(8, 8), (7.25, 6.75)],
        solid=(('F', 0, 14, face), ('Q', 1, 0, rail(sp[0], True))), seated=False)


def _search_and_cursor(add):
    cx, cy, r = 8.25, 6.75, 5.0
    handle = ('L', 0, 0, [polar(cx, cy, r, 45), (14.25, 12.75)])
    bolt_room = disc(3.75, 11.25, 3.25)
    ring_arcs = rails(0, trim(circle_arc(cx, cy, r, 0, 360), grow(bolt_room, HALO)))
    bolt = lightning(3.75, 11.25, .85, part=1)
    add('search-zap', 'square', *ring_arcs, handle, *bolt, pivots=[(8, 8), (3.75, 11.25)], seated=False)

    # Loupe is part 0 so the outer scan arcs (part 1) turn around the centre.
    glass = loupe(7.25, 7.25, 2.75, hold=(11.5, 11.5), part=0)
    dashes = [('E', 1, 0, [(8, 8), (7, 7), (radians(a - 24), radians(48))]) for a in (-45, 45, 135, 225)]
    add('search-scan', 'disc', *glass, *dashes, pivots=[(8, 8), (8, 8)], seated=False)

    add('cursor-text-lines', 'square',
        *cursor_mark(1.5, 1.5, .64, part=0),
        pen((7.25, 10.5), (14.25, 10.5), part=1),
        pen((7.25, 13.75), (12.0, 13.75), part=1),
        pivots=[(4, 4), (10.5, 12)], seated=False)


def _arrows_and_edit(add):
    bounce = (7.25, 11.25)
    j_left = fillet_chain([(1.75, 7.25), (4.5, 4.75), bounce], [0, 2.25, 0])
    j_right = fillet_chain([bounce, (10.5, 7.25), (13.6, 3.85)], [0, 2.75, 0])
    add('jump', 'square',
        ('U', 0, 0, j_left),
        ('U', 0, 0, j_right),
        ('S', 0, 0, arrowhead((14.25, 3.25), -45, 2.75)),
        pen((4.75, 13.5), (9.75, 13.5)),
        pivots=[(8, 8)], seated=False)

    left_arc = ('U', 0, 0, circle_arc(8, 8, 6.25, 90, 270))
    right_dashes = [('E', 0, 0, [(8, 8), (7, 7), (radians(a - 14), radians(28))]) for a in (-50, 0, 50)]
    mid_arrow = [('L', 1, 0, [(5.0, 8), (10.1, 8)]), ('S', 1, 0, arrowhead((11.0, 8), 0, 2.5))]
    add('circle-arrow-ongoing', 'disc', left_arc, *right_dashes, *mid_arrow, pivots=[(8, 8)] * 2, seated=False)

    cx, cy, r = 5.25, 5.25, 3.5
    loop_path = chain(
        line((cx + r, 14.25), (cx + r, cy)),
        circle_arc(cx, cy, r, 0, -270),
        line((cx, cy + r), (13.35, cy + r)),
    )
    add('redirect', 'square',
        ('U', 0, 0, loop_path),
        ('S', 0, 0, arrowhead((14.25, cy + r), 0, 2.5)),
        pivots=[(8, 8)], seated=False)

    add('repeat-plus', 'square',
        bend([(1.75, 6.5), (1.75, 3.75), (13.35, 3.75)], [0, 2, 0], 1), ('L', 1, 0, arrowhead((14.25, 3.75), 0, 2.25)),
        bend([(14.25, 9.5), (14.25, 12.25), (2.65, 12.25)], [0, 2, 0], 2), ('L', 2, 0, arrowhead((1.75, 12.25), 180, 2.25)),
        *plus(8, 8, 1.5, part=0),
        pivots=[(8, 8), (8, 4), (8, 12)], seated=False)

    quill = _quill(tip=-2.75, end=9.25)
    barrel = grow(bar((9.5, 6.5), (16, 0), 3.0, False), 2.5 - AIR)
    back, head = round_arrow(r=6.25, start=38, tip=14, arm=3.25, left=True)
    ring_cut = rails(0, trim(back, barrel))
    add('rewrite', 'disc',
        *ring_cut,
        ('S', 0, 0, head),
        *plates(1, quill),
        pivots=[(8, 8), (8, 8)],
        solid=(*ring_cut, ('S', 0, 0, head), *plates(1, quill)),
        seated=False)

    lines_ = [pen((1.75, 4.75), (8.25, 4.75)), pen((1.75, 8.75), (6.0, 8.75))]
    p_body, _, p_mass, p_slit = lead()
    add('text-edit', 'square', *lines_, ('B', 1, 5, p_body),
        pivots=[(8, 8), (10.25, 11.5)],
        solid=(*lines_, *plates(1, *apart(ease(cut(p_mass, p_slit), .25)))), seated=False)

    c1, c2 = ring_(4.0, 4.25, 2.25), ring_(4.0, 11.75, 2.25)
    back_line = bend([(8.5, 11.75), (14.0, 11.75), (14.0, 4.25), (9.4, 4.25)], [0, 2, 2, 0], 1)
    add('reorder', 'square', c1, c2, back_line, ('L', 1, 0, arrowhead((8.5, 4.25), 180, 2.25)),
        pivots=[(8, 8), (12.25, 8)], seated=False)

    b_top = box(1.5, 2.0, 6.0, 6.5, 1.0)
    b_bot = box(1.5, 8.75, 7.5, 14.0, 1.25)
    up_arr = [('L', 1, 0, [(12.25, 13.75), (12.25, 3.15)]), ('L', 1, 0, arrowhead((12.25, 2.25), -90, 2.5))]
    add('blocks-sort-asc', 'square', *shell(0, b_top), *shell(0, b_bot), *up_arr, pivots=[(8, 8), (12.25, 8)],
        solid=(*plates(0, b_top, b_bot), *up_arr), seated=False)

    b_top_d = box(1.5, 2.0, 7.5, 7.25, 1.25)
    b_bot_d = box(1.5, 9.5, 6.0, 14.0, 1.0)
    dn_arr = [('L', 1, 0, [(12.25, 2.25), (12.25, 12.85)]), ('L', 1, 0, arrowhead((12.25, 13.75), 90, 2.5))]
    add('blocks-sort-desc', 'square', *shell(0, b_top_d), *shell(0, b_bot_d), *dn_arr, pivots=[(8, 8), (12.25, 8)],
        solid=(*plates(0, b_top_d, b_bot_d), *dn_arr), seated=False)

    track = box(1.5, 0.75, 14.5, 7.75, 3.5)
    kx, ky, kr = 11.0, 4.25, 1.0
    knob = bead(6.0, 12.5, 2.0, part=2)
    add('controls', 'square',
        *shell(0, track), bead(kx, ky, kr, part=1),
        ('S', 0, 0, [(1.75, 12.5), (3.5, 12.5)]), ('S', 0, 0, [(8.5, 12.5), (14.25, 12.5)]), knob,
        pivots=[(8, ky), (kx, ky), (6.0, 12.5)],
        solid=(*plates(0, cut(track, disc(kx, ky, kr + .5))),
               ('S', 0, 0, [(1.75, 12.5), (3.5, 12.5)]), ('S', 0, 0, [(8.5, 12.5), (14.25, 12.5)]), knob),
        seated=False)


def draw(add):
    _ai_and_marks(add)
    _heads_and_lasso(add)
    _search_and_cursor(add)
    _arrows_and_edit(add)
