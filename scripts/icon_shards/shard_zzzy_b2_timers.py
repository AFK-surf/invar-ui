"""Timer variants, hourglass-rotate/clock, smartwatch variants and forward/back 45/60."""
from icon_bodies import carved, cross, lightning, little_heart, play_mark, plus, small_flame, tick
from icon_cut import box, common, cut, disc, ease, grow, pen, plates, poly, shell
from icon_geom import circle_arc, round_arrow, stadium
from icon_parts import bend, curve
from icon_shards.shard_zzzy_b2_marks import b2_pause, b2_sleep


def _four(x, y, h=5.0, part=0):
    """Open-top 4 matching clock-24 / digit-4."""
    return [pen((x + 2.25, y - h), (x, y - 1.5), (x + 3.25, y - 1.5), part=part),
            pen((x + 2.25, y - h), (x + 2.25, y), part=part)]


def _five(left, foot, w=3.0, h=4.5, part=0):
    """Crisp digit 5 (icon_parts.numeral only implements 1, 2, 3)."""
    top = foot - h
    mid = top + h * 0.42
    right = left + w
    return [bend([(right, top), (left, top), (left, mid), (right - 0.5, mid),
                  (right, mid + 0.5), (right, foot - 0.5), (right - 0.5, foot), (left, foot)],
                 [0, .25, .25, .5, .5, .5, .5, 0], part)]


def _six(left, foot, w=3.0, h=4.5, part=0):
    """Crisp digit 6 (icon_parts.numeral only implements 1, 2, 3)."""
    top = foot - h
    mid = top + h * 0.44
    right = left + w
    return [bend([(right, top), (left + 0.5, top), (left, top + 0.75), (left, foot - 0.5),
                  (left + 0.5, foot), (right - 0.5, foot), (right, foot - 0.5),
                  (right, mid + 0.5), (right - 0.5, mid), (left, mid)],
                 [0, .5, .5, .75, .5, .5, .5, .5, .5, 0], part)]


def _timer_body(cx=8.0, cy=9.5, r=5.5):
    """Stopwatch ring + crown matching `timer`."""
    return [('C', 0, 0, [(cx, cy), (r, 0)]),
            pen((cx - 1.5, 1.75), (cx + 1.5, 1.75)),
            pen((cx, 1.75), (cx, cy - r + 0.75))]


def _smartwatch_left(add, name, mark, pivot=(12.0, 11.0), room=None, solid_mark=None):
    """Smartwatch shifted left matching `smartwatch-lock`."""
    mid = 5.5
    face = [(1, 3.5), (10, 3.5), (10, 12.5), (1, 12.5)]
    strap = poly([(mid - 2, 1), (mid + 2, 1), (mid + 2.5, 3.5), (mid + 2.5, 12.5),
                  (mid + 2, 15), (mid - 2, 15), (mid - 2.5, 12.5), (mid - 2.5, 3.5)],
                 [.75, .75, 0, 0, .75, .75, 0, 0])
    ends = [ease(common(strap, box(0, top, 16, top + 4.5, 0)), .25) for top in (0, 11.5)]
    from icon_bodies import open_frame
    rm = room or disc(*pivot, 3.0)
    walls = [(k, p, 10, pts) for k, p, _, pts in open_frame(face, 5, rm)]
    body = ease(cut(poly(face, 2.5), grow(rm)), .5)
    rest = ease(cut(strap, box(0, 2.5, 16, 13.5, 0)), .25)
    add(name, 'square', *walls, *plates(0, *ends), *mark, pivots=[(8, 8), pivot],
        solid=(*plates(0, body, rest), *(solid_mark or mark)))


