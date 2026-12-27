"""Clothes: a vest, briefs and shirts."""
from icon_bodies import sparkle
from icon_cut import PEN, apart, bar, box, cut, disc, ease, grow, pen, plates, poly, rail, rails
from icon_geom import circle_arc
from icon_parts import bend, curve, rim, yielding


def both(half):
    """The left half of a garment, from its neck to its hem, and its mirror after it."""
    return [*half, *[(16-x, y) for x, y in reversed(half)]]


def draw(add):
    # The legs are cut out of the briefs by two large circles, and that is their silhouette. They begin a little under the waistband, or the
    # white between the two runs out in a needle.
    hem = ease(cut(box(1.75, 2.75, 14.25, 13.25, 0), disc(-1.25, 15, 7), disc(17.25, 15, 7)), .75)
    slip = grow(hem, PEN/2)
    add('briefs', 'square', ('U', 0, 0, rail(hem[0], True)), pen((1.75, 6.25), (14.25, 6.25)),
        solid=plates(0, *apart(ease(cut(slip, bar((0, 6), (16, 6))), .5))), soft=True)

    # The straps are the sides of the vest run on, one line each, and the neck hangs between them.
    sides, turns = both([(4.75, 1.75), (4.75, 5), (3, 8), (3, 14.25)]), [0, 2, 2, 1, 1, 2, 2, 0]
    vest = bend(sides, turns), curve(0, circle_arc(8, 2.75, 3.25, 0, 180))
    add('tank-top', 'upright', *vest, solid=(*vest, *plates(0, ease(cut(poly(sides, turns), disc(8, 2.75, 3), box(0, 0, 16, 4.75, 0)), .25))))

    # The collar is one V in open white, as on `jacket`, and the placket hangs from its point.
    polo = [(4.75, 1), (11.25, 1), (15.25, 3.75), (14, 8), (12, 8), (12, 14.5), (4, 14.5), (4, 8), (2, 8), (.75, 3.75)]
    front = cut(poly(polo, [1, 1, 1, 1, .25, 1, 1, .25, 1, 1]), poly([(3.25, 0), (12.75, 0), (8, 7.4)], [0, 0, .25]), bar((8, 5.5), (8, 10.5)))
    add('polo-shirt', 'square', rim(0, polo, [1, 1, .75, .75, .25, .75, .75, .25, .75, .75]),
        bend([(4.5, 1.75), (8, 6.25), (11.5, 1.75)], [0, .5, 0]), pen((8, 6.25), (8, 9.75)),
        solid=plates(0, ease(front, .5), poly([(5, 1), (11, 1), (8, 4.9)], .5)))

    # The sleeves and the trunk of `sweater`, with nothing on the chest. The arms part from the body higher up, for there is no row above them.
    neck = circle_arc(8, 1, 3, 165.5, 14.5)
    arm = [neck[0], (2.5, 2.75), (1.75, 12.25), (4.75, 12.25)]
    add('long-sleeve-shirt', 'square', bend(arm, [0, 1.25, .75, 0]), bend([(16-x, y) for x, y in arm], [0, 1.25, .75, 0]),
        bend([(4.75, 8.5), (4.75, 14.25), (11.25, 14.25), (11.25, 8.5)], [0, .75, .75, 0]), curve(0, neck),
        solid=(('B', 0, 4, both([(4.75, 1), (1.9, 2.25), (1, 13), (5, 13), (5, 15)])), ('Q', 0, 0, circle_arc(8, 1, 2.25, 0, 360)),
               *[('G', 0, 0, [(x, 8.5), (x, 12.5)]) for x in (4.75, 11.25)]))

    # `shirt` at its own size, open where the sparkle stands.
    tee = poly([(5.25, 1.5), (8, 4), (10.75, 1.5), (15.25, 4), (14, 8), (12, 8), (12, 14.5), (4, 14.5), (4, 8), (2, 8), (.75, 4)],
               [.75, 2, .75, 1, 1, .25, 1, 1, .25, 1, 1])
    spot = 12.25, 12
    mark, room = plates(1, sparkle(*spot)), disc(*spot, 3)
    add('shirt-sparkle', 'square', *rails(0, yielding(tee, room)), *mark, pivots=[(6, 8), spot], solid=(*plates(0, ease(cut(tee, grow(room)), .25)), *mark))
