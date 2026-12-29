"""One phone that folds like a book, in each way it is held: its outer screen ends sharp at the hinge, its corners are round."""
from icon_cut import box, disc, grow, poly

from .kit import Layer, Rim, cast, common, crown, fine, glow, lit, plate


def held(shape, back="alloy"):
    """The metal round a screen, and the black that is seen of the glass."""
    return [*plate(shape, back), crown(shape), Layer(grow(shape, -.3), "slot")]


def shown(shape, sun, inset=.68):
    """The picture on it, one on every screen: dusk, and a large round light that comes up."""
    view = grow(shape, -inset)
    return view, [Layer(view, "dusk"), *glow(*sun[:2], sun[2]*.3, sun[2], view, "gleam_faint", 24)]


def eye(x, y):
    """The camera in the outer screen."""
    return [Layer(disc(x, y, .62), "slot"), *fine(Layer(disc(x, y, .3), "lens"))]


def cameras(x, y, on, k=1.):
    """The two lenses on the back, and their lamp, on the one plate they share."""
    at = lambda u, v, r: disc(x+u*k, y+v*k, r*k)
    base = box(x, y, x+6.9*k, y+3.2*k, 1.6*k)
    out = [*cast(base, on), *plate(base, "silver"), lit(base), *fine(Layer(at(5.85, 1.6, .36), "brass_lit"))]
    for u in (1.6, 4.15):
        out += [*plate(at(u, 1.6, 1.15), "graphite"), Layer(at(u, 1.6, .78), "lens"), Layer(at(u-.28, 1.32, .24), "spark")]
    return out


def draw(add):
    body, spine = box(3.1, 1, 13.2, 15, [.35, 2.2, 2.2, .35]), box(2.6, 1.15, 5, 14.85, .5)
    view, art = shown(body, (8, 15.4, 8.4))
    add("foldable-phone", *plate(spine, "steel"), *cast(body, spine), *held(body), *art, Rim(view, "blue"), lit(view), *eye(11.3, 2.95))

    body, spine = box(2.8, 1, 12.9, 15, [2.2, .35, .35, 2.2]), box(11, 1.15, 13.4, 14.85, .5)
    add("foldable-phone-back", *plate(spine, "steel"), *cast(body, spine), *plate(body, "alloy"), Layer(grow(body, -.3), "paper"), crown(body), *cameras(3.75, 1.95, body))

    body = poly([(1, 2.3), (8, 3.9), (15, 2.3), (15, 13.7), (8, 12.1), (1, 13.7)], [2.1, 0, 2.1, 2.1, 0, 2.1])
    view, art = shown(body, (8, 14, 8))
    west, east = (common(view, box(a, 0, b, 16, 0)) for a, b in ((0, 8), (8, 16)))
    add("foldable-phone-half", *held(body), *art, Layer(west, "turn_away"), Layer(east, "turn_to"), Rim(view, "blue"), lit(view))

    body = box(1, 3, 15, 13, 2.1)
    view, art = shown(body, (8, 14, 8))
    west, east = (common(view, box(a, 0, b, 16, 0)) for a, b in ((6.6, 8), (8, 9.4)))
    add("foldable-phone-open", *held(body), *art, Layer(west, "crease_away"), Layer(east, "crease_to"), Rim(view, "blue"), lit(view))

    left, right = box(1, 3, 8, 13, [2.1, 0, 0, 2.1]), box(8, 3, 15, 13, [0, 2.1, 2.1, 0])
    hinge = box(7.55, 3, 8.45, 13, 0)
    view, art = shown(right, (11, 14, 6.4))
    add("foldable-phone-open-back", *plate(left, "alloy"), Layer(grow(left, -.3), "paper"), crown(left), *held(right), *art, Rim(view, "blue"), lit(view), *eye(13, 5.1), *plate(hinge, "steel"), *cameras(1.75, 3.8, left, .76))

    lid = box(2, 1.6, 14, 11, [2.1, 2.1, 0, 0])
    deck = poly([(2, 10.2), (14, 10.2), (15.1, 13.1), (15.1, 14.3), (.9, 14.3), (.9, 13.1)], [0, 0, .6, 1, 1, .6])
    top = poly([(2.35, 10.4), (13.65, 10.4), (14.7, 13.2), (1.3, 13.2)], [0, 0, .7, .7])
    keys = poly([(2.95, 10.4), (13.05, 10.4), (13.9, 12.7), (2.1, 12.7)], [0, 0, .5, .5])
    view, art = shown(lid, (8, 11, 8))
    add("foldable-phone-laptop", *held(lid), *art, Rim(view, "blue"), lit(view), *plate(deck, "alloy"), Layer(top, "slot"), Layer(keys, "deck_glass"), lit(keys))

    leg = poly([(2.6, 3), (5, 3), (7, 13), (1, 13)], [.4, 0, 0, 1.4])
    body = poly([(3.1, 3), (13.2, 3), (15.1, 13), (5, 13)], [.4, .4, 2, 2])
    view, art = shown(body, (10, 14, 7.4))
    add("foldable-phone-tent", *plate(leg, "graphite"), *cast(body, leg), *held(body), *art, Rim(view, "blue"), lit(view), *eye(12.9, 11.2))
