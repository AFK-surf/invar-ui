"""Pet and animal icons."""
from math import dist, sqrt

from icon_bodies import SHIELD, heart_line
from icon_cut import (
    AIR, HALO, PEN, SLASH, bar, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, round_, shell, solid, trim, turn)
from icon_geom import circle_arc
from icon_parts import curve, ring_
from icon_shards.shard_zt_maps import pin


def _mini_paw(cx, cy, part=1):
    """Compact 3-toe paw mark on the .25 ladder with >= 0.75 air between toes and pad."""
    pad = disc(cx, cy + 1.25, 1.25)
    toes = [disc(cx + dx, cy + dy, .75) for dx, dy in ((-2.25, -1.25), (0, -2.0), (2.25, -1.25))]
    return plates(part, pad, *toes)


def _mini_paw_cut(cx, cy):
    pad = disc(cx, cy + 1.25, 1.25)
    toes = [disc(cx + dx, cy + dy, .75) for dx, dy in ((-2.25, -1.25), (0, -2.0), (2.25, -1.25))]
    return [pad, *toes]


def draw(add):
    # Bird flying: clean open gull wings silhouette.
    add('bird-flying', 'square',
        curve(0, circle_arc(4.94, 9.75, 3.5, 200, 331)),
        curve(0, circle_arc(11.06, 9.75, 3.5, 209, 340)),
        pivots=[(8, 9)])

    # Pet food bag: wider folded-top bag with paw mark.
    bag = poly([(2.75, 1.75), (13.25, 1.75), (14.25, 14.5), (1.75, 14.5)], [.75, .75, 1.75, 1.75])
    fold = pen((3, 4.75), (13, 4.75))
    add('pet-food-bag', 'upright', *shell(0, bag), fold, *_mini_paw(8, 9.75, part=1),
        pivots=[(8, 8), (8, 9.75)],
        solid=(*plates(0, cut(bag, *_mini_paw_cut(8, 9.75))), ('G', 0, 0, fold[3])))

    # Pet medal: single loop ribbon and roomy coin disc with paw print.
    ribbon_v = ease(poly([(5, 1), (11, 1), (11, 3.25), (5, 3.25)], [.75, .75, .25, .25]))
    coin = disc(8, 9.75, 5.5)
    add('pet-medal', 'upright', *shell(0, ribbon_v), *shell(1, coin), *_mini_paw(8, 10, part=1),
        pivots=[(8, 1), (8, 9.75)],
        solid=(*plates(0, ribbon_v), *plates(1, cut(coin, *_mini_paw_cut(8, 10)))))

    # Paw heart: exact `heart_line()` body with _mini_paw lowered into wide center.
    hl = solid(heart_line())
    add('paw-heart', 'square', *shell(0, hl), *_mini_paw(8, 8.75, part=1), pivots=[(8, 8), (8, 8.75)],
        solid=plates(0, cut(hl, *_mini_paw_cut(8, 8.75))))

    # Paw shield, paw pin, paw search.
    SHIELD.holds(add, 'paw-shield', *_mini_paw(8, 7.75, part=1), turn=(8, 7.75))
    pb = pin(8, 6.25, 5.75, 14.25)
    add('paw-pin', 'upright', *shell(0, pb), *_mini_paw(8, 6.5, part=1), pivots=[(8, 14.25), (8, 6.5)],
        solid=plates(0, cut(pb, *_mini_paw_cut(8, 6.5))))
    add('paw-search', 'square', ring_(7, 7, 5.5), pen((11, 11), (14.25, 14.25)),
        *_mini_paw(7, 7.25, part=1), pivots=[(8, 8), (7, 7.25)])

    # Paw off.
    heel = round_((8, 9.75, 2.5), (10.75, 12.5, 2.25), (8, 12.5 + sqrt(6.25 ** 2 - 2.75 ** 2), -4), (5.25, 12.5, 2.25))
    toes = [turn(bar((x, y - 1.75), (x, y + 1.75), 2.5), t, (x, y))
            for x, y, t in ((2.5, 8.25, -20), (5.75, 3.5, -8), (10.25, 3.5, 8), (13.5, 8.25, 20))]
    halves = [run for run in trim(rail(heel[0], True), join(bar((0, 0), (16, 16), PEN + 2 * AIR), grow(toes[0], HALO))) if sum(map(dist, run[::3], run[3::3])) > 5]
    add('paw-off', 'square', *rails(0, halves), *plates(0, *toes), SLASH, pivots=[(8, 8)], solid=(*plates(0, heel, *toes), SLASH))
