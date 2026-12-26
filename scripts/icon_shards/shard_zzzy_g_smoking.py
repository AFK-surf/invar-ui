"""Smoking and tobacco icons."""
from icon_cut import SLASH, box, cut, disc, ease, pen, plates, poly, shell
from icon_parts import bend, drop, wisp


def draw(add):
    # Smoking pipe: curved stem sloping down to upright bowl, rising smoke wisp.
    bowl = box(9.75, 8.25, 14.5, 14.5, [.5, .5, 2.25, 2.25])
    stem = bend([(1.75, 7.25), (4.5, 13), (10.5, 13)], [0, 3, 0])
    smoke = wisp(12.25, 3.75, 1, 1.5, 38)
    add('smoking-pipe', 'square', *shell(0, bowl), stem, smoke, pivots=[(8, 12.5), (12.25, 7.5)],
        solid=(*plates(0, bowl), stem, smoke))

    # Ashtray: open wide dish, resting cigarette, rising smoke wisp.
    dish = ('A', 0, 4, [(1.75, 10.5), (1.75, 14.25), (14.25, 14.25), (14.25, 10.5)])
    cig = pen((4.75, 8.5), (13.75, 5.75))
    smoke = wisp(13.25, 1.75, 1, 1.25, 26)
    add('ashtray', 'square', dish, cig, smoke, pivots=[(8, 13), (13.25, 5.5)],
        solid=(*plates(0, box(1.25, 10.25, 14.75, 14.5, [.5, .5, 2, 2])), cig, smoke))


    # Vape: slim vertical e-cigarette with mouthpiece and single round button.
    vbody = box(5, 5.5, 11, 14.75, 1.75)
    mouth = box(6.75, 1.5, 9.25, 4.5, [.75, .75, .25, .25])
    add('vape', 'narrow', *shell(0, vbody), *shell(0, mouth), *plates(0, disc(8, 10, .75)),
        pivots=[(8, 8)], solid=(*plates(0, cut(vbody, disc(8, 10, 1))), *plates(0, mouth)))

    # E-liquid: dropper bottle with pointed tip and droplet mark on label.
    ebot = box(4, 6.75, 12, 14.75, 1.5)
    ecap = poly([(6, 6.75), (7.25, 1.5), (8.75, 1.5), (10, 6.75)], [.25, .5, .5, .25])
    edrop = drop(8, 11, 1, 9.25, .5)
    add('e-liquid', 'upright', *shell(0, ebot), *shell(0, ecap), *plates(0, edrop), pivots=[(8, 8)],
        solid=(*plates(0, cut(ebot, edrop), ease(cut(ecap, box(0, 5.75, 16, 8, 0)), .25)),))

    # Smoke & smoke-off.
    add('smoke', 'square', wisp(4.75, 7.25, 1, 2.5, 78), wisp(10.75, 6.25, 2, 2.75, 78),
        pivots=[(8, 14), (4.75, 14.5), (10.75, 14.5)])
    add('smoke-off', 'square', wisp(3.25, 9.25, 1, 1.5, 48), wisp(12.25, 4.75, 2, 1.5, 48), SLASH,
        pivots=[(8, 14), (3.25, 14.5), (12.25, 14.5)])
