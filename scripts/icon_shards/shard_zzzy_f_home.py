"""Home icons (batch f): a bed from its side, and pencils."""
from icon_bodies import pencil
from icon_cut import box, disc, pen, plates
from icon_parts import bend


def _bed(add, name, top, frame, foot, blanket, bow, *mark, **more):
    """A bed from its side: the board at its head, who lies in it, and the blanket as one large round of radius `bow`."""
    side = (pen((1.75, top), (1.75, foot)), pen((1.75, frame), (14.25, frame)), *plates(0, disc(5, frame-3.25, 1.5)),
            bend([(8.25, frame), (8.25, blanket), (14.25, blanket), (14.25, foot)], [0, .75, bow, 0]))
    add(name, 'square', *side, *mark, solid=(*side, *plates(0, box(8.25, blanket, 14.25, frame, [.75, bow, .25, .25])), *mark), **more)


def draw(add):
    _bed(add, 'bed-side', 2.75, 10.75, 13.75, 6.25, 2.75)
    # The blanket lies flatter, so that there is room for the sign of sleep.
    _bed(add, 'bed-sleep', 4, 11.75, 14.25, 8.25, 2.25, bend([(10.25, 1.75), (13.75, 1.75), (10.25, 5.25), (13.75, 5.25)], [0, .25, .25, 0], 1),
         pivots=[(8, 10), (12, 3.5)])

    # pencil-minus / pencil-plus (same pencil body/box as pencil-line)
    (pbody, pband) = pencil(half=3.1, band=2.9, box=(2.5, 1, 13.75, 12.25))
    add('pencil-minus', 'square', ('B', 0, 5, pbody), ('S', 1, 0, [(9.5, 13.5), (14.25, 13.5)]),
        pivots=[(7.25, 7.25), (11.875, 13.5)],
        solid=(('B', 0, 5, pbody), ('G', 0, 0, pband), ('S', 1, 0, [(9.5, 13.5), (14.25, 13.5)])))
    add('pencil-plus', 'square', ('B', 0, 5, pbody),
        ('S', 1, 0, [(9.75, 12.75), (14.25, 12.75)]), ('S', 1, 0, [(12.0, 10.5), (12.0, 15.0)]),
        pivots=[(7.25, 7.25), (12.0, 12.75)],
        solid=(('B', 0, 5, pbody), ('G', 0, 0, pband),
               ('S', 1, 0, [(9.75, 12.75), (14.25, 12.75)]), ('S', 1, 0, [(12.0, 10.5), (12.0, 15.0)])))
