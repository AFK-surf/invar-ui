"""Shapes in dashes."""

from math import pi

from icon_cut import pen
from icon_parts import bend


def draw(add):
    # circle-dashed: 6 evenly spaced arc segments around the circle (craft <= 6).
    dashes = [('E', 0, 0, [(8, 8), (6.5, 6.5), (q * pi / 3 - 0.25, 0.50)]) for q in range(6)]
    add('circle-dashed', 'disc', *dashes)

    # triangle-dashed: three corners and a dash between each two (6 marks).
    a, b, c = (8.0, 1.75), (14.25, 13.75), (1.75, 13.75)
    def seg(p, q, t0, t1):
        return (p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0), (p[0] + (q[0] - p[0]) * t1, p[1] + (q[1] - p[1]) * t1)
    parts = []
    for o, p, q in ((c, a, b), (a, b, c), (b, c, a)):
        parts.append(bend([seg(p, o, .22, 1)[0], p, seg(p, q, .22, 1)[0]], [0, 1, 0], 0))
        parts.append(pen(*seg(p, q, .43, .57)))
    add('triangle-dashed', 'triangle', *parts)
