"""Shared compact badge/mark helpers for the b2 window, calendar, clock, timer and smartwatch icons.

Every mark is about 5 to 6.5 units across so it stays crisp at 12 and 16 px.
Reuse `icon_bodies` directly wherever a mark already exists (tick, plus, minus, cross, low_bang, arrow,
padlock, hours, loupe, play_mark, percent, lightning, little_heart, little_bell, query, dot, note, and every `small_` one).
"""
from icon_bodies import dot
from icon_cut import box, pen, plates, poly
from icon_geom import arrowhead, circle_arc, polar
from icon_parts import bend, curve


def b2_info(x, y, part=1):
    """Compact info 'i': dot over short stem."""
    return [*dot(x, y - 1.75, 0.75, part), pen((x, y + 0.5), (x, y + 2.0), part=part)]


def b2_pause(x, y, h=2.0, gap=1.5, part=1):
    """Two vertical pause bars."""
    return [pen((x - gap, y - h), (x - gap, y + h), part=part), pen((x + gap, y - h), (x + gap, y + h), part=part)]


def b2_sleep(x, y, w=2.0, h=2.25, part=1):
    """Compact Z mark for sleep/snooze."""
    return [pen((x - w, y - h), (x + w, y - h), (x - w, y + h), (x + w, y + h), part=part)]


def b2_bookmark(x, y, w=1.75, h=2.75, part=1):
    """Small solid bookmark ribbon."""
    return plates(part, poly([(x - w, y - h), (x + w, y - h), (x + w, y + h), (x, y + h - 1.5), (x - w, y + h)],
                             [.5, .5, .25, .25, .25]))


def b2_code(x, y, h=2.0, part=1):
    """Compact angle brackets < >."""
    return [bend([(x - 1.25, y - h), (x - 3, y), (x - 1.25, y + h)], .25, part),
            bend([(x + 1.25, y - h), (x + 3, y), (x + 1.25, y + h)], .25, part)]


def b2_terminal(x, y, h=2.0, part=1):
    """Compact terminal prompt >_."""
    return [bend([(x - 2.75, y - h), (x - 0.75, y), (x - 2.75, y + h)], .25, part),
            pen((x + 0.75, y + h), (x + 2.75, y + h), part=part)]


def b2_grid(x, y, s=1.0, gap=1.5, part=1):
    """2x2 small solid rounded dots/squares."""
    return plates(part, *[box(x + sx * gap - s, y + sy * gap - s, x + sx * gap + s, y + sy * gap + s, .5)
                          for sy in (-1, 1) for sx in (-1, 1)])


def b2_password(x, y, part=1):
    """Password dots row."""
    return [*dot(x - 2.25, y, 0.75, part), *dot(x, y, 0.75, part), *dot(x + 2.25, y, 0.75, part)]


def b2_share(x, y, part=1):
    """Compact curved forward share arrow (2 marks total)."""
    run = circle_arc(x, y + 1.5, 2.75, -160, -45)
    return [curve(part, run), ('S', part, 0, arrowhead(run[-1], 0, 1.75))]


def b2_megaphone(x, y, part=1):
    """Compact solid megaphone pointing upper-right."""
    pts = [(x - 2.5, y - 0.75), (x - 0.5, y - 0.75), (x + 2.25, y - 2.25), (x + 2.25, y + 1.5),
           (x - 0.25, y + 0.5), (x - 0.5, y + 2.5), (x - 1.75, y + 2.5), (x - 1.75, y + 0.5), (x - 2.5, y + 0.5)]
    return plates(part, poly(pts, [.5, .25, .5, .5, .25, .5, .5, .25, .5]))


def b2_chat(x, y, part=1):
    """Compact solid speech bubble with bottom-left tail."""
    bub = poly([(x - 2.5, y - 2.0), (x + 2.5, y - 2.0), (x + 2.5, y + 1.25), (x - 0.75, y + 1.25), (x - 2.5, y + 2.5)],
               [1.0, 1.0, 1.0, .25, .25])
    return plates(part, bub)


def b2_smile(x, y, part=1):
    """Compact smile: two eye dots + curved mouth with generous air."""
    return [*dot(x - 1.75, y - 1.75, 0.75, part), *dot(x + 1.75, y - 1.75, 0.75, part),
            curve(part, circle_arc(x, y - 0.25, 2.25, 35, 145))]


def b2_snow(x, y, r=2.25, part=1):
    """Compact 6-arm snowflake."""
    return [pen(polar(x, y, r, a), polar(x, y, r, a + 180), part=part) for a in (30, 90, 150)]


def b2_crown(x, y, part=1):
    """`crown` as a mark, solid, over its bar."""
    pts = [(x - 2.5, y + .5), (x - 3.0, y - 2.25), (x - 1.25, y - 0.75), (x, y - 3.0), (x + 1.25, y - 0.75), (x + 3.0, y - 2.25), (x + 2.5, y + .5)]
    return plates(part, poly(pts, [.5, .25, .25, .25, .25, .25, .5]), box(x - 2.5, y + 1.25, x + 2.5, y + 2.75, .75))
