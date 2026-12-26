"""The sky at night, and the moon."""
from math import sqrt

from icon_cut import pen, plates, shell, solid
from icon_geom import circle_arc, four_circle_star, polar
from icon_parts import bead, curve


def draw(add):
    # The cloth of `flag` on the curve of the ground, and one crater, which makes it the moon.
    add('moon-flag', 'square', curve(0, circle_arc(8, 22, 10.75, -126, -54)), ('A', 0, 0, [(4, 11.75), (4, 2.75)]),
        ('B', 1, 5, [(4, 1), (14, 1), (12, 4.25), (14, 7.5), (4, 7.5)]), bead(9.5, 14, 1), pivots=[(8, 14), (4.75, 4)])

    # North star: the four long points of `sparkle` round an open middle, and four short rays between them.
    beam = solid(four_circle_star(8, 8, sqrt(7.25**2-1), 1))
    short = [pen(polar(8, 8, 6, a), polar(8, 8, 6.75, a), part=1) for a in (45, 135, 225, 315)]
    add('north-star', 'disc', *shell(0, beam), *short, pivots=[(8, 8), (8, 8)], solid=(*plates(0, beam), *short))