def draw(add):
    # timer-{15,30,45,60} and hourglass-rotate dropped per review

    # timer-* with mark inside stopwatch dial
    body = _timer_body()
    add('timer-pause', 'upright', *body, *carved(b2_pause(8.0, 9.5, 1.75, 1.5)), pivots=[(8, 9.5)] * 2)
    add('timer-play', 'upright', *body, *plates(1, play_mark(6.5, 9.5, 3.75, 4.25)), pivots=[(8, 9.5)] * 2)
    add('timer-zap', 'upright', *body, *carved(lightning(8, 9.5, .65)), pivots=[(8, 9.5)] * 2)
    add('timer-flame', 'upright', *body, *carved(small_flame(8, 9.5)), pivots=[(8, 9.5)] * 2)
    add('timer-sleep', 'upright', *body, *carved(b2_sleep(8.0, 9.5, 1.75, 1.75)), pivots=[(8, 9.5)] * 2)
    add('timer-check', 'upright', *body, *carved(tick(8.0, 9.5, 0.75)), pivots=[(8, 9.5)] * 2)
    add('timer-plus', 'upright', *body, *carved(plus(8.0, 9.5, 1.75)), pivots=[(8, 9.5)] * 2)

    # timer-fast: stopwatch on right + 2 speed lines on left (6 marks total)
    cx = 10.25
    t_crown = [pen((cx - 1.5, 1.75), (cx + 1.5, 1.75))]
    t_stem = pen((cx, 1.75), (cx, 4.75))
    watch = curve(0, circle_arc(cx, 9.5, 4.75, -120, 120))
    lines = [pen((a, y), (b, y)) for a, b, y in ((4.75, 2.25, 7.0), (4.75, 1.75, 12.0))]
    hand = ('G', 1, 0, [(cx, 9.5), (cx + 1.5, 8.0)])
    add('timer-fast', 'square', *t_crown, t_stem, watch, *lines, hand, pivots=[(cx, 9.5), (cx, 9.5)])


    # smartwatch variants matching smartwatch-lock
    _smartwatch_left(add, 'smartwatch-check', tick(12.25, 11.5), (12.25, 11.5))
    _smartwatch_left(add, 'smartwatch-x', cross(12.25, 11.5), (12.25, 11.5))
    _smartwatch_left(add, 'smartwatch-charging', lightning(12.25, 11.5, 0.75), (12.25, 11.5))
    _smartwatch_left(add, 'smartwatch-heart', plates(1, little_heart(12.0, 10.75, 1.5, 6.5, .5)), (12.0, 11.25))
    # smartwatch-list: two short lines inside the watch face (no crown, matching siblings)
    sw_face = box(3.5, 3.5, 12.5, 12.5, 2.25)
    sw_strap = poly([(6, 1), (10, 1), (10.5, 3.5), (10.5, 12.5), (10, 15), (6, 15), (5.5, 12.5), (5.5, 3.5)],
                    [.75, .75, 0, 0, .75, .75, 0, 0])
    sw_ends = [ease(common(sw_strap, box(0, y, 16, y + 4.5, 0)), .25) for y in (0, 11.5)]
    sw_lines = [pen((6.75, y), (9.25, y), part=1) for y in (6.75, 9.25)]
    add('smartwatch-list', 'upright', *shell(0, sw_face), *plates(0, *sw_ends), *carved(sw_lines),
        pivots=[(8, 8), (8, 8)], seated=True,
        solid=(*plates(0, ease(cut(sw_face, box(6, 6.0, 10, 7.5, .5), box(6, 8.5, 10, 10.0, .5)), .25),
                               ease(cut(sw_strap, box(0, 2.5, 16, 13.5, 0)), .25)),))

    # smartwatch-vibrate: smartwatch flanked by wavy vibration arcs matching `vibrate`
    vf = box(4.25, 3.5, 11.75, 12.5, 2.0)
    buzz = [(1.75, 4.75), (2.5, 6.9), (1.75, 9.1), (2.5, 11.25)]
    waves = [bend(run, .5) for run in (buzz, [(16 - x, y) for x, y in buzz])]
    add('smartwatch-vibrate', 'square', *shell(0, vf), *plates(0, *sw_ends), *waves, pivots=[(8, 8)],
        solid=(*plates(0, vf, ease(cut(sw_strap, box(0, 2.5, 16, 13.5, 0)), .25)), *waves))

    # forward-45 / forward-60 / back-45 / back-60 matching back-30 / forward-30
    for name, left, x in (('back', True, 2.75), ('forward', False, 3.25)):
        run, head = round_arrow(start=188, left=left)
        way = ('U', 1, 0, run), ('S', 1, 0, head)
        add(name + '-45', 'disc', *_four(x, 14.25, 6.0), *_five(x + 5.75, 14.25, 3.25, 6.0, 0), *way, pivots=[(8, 8)] * 2)
        add(name + '-60', 'disc', *_six(x, 14.25, 3.25, 6.0, 0),
            ('U', 0, 0, stadium((x + 7.5, 10), (x + 7.5, 12.5), 1.75)), *way, pivots=[(8, 8)] * 2)
