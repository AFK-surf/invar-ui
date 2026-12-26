"""Games, cards, dice, controllers, handhelds, shoulder buttons, and sticks (E shard)."""
from icon_bodies import carved, cross, hours, lightning, little_heart, low_bang, padlock, plus, small_cloud, small_cog, sparkle, tick
from icon_cut import bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, round_, shell, shift, turn
from icon_geom import circle_arc
from icon_parts import bend, curve, dome, steady, yielding
from icon_shards.shard_zzzy_a_letters import small_letters


def _mini_spade(cx, cy):
    return poly([
        (cx, cy - 3), (cx + 2.75, cy + .25), (cx + 2.5, cy + 1.5),
        (cx + 1, cy + 1.5), (cx + 1.5, cy + 3.25), (cx - 1.5, cy + 3.25),
        (cx - 1, cy + 1.5), (cx - 2.5, cy + 1.5), (cx - 2.75, cy + .25),
    ], [.5, .75, .75, .25, .25, .25, .25, .75, .75])


def _mini_club(cx, cy):
    return poly([
        (cx, cy - 3), (cx + 1.5, cy - 1.75), (cx + 1, cy - .5),
        (cx + 2.75, cy - .5), (cx + 2.75, cy + 1.5), (cx + .75, cy + 1.5),
        (cx + 1.5, cy + 3.25), (cx - 1.5, cy + 3.25), (cx - .75, cy + 1.5),
        (cx - 2.75, cy + 1.5), (cx - 2.75, cy - .5), (cx - 1, cy - .5),
        (cx - 1.5, cy - 1.75),
    ], [.75, .5, .25, .75, .75, .25, .25, .25, .25, .75, .75, .25, .5])


def _mini_diamond(cx, cy, rx=2.5, ry=3.5):
    return poly([(cx, cy - ry), (cx + rx, cy), (cx, cy + ry), (cx - rx, cy)], .5)


def _gamepad_pad(arch=(8, 12.75, -3)):
    return round_((5, 5.25, 3.25), (11, 5.25, 3.25), (12.75, 10.25, 2.25),
                  arch, (3.25, 10.25, 2.25))


def _gamepad_base(shift_y=0, **arch):
    pad = shift(_gamepad_pad(**arch), 0, shift_y)
    cross_d = ease(join(bar((4.25, 6.25 + shift_y), (7.25, 6.25 + shift_y), 1.25, False),
                        bar((5.75, 4.75 + shift_y), (5.75, 7.75 + shift_y), 1.25, False)))
    btn = disc(10.5, 6.25 + shift_y, 1)
    return pad, cross_d, btn


def _gamepad_holes(cross_d, btn):
    """Hollow counters for d-pad and button in the solid gamepad, matching native `gamepad`."""
    return (('Q', 0, 0, rail(cross_d[0], True)), ('Q', 0, 0, rail(btn[0], True)))


def _gamepad_badge(add, name, mark, turn_pt=(12.25, 12.25), room=None, solid_extra=()):
    """Gamepad body with bottom-right mark yielded cleanly out of the lower-right grip."""
    pad, cross_d, btn = _gamepad_base(shift_y=-1.25, arch=(8, 12.75, -3))
    # Half a unit up: over the higher marks the button ran into the cut.
    cross_d, btn = [shift(s, 0, -.5) for s in (cross_d, btn)]
    bite = room if room is not None else box(9.75, 9, 18, 18, .75)
    # A mark lower than the arch leaves the solid one sweep up from the grip, not a step in the middle of the belly.
    sweep = room if room is not None else box(6.5, 9, 18, 18, 3)
    add(name, 'tray', *rails(0, yielding(pad, bite)), *steady(0, cross_d), *plates(0, btn), *mark,
        pivots=[(8, 7.5), turn_pt],
        solid=(*plates(0, ease(cut(pad, grow(sweep)), .5)), *_gamepad_holes(cross_d, btn),
               *(solid_extra or mark)))


