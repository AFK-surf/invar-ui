"""The house and the page with more marks. In a house a mark takes the place of the door; on a page and a note a larger one stands before a corner."""
from icon_bodies import LEAF, before, cross, dot, little_heart, medical_cross, sparkle
from icon_cut import apart, box, cut, disc, ease, fold, join, grow, pen, plates, poly, rails, solid
from icon_geom import circle_arc, gear_from_circles
from icon_parts import bend, curve, star, yielding
from icon_shards.shard_zzzc_people_homes import HOME


def tack(x, top, part=1):
    """A push pin as a mark over a corner, 6.5 x 8.5: a head, a body that widens to its collar, a needle. It stands: leaning to the upper right
    over an open corner it was the arrow of `external-link` at 16 px."""
    body = ease(join(box(x-2.25, top, x+2.25, top+1.5, .75), box(x-3.25, top+3, x+3.25, top+4.5, .75),
                     poly([(x-1.5, top+.5), (x+1.5, top+.5), (x+2, top+3.5), (x-2, top+3.5)], 0)), .25)
    return [*plates(part, body), pen((x, top+3.5), (x, top+7.75), part=part)]


def three_bars(x, foot, *highs):
    """The bars of `file-chart` as a mark, `x` the middle one: as far from each other as there, the highest in the middle."""
    return [pen((x+i*2.875, foot), (x+i*2.875, foot-high), part=1) for i, high in zip((-1, 0, 1), highs)]


def homes(add):
    x, y = 8, 8.75
    HOME.holds(add, 'home-star', *plates(1, star(x, 9.25, 3.75, .5)), turn=(x, 9.25))
    HOME.holds(add, 'home-settings', *plates(1, cut(solid(gear_from_circles(x, 9.25, 6, 3.25, 2.5, .5, .75)), disc(x, 9.25, 1))), turn=(x, 9.25))
    HOME.holds(add, 'home-chart', *three_bars(x, 11.25, 2, 4.75, 3))
    HOME.holds(add, 'home-smile', *dot(x-1.75, 7.25, .75), *dot(x+1.75, 7.25, .75), ('U', 1, 0, circle_arc(x, 9, 2.25, 30, 150)))
    # The key lies in the wide half of the house, a unit and a half from either wall, with a ring that keeps its white.
    HOME.holds(add, 'home-key', curve(1, circle_arc(6.5, 9.25, 1.75, 0, 359)),
               bend([(8.25, 9.25), (11.25, 9.25), (11.25, 11.25)], [0, .25, 0], 1), turn=(6.5, 9.25))
    HOME.holds(add, 'home-medical', *medical_cross(x, y+.25))
    HOME.holds(add, 'home-sparkle', *plates(1, sparkle(x, y)), turn=(x, y))


def notes(add):
    # The sheet of `note-sparkle`, which gives way across from its fold: between wall and fold there is no white for a mark.
    sheet, ear = poly([(1.75, 2.25), (14.75, 2.25), (14.75, 10.75), (10.25, 15.25), (1.75, 15.25)], [2.25, 2.25, 1, 1, 2.25]), fold(0, 9.5, 10, 14, 14.5)
    corner = lambda right, low: box(-4, -4, right, low, [0, 0, 1.25, 0])
    for name, mark, turn, room, bay in (
            ('x', cross(3.75, 3.75, 2), (3.75, 3.75), disc(3.75, 3.75, 2.75), corner(7.5, 7.5)),
            ('heart', plates(1, little_heart(4, 2.5, 1.5, 6.75)), (4, 4), corner(6.75, 6.25), corner(7.75, 7.25))):
        add('note-'+name, 'square', *rails(0, yielding(sheet, room)), ear, *mark, pivots=[(8, 8), turn],
            solid=(*plates(0, *apart(ease(cut(sheet, bay), .5))), ear, *mark))


def files(add):
    # The pin stands before the corner, as the bin of `file-trash` does: in the white of the page its four steps were a blot. As there the
    # turned corner of the solid is cut square.
    x, top = 11.25, 6.75
    room = box(x-3.25, top, 20, 20, 1.5)
    before(add, 'file-pin', LEAF, tack(x, top), room, (x, 14.5), plate=ease(cut(LEAF.shape(), grow(room), box(11.5, -4, 20, 20)), .5))
    # Each corner has a dash that goes round it, and the two long sides one more. The gaps are as wide as the pen.
    add('file-dashed', 'upright',
        bend([(2.75, 4.25), (2.75, 1.75), (5, 1.75)], [0, 1.75, 0]),
        bend([(8, 1.75), (9.25, 1.75), (11.5, 4)], [0, 1, 0]),
        pen((13.25, 6.5), (13.25, 9.5)),
        bend([(13.25, 12.25), (13.25, 14.25), (9.5, 14.25)], [0, 1.75, 0]),
        bend([(6.5, 14.25), (2.75, 14.25), (2.75, 12.25)], [0, 1.75, 0]),
        pen((2.75, 9.5), (2.75, 7)), pivots=[(8, 8)])


def draw(add):
    homes(add)
    notes(add)
    files(add)
