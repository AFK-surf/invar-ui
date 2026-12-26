"""Batch 1: mail-*, phone-* and chats-* marked families."""
from icon_bodies import carved, little_heart, medical_cross, percent, query, tick
from icon_cut import SLASH, box, cut, ease, grow, plates, round_, shell
from icon_geom import arrowhead, fillet_chain
from icon_parts import bend
from icon_shards.shard_o_dates_talk import bubble, handset, letter
from icon_shards.shard_zzzc_people_homes import pencil_at


def mails(add):
    small, crease, slit = (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7)
    level = lambda x, y, r: round_((x, y, r), (20, y, r))

    h_mark = plates(1, little_heart(12, 11.25, 1.5, 6.75))
    letter(add, 'mail-heart', small, crease, slit, h_mark, box(8.75, 8.75, 20, 20, 2.5), turn=(12, 12.25))

    p_mark = percent(12.25, 12.0)
    letter(add, 'mail-percent', small, crease, slit, p_mark, level(12, 11.5, 4.0), turn=(12.25, 12.0))

    r_shaft = ('U', 1, 0, fillet_chain([(9.5, 11.25), (13.75, 11.25), (13.75, 14.25)], [0, 1.5, 0]))
    r_head = ('S', 1, 0, arrowhead((8.75, 11.25), 180, 2.25))
    letter(add, 'mail-reply', small, crease, slit, [r_shaft, r_head], box(8.0, 8.5, 20, 20, 2.0), turn=(11.5, 12.0))

    # mail-pen: envelope yielding lower right to shared pencil_at
    pen_, filled, _ = pencil_at(7.5, 15, 7.0)
    flat = (1, 1, 14.5, 11.5), (3.25, 5.5), (3.25, 4.75)
    def refilled_add(name, family, *parts, solid, **more):
        add(name, family, *parts, solid=(*solid[:len(solid)-len(pen_)], *filled), **more)
    letter(refilled_add, 'mail-pen', *flat, pen_, box(8.25, 7.25, 20, 20, 1.5), turn=(10.5, 11.25))


def phones_and_chats(add):
    receiver = ('V', 0, 0, handset())
    at = (12.0, 4.0)
    add('phone-heart', 'square', receiver, *plates(1, little_heart(12.0, 3.0, 1.5, 6.75)),
        pivots=[(8, 8), at])
    add('phone-question', 'square', receiver, *query(12.25, 2.25, 1.25),
        pivots=[(8, 8), (12.25, 3.75)])
    add('phone-medical', 'square', receiver, *medical_cross(12.0, 4.0),
        pivots=[(8, 8), at])
    # phone-off: diagonal handset with perpendicular anti-diagonal strike (distinct from phone-down).
    strike = ('X', 0, SLASH[2], [(14.0, 2.0), (2.0, 14.0)])
    add('phone-off', 'square', receiver, strike, pivots=[(8, 8)])

    # chats-question / chats-check: match chats-alert in shard_zy_shields_locks.py
    front = bubble(1, 3.5, 11, 13, 15, 3.25)
    back = box(4.5, 1, 15, 11, [.75, 3.25, 2.25, 2.25])
    back_line = bend([(5.25, 1.75), (14.25, 1.75), (14.25, 10.25), (12.75, 10.25)], [0, 2.5, 1.5, 0])
    cat = (6.0, 8.375)
    c_mark = tick(5.75, 8.375, .75)
    add('chats-check', 'square', back_line, *shell(0, front), *c_mark,
        pivots=[(8, 8), cat],
        solid=(*plates(0, ease(cut(back, grow(front)), .5), front), *carved(c_mark)))


def draw(add):
    mails(add)
    phones_and_chats(add)
