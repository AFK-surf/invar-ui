"""Circled and squared Latin letters B-Y, ABC, trademark, and copyright-off."""


from icon_bodies import RING, carved
from icon_geom import circle_arc, line
from icon_parts import curve
from icon_shards.shard_zc_text_math import SQUARE


def _s(part, *pts):
    return 'S', part, 0, list(pts)


def small_letters(top=5.0, foot=11.0):
    """Capital letters B-Y matching letter-a-circle and letter-z-circle."""
    mid = (top + foot) / 2  # 8.0
    # Consistent horizontal extents: x in [5.75, 10.25] (width 4.5), slightly narrower for narrow letters.
    return {
        'b': [
            _s(1, (6.0, top), (6.0, foot)),
            curve(1, line((6.0, top), (8.25, top)), circle_arc(8.25, (top + mid) / 2, 1.5, -90, 90), line((8.25, mid), (6.0, mid))),
            curve(1, line((6.0, mid), (8.5, mid)), circle_arc(8.5, (mid + foot) / 2, 1.5, -90, 90), line((8.5, foot), (6.0, foot))),
        ],
        'c': [
            # Upright narrow C to distinguish from round copyright mark.
            curve(1, circle_arc(8.0, top + 2.0, 2.0, -35, -180), line((6.0, top + 2.0), (6.0, foot - 2.0)), circle_arc(8.0, foot - 2.0, 2.0, 180, 35)),
        ],
        'd': [
            _s(1, (6.0, top), (6.0, foot)),
            curve(1, line((6.0, top), (7.25, top)), circle_arc(7.25, mid, 3.0, -90, 90), line((7.25, foot), (6.0, foot))),
        ],
        'e': [
            _s(1, (10.0, top), (6.0, top), (6.0, foot), (10.0, foot)),
            _s(1, (6.0, mid), (9.25, mid)),
        ],
        'f': [
            _s(1, (10.0, top), (6.0, top), (6.0, foot)),
            _s(1, (6.0, mid), (9.25, mid)),
        ],
        'g': [
            curve(1, circle_arc(8.0, top + 2.0, 2.0, -35, -180), line((6.0, top + 2.0), (6.0, foot - 2.0)), circle_arc(8.0, foot - 2.0, 2.0, 180, 0), line((10.0, foot - 2.0), (10.0, mid + 0.25))),
            _s(1, (10.0, mid + 0.25), (8.25, mid + 0.25)),
        ],
        'h': [
            _s(1, (5.75, top), (5.75, foot)),
            _s(1, (10.25, top), (10.25, foot)),
            _s(1, (5.75, mid), (10.25, mid)),
        ],
        'i': [
            # Serifed capital I to stay distinct from lowercase square-info.
            _s(1, (6.5, top), (9.5, top)),
            _s(1, (8.0, top), (8.0, foot)),
            _s(1, (6.5, foot), (9.5, foot)),
        ],
        'j': [
            _s(1, (6.75, top), (9.75, top)),
            curve(1, line((9.75, top), (9.75, foot - 1.75)), circle_arc(8.0, foot - 1.75, 1.75, 0, 175)),
        ],
        'k': [
            _s(1, (6.0, top), (6.0, foot)),
            _s(1, (10.0, top), (6.0, mid + 0.5)),
            _s(1, (7.5, mid - 0.5), (10.25, foot)),
        ],
        'l': [
            _s(1, (6.25, top), (6.25, foot), (10.0, foot)),
        ],
        'm': [
            _s(1, (5.5, foot), (5.5, top), (8.0, mid + 0.75), (10.5, top), (10.5, foot)),
        ],
        'n': [
            _s(1, (5.75, foot), (5.75, top), (10.25, foot), (10.25, top)),
        ],
        'o': [
            # Upright oval O inside frame, distinct from plain circle/ring.
            curve(1, line((10.0, mid), (10.0, foot - 2.0)), circle_arc(8.0, foot - 2.0, 2.0, 0, 180), line((6.0, foot - 2.0), (6.0, top + 2.0)), circle_arc(8.0, top + 2.0, 2.0, 180, 360), line((10.0, top + 2.0), (10.0, mid - 0.01))),
        ],
        'p': [
            _s(1, (6.0, foot), (6.0, top)),
            curve(1, line((6.0, top), (8.25, top)), circle_arc(8.25, top + 1.75, 1.75, -90, 90), line((8.25, top + 3.5), (6.0, top + 3.5))),
        ],
        'q': [
            curve(1, line((9.75, mid - 0.25), (9.75, foot - 2.25)), circle_arc(7.75, foot - 2.25, 2.0, 0, 180), line((5.75, foot - 2.25), (5.75, top + 2.0)), circle_arc(7.75, top + 2.0, 2.0, 180, 360), line((9.75, top + 2.0), (9.75, mid - 0.26))),
            _s(1, (8.25, foot - 1.5), (10.0, foot + 0.25)),
        ],
        'r': [
            _s(1, (6.0, foot), (6.0, top)),
            curve(1, line((6.0, top), (8.25, top)), circle_arc(8.25, top + 1.75, 1.75, -90, 90), line((8.25, top + 3.5), (6.0, top + 3.5))),
            _s(1, (8.0, top + 3.5), (10.0, foot)),
        ],
        's': [
            curve(1,
                circle_arc(8.0, top + 1.5, 1.5, -20, -270),
                circle_arc(8.0, foot - 1.5, 1.5, -90, 160)),
        ],
        't': [
            _s(1, (5.5, top), (10.5, top)),
            _s(1, (8.0, top), (8.0, foot)),
        ],
        'u': [
            curve(1, line((5.75, top), (5.75, foot - 2.25)), circle_arc(8.0, foot - 2.25, 2.25, 180, 0), line((10.25, foot - 2.25), (10.25, top))),
        ],
        'v': [
            _s(1, (5.5, top), (8.0, foot), (10.5, top)),
        ],
        'w': [
            _s(1, (5.5, top), (6.5, foot), (8.0, mid - 0.5), (9.5, foot), (10.5, top)),
        ],
        'x': [
            # Narrower taller X to stay distinct from x-circle / x-square.
            _s(1, (6.0, top), (10.0, foot)),
            _s(1, (10.0, top), (6.0, foot)),
        ],
        'y': [
            _s(1, (5.5, top), (8.0, mid), (10.5, top)),
            _s(1, (8.0, mid), (8.0, foot)),
        ],
    }


