"""Things for pets."""
from icon_bodies import SHIELD
from icon_cut import cut, disc, plates, poly, round_, shell


def little_paw(x, y):
    """`paw` as a mark: its four toes and its three-cornered pad. With three toes and a round pad it was five dots."""
    pad = round_((x, y+.75, 1.25), (x+1.25, y+2, 1), (x-1.25, y+2, 1))
    return pad, *[disc(x+dx, y+dy, .75) for dx, dy in ((-2.75, -.25), (-1.25, -2), (1.25, -2), (2.75, -.25))]


def draw(add):
    # Pet food bag: its rolled top is a waist in the one outline, and the paw stands in open white under it.
    bag = poly([(2.25, 1.25), (13.75, 1.25), (13.75, 3), (13, 4.5), (14.75, 14.75), (1.25, 14.75), (3, 4.5), (2.25, 3)], [.75, .75, .75, .5, 2, 2, .5, .75])
    add('pet-food-bag', 'upright', *shell(0, bag), *plates(1, *little_paw(8, 9)), pivots=[(8, 8), (8, 9)],
        solid=plates(0, cut(bag, *little_paw(8, 9))))

    SHIELD.holds(add, 'paw-shield', *plates(1, *little_paw(8, 7.75)), turn=(8, 7.75))
