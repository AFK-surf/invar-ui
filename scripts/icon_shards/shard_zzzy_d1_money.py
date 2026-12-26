"""Cards, wallets, receipts and banknotes."""
from icon_bodies import CORNER, arrow, carved, crest, hours, loupe, open_frame, plus, sparkle, tick
from icon_cut import SLASH, apart, bar, box, cut, disc, ease, grow, pen, plates, poly, rails, shell
from icon_parts import bend, yielding
from icon_shards.shard_zq_money import CARD, RECEIPT, card_with, note_with, pocket
from icon_shards.shard_zzzc_people_homes import pencil_at


def credit_cards(add):
    # The walls stop beside the strike, and the stripe begins under it, so no crumb of it lies beyond.
    card = poly([(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)], 2.5)
    slot = poly([(5, 5.75), (18, 5.75), (18, 6.75), (6, 6.75)], 0)
    add('credit-card-off', 'tray', bend([(1.75, 5.25), (1.75, 12.75), (9.75, 12.75)], [0, 1.75, 0]),
        bend([(3.5, 3.25), (14.25, 3.25), (14.25, 10.75)], [0, 1.75, 0]), pen((6.5, 6.25), (14, 6.25)), SLASH, pivots=[(8, 8)],
        solid=(*plates(0, *apart(ease(cut(card, slot), .25))), SLASH))

    for name, way in (('up', -90), ('down', 90)):
        card_with(add, 'credit-card-' + name, arrow(12.25, 11.75, way, 2.5, 2.5), box(9.0, 8.0, 20, 20, 1.0), (12.25, 11.75))

    # Down to the stripe the card is whole, and the pencil has all that is under it.
    mark, filled, way = pencil_at()
    band, low = box(1, 1, 15, 5, [2.75, 2.75, .25, .25]), box(1, 6, 15, 12, [.25, .25, 2.75, 2.75])
    add('credit-card-pen', 'square', ('A', 0, 11, [(6, 12), (1, 12), (1, 1), (15, 1), (15, 5)]), pen((2, 5.25), (14.25, 5.25)),
        pen((4.75, 8.25), (6.75, 8.25)), *mark, pivots=[(8, 8), (10.25, 11.5)],
        solid=(*plates(0, band, *apart(cut(ease(cut(low, grow(way)), .5), bar((4, 8.5), (7, 8.5))))), *filled))

    at, grip = (11.25, 11.25), (14.25, 14.25)
    card_with(add, 'credit-card-search', loupe(*at, 2.25, grip), disc(*at, 3.5), grip)
    card_with(add, 'credit-card-sparkle', plates(1, sparkle(12, 11.75)), box(8.75, 8.25, 20, 20, 3), (12, 11.75))

    # Under the stripe the card ends where the shield's room begins: a rest of it beside the stripe is a sliver.
    guard, room = crest(12.0, 7.75, 15.0, half=3.0), box(8.25, 7.75, 20, 20, 1.5)
    slit, row = bar((-2, 5.5), (18, 5.5)), pen((4.25, 8.5), (6.0, 8.5))
    halves = apart(cut(ease(cut(poly(CARD, 2.75), box(7.25, 5.5, 20, 20, 0), slit), .5), bar((3.75, 8.5), (6.0, 8.5))))
    add('credit-card-shield', 'square', *open_frame(CARD, 11, room, box(13, 7, 20, 20, 0)), pen((2, 5.25), (14, 5.25)), row, *shell(1, guard),
        pivots=[(8, 8), (12.0, 11.25)], solid=(*plates(0, *halves), *plates(1, guard)))


