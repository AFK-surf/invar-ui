"""Money, cards, wallets, receipts and banknotes."""
from icon_bodies import CORNER, arrow, carved, crest, hours, little_heart, loupe, open_frame, padlock, plus, small_swap, sparkle, tick
from icon_cut import SLASH, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rails, shell
from icon_geom import circle_arc, line
from icon_parts import behind, curve, moored, star, yielding
from icon_shards.shard_zq_money import CARD, NOTE, RECEIPT, card_with, note_with, pocket
from icon_shards.shard_zzzc_people_homes import pencil_at


def small_key_badge(x, y, part=1):
    """The upright key of `shield-key` as a mark: ring, shaft and one tooth."""
    return [
        curve(part, circle_arc(x, y - 2.0, 1.75, -90, 270)),
        pen((x, y - 0.25), (x, y + 3.25), part=part),
        pen((x, y + 2.0), (x + 1.75, y + 2.0), part=part),
    ]


def credit_cards(add):
    # credit-card-off: card split cleanly at the diagonal strike (no crumb on stripe)
    c_body = [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]
    c_shape = poly(c_body, 2.5)
    c_top = ('A', 0, 10, [(5.5, 2.5), (15, 2.5), (15, 11.75)])
    c_bot = ('A', 0, 10, [(1, 5.25), (1, 13.5), (10.75, 13.5)])
    add('credit-card-off', 'tray', c_top, c_bot, pen((9.5, 6.25), (14, 6.25)), pen((2.0, 2.0), (14.0, 14.0), part=2),
        pivots=[(8, 8)],
        solid=(*plates(0, *apart(ease(cut(c_shape, bar((-2, 6.25), (18, 6.25))), .25))), SLASH))

    # credit-card-up / down
    for name, way in (('up', -90), ('down', 90)):
        card_with(add, 'credit-card-' + name, arrow(12.25, 11.75, way, 2.5, 2.5), box(9.0, 8.0, 20, 20, 1.0), (12.25, 11.75))

    # credit-card-swap: compact opposing horizontal swap arrows
    card_with(add, 'credit-card-swap', small_swap(11.75, 11.75, 2.25, 1.25), box(8.5, 8.0, 20, 20, 1.0), (11.75, 11.75))

    # credit-card-pen: shared pencil_at() mark
    mark, filled, way = pencil_at()
    slit, row = bar((-2, 5.5), (18, 5.5)), pen((4.75, 8.25), (6.75, 8.25))
    halves = apart(cut(ease(cut(poly(CARD, 2.75), grow(way), slit), .5), bar((4, 8.5), (7, 8.5))))
    add('credit-card-pen', 'square', *open_frame(CARD, 11, way), pen((2, 5.25), (14, 5.25)), row, *mark,
        pivots=[(8, 8), (10.25, 11.5)],
        solid=(*plates(0, *halves), *filled))

    # credit-card-search: shared loupe mark
    at, grip = (11.25, 11.25), (14.25, 14.25)
    card_with(add, 'credit-card-search', loupe(*at, 2.25, grip), disc(*at, 3.5), grip)

    # credit-card-clock: shared hours mark
    c_at = (11.25, 11.25)
    c_room = disc(*c_at, 4.25)
    # Under the stripe the card ends where the mark's room begins: what was left of it beside the stripe was a sliver.
    end = lambda x: box(x, 7.0, 20, 20, 0)
    slit, row = bar((-2, 5.5), (18, 5.5)), pen((3.75, 8.5), (5.5, 8.5))
    halves = apart(cut(ease(cut(poly(CARD, 2.75), grow(c_room), box(8.0, 5.5, 20, 20, 0), slit), .5), bar((3.25, 8.5), (5.5, 8.5))))
    add('credit-card-clock', 'square', *open_frame(CARD, 11, c_room, end(13)), pen((2, 5.25), (14, 5.25)), row, *hours(*c_at),
        pivots=[(8, 8), c_at],
        solid=(*plates(0, *halves), *hours(*c_at)))

    # credit-card-refresh: matching w-d2 database-refresh corner badge
    r_at = (11.0, 11.25)
    r_room = disc(*r_at, 3.5)
    slit, row = bar((-2, 5.5), (18, 5.5)), pen((4.25, 8.5), (5.5, 8.5))
    halves = apart(cut(ease(cut(poly(CARD, 2.75), grow(r_room), slit), .5), bar((3.75, 8.5), (5.5, 8.5))))

    # credit-card-sparkle: sparkle in upper right
    gem_at = (12.25, 3.75)
    gem = plates(1, sparkle(*gem_at))
    room = disc(*gem_at, 2.75)
    bay = box(8.25, -4, 20, 7.75, [0, 0, 0, 3.75])
    c2 = [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]
    c2_shape = poly(c2, 2.5)
    add('credit-card-sparkle', 'tray', *open_frame(c2, 10, room),
        pen((2, 6.25), (8.75, 6.25)), pen((4.75, 9.75), (7.0, 9.75)), *gem,
        pivots=[(8, 8), gem_at],
        solid=(*plates(0, *apart(ease(cut(c2_shape, bay, bar((-2, 6.5), (18, 6.5))), .5))), *gem))

    # credit-card-shield: outline shield matching `mail-shield`
    sh_at = (12.0, 11.25)
    sh = crest(12.0, 7.75, 15.0, half=3.0)
    sh_room = box(8.25, 7.75, 20, 20, 1.5)
    slit, row = bar((-2, 5.5), (18, 5.5)), pen((4.25, 8.5), (6.0, 8.5))
    halves = apart(cut(ease(cut(poly(CARD, 2.75), box(7.25, 5.5, 20, 20, 0), slit), .5), bar((3.75, 8.5), (6.0, 8.5))))
    add('credit-card-shield', 'square', *open_frame(CARD, 11, sh_room, end(13)), pen((2, 5.25), (14, 5.25)), row, *shell(1, sh),
        pivots=[(8, 8), sh_at],
        solid=(*plates(0, *halves), *plates(1, sh)))

    # credit-card-key: outline key badge (drop short row so card+stripe+4 key lines = 6 marks, 0 cut warnings!)
    k_at = (12.25, 11.5)
    k_room = box(9.75, 8.5, 20, 20, 1.5)
    slit = bar((-2, 5.5), (18, 5.5))
    halves = apart(ease(cut(poly(CARD, 2.75), grow(k_room), box(8.75, 5.5, 20, 20, 0), slit), .5))
    add('credit-card-key', 'square', *open_frame(CARD, 11, k_room, end(13)), pen((2, 5.25), (14, 5.25)), *small_key_badge(*k_at),
        pivots=[(8, 8), k_at],
        solid=(*plates(0, *halves), *small_key_badge(*k_at)))


