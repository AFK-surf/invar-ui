"""Tickets, stars, rewards, sparkles, and fitness icons (E shard)."""
from icon_bodies import BOOKMARK, five_star, little_heart, loupe, note, play_mark, sparkle
from icon_cut import apart, bar, box, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, round_, shell, shift, turn
from icon_geom import fillet_chain
from icon_parts import bend, spark, star, yielding
from icon_shards.shard_zq_money import TICKET


def draw(add):
    # ---- Ticket family (TICKET.holds) ----
    # Over the corner, as `folder-music`: within the ticket the note was a blot.
    body, room = shift(TICKET.shape(), 0, -1), box(8.75, 6.25, 20, 20, [3.5, 0, 0, 0])
    add('ticket-music', 'square', *rails(0, yielding(body, room)), *note(12, 12.75), pivots=[TICKET.pivot, (12, 12.75)],
        solid=(*plates(0, ease(cut(body, grow(room)), .5)), *note(12, 12.75)))
    TICKET.holds(add, 'ticket-play', *plates(1, play_mark(6.5, 8, 3.5, 4)))
    TICKET.holds(add, 'ticket-heart', *plates(1, little_heart(8, 7.25, 1.25, 6, .5)))
    TICKET.holds(add, 'ticket-star', *plates(1, star(8, 8, 3, .5)))
    TICKET.holds(add, 'ticket-search', *loupe(7.5, 7.5, 1.5, (10, 10)), turn=(10, 10))
    TICKET.holds(add, 'ticket-sparkle', *plates(1, spark(8, 8, 2)))
    # `plane` laid along the ticket, its wings and its tail swept as there.
    wing = round_((8, 7.25, .5), (10.25, 9, .5), (8, 8.25, .5))
    jet = join(round_((8, 6, .75), (8, 10, .75)), wing, mirror(wing), round_((7, 10.75, .5), (8, 10, .5), (9, 10.75, .5)))
    TICKET.holds(add, 'ticket-plane', *plates(1, turn(ease(jet, .25), 90, (8, 8))))

    # ticket-torn
    lhalf = poly([(1.25, 3.25), (7.25, 3.25), (6.5, 6), (7.25, 8), (6.5, 10), (7.25, 12.75), (1.25, 12.75)],
                 [1.25, .25, .25, .25, .25, .25, 1.25])
    rhalf = turn(poly([(8.75, 3.25), (14.75, 3.25), (14.75, 12.75), (8.75, 12.75),
                       (9.5, 10), (8.75, 8), (9.5, 6)],
                      [.25, 1.25, 1.25, .25, .25, .25, .25]), 7, (11, 12))
    add('ticket-torn', 'tray', *shell(0, lhalf), *shell(1, rhalf),
        pivots=[(4, 8), (11, 12)], solid=plates(0, lhalf, rhalf))

    # tickets: two clear overlapping tickets (show top + left edges of back ticket in both)
    t_front = ease(cut(box(3.5, 5.75, 15, 14.25, 1.25), disc(3.5, 10, 1.25), disc(15, 10, 1.25)), .25)
    t_back_s = poly([(1, 1.75), (13, 1.75), (13, 4.75), (2.5, 4.75), (2.5, 10), (1, 10)],
                    [1.75, .75, .25, .25, .25, .75])
    add('tickets', 'tray', bend([(1.75, 9.25), (1.75, 2.5), (12.25, 2.5)], [0, 1.25, 0], 1),
        *shell(0, t_front),
        pivots=[(9.25, 10), (6.75, 6)],
        solid=(*plates(1, t_back_s), *plates(0, t_front)))

    # ---- Stars ----
    s_fast = ('B', 0, 3, [(5.25 + .6 * (x - 1), 2.75 + .6 * (y - 1.25)) for x, y in five_star()[0][3]])
    add('star-fast', 'square', s_fast,
        pen((1.25, 5.25), (3.5, 5.25), part=1),
        pen((1, 8), (3, 8), part=1),
        pen((1.25, 10.75), (3.5, 10.75), part=1),
        pivots=[(9.5, 8), (2.25, 8)])

    st_top = star(8, 4.5, 3.25, .5)
    st_l = star(4, 11.5, 3.25, .5)
    st_r = star(12, 11.5, 3.25, .5)
    add('stars-three', 'square', *plates(0, st_top), *plates(1, st_l), *plates(2, st_r),
        pivots=[(8, 4.5), (4, 11.5), (12, 11.5)])

    # ---- *-sparkle (reusing native gift, gem, heart, bookmark bodies!) ----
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

    # gem-sparkle: native `gem` silhouette yielding upper-right to sparkle
    # The gem stays whole, a little smaller: with a corner gone it was a bent wire.
    gem, at = poly([(3.25, 4.25), (9.25, 4.25), (12.25, 8.5), (6.25, 15), (.25, 8.5)], 1), (12.5, 3.25)
    add('gem-sparkle', 'square', *shell(0, gem), pen((1.5, 7.75), (11, 7.75)), *plates(1, spark(*at, 2.25)), pivots=[(6.25, 9), at],
        solid=(*plates(0, *apart(ease(cut(gem, bar((-3, 7.5), (17, 7.5))), .5))), *plates(1, spark(*at, 2.25))))

    # bookmark-sparkle: circular arc bite following the sparkle (not square corner!)
    sp_room = disc(12.25, 3.5, 3)
    ribbon = poly([(3, 1), (13, 1), (13, 15 + 2**.5), (8, 10 + 2**.5), (3, 15 + 2**.5)], [2, 2, 1, 1, 1])
    add('bookmark-sparkle', 'upright',
        *rails(0, yielding(ribbon, sp_room)),
        *plates(1, sparkle(12.25, 3.5)),
        pivots=[BOOKMARK.pivot, (12.25, 3.5)],
        solid=(*plates(0, ease(cut(ribbon, grow(sp_room)), .5)),
               *plates(1, sparkle(12.25, 3.5))))

    # ---- Fitness ----
    def _db_plates(angle):
        return (turn(box(1.25, 5.25, 3.75, 10.75, .75), angle, (8, 8)),
                turn(box(12.25, 5.25, 14.75, 10.75, .75), angle, (8, 8)))

    d1l, d1r = _db_plates(-45)
    d2l, d2r = _db_plates(45)
    add('dumbbells', 'square', *plates(0, d1l, d1r), pen((5.5, 10.5), (10.5, 5.5)),
        *plates(1, d2l, d2r), pen((5.5, 5.5), (10.5, 10.5), part=1),
        pivots=[(8, 8), (8, 8)])

    # barbell: ONE big plate + ONE small outer plate per side (reads as barbell, not H!)
    add('barbell', 'strip', pen((1.5, 8), (14.5, 8)),
        *plates(1,
                box(4.25, 3, 6.25, 13, .75), box(2, 5, 3.5, 11, .5),
                box(9.75, 3, 11.75, 13, .75), box(12.5, 5, 14, 11, .5)),
        pivots=[(8, 8), (8, 8)])