def wallets(add):
    # The white beside the clasp is where `wallet-plus` has its mark.
    (_, purse, full), lid, at = pocket(4.5, 3.5, 2.25), plates(0, box(3, 1.5, 13, 3.5, [1, 1, .25, .25])), (6.75, 9.5)
    for name, way in (('up', -90), ('down', 90)):
        mark = carved(arrow(*at, way, 2.0, 2.25))
        add('wallet-'+name, 'tray', *purse, *lid, *mark, pivots=[(8, 8), at], solid=(*full, *lid, *mark))

    # The clasp is what says wallet, so it stays, and the upper corner opens for the mark. The wall ends as the clasp.
    gem, slip = plates(1, sparkle(12.25, 3.5)), plates(0, box(2.5, 1.5, 8, 3.5, [1, 1, .25, .25]))
    purse_line = bend([(8, 5.25), (1.75, 5.25), (1.75, 14), (14.25, 14), (14.25, 8.25), (10.5, 8.25), (10.5, 11.5), (14.25, 11.5)],
                      [0, 1.5, 1.5, 1.5, .25, 1.5, 1.5, 0])
    purse_plate = poly([(1, 4.5), (8.75, 4.5), (8.75, 12.25), (15, 12.25), (15, 14.75), (1, 14.75)], [2.25, .5, 2.75, .5, 1.75, 2.25])
    add('wallet-sparkle', 'square', purse_line, *slip, *gem, pivots=[(8, 8), (12.25, 3.5)],
        solid=(*plates(0, purse_plate, box(9.75, 7.5, 15, 11.25, [1.75, .5, .5, 1.75])), *slip, *gem))


def receipts(add):
    at = RECEIPT.middle
    for name, way in (('up', -90), ('down', 90)):
        RECEIPT.holds(add, 'receipt-' + name, *arrow(*at, way, 2.5, 2.5), turn=at)
    RECEIPT.holds(add, 'receipt-sparkle', *plates(1, sparkle(*at)), turn=at)

    # A slip further to the left keeps one whole tooth and one row beside a mark over its corner.
    slip = poly([(1, 1), (12, 1), (12, 15), (9.25, 13), (6.5, 15), (3.75, 13), (1, 15)], [1.5, 1.5, .5, .75, .75, .75, .5])
    at, grip = (11.25, 11), (14.25, 14.25)
    walls = yielding(slip, disc(*at, 3), box(7.75, 11.5, 20, 20, 0))
    plate = cut(ease(cut(slip, box(7.25, 7, 20, 20, [4, 0, 0, 0])), .5), bar((4, 5.25), (8.5, 5.25)))
    add('receipt-search', 'square', *rails(0, walls), pen((4.25, 5.25), (8, 5.25)), *loupe(*at, 2.25, grip), pivots=[(8, 8), grip],
        solid=(*plates(0, plate), *loupe(*at, 2.25, grip)))
    at = 11.5, 10.75
    walls = yielding(slip, disc(*at, 4.25), box(7.75, 12, 20, 20, 0))
    plate = cut(ease(cut(slip, disc(*at, 5.25), box(7.25, 13, 20, 20, 0)), .25), bar((4, 5), (7.5, 5)))
    add('receipt-clock', 'square', *rails(0, walls), pen((4.25, 5), (7.25, 5)), *hours(*at), pivots=[(8, 8), at],
        solid=(*plates(0, plate), *hours(*at)))


def banknotes(add):
    # `banknote` whole, dots and all, and the edge of the next one over it, as `images-sparkle` has it. A seal alone in a frame is a camera.
    note, edge = box(1, 4.75, 15, 14.75, 2), pen((3.75, 2.25), (12.25, 2.25), part=1)
    seal = [disc(8, 9.75, 2), disc(4, 9.75, .75), disc(12, 9.75, .75)]
    add('banknotes', 'square', *shell(0, note), *plates(0, *seal), edge, pivots=[(8, 8)]*2,
        solid=(*plates(0, cut(note, disc(8, 9.75, 2.5), disc(3.5, 9.75, .75), disc(12.5, 9.75, .75))), edge))

    note_with(add, 'banknote-plus', plus(*CORNER))
    note_with(add, 'banknote-check', tick(11.875, CORNER[1]))


def draw(add):
    credit_cards(add)
    wallets(add)
    receipts(add)
    banknotes(add)
