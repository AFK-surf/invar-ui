"""The magnifying glass with more marks: a small one in the lens of `search-check`, a larger one before the lens as in `search-zap`."""
from icon_bodies import carved, little_heart, padlock, small_cog
from icon_cut import HALO, box, disc, grow, pen, plates, rails, shell, trim
from icon_geom import circle_arc, fillet_chain, polar
from icon_parts import cloud


def in_the_lens(add):
    x = y = 6.75
    lens, grip = disc(x, y, 5.75), pen((10.25, 10.25), (14.25, 14.25))
    add('search-heart', 'disc', *shell(0, lens), grip, *carved(plates(1, little_heart(x, y-.75, 1.25, 5.5, .5)), True), pivots=[(8, 8), (x, y)])
    # One beat from wall to wall, as in `file-pulse`. In the solid it stands free, or it would cut the lens in two.
    beat = lambda left: ('U', 1, 0, fillet_chain([(left, y), (4.25, y), (5.5, 4), (8, 9.5), (9.25, y), (2*x-left, y)], [0, .5, .5, .5, .5, 0]))
    add('search-pulse', 'disc', *shell(0, lens), grip, beat(1.75), pivots=[(8, 8), (x, y)],
        solid=(*plates(0, lens), grip, *carved([beat(3.5)], True)))


def before_the_lens(add):
    x, y, r = 8.25, 6.75, 5

    def stands(name, mark, room, turn, x=x):
        add(name, 'square', *rails(0, trim(circle_arc(x, y, r, 0, 360), grow(room, HALO))), ('L', 0, 0, [polar(x, y, r, 45), (14.25, 12.75)]), *mark,
            pivots=[(8, 8), turn])

    stands('search-lock', padlock(4, 10.5), box(-1, 6.25, 8.25, 18, 1.5), (4, 11))
    puff = cloud((2.5, 12.75, 1.75), (4.75, 11.25, 2.25), (6.5, 13, 1.5))
    stands('search-cloud', plates(1, puff), box(-1, 8.25, 8.5, 18, 2), (4.5, 12.25))
    # A quarter to the right, for the teeth of the wheel stand further out than a lock does.
    stands('search-settings', small_cog(5, 11), disc(5, 11, 4), (5, 11), 8.5)


def draw(add):
    in_the_lens(add)
    before_the_lens(add)
