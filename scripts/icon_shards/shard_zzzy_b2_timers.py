"""Stopwatches and smartwatches with a mark, and the steps of 45 and 60 seconds."""
from icon_bodies import carved, cross, lightning, little_heart, play_mark, plus, tick
from icon_cut import box, common, cut, disc, ease, grow, pen, plates, poly, shell
from icon_geom import bearing, circle_arc, circle_line_tangent, line, round_arrow, stadium
from icon_parts import bend, curve


def pause_(x, y, h=2.0, gap=1.5, part=1):
    """Two vertical pause bars."""
    return [pen((x - gap, y - h), (x - gap, y + h), part=part), pen((x + gap, y - h), (x + gap, y + h), part=part)]


def _forty_five(x, foot=14.25):
    """45, as high as the figures of `forward-10`: the open 4 of `clock-24`, and a 5 whose bowl is lower than that of `forward-5`, so that a unit
    of white lies under its flag and another in its mouth."""
    left, top, r = x+7, foot-6, 1.75
    y = foot-r
    five = [('S', 0, 0, [(left+3.5, top), (left, top), (left, y-r)]), curve(0, line((left, y-r), (left+2, y-r)), circle_arc(left+2, y, r, -90, 150))]
    return [pen((x+2, top), (x, foot-2), (x+4.5, foot-2)), pen((x+3.25, foot-3.75), (x+3.25, foot)), *five]


def _sixty(x, foot=14.25):
    """60: the 6 is the one of `digit-6`, a bowl that a straight line leaves on its tangent, and the 0 that of `forward-30`."""
    bowl, tip = (x+2, foot-2), (x+2.75, foot-6)
    touch = min((circle_line_tangent(bowl, 2, tip, side) for side in (-1, 1)), key=lambda p: p[0])
    a = bearing(bowl, touch)
    return [curve(0, line(tip, touch), circle_arc(*bowl, 2, a, a-360)), ('U', 0, 0, stadium((x+8.5, foot-4), (x+8.5, foot-2), 2))]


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
    ends = [ease(common(strap, box(0, top, 16, foot, 0)), r) for top, foot, r in ((0, 4.5, .25), (11, 16, .5))]
    from icon_bodies import open_frame
    rm = room or disc(*pivot, 3.0)
    # (the wall under the face ends within the strap, or its round end stands out beside it)
    walls = [(k, p, 10, [(min(x, 7) if y == 12.5 else x, y) for x, y in pts]) for k, p, _, pts in open_frame(face, 5, rm)]
    body = ease(cut(poly(face, 2.5), grow(rm)), .5)
    rest = ease(cut(strap, box(0, 2.5, 16, 13.5, 0)), .25)
    add(name, 'square', *walls, *plates(0, *ends), *mark, pivots=[(8, 8), pivot],
        solid=(*plates(0, body, rest), *(solid_mark or mark)))


def draw(add):
    # timer-* with mark inside stopwatch dial
    body = _timer_body()
    add('timer-pause', 'upright', *body, *carved(pause_(8.0, 9.5, 1.75, 1.5)), pivots=[(8, 9.5)] * 2)
    add('timer-play', 'upright', *body, *plates(1, play_mark(6.5, 9.5, 3.75, 4.25)), pivots=[(8, 9.5)] * 2)
    add('timer-check', 'upright', *body, *carved(tick(8.0, 9.5, 0.75)), pivots=[(8, 9.5)] * 2)
    add('timer-plus', 'upright', *body, *carved(plus(8.0, 9.5, 1.75)), pivots=[(8, 9.5)] * 2)

    # smartwatch variants matching smartwatch-lock
    _smartwatch_left(add, 'smartwatch-check', tick(12.25, 11.5), (12.25, 11.5))
    _smartwatch_left(add, 'smartwatch-x', cross(12.25, 11.5), (12.25, 11.5))
    _smartwatch_left(add, 'smartwatch-charging', lightning(12.25, 11.5, 0.75), (12.25, 11.5))
    _smartwatch_left(add, 'smartwatch-heart', plates(1, little_heart(12.0, 10.75, 1.5, 6.5, .5)), (12.0, 11.25))
    # smartwatch-vibrate: smartwatch flanked by the waves of `vibrate`
    strap = poly([(6, 1), (10, 1), (10.5, 3.5), (10.5, 12.5), (10, 15), (6, 15), (5.5, 12.5), (5.5, 3.5)],
                 [.75, .75, 0, 0, .75, .75, 0, 0])
    ends = [ease(common(strap, box(0, y, 16, y + 4.5, 0)), .25) for y in (0, 11.5)]
    vf = box(4.25, 3.5, 11.75, 12.5, 2.0)
    buzz = [(1.75, 4.75), (2.5, 6.9), (1.75, 9.1), (2.5, 11.25)]
    waves = [bend(run, .5) for run in (buzz, [(16 - x, y) for x, y in buzz])]
    add('smartwatch-vibrate', 'square', *shell(0, vf), *plates(0, *ends), *waves, pivots=[(8, 8)],
        solid=(*plates(0, vf, ease(cut(strap, box(0, 2.5, 16, 13.5, 0)), .25)), *waves))

    # The arc of `back-10` over figures of its own. Its tail ends a little sooner beside the flag of the 5.
    for name, left, fives, sixes in (('back', True, 1.5, 1.75), ('forward', False, 2.5, 3)):
        for step, figures, start in (('45', _forty_five(fives), 192), ('60', _sixty(sixes), 188)):
            run, head = round_arrow(start=start, left=left)
            add(name + '-' + step, 'disc', *figures, ('U', 1, 0, run), ('S', 1, 0, head), pivots=[(8, 8)] * 2)
