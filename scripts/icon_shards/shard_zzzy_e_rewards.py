"""Tickets, stars, rewards, sparkles, and fitness icons (E shard)."""
from icon_bodies import BOOKMARK, play_mark, sparkle
from icon_cut import AIR, apart, box, cut, disc, ease, grow, pen, plates, poly, rails, ribbon, shell, turn
from icon_geom import fillet_chain
from icon_parts import bend, leaned, star, yielding
from icon_shards.shard_zq_money import TICKET


def draw(add):
    # ---- Ticket family (TICKET.holds) ----
    TICKET.holds(add, 'ticket-play', *plates(1, play_mark(6.5, 8, 3.5, 4)))
    TICKET.holds(add, 'ticket-star', *plates(1, star(8, 8, 3, .5)))
    # ticket-torn: the whole ticket and one tear from edge to edge, as `heart-broken` has it. Two halves apart were two small boxes
    tear, slip = [(6.75, 6.75), (9.25, 9.25)], TICKET.shape()
    add('ticket-torn', 'tray', TICKET.wall(), bend([(8.75, 3.75), *tear, (7.25, 12.25)], [0, .5, .5, 0]), pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(slip, ribbon(fillet_chain([(10.75, .75), *tear, (5.25, 15.25)], [0, .5, .5, 0]), AIR)), .5))))

    # tickets: one whole ticket and the edge of the next over it, as `user-stack`
    slip = ease(cut(box(1, 4.5, 15, 14.5, 1.5), disc(1, 9.5, 1.5), disc(15, 9.5, 1.5)), .25)
    stub, next_ = [disc(10.25, y, .75) for y in (8, 11)], pen((4, 2.25), (12, 2.25), part=1)
    add('tickets', 'square', *shell(0, slip), *plates(0, *stub), next_, pivots=[(8, 9.5), (8, 2.25)],
        solid=(*plates(0, cut(slip, *stub)), next_))

    # ---- Stars ----
    # stars-three: as large as three stand with a unit of white between them
    spots = (8, 4.75), (4.25, 11.25), (11.75, 11.25)
    add('stars-three', 'square', *[row for i, at in enumerate(spots) for row in plates(i, star(*at, 4, corner=.5))], pivots=list(spots))

    # ---- *-sparkle ----
    # gift-sparkle: `gift` a little lower, with one bow, so the sparkle stands free over its lid
    lid, wrap, at = pen((1.75, 7.5), (13, 7.5), part=0), box(2.25, 9.25, 7, 14.5, [.25, .25, .25, 2]), (12.5, 2.75)
    rwrap = box(8, 9.25, 12.75, 14.5, [.25, .25, 2, .25])
    loop = [(7.5, 7.5), (5.75, 3.5), (2.75, 3.5), (2.75, 7.5), (6, 7.5)]
    lbow = ('U', 0, 0, fillet_chain(loop, [0, 1, 2, 2, 0]))
    add('gift-sparkle', 'square',
        bend([(3, 7.5), (3, 13.75), (12, 13.75), (12, 7.5)], [0, 1.5, 1.5, 0]),
        ('G', 0, 0, [(7.5, 7.5), (7.5, 13.5)]), lid, lbow,
        *plates(1, sparkle(*at)),
        pivots=[(7.5, 11.5), at],
        solid=(*plates(0, wrap, rwrap), lid, lbow, *plates(1, sparkle(*at))))

    # bookmark-sparkle: circular arc bite following the sparkle (not square corner!)
    sp_room = disc(12.25, 3.5, 3)
    strip = poly([(3, 1), (13, 1), (13, 15 + 2**.5), (8, 10 + 2**.5), (3, 15 + 2**.5)], [2, 2, 1, 1, 1])
    add('bookmark-sparkle', 'upright',
        *rails(0, yielding(strip, sp_room)),
        *plates(1, sparkle(12.25, 3.5)),
        pivots=[BOOKMARK.pivot, (12.25, 3.5)],
        solid=(*plates(0, ease(cut(strip, grow(sp_room)), .5)),
               *plates(1, sparkle(12.25, 3.5))))

    # ---- Fitness ----
    # barbell: known by its long bar, most of it bare between two thin discs. On the diagonal it has that length
    add('barbell', 'square', leaned(0, (-.5, 8), (16.5, 8), angle=-45),
        *plates(1, *[turn(box(x-1, 4.25, x+1, 11.75, .75), -45) for x in (2.5, 13.5)]), pivots=[(8, 8), (8, 8)])
