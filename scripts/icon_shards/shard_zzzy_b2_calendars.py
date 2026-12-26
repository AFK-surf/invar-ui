"""Calendar variants following calendar-heart, calendar-star and calendar-lock, plus desk-calendar."""
from math import radians, sin

from icon_bodies import (
    ban, carved, dot, little_bell, note, small_bulb, small_camera, small_cloud, small_flame, small_leaf, small_moon, small_pin,
    small_thumb)
from icon_cut import box, cut, disc, ease, pen, plates, poly, shell
from icon_geom import circle_arc, line
from icon_parts import bend, curve
from icon_shards.shard_zm_dates_clocks import HEAD, LEFT, PEGS, bitten, dated, gives_way
from icon_shards.shard_zzzy_b2_marks import (
    b2_chat, b2_crown, b2_info, b2_megaphone, b2_share, b2_smile, b2_snow)


def _cal_in(add, name, mark, carves=None):
    """Calendar with a centered line mark, using joined PEGS (3 marks for body) so total stays <= 6."""
    page = box(1.5, 3, 14.5, 15, 2.75)
    sheet = box(1.5, 6.75, 14.5, 15, [.25, .25, 2.75, 2.75])
    band = box(1.5, 3, 14.5, 6, [2.75, 2.75, .25, .25])
    add(name, 'square', *shell(0, page), *plates(0, band), PEGS, *mark, pivots=[(8, 8), (8, 10.0)],
        solid=(*plates(0, HEAD, sheet), PEGS, *(carves if carves is not None else carved(mark))))


def _ask(x, y):
    """The question mark of a page: the white is seven high, so its hook and its dot are each a size smaller than `query` has them."""
    hook = circle_arc(x, y, 1, -140, 60)
    return [curve(1, hook, line(hook[-1], (x, y + 1 / sin(radians(60))))), *dot(x, y + 3.4, .75, 1)]


def draw(add):
    # Centered line/symbol marks using `carved` in the solid (zero drowned lines)
    pct_cal = [pen((9.75, 8.0), (6.25, 12.0), part=1), *dot(6.0, 8.5, 0.75, 1), *dot(10.0, 11.5, 0.75, 1)]
    pct_cal_s = [pen((9.75, 8.5), (6.25, 12.5), part=1), *dot(6.0, 9.0, 0.75, 1), *dot(10.0, 12.0, 0.75, 1)]
    _cal_in(add, 'calendar-info', b2_info(8.0, 10.0), carved(b2_info(8.0, 10.75), whole=True))
    _cal_in(add, 'calendar-question', _ask(8.0, 8.55), carved(_ask(8.0, 9.25), whole=True))
    _cal_in(add, 'calendar-percent', pct_cal, carved(pct_cal_s, whole=True))
    _cal_in(add, 'calendar-snow', b2_snow(8.0, 9.75, 2.25), carved(b2_snow(8.0, 10.5, 2.25), whole=True))
    _cal_in(add, 'calendar-smile', b2_smile(8.0, 9.75), carved(b2_smile(8.0, 10.5), whole=True))
    _cal_in(add, 'calendar-music', note(8.5, 11, k=.75), carved(note(8.5, 11.75, k=.75), whole=True))
    # Centered solid-plate / outline-plate marks matching calendar-heart / calendar-star
    # Its white is centred on 9.75 and its solid page on 10.5: the mark is drawn once for each.
    plate_marks = [
        ('megaphone', lambda y: b2_megaphone(8.0, y + .25)),
        ('chat', lambda y: b2_chat(8.0, y + .25)),
        ('moon', lambda y: small_moon(8.25, y, 2.75)),
        ('pin', lambda y: small_pin(8, y - .5, 2.5, 1)),
        ('video', lambda y: small_camera(8, y)),
        ('flame', lambda y: small_flame(8, y)),
        ('like', lambda y: small_thumb(8.25, y + .25)),
        ('cloud', lambda y: small_cloud(8.0, y + .25)),
        ('leaf', lambda y: small_leaf(8, y)),
        ('crown', lambda y: b2_crown(8.0, y + .25)),
    ]
    for suffix, mark in plate_marks:
        dated(add, 'calendar-' + suffix, *mark(9.75), carves=carved(mark(10.5), whole=True))

    # Corner-yielding badges matching calendar-lock / calendar-settings / calendar-search
    gives_way(add, 'calendar-bell', little_bell(12.0, 10.75), (12.0, 10.75), box(8.75, 7.5, 20, 20, 2.0), sheet=LEFT)
    gives_way(add, 'calendar-bulb', small_bulb(12.25, 11.75), (12.25, 11.75), box(9.25, 7.75, 20, 20, 2.0), sheet=LEFT)
    ring, full = ban(11.25, 11.5)
    gives_way(add, 'calendar-block', ring, (11.25, 11.5), disc(11.25, 11.5, 4), sheet=bitten(11.25, 11.5, 4), filled=full)
    gives_way(add, 'calendar-share', b2_share(11.75, 11.75), (11.75, 11.75), disc(11.75, 11.75, 3.25),
              sheet=bitten(11.75, 11.75, 3.25))

    # desk-calendar: triangular A-frame stand with flip rings at top
    page = poly([(2, 3.75), (12.25, 3.75), (11, 14.25), (1, 14.25)], [1.75, 1.75, 1.5, 1.5])
    band = poly([(2, 3.75), (12.25, 3.75), (12.0, 6.75), (1.75, 6.75)], [1.75, 1.75, .25, .25])
    strut = bend([(12.25, 5), (14.75, 14.25), (10.75, 14.25)], [0, .75, 0])
    pegs = [pen((x, 1.75), (x, 4.25)) for x in (4.75, 9.25)]
    mark = pen((4.75, 10.25), (8.25, 10.25))
    add('desk-calendar', 'square', *shell(0, page), *plates(0, band), strut, *pegs, mark, pivots=[(8, 8)],
        solid=(*plates(0, ease(cut(page, box(0, 6.0, 16, 7.0, 0), box(4, 9.5, 9, 11, .75)), .5)), strut, *pegs))
