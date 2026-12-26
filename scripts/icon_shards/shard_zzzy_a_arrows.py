"""Directional arrows, double arrows, fan/converge arrows, chevrons in frames, menu and bottom-sheet arrows."""


from icon_bodies import RING, carved
from icon_cut import apart, bar, box, cut, ease, pen, plates, poly, shell
from icon_geom import arrowhead, circle_arc, line, spin
from icon_parts import bead, bend, curve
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
    # Matching arrow-block-right rotated by 45-degree diagonals, sized so rotated bbox fills ~13.5.
    up = [(8, 0.25), (15.75, 8.0), (11.25, 8.0), (11.25, 15.5), (4.75, 15.5), (4.75, 8.0), (0.25, 8.0)]
    for name, angle in (('up-right', 45), ('down-right', 135), ('down-left', 225), ('up-left', 315)):
        add(f'arrow-block-{name}', 'square', *shell(0, poly(spin(up, angle), [1, 1, .25, 1, 1, .25, 1])), seated=True)


def parallel_arrows(add):
    # Two parallel same-direction arrows side by side.
    two_up = (
        pen((4.0, 14.0), (4.0, 3.15), part=0),
        ('L', 0, 0, arrowhead((4.0, 2.25), -90, 2.5)),
        pen((12.0, 14.0), (12.0, 3.15), part=1),
        ('L', 1, 0, arrowhead((12.0, 2.25), -90, 2.5)),
    )
    for name, angle in (('up', 0), ('right', 90), ('down', 180), ('left', 270)):
        add(f'arrows-{name}', 'square', *turned(angle, *two_up), pivots=[(8, 8)] * 2)


def fans(add):
    # Three arrows fanning out cleanly from a shared origin at 45-degree spacing.
    fan_up = (
        pen((8, 13.75), (8, 3.15), part=0),
        ('L', 0, 0, arrowhead((8, 2.25), -90, 2.25)),
        pen((8, 13.75), (2.75, 8.5), part=1),
        ('L', 1, 0, arrowhead((2.1, 7.85), -135, 2.25)),
        pen((8, 13.75), (13.25, 8.5), part=2),
        ('L', 2, 0, arrowhead((13.9, 7.85), -45, 2.25)),
    )
    add('arrows-fan-up', 'square', *fan_up, pivots=[(8, 13.75)] * 3)
    add('arrows-fan-right', 'square', *turned(90, *fan_up), pivots=[(2.25, 8)] * 3)


def converge(add):
    # arrows-in: four solid inward-pointing triangles (4 marks total, opposite of move).
    parts = []
    for i, angle in enumerate((0, 90, 180, 270)):
        pts = spin([(8, 5.25), (10.75, 1.25), (5.25, 1.25)], angle)
        parts.extend(plates(i, poly(pts, [.5, .5, .5])))
    add('arrows-in', 'square', *parts, pivots=[(8, 8)] * 4)

    # shrink: two diagonal arrows pointing toward the centre (pair of expand).
    add('shrink', 'square',
        pen((14.25, 1.75), (9.9, 6.1), part=0),
        ('L', 0, 0, arrowhead((9.25, 6.75), 135, 2.5)),
        pen((1.75, 14.25), (6.1, 9.9), part=1),
        ('L', 1, 0, arrowhead((6.75, 9.25), -45, 2.5)),
        pivots=[(8, 8)] * 2)


def double_chevrons(add):
    for name, angle in (('up', 0), ('right', 90), ('down', 180), ('left', 270)):
        c1 = spin([(5.75, 7.5), (8.0, 5.25), (10.25, 7.5)], angle)
        c2 = spin([(5.75, 10.75), (8.0, 8.5), (10.25, 10.75)], angle)
        add(f'chevrons-{name}-circle', 'disc', RING, *carved([_s(1, *c1), _s(1, *c2)], True), pivots=[(8, 8)] * 2)
        add(f'square-chevrons-{name}', 'square', SQUARE, *carved([_s(1, *c1), _s(1, *c2)], True), pivots=[(8, 8)] * 2)


def paths_and_turns(add):
    # arrow-zigzag: two sharp bends ending with an arrow.
    add('arrow-zigzag', 'square',
        bend([(1.75, 12.25), (5.5, 4.75), (9.5, 11.25), (13.35, 4.25)], [0, .75, .75, 0]),
        ('L', 0, 0, arrowhead((13.9, 3.35), -62, 2.5)))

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
    # Double-bar arrows: ⇐ ⇒ ⇔.
    add('arrow-double-right', 'square',
        _s(0, (1.75, 5.75), (11.75, 5.75)),
        _s(0, (1.75, 10.25), (11.75, 10.25)),
        ('L', 0, 0, arrowhead((14.25, 8.0), 0, 3.75)))
    add('arrow-double-left', 'square',
        _s(0, (14.25, 5.75), (4.25, 5.75)),
        _s(0, (14.25, 10.25), (4.25, 10.25)),
        ('L', 0, 0, arrowhead((1.75, 8.0), 180, 3.75)))
    add('arrow-double-left-right', 'square',
        _s(0, (4.25, 5.75), (11.75, 5.75)),
        _s(0, (4.25, 10.25), (11.75, 10.25)),
        ('L', 0, 0, arrowhead((1.75, 8.0), 180, 3.25)),
        ('L', 0, 0, arrowhead((14.25, 8.0), 0, 3.25)))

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

    # bottom-sheet-open / bottom-sheet-close: phone frame split into top and bottom panels + up/down arrow.
    frame = box(2.5, 1.0, 13.5, 15.0, 2.25)
    split_solid = apart(ease(cut(frame, bar((1, 8.25), (15, 8.25))), 0.5))
    mid_line = pen((3.5, 8.25), (12.5, 8.25))
    up_arrow = ('L', 1, 0, arrowhead((8.0, 4.25), -90, 1.5))
    dn_arrow = ('L', 1, 0, arrowhead((8.0, 12), 90, 1.5))
    add('bottom-sheet-open', 'upright',
        *shell(0, frame),
        mid_line,
        *carved([up_arrow], True),
        pivots=[(8, 8), (8, 5.25)],
        solid=(*plates(0, *split_solid), *carved([up_arrow], True)))
    add('bottom-sheet-close', 'upright',
        *shell(0, frame),
        mid_line,
        *carved([dn_arrow], True),
        pivots=[(8, 8), (8, 11.75)],
        solid=(*plates(0, *split_solid), *carved([dn_arrow], True)))


def draw(add):
    from_dot(add)
    block_diagonals(add)
    parallel_arrows(add)
    fans(add)
    converge(add)
    double_chevrons(add)
    paths_and_turns(add)
    dashed(add)
    implications(add)
    ui_arrows(add)
