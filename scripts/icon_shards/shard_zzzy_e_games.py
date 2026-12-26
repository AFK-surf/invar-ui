"""Cards, dice, controllers and a paper boat (E shard)."""
from icon_bodies import cross, little_heart, plus, tick
from icon_cut import bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, round_, shell, turn
from icon_geom import circle_arc, fillet_chain, polar
from icon_parts import bend, curve, steady, yielding


# The stem of the two black suits.
_STEM = poly([(7.75, 8), (8.25, 8), (9.75, 11.5), (6.25, 11.5)], [0, 0, .25, .25])


def _mini_spade():
    """`spade` as a mark: a point over two full rounds, on its stem."""
    return ease(join(round_((8, 4.75, .5), (9.5, 8.25, 1.5), (6.5, 8.25, 1.5)), _STEM), .25)


def _mini_club():
    """`club` as a mark: three circles of one size on that stem."""
    return ease(join(disc(8, 6.25, 1.5), disc(6.5, 8.5, 1.5), disc(9.5, 8.5, 1.5), poly([(8, 5.5), (9.5, 8.25), (6.5, 8.25)], 0), _STEM), .25)


def _mini_diamond(cx, cy, rx=2.5, ry=3.5):
    return poly([(cx, cy - ry), (cx + rx, cy), (cx, cy + ry), (cx - rx, cy)], .5)


# The one pad of the family. It stands low, so that what is said of it has the corner over its right shoulder.
_PAD = round_((5, 7.75, 3.25), (11, 7.75, 3.25), (12.75, 12.75, 2.25), (8, 15.25, -3), (3.25, 12.75, 2.25))
_CROSS = ease(join(bar((4.25, 8.75), (7.25, 8.75), 1.25, False), bar((5.75, 7.25), (5.75, 10.25), 1.25, False)))
_BUTTON = disc(10.25, 8.75, 1)
_AT = 12.25, 3.25


def _gamepad(add, name, mark, room=0, pivots=((8, 8), _AT)):
    """The pad with a mark in the upper right. It keeps both its grips, by which it is known, and gives up a shoulder: as much as a disc of
    `room` about the mark needs. Without `room` it is whole."""
    tools = [disc(*_AT, room)] if room else []
    add(name, 'square', *(rails(0, yielding(_PAD, *tools)) if room else shell(0, _PAD)), *steady(0, _CROSS), *plates(0, _BUTTON), *mark,
        pivots=list(pivots),
        solid=(*plates(0, ease(cut(_PAD, *map(grow, tools)), .5) if room else _PAD),
               *[('Q', 0, 0, rail(key[0], True)) for key in (_CROSS, _BUTTON)], *mark))


def draw(add):
    # paper-boat: a hull whose rim falls from both its tips to the middle, and the fold that stands up behind it
    keel, rounds = [(2, 7.25), (8, 9.75), (14, 7.25), (11.75, 13.75), (4.25, 13.75)], [.25, .5, .25, 1, 1]
    fold = [(4, 7.25+5/6), (8, 2), (12, 7.25+5/6)]
    hull = ease(grow(poly(keel, [.25, 0, .25, 1, 1]), .75), .25)
    sheet = grow(poly([(8, 2), (12.75, 9.25), (3.25, 9.25)], [.25, 0, 0]), .75)
    add('paper-boat', 'tray', ('U', 0, 0, fillet_chain(keel, rounds, True)), bend(fold, [0, .25, 0]),
        pivots=[(8, 12)], solid=plates(0, hull, ease(cut(sheet, grow(hull)), .5)))

    # ---- Playing cards: 4 suits ----
    card = box(2.5, 1, 13.5, 15, 1.75)
    sp = _mini_spade()
    add('card-spade', 'upright', *shell(0, card), *plates(1, sp),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, sp)), *plates(1)))

    ht = little_heart(8, 7, 1.5, 7, .5)
    add('card-heart', 'upright', *shell(0, card), *plates(1, ht),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, ht)), *plates(1)))

    dm = _mini_diamond(8, 8, 2.5, 3.5)
    add('card-diamond', 'upright', *shell(0, card), *plates(1, dm),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, dm)), *plates(1)))

    cl = _mini_club()
    add('card-club', 'upright', *shell(0, card), *plates(1, cl),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(card, cl)), *plates(1)))

    # ---- dice-pair / dice-roll ----
    # The one behind lies askew, as thrown: straight behind the other it was `copy` with dots.
    front_d, back_d = box(1, 6.25, 9.75, 15, 2.25), turn(box(5.75, 1, 14.75, 10, 2.25), 14, (10.25, 5.5))
    fpips, bpip = [disc(*p, .75) for p in ((4.25, 9.5), (6.5, 11.75))], disc(11.25, 4.5, .75)
    # Its wall ends before the lower corner, of which only a hook would be seen.
    add('dice-pair', 'square', *rails(1, yielding(back_d, front_d, box(9, 10.25, 20, 20, 0))), *plates(1, bpip),
        *shell(0, front_d), *plates(0, *fpips),
        pivots=[(5.375, 10.625), (11.5, 5.5)],
        solid=(*plates(1, ease(cut(back_d, grow(front_d), bpip), .5)), *plates(0, cut(front_d, *fpips))))

    # dice-roll: a die askew between two arcs, as a thing that shakes. Dashes behind it had no room to be lines
    die, middle = turn(box(3.625, 3.625, 12.375, 12.375, 2.25), -15), (8, 8)
    pips = [turn(disc(v, v, .75), -15) for v in (6.75, 9.25)]
    # Flatter than a circle about its middle would be, so that the white between is even.
    sway = [curve(1, circle_arc(*polar(*middle, 2.5, a+180), 9, a-15, a+15)) for a in (-15, 165)]
    add('dice-roll', 'square', *shell(0, die), *plates(0, *pips), *sway, pivots=[middle, middle],
        solid=(*plates(0, cut(die, *pips)), *sway))

    # ---- gamepad-* ----
    _gamepad(add, 'gamepad-wired', [bend([(8, 5), (8, 2.75), (12.25, 2.75), (12.25, 1.25)], [0, 1.25, 1.25, 0])], pivots=[(8, 8)])
    # The waves go out from the shoulder: over the whole pad one of them was a handle.
    spring = 10, 5.75
    _gamepad(add, 'gamepad-wireless', [curve(1, circle_arc(*spring, r, -85, -5)) for r in (2, 4.75)], 3, [(8, 8), spring])
    # `lightning` lower and wider: made smaller as it is, its three lines were a lump.
    _gamepad(add, 'gamepad-charging', [pen((13, 1.125), (10.75, 3.375), (13.75, 3.375), (11.5, 5.625), part=1)], 3)
    _gamepad(add, 'gamepad-check', tick(*_AT), 2.75)
    _gamepad(add, 'gamepad-x', cross(*_AT), 3)
    _gamepad(add, 'gamepad-plus', plus(*_AT), 2.75)

    # ---- gamepad-retro ----
    rbody = box(1, 3.75, 15, 12.25, 3.5)
    rdpad = ease(join(bar((4, 8), (7.25, 8), 1.25, False),
                      bar((5.625, 6.375), (5.625, 9.625), 1.25, False)))
    rb1, rb2 = disc(10, 9, .75), disc(11.75, 7.25, .75)
    add('gamepad-retro', 'strip', *shell(0, rbody), *steady(1, rdpad), *plates(2, rb1, rb2),
        pivots=[(8, 8), (5.625, 8), (11.5, 8)],
        solid=(*plates(0, cut(rbody, rdpad, rb1, rb2)),))