def draw(add):
    # ---- Standalone games ----
    # dominoes-falling: 3 matching solid tiles progressively leaning on a ground line
    ground = pen((2, 14.25), (14, 14.25))
    t1 = box(2.25, 6, 4.25, 13.5, .75)
    t2 = turn(box(5.25, 6, 7.25, 13.5, .75), 14, (6.25, 13.5))
    t3 = turn(box(8.25, 6.25, 10.25, 13.5, .75), 26, (9.25, 13.5))
    add('dominoes-falling', 'square', ground, *plates(0, t1), *plates(1, t2), *plates(2, t3),
        pivots=[(3, 13.5), (6.25, 13.5), (9.25, 13.5)],
        solid=(ground, *plates(0, t1), *plates(1, t2), *plates(2, t3)))


    # paper-boat: origami boat WITHOUT vertical crease line (trapezoid hull + center triangle)
    hull = poly([(1, 8.75), (15, 8.75), (12, 13.75), (4, 13.75)], [.5, .5, 1.25, 1.25])
    sail = poly([(8, 2.75), (11, 8), (5, 8)], [.75, .5, .5])
    boat_out = poly([(8, 2.75), (11.5, 8.75), (15, 8.75), (12, 13.75), (4, 13.75), (1, 8.75), (4.5, 8.75)],
                    [.75, .25, .5, 1.25, 1.25, .5, .25])
    add('paper-boat', 'tray', *shell(0, boat_out), pen((4.75, 8.75), (11.25, 8.75)),
        pivots=[(8, 12)],
        solid=plates(0, hull, sail))

    # ---- Playing cards: 4 suits ----
    card = box(2.5, 1, 13.5, 15, 1.75)
    sp = _mini_spade(8, 7.75)
    add('card-spade', 'upright', *shell(0, card), *plates(1, sp),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, sp)), *plates(1)))

    ht = little_heart(8, 7, 1.5, 7, .5)
    add('card-heart', 'upright', *shell(0, card), *plates(1, ht),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, ht)), *plates(1)))

    dm = _mini_diamond(8, 8, 2.5, 3.5)
    add('card-diamond', 'upright', *shell(0, card), *plates(1, dm),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, dm)), *plates(1)))

    cl = _mini_club(8, 7.75)
    add('card-club', 'upright', *shell(0, card), *plates(1, cl),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, cl)), *plates(1)))

    # ---- Playing cards: A, K, Q, J ----
    a_lines = carved([pen((5.5, 11), (8, 5), (10.5, 11), part=1),
                      pen((6.25, 9.25), (9.75, 9.25), part=1)], True)
    add('card-ace', 'upright', *shell(0, card), *a_lines, pivots=[(8, 8), (8, 8)])

    k_lines = carved([pen((5.75, 5), (5.75, 11), part=1),
                      pen((10.25, 5), (6.25, 8), (10.25, 11), part=1)], True)
    add('card-king', 'upright', *shell(0, card), *k_lines, pivots=[(8, 8), (8, 8)])

    add('card-queen', 'upright', *shell(0, card), *carved(small_letters()['q'], True), pivots=[(8, 8), (8, 8)])

    j_lines = carved([curve(1, circle_arc(7.5, 9, 2, 0, 180)),
                      pen((9.5, 5), (9.5, 9), part=1)], True)
    add('card-jack', 'upright', *shell(0, card), *j_lines, pivots=[(8, 8), (8, 8)])

    # ---- dice-pair / dice-roll ----
    back_d = box(1.25, 1.25, 9.75, 9.75, 2)
    front_d = box(6.25, 6.25, 14.75, 14.75, 2)
    fpips = [disc(*p, .75) for p in ((9.25, 9.25), (11.75, 11.75))]
    bpips = [disc(4.5, 4.5, .75)]
    add('dice-pair', 'square', *rails(1, yielding(back_d, front_d)), *plates(1, *bpips),
        *shell(0, front_d), *plates(0, *fpips),
        pivots=[(10.5, 10.5), (5.5, 5.5)],
        solid=(*plates(1, cut(ease(cut(back_d, grow(front_d)), .5), *bpips)),
               *plates(0, cut(front_d, *fpips))))

    rdie = turn(box(5, 4.75, 14.25, 14, 2.25), -10, (9.625, 9.375))
    rpips = [disc(*p, .75) for p in ((8.5, 8.25), (10.75, 10.5))]
    arcs = [pen((1.5, 6.25), (3, 6.25), part=1),
            pen((1.5, 9.5), (2.75, 9.5), part=1),
            pen((2.5, 3), (4.5, 3), part=1)]
    add('dice-roll', 'square', *shell(0, rdie), *plates(0, *rpips), *arcs,
        pivots=[(9.625, 9.375), (2.5, 6)],
        solid=(*plates(0, cut(rdie, *rpips)), *arcs))

    # ---- gamepad-* family (16 icons, ALL with hollow d-pad & button in solid!) ----
    pad, cross_d, btn = _gamepad_base(shift_y=1.25)
    holes = _gamepad_holes(cross_d, btn)
    cord = bend([(8, 3.75), (8, 1.5), (10.75, 1.5)], [0, 1, 0])
    add('gamepad-wired', 'square', cord, *shell(0, pad), *steady(0, cross_d), *plates(0, btn),
        pivots=[(8, 8.75)], solid=(cord, *plates(0, pad), *holes))

    # gamepad-wireless: ONE clean wave arc with clear AIR above gamepad body
    w_arc = curve(1, circle_arc(8, 4.75, 4, -130, -50))
    add('gamepad-wireless', 'square', w_arc, *shell(0, pad), *steady(0, cross_d), *plates(0, btn),
        pivots=[(8, 8.75), (8, 4.75)], solid=(w_arc, *plates(0, pad), *holes))

    _gamepad_badge(add, 'gamepad-charging', lightning(12.25, 11.75, .85), (12.25, 11.75), box(9.75, 7.25, 18, 18, .75))

    _gamepad_badge(add, 'gamepad-alert', low_bang(12.25, 11.75))
    _gamepad_badge(add, 'gamepad-check', tick(12, 12.25))
    _gamepad_badge(add, 'gamepad-x', cross(12.25, 12.25))
    _gamepad_badge(add, 'gamepad-plus', plus(12.25, 12.25))
    _gamepad_badge(add, 'gamepad-settings', small_cog(11.5, 11.25), (11.5, 11.25), disc(11.5, 11.25, 4))
    _gamepad_badge(add, 'gamepad-lock', padlock(12.25, 11.25), (12.25, 11.25), box(9.25, 7.25, 18, 18, .75))
    _gamepad_badge(add, 'gamepad-cloud', small_cloud(11.75, 12), (11.75, 12), box(6.5, 8.75, 18, 18, 3))
    _gamepad_badge(add, 'gamepad-sparkle', plates(1, sparkle(12.25, 11.75)), (12.25, 11.75))
    _gamepad_badge(add, 'gamepad-clock', hours(11, 11.25), (11, 11.25), disc(11, 11.25, 4.25))
    _gamepad_badge(add, 'gamepad-heart', plates(1, little_heart(12.25, 11.25, 1.5, 7, .5)), (12.25, 12))
    _gamepad_badge(add, 'gamepad-user',
                   plates(1, disc(12.25, 10.25, 1.25), dome(12.25, 14.5, 2.25)), (12.25, 12.25))

    # ---- gamepad-retro / handheld-classic ----
    rbody = box(1, 3.75, 15, 12.25, 3.5)
    rdpad = ease(join(bar((4, 8), (7.25, 8), 1.25, False),
                      bar((5.625, 6.375), (5.625, 9.625), 1.25, False)))
    rb1, rb2 = disc(10, 9, .75), disc(11.75, 7.25, .75)
    add('gamepad-retro', 'strip', *shell(0, rbody), *steady(1, rdpad), *plates(2, rb1, rb2),
        pivots=[(8, 8), (5.625, 8), (11.5, 8)],
        solid=(*plates(0, cut(rbody, rdpad, rb1, rb2)),))

    # handheld-classic: lower-right buttons well separated and clear of outer frame wall
    hbody = box(2, 1, 14, 15, 2)
    hscr = box(4.25, 3.25, 11.75, 7.5, .75)
    hdpad = ease(join(bar((4.25, 11.25), (7.25, 11.25), 1.25, False),
                      bar((5.75, 9.75), (5.75, 12.75), 1.25, False)))
    hb1, hb2 = disc(9.25, 10, .75), disc(10.75, 11.75, .75)
    add('handheld-classic', 'upright', *shell(0, hbody), *shell(0, hscr), *steady(1, hdpad),
        *plates(2, hb1, hb2),
        pivots=[(8, 8), (5.75, 11.25), (10, 10.875)],
        solid=(*plates(0, cut(hbody, hscr, hdpad, hb1, hb2)),))
