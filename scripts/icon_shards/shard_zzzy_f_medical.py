"""Medical and heart icons (batch f): labware, pills, the star of life, and hearts."""
from math import sqrt

from icon_bodies import heart_line, little_heart, medical_cross
from icon_cut import apart, bar, box, common, cut, disc, ease, join, pen, plates, poly, round_, shell, solid, turn
from icon_geom import circle_arc, spin
from icon_parts import bend, curve, rim
from icon_shards.shard_ze_people_hands import flesh


def draw(add):
    # The jar begins at the height of its lip, as that of `flask`, so the neck comes out from under it without a step.
    jar, lip, level = ease(join(disc(8, 9.5, 5.5), box(5.75, 1, 10.25, 6, .25)), 1), pen((5, 1.75), (11, 1.75)), [(3.25, 9.75), (12.75, 9.75)]
    add('flask-round', 'square', *shell(0, jar), lip, pen(*level, part=1), pivots=[(8, 1.75), (8, 9.75)],
        solid=(*plates(0, ease(cut(jar, box(0, -2, 16, 1.5, 0)))), lip, ('G', 1, 0, level)), soft=True)

    # A capsule with its seam and a tablet with its score, both on one slant. The tablet is the solid piece.
    mid, spot = (6.5, 6.5), (12, 12)
    capsule = turn(box(3.5, -.5, 9.5, 13.5, 3), 45, mid)
    half = lambda y0, y1: ease(common(capsule, turn(box(0, y0, 14, y1, 0), 45, mid)))
    tablet = plates(1, *apart(ease(cut(disc(*spot, 3), turn(bar((6, 12), (18, 12)), 45, spot)), .25)))
    add('pills', 'square', *shell(0, capsule), pen(*spin([(3.75, 6.5), (9.25, 6.5)], 45, mid)), *tablet, pivots=[(8, 8), spot],
        solid=(*plates(0, half(-9, 6), half(7, 20)), *tablet), soft=True)

    # Drawn as `medical-cross` is, as one line round broad arms: with thin solid ones it was `asterisk`.
    arms = [p for a in range(0, 360, 60) for p in spin([(5.75, 1), (10.25, 1), (10.25, 8-2.25*sqrt(3))], a)], [1.25, 1.25, .25]*6
    add('star-of-life', 'square', rim(0, *arms), solid=plates(0, poly(*arms)))

    # hand-medical: EXACT same hand as hand-heart (shard_ze_people_hands.py) with medical cross
    hold = bend([(9.5, 11.25), (7.75, 11.25), (5.5, 9), (1.75, 9), (1.75, 14.25), (10, 14.25), (14.25, 10)],
                [0, .75, 1, 1, 1, 2, 0])
    under = round_((2.5, 9.75, 1.5), (5.25, 9.25, 1), (8, 10, -.5), (9.5, 11.25, .75), (8.25, 12.5, -.5),
                   (9.75, 12.5, -.5), (14.25, 10, .75), (9.75, 13, 2), (2.5, 13.5, 1.5))
    mc = medical_cross(10.25, 4, 3)
    add('hand-medical', 'square', hold, *mc, pivots=[(8, 8), (10.25, 4)],
        solid=(*plates(0, under), *mc), body=plates(0, flesh(hold)))

    # hearts: one big heart + one small heart beside it (no overlap)
    h_big = little_heart(5.75, 6.25, 2.5, 13.25)
    h_sm = little_heart(13, 2.5, 1.25, 6.75)
    add('hearts', 'square', *shell(0, h_big), *plates(1, h_sm),
        pivots=[(5.75, 9.75), (13, 4.25)],
        solid=(*plates(0, h_big), *plates(1, h_sm)), soft=True)

    # The smile is short enough to stand well off the sides, which come together there.
    whole, smile = heart_line(), circle_arc(8, 6.25, 2.75, 35, 145)
    add('heart-smile', 'square', ('V', 0, 0, whole), curve(0, smile),
        solid=(*plates(0, solid(whole)), ('Q', 0, (0, 0), smile)), soft=True)