def phones_and_cash(add):
    # smartphone-card: upright phone on left, card peeking out right
    phone = box(1.5, 1.0, 9.5, 15.0, 1.5)
    card = box(5.5, 4.0, 15.0, 12.0, 1.5)
    stripe = ('G', 1, 0, [(6.5, 7.5), (14.0, 7.5)])
    add('smartphone-card', 'square',
        *rails(0, yielding(phone, card, box(9.5, 0, 20, 20, 0))),
        *shell(1, card), stripe,
        pivots=[(5.5, 8.0), (9.5, 8.0)],
        solid=(*plates(0, ease(cut(phone, grow(card)), .25)),
               *plates(1, *apart(ease(cut(card, bar((4.5, 7.5), (16.0, 7.5))), .25)))))

    # banknotes: 3 staggered banknotes fanned cleanly
    b_front = box(1.0, 6.5, 11.0, 14.5, 1.75)
    b_mid = box(3.0, 4.0, 13.0, 12.0, 1.75)
    b_back = box(5.0, 1.5, 15.0, 9.5, 1.75)
    seal = disc(6.0, 10.5, 1.5)
    add('banknotes', 'square',
        *shell(0, b_front), *plates(0, seal),
        *rails(1, moored(b_mid, b_front)),
        *rails(2, moored(b_back, join(b_mid, b_front))),
        pivots=[(6.0, 10.5), (8.0, 8.0), (10.0, 5.5)],
        solid=(*plates(0, cut(b_front, seal)),
               *plates(1, *behind(b_mid, b_front)),
               *plates(2, *behind(b_back, join(b_mid, b_front)))))


def dollar_mark(x, y, r=1.0, w=1.5, part=1):
    """Dollar sign on the exact 0.25 ladder (no scaled fractional radii)."""
    g = lambda *pts: ('S', part, 0, list(pts))
    return [
        curve(part, line((x + w, y - 2 * r), (x - 0.25, y - 2 * r)),
              circle_arc(x - 0.25, y - r, r, -90, -270),
              line((x - 0.25, y), (x + 0.25, y)),
              circle_arc(x + 0.25, y + r, r, -90, 90),
              line((x + 0.25, y + 2 * r), (x - w, y + 2 * r))),
        g((x, y - 2 * r - 1.0), (x, y - 2 * r)),
        g((x, y + 2 * r), (x, y + 2 * r + 1.0)),
    ]


