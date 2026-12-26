"""Calendars with a mark: a wide one fills the white under the band, a tall one stands over the lower right corner."""
from icon_bodies import ban, carved, dot, query, small_camera, small_cloud, small_moon, small_pin
from icon_cut import box, cut, disc, plates, poly, round_, shell
from icon_geom import circle_arc
from icon_parts import curve, drop
from icon_shards.shard_zm_dates_clocks import HEAD, LEFT, PEGS, bitten, dated, gives_way
from icon_shards.shard_zzzy_b2_clocks import hung_bell


def _bubble(y):
    """`chat` as a mark, nearly as wide as the camera."""
    return plates(1, poly([(4.75, y-2.25), (11.25, y-2.25), (11.25, y+1.5), (7, y+1.5), (4.75, y+2.75)], [1.5, 1.5, 1.5, .25, .5]))


def _grin(y):
    """The face of `smile` for a white that is wider than high: the mouth is part of a larger circle."""
    return [*dot(6, y), *dot(10, y), curve(1, circle_arc(8, y+.5, 3.25, 45, 135))]


def _fire(x, foot):
    """`flame` as a mark, 6 x 8, with the core it has in its solid: without one the two tongues over a round were a tulip."""
    whole = round_((x+.5, foot-7.5, .5), (x, foot-3, 3), (x-2.5, foot-5.5, .5), (x-1.25, foot-5.5, -.25))
    return plates(1, cut(whole, drop(x, foot-2.25, 1, foot-4.75, .5)))


def draw(add):
    # The white is centred on 9.75 and the page of the solid on 10.5: the mark is drawn once for each.
    for name, mark in (('chat', _bubble), ('video', lambda y: small_camera(8, y, 7, 4.5)), ('cloud', lambda y: small_cloud(8, y+.25))):
        dated(add, 'calendar-'+name, *mark(9.75), carves=carved(mark(10.5), whole=True))
    page, band = box(1.5, 3, 14.5, 15, 2.75), box(1.5, 3, 14.5, 6, [2.75, 2.75, .25, .25])
    add('calendar-smile', 'square', *shell(0, page), *plates(0, band), PEGS, *_grin(8), pivots=[(8, 8), (8, 9.75)],
        solid=(*plates(0, HEAD, box(1.5, 6.75, 14.5, 15, [.25, .25, 2.75, 2.75])), PEGS, *carved(_grin(8.75), whole=True)))

    corner = box(8.75, 7.5, 20, 20, 3)
    gives_way(add, 'calendar-question', query(11.75, 9.5, 1.75), (11.75, 9.5), box(9.25, 7, 20, 20, 2), sheet=LEFT)
    gives_way(add, 'calendar-pin', small_pin(12, 11, 3, 1.5), (12, 15), corner, sheet=LEFT)
    gives_way(add, 'calendar-moon', small_moon(12, 11.5, 3.25), (12, 11.5), corner, sheet=LEFT)
    gives_way(add, 'calendar-flame', _fire(12, 15), (12, 15), corner, sheet=LEFT)
    gives_way(add, 'calendar-bell', hung_bell(12, 10), (12, 7.25), corner, sheet=LEFT)
    ring, full = ban(11.25, 11.5)
    gives_way(add, 'calendar-block', ring, (11.25, 11.5), disc(11.25, 11.5, 4), sheet=bitten(11.25, 11.5, 4), filled=full)
