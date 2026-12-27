"""The envelope of `mail-plus` and the receiver of `phone-plus` with more marks."""
from icon_bodies import little_heart, medical_cross
from icon_cut import box, plates
from icon_geom import arrowhead
from icon_parts import bend
from icon_shards.shard_o_dates_talk import handset, letter
from icon_shards.shard_zzzc_people_homes import pencil_at


def mails(add):
    letter(add, 'mail-heart', (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7), plates(1, little_heart(12, 11.25, 1.5, 6.75)), box(8.75, 8.75, 20, 20, 2.5),
           turn=(12, 12.25))
    # What stands higher than a heart takes the flatter flap of `mail-lock` and `mail-search`.
    flat = (1, 1, 14.5, 11.5), (3.25, 5.5), (3.25, 4.75)
    x, y = 8, 11.25
    back = [bend([(x+.75, y), (14.25, y), (14.25, 14.25)], [0, 1.75, 0], 1), ('S', 1, 0, arrowhead((x, y), 180, 3))]
    letter(add, 'mail-reply', *flat, back, box(7, 7.5, 20, 20, 1.5), turn=(11.5, 12))
    pencil, full, _ = pencil_at(7.5, 15, 7.25)

    def banded(name, family, *parts, solid, **more):
        """The pencil of the solid has its band, that of the outline has no room for one."""
        add(name, family, *parts, solid=(*solid[:-len(pencil)], *full), **more)
    letter(banded, 'mail-pen', *flat, pencil, box(7.75, 7.5, 20, 20, 1.5), turn=(10.75, 11.5))


def phones(add):
    receiver, at = ('V', 0, 0, handset()), (12, 4)
    add('phone-heart', 'square', receiver, *plates(1, little_heart(12, 3, 1.5, 6.75)), pivots=[(8, 8), at])
    add('phone-medical', 'square', receiver, *medical_cross(*at), pivots=[(8, 8), at])


def draw(add):
    mails(add)
    phones(add)