def letters_in_frames(add):
    for name, lines in small_letters().items():
        add(f'letter-{name}-circle', 'disc', RING, *carved(lines, True), pivots=[(8, 8)] * 2)
        add(f'square-letter-{name}', 'square', SQUARE, *carved(lines, True), pivots=[(8, 8)] * 2)


def marks(add):
    # letters-abc: three letters in a row, as tall and as far apart as those of `gif`. The A has a round top, or it closes.
    add('letters-abc', 'square',
        curve(0, line((1.5, 11.5), (1.5, 6)), circle_arc(3, 6, 1.5, 180, 360), line((4.5, 6), (4.5, 11.5))),
        _s(0, (1.5, 9), (4.5, 9)),
        _s(0, (7, 4.5), (7, 11.5)),
        curve(0, line((7, 4.5), (7.75, 4.5)), circle_arc(7.75, 6.25, 1.75, -90, 90), line((7.75, 8), (7, 8))),
        curve(0, line((7, 8), (7.75, 8)), circle_arc(7.75, 9.75, 1.75, -90, 90), line((7.75, 11.5), (7, 11.5))),
        curve(0, circle_arc(13.25, 5.75, 1.25, -15, -180), line((12, 5.75), (12, 10.25)), circle_arc(13.25, 10.25, 1.25, 180, 15)))

    # trademark: TM in small-cap height.
    add('trademark', 'strip',
        _s(0, (1.5, 4.75), (5.5, 4.75)),
        _s(0, (3.5, 4.75), (3.5, 11.25)),
        _s(0, (8.5, 11.25), (8.5, 4.75), (11.5, 8.25), (14.5, 4.75), (14.5, 11.25)))


def draw(add):
    letters_in_frames(add)
    marks(add)
