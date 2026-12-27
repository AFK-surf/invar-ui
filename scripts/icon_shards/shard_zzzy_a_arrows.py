"""Directional arrows, double arrows, chevrons in squares, menu and bottom-sheet arrows."""


from icon_bodies import carved
from icon_cut import apart, bar, box, cut, ease, pen, plates, poly, shell
from icon_geom import arrowhead, circle_arc, line, polar, spin
from icon_parts import bead, curve
from icon_shards.shard_r_arrows_shapes import turned
from icon_shards.shard_zc_text_math import SQUARE


def _s(part, *pts):
    return 'S', part, 0, list(pts)


def from_dot(add):
    # Rotated counterparts of step-out (dot on one side, arrow leaving horizontally).
    for name, s in (('left', 1), ('right', -1)):
        dx = 8 + s * 5.5
        start_x = 8 + s * 1.5
        tip_x = 8 - s * 6.25
        tail_x = tip_x + s * 0.9
        way = 180 if name == 'left' else 0
        add(f'arrow-{name}-from-dot', 'square',
            bead(dx, 8, 1.5),
            pen((start_x, 8), (tail_x, 8), part=1),
            ('L', 1, 0, arrowhead((tip_x, 8), way)),
            pivots=[(dx, 8), (tip_x, 8)])


def block_diagonals(add):
    # `arrow-block-up` turned by an eighth. Its head is a square corner there, so it is a little smaller, and its shaft is long enough to lead.
    up = [(8, -1.25), (16.25, 7), (11, 7), (11, 15.25), (5, 15.25), (5, 7), (-.25, 7)]
    for name, angle in (('up-right', 45), ('down-right', 135), ('down-left', 225), ('up-left', 315)):
        add(f'arrow-block-{name}', 'square', *shell(0, poly(spin(up, angle), [1.25, 1, .25, 1, 1, .25, 1])))


def parallel_arrows(add):
    # Two parallel same-direction arrows side by side.
    two_up = [p for i, x in enumerate((3.75, 12.25)) for p in (pen((x, 14.25), (x, 2.65), part=i), ('L', i, 0, arrowhead((x, 1.75), -90, 2.5)))]
    for name, angle in (('up', 0), ('right', 90), ('down', 180), ('left', 270)):
        add(f'arrows-{name}', 'square', *turned(angle, *two_up), pivots=[(8, 8)] * 2)


def shrink(add):
    # shrink: the two arrows of `expand`, each turned about.
    ways = ((9.75, 6.25), (14.25, 1.75), 135), ((6.25, 9.75), (1.75, 14.25), -45)
    add('shrink', 'square', *[p for i, (tip, tail, way) in enumerate(ways) for p in (
        pen(tail, polar(*tip, .9, way+180), part=i), ('L', i, 0, arrowhead(tip, way, 3)))], pivots=[(8, 8)]*2)


def double_chevrons(add):
    for name, angle in (('up', 0), ('right', 90), ('down', 180), ('left', 270)):
        # Two chevrons of one line want a unit of white between them, so they stand 3.75 apart and are a little narrower than the single one.
        c1, c2 = (spin([(5.75, y+2.25), (8, y), (10.25, y+2.25)], angle) for y in (5, 8.75))
        add(f'square-chevrons-{name}', 'square', SQUARE, *carved([_s(1, *c1), _s(1, *c2)], True), pivots=[(8, 8)] * 2)


def turns(add):
    # u-turn-right: horizontal mirror of u-turn.
    add('u-turn-right', 'square',
        curve(0, line((2.25, 14.25), (2.25, 6)), circle_arc(6.5, 6, 4.25, 180, 360), line((10.75, 6), (10.75, 11.85))),
        ('S', 0, 0, arrowhead((10.75, 12.75), 90, 3)))


def dashed(add):
    up = (
        pen((8, 14.25), (8, 12.25), part=0),
        pen((8, 9.5), (8, 7.25), part=0),
        pen((8, 4.5), (8, 2.65), part=0),
        ('L', 0, 0, arrowhead((8, 1.75), -90, 3.25)),
    )
    for name, angle in (('up', 0), ('right', 90), ('down', 180), ('left', 270)):
        add(f'arrow-{name}-dashed', 'square', *turned(angle, *up))


def implications(add):
    # Double-bar arrows: ⇐ ⇒ ⇔. The arms reach well past the two bars, or their ends are knobs on them.
    for name, left, right, arm in (('left', True, False, 4.75), ('right', False, True, 4.75), ('left-right', True, True, 4.25)):
        ends = 3.5 if left else 1.75, 12.5 if right else 14.25
        heads = [('L', 0, 0, arrowhead(tip, way, arm)) for on, tip, way in ((left, (1.75, 8), 180), (right, (14.25, 8), 0)) if on]
        add('arrow-double-'+name, 'square', *[_s(0, *[(x, y) for x in ends]) for y in (6.25, 9.75)], *heads)

    # equilibrium ⇌: two opposite half-arrows.
    add('equilibrium', 'square',
        _s(0, (1.75, 6.25), (14.25, 6.25)),
        _s(0, (11.25, 3.25), (14.25, 6.25)),
        _s(1, (14.25, 9.75), (1.75, 9.75)),
        _s(1, (4.75, 12.75), (1.75, 9.75)),
        pivots=[(8, 6.25), (8, 9.75)])


def ui_arrows(add):
    # menu-collapse / menu-expand: three lines on left + small arrow on right.
    lines = (
        pen((1.75, 3.75), (8.25, 3.75)),
        pen((1.75, 8.0), (8.25, 8.0)),
        pen((1.75, 12.25), (8.25, 12.25)),
    )
    add('menu-collapse', 'square', *lines,
        ('L', 1, 0, arrowhead((11.5, 8.0), 180, 2.5)),
        pivots=[(5, 8), (12, 8)])
    add('menu-expand', 'square', *lines,
        ('L', 1, 0, arrowhead((14.25, 8.0), 0, 2.5)),
        pivots=[(5, 8), (12, 8)])

    # The sheet is low in its phone, so the chevron has the rest of the screen and the size it has elsewhere.
    phone, low = box(2.5, 1, 13.5, 15, 2.75), 10.25
    parted = plates(0, *apart(ease(cut(phone, bar((1, low), (15, low))), .5)))
    for name, tip, tail in (('open', 5, 7.25), ('close', 7.25, 5)):
        chevron = carved([_s(1, (5.75, tail), (8, tip), (10.25, tail))], True)
        add('bottom-sheet-'+name, 'upright', *shell(0, phone), pen((3.5, low), (12.5, low)), *chevron, pivots=[(8, 8), (8, 6)],
            solid=(*parted, *chevron))


def draw(add):
    from_dot(add)
    block_diagonals(add)
    parallel_arrows(add)
    shrink(add)
    double_chevrons(add)
    turns(add)
    dashed(add)
    implications(add)
    ui_arrows(add)