def wallets(add):
    # Match `wallet-plus/minus/check/x` exactly: white center beside clasp at (6.75, 9.5)
    (_, purse, full), note = pocket(4.5, 3.5, 2.25), plates(0, box(3, 1.5, 13, 3.5, [1, 1, .25, .25]))
    x, y = 6.75, 9.5
    add('wallet-up', 'tray', *purse, *note, *carved(arrow(x, y, -90, 2.0, 2.25)),
        pivots=[(8, 8), (x, y)], solid=(*full, *note, *carved(arrow(x, y, -90, 2.0, 2.25))))
    add('wallet-down', 'tray', *purse, *note, *carved(arrow(x, y, 90, 2.0, 2.25)),
        pivots=[(8, 8), (x, y)], solid=(*full, *note, *carved(arrow(x, y, 90, 2.0, 2.25))))
    st = star(x, y, 3, .5)
    add('wallet-star', 'tray', *purse, *note, *plates(1, st),
        pivots=[(8, 8), (x, y)], solid=(*full, *note, *carved(plates(1, st))))
    ht = little_heart(x, y - 0.5, 1.25, 5.5, .5)
    add('wallet-heart', 'tray', *purse, *note, *plates(1, ht),
        pivots=[(8, 8), (x, y)], solid=(*full, *note, *carved(plates(1, ht))))

    # Larger corner marks yielding lower-right of the wallet purse
    w_box = box(1, 4.5, 14.5, 14.5, 2.0)
    w_note = plates(0, box(3, 1.5, 12.5, 3.5, [1, 1, .25, .25]))

    def w_yield(name, mark, room, turn, solid_mark=None, ease_r=0.25, wall=()):
        body_solid = ease(cut(w_box, grow(room)), ease_r) if ease_r > 0 else cut(w_box, grow(room))
        add(name, 'square',
            *rails(0, yielding(w_box, room, *wall)), *w_note, *mark,
            pivots=[(8, 8), turn],
            solid=(*plates(0, body_solid), *w_note, *(solid_mark if solid_mark is not None else mark)))

    w_yield('wallet-swap', small_swap(11.75, 11.75, 2.25, 1.25), box(8.5, 8.0, 20, 20, 1.0), (11.75, 11.75), wall=[box(13.75, 0, 20, 20, 0)])
    c_at = (11.5, 11.5)
    w_yield('wallet-clock', hours(*c_at), disc(*c_at, 4.0), c_at, wall=[box(13.75, 0, 20, 20, 0)])
    l_at = (12.0, 11.0)
    w_yield('wallet-lock', padlock(*l_at), box(9.0, 6.75, 20, 20, 2.5), l_at)
    mark, filled, way = pencil_at()
    w_yield('wallet-pen', mark, way, (10.25, 11.5), filled)

    # wallet-sparkle: sparkle free in upper right above the wallet
    sp_at = (12.25, 3.25)
    gem = plates(1, sparkle(*sp_at))
    sp_note = plates(0, box(2.5, 1.5, 7.75, 3.5, [1, 1, .25, .25]))
    sp_room = box(9.5, -2, 20, 6.75, 2.5)
    w_pts = [(1, 4.5), (14.5, 4.5), (14.5, 14.5), (1, 14.5)]
    add('wallet-sparkle', 'square',
        *open_frame(w_pts, 8, sp_room), *sp_note, *gem,
        pivots=[(8, 8), sp_at],
        solid=(*plates(0, ease(cut(w_box, box(9.5, -2, 20, 7.5, 2.0)), .25)), *sp_note, *gem))


def receipts(add):
    x, y = RECEIPT.middle
    for name, way in (('up', -90), ('down', 90)):
        RECEIPT.holds(add, 'receipt-' + name, *arrow(x, y, way, 2.5, 2.5), turn=(x, y))
    RECEIPT.holds(add, 'receipt-dollar', *dollar_mark(x, y, 1.0, 1.5), turn=(x, y))
    RECEIPT.holds(add, 'receipt-sparkle', *plates(1, sparkle(x, y)), turn=(x, y))

    # Yielding corner marks: clock, search
    c_at = (11.5, 11.25)
    RECEIPT.yields(add, 'receipt-clock', *hours(*c_at), turn=c_at)
    s_at, grip = (11.0, 11.0), (14.25, 14.25)
    RECEIPT.yields(add, 'receipt-search', *loupe(*s_at, 2.25, grip), turn=grip, room=[disc(*s_at, 3.25)])


def coins_and_banknotes(add):
    # coin-dollar-up / down: coin ring yielding lower-right to up/down arrow
    for name, way in (('up', -90), ('down', 90)):
        at = (12.25, 12.25)
        room = box(9.25, 8.75, 20, 20, 2)
        d_mark = dollar_mark(6.0, 7.5, 1.0, 1.25, part=0)
        add('coin-dollar-' + name, 'disc',
            *rails(0, yielding(disc(8, 8, 7), room)),
            *d_mark,
            *arrow(*at, way, 2.25, 2.25),
            pivots=[(8, 8), at],
            solid=(*plates(0, ease(cut(disc(8, 8, 7), grow(room)), .5)), *carved(d_mark, True), *arrow(*at, way, 2.25, 2.25)))

    # banknote-plus / check (reuse note_with from shard_zq_money!)
    note_with(add, 'banknote-plus', plus(*CORNER))
    note_with(add, 'banknote-check', tick(11.875, CORNER[1]))
    # banknote-lock: seal disc shifted left so no tip collision with lock room
    l_at = (12.0, 11.0)
    l_room = box(9.0, 6.75, 20, 20, 3.0)
    add('banknote-lock', 'square',
        *rails(0, yielding(poly(NOTE, 2.0), l_room)), *plates(0, disc(5.75, 6.0, 1.75)), *padlock(*l_at),
        pivots=[(8, 8), l_at],
        solid=(*plates(0, cut(ease(cut(poly(NOTE, 2.0), grow(l_room)), .5), disc(5.75, 6.0, 2.25))), *padlock(*l_at)))


def draw(add):
    credit_cards(add)
    phones_and_cash(add)
    wallets(add)
    receipts(add)
    coins_and_banknotes(add)
