"""The bodies that a family of icons shares, and the marks that say which one of the family is meant.

A page with a plus, a cloud with a tick, a person with a cross: the body is drawn once, the mark is drawn once, and an icon
of the family is one row. A mark has one size wherever it stands, and there are three places to stand in:

- in the middle of the white of the body (`Body.holds`). In the solid it is cut out;
- over the lower right of the body, which gives way to it by one unit of air (`Body.yields`);
- free in the upper right, where the body itself leaves the room (`person` beside its plus).

A mark is a list of parts in ink, so the same one can be drawn, cut out of a body and stood clear of.
"""
from dataclasses import dataclass
from math import atan2, degrees, dist, radians, sin, sqrt

from icon_cut import (
    AIR, HALO, PEN, apart, bar, box, cut, disc, ease, first, grow, join, last, pen, plates, poly, rail, rails, round_, segments, shell, shift, solid, trim)
from icon_geom import (
    arrowhead, belt, chain, circle_arc, circle_circle_intersect, clockwise_shell, fillet_chain, fit_box, gear_from_circles, line, polar, reaching,
    rising, round_arrow, valley)
from icon_parts import bend, cloud, curve, sickle, spark, steady, yielding
from icon_quality import HEAVIEST

# ---------------------------------------------------------------- bodies
# The ring every status sits in. Its outside is the 14-unit keyline.
RING = ('C', 0, 0, [(8, 8), (7, 0)])
# Frames, by their outside corners: they follow the corner of the look.
PAGE = [(2, 1), (9.5, 1), (14, 5.5), (14, 15), (2, 15)]
FOLDER = [(1, 2), (6, 2), (8, 4), (15, 4), (15, 14), (1, 14)]
FRAME = [(1, 2), (15, 2), (15, 14), (1, 14)]
HOUSE = 'B', 0, 9, [(1, 8), (8, 1), (15, 8), (15, 15), (1, 15)]
# A clipboard: its wall and its clip, and the board of the solid, which gives way to the clip.
CLIPBOARD = (('A', 0, 10, [(5.5, 2.5), (2, 2.5), (2, 15), (14, 15), (14, 2.5), (10.5, 2.5)]),
             ('P', 0, 0, clockwise_shell(fillet_chain([(5, 1), (11, 1), (11, 5), (5, 5)], 1.25, True))))
BOARD = clockwise_shell(fillet_chain([(2, 2.5), (4, 2.5), (4, 6), (12, 6), (12, 2.5), (14, 2.5), (14, 15), (2, 15)],
                                     [1.5, 0, 1.5, 1.5, 0, 1.5, 2.5, 2.5], True))
# The speech bubble: a 14 x 11.5 body with 3.25-unit corners; its lower left
# corner is drawn out into a tail by two straight sides meeting at a small
# round tip, the foot entering the tail through a concave fillet.
BUBBLE_OUTLINE = fillet_chain([(1, 1), (15, 1), (15, 12.5), (5, 12.5), (1, 15)], [3.25, 3.25, 3.25, 1, 0.75], closed=True)
BUBBLE_SHELL = ('V', 0, 0, BUBBLE_OUTLINE)
# A cloud: a small left lobe, a full crown and a right lobe over a flat base.
CLOUD = (((4.5, 10), 3.5), ((9, 7), 4.5), ((12, 10.5), 3))


def cloud_line(inset=0, ends=()):
    """Three circles on one base line. Each cleft is a circle that touches
    both lobes. An inset gives the centreline of the same cloud."""
    lobes = [(*c, r - inset) for c, r in CLOUD]
    cleft = 0.75 + inset
    out = []
    for a, b in zip(lobes, lobes[1:]):
        out += [a, (*valley(a[:2], a[2], b[:2], b[2], cleft, -1), -cleft)]
    out.append(lobes[-1])
    return belt(ends[0], *out, ends[1], closed=False) if ends else belt(*out)


def basket():
    """What a shopping cart holds, to the middle of the lines round it."""
    return plates(0, poly([(3.75, 4.5), (14.25, 4.5), (13.25, 11.25), (4.75, 11.25)], [0, .75, .75, .75]))


def person(cx, head, left, right, base=14.25, legs=0, nod=0):
    """A solid head over open shoulders, one stroke of air between them. The
    head is the one mass of the drawing. Filled, the shoulders close. `nod` is
    the part of the head, where the head nods over still shoulders."""
    r = (right - left) / 2
    top = base - legs
    arch = circle_arc((left + right) / 2, top, r, 180, 360)
    if legs:
        arch = chain(line((left, base), (left, top)), arch, line((right, top), (right, base)))
    return (('K', nod, 0, [(cx, top - r - 2.25 - head), (head, 0)]), ('F', 0, 0, arch))


def _bell():
    """A dome with vertical sides, a concave flare and a rolled lip, every
    round a true circle and every joint a tangent."""
    right = [(8, 5.5, 4.5), (15, 7.5, -2.5), (12.9, 10.65, 1.25)]
    left = [(16 - x, y, r) for x, y, r in reversed(right[1:])]
    return ('V', 0, 0, belt(*right, *left))


BELL = _bell()
# A flat arc: a deep one turns its ends up into the lip.
CLAPPER = ('E', 1, 0, [(8, 11.25), (3.75, 3.75), (radians(59), radians(62))])


def envelope(top=2.5, bottom=13.5):
    return ('B', 0, 12, [(1, top), (15, top), (15, bottom), (1, bottom)])


def shield_line(R=8, shoulder=1.5, tip=1, crest=2, drop=1.75):
    """A crest in the middle, two straight slopes down to round shoulders, then two equal circles that leave the
    sides on a tangent and close in a round point."""
    side = 15 - tip - sqrt((R - tip) ** 2 - (R - 6) ** 2)
    top = 1 + drop + shoulder
    return belt((2 + shoulder, top, shoulder), (8, 1 + crest, crest), (14 - shoulder, top, shoulder),
                (14 - R, side, R), (8, 15 - tip, tip), (2 + R, side, R))


def phone_line(bump=1, hollow=1):
    """A handset about one centre in the far corner: its back and its grip are
    two circles there, and small rounds carry them into ear and mouth."""
    c = (13, 3)
    def half(a, r, R):
        return polar(*c, R - r, a)
    turned = lambda w: (16 - w[1], 16 - w[0], w[2])
    ear = [(*half(183, 1.25, 12), 1.25), (4.75, 2, 1), (5.5, 4.25, 1), (*half(150, hollow, 8), -hollow)]
    return belt((*c, 12), *ear, (*c, -8), *[turned(w) for w in reversed(ear)])


def seal_line(reach=5.5, r=1.75, hollow=2.5):
    """The scalloped edge of an official seal. A cleft and not a lobe at each of the four sides, where a ring is straight, and as deep as the
    pen allows: so at 12 px it is no ring."""
    lobes = [(*polar(8, 8, reach, a-22.5), r) for a in range(-90, 270, 45)]
    clefts = [(*valley(a[:2], r, b[:2], r, hollow, -1), -hollow) for a, b in zip(lobes, lobes[1:]+lobes[:1])]
    return belt(*[wheel for pair in zip(lobes, clefts) for wheel in pair])


def heart_line(r=3.75, top=2, bottom=14.5, side=20, cleft=.5, tip=1.25):
    """Two equal circles for its shoulders and one much larger for each side, that leaves the shoulder and runs into the
    round tip on a tangent: full all the way down, where a straight side makes a cone of it."""
    left, right, foot = (1 + r, top + r, r), (15 - r, top + r, r), (8, bottom - tip, tip)
    notch = valley(left[:2], r, right[:2], r, cleft, -1)
    x, y = min((circle_circle_intersect(right[:2], side - r, foot[:2], side - tip, s)[0] for s in (1, -1)), key=lambda p: p[0])
    return clockwise_shell(belt(left, (*notch, -cleft), right, (x, y, side), foot, (16 - x, y, side)))


def knuckles(reach=5, r=2.5, wide=4.25, off=1.75, corner=.75):
    """The bone, upright: a shaft and two knuckles at each end, `reach` from the middle. It lies on the diagonal in what shows it."""
    ends = [disc(8+s*off, 8+t*reach, r) for s in (1, -1) for t in (1, -1)]
    return ease(join(box(8-wide/2, 8-reach, 8+wide/2, 8+reach, 0), *ends), corner)


def five_star(hollow=.5, side=4):
    """A star of five equal points, 14 across, and the middle it is turned about.

    Its hollows lie half way between the middle and the points. The points are then rounded by one unit and get shorter,
    so in the end a hollow lies three fifths of the way out. Any fuller and the star is a flower at 12 points.
    """
    r = 7.
    for _ in range(12):
        edge = reaching([polar(8, 8, r * (hollow if i % 2 else 1), 36 * i - 90) for i in range(10)], side)
        xs, ys = zip(*edge)
        r *= 14 / (max(xs) - min(xs))
    up = 8 - (min(ys) + max(ys)) / 2
    return ('B', 0, side, [(x, y + up) for x, y in edge]), (8, 8 + up)


def pencil(tail=6.6, tip=-9.8, half=2.95, cone=5.0, band=3.5, box=(1.0, 1.0, 15.0, 15.0), anchor=(0.5, 0.5)):
    """One-piece pencil on the diagonal: a sharpened point welded to the barrel, and a single
    band where the barrel meets its end."""
    shell = rising([(tip, 0.0), (tip + cone, -half), (tail, -half), (tail, half), (tip + cone, half)])
    mark = rising([(band, 1.0 - half), (band, half - 1.0)])
    (shell,), (mark,) = fit_box([shell], [mark], box, anchor)
    return shell, mark


# ---------------------------------------------------------------- marks
# Each about its own middle. What is free or lies in the open has 5.5 units of ink, the least that is still a sign at 12 px.
CORNER = 12.25, 12.25   # where a mark stands over a body
BESIDE = 12.25, 4.25    # where it stands free


def minus(x, y, h=2, part=1):
    return [('L', part, 0, [(x-h, y), (x+h, y)])]


def plus(x, y, h=2, part=1):
    return [('S', part, 0, [(x-h, y), (x+h, y)]), ('S', part, 0, [(x, y-h), (x, y+h)])]


def cross(x, y, h=1.75, part=1):
    return [('S', part, 0, [(x-h, y-h), (x+h, y+h)]), ('S', part, 0, [(x-h, y+h), (x+h, y-h)])]


def tick(x, y, k=1, part=1):
    """`k` is its share of the full size, for a white that has no room for the whole of it."""
    return [('S', part, 0, [(x+k*a, y+k*b) for a, b in ((-2.375, .125), (-.5, 1.875), (2.375, -1.625))])]


def arrow(x, y, way, half=2.5, reach=2.5, part=1):
    """An arrow about its middle, `way` in degrees: 0 right, 90 down."""
    tail, tip = polar(x, y, half, way+180), polar(x, y, half, way)
    return [('S', part, 0, [tail, polar(*tip, -.75, way)]), ('S', part, 0, arrowhead(tip, way, reach))]


def spanner(x, y, head=5, grip=2.25, long=6.75*sqrt(2), neck=2, tip=1, open=42, deep=1, jaw=1):
    """The one open-end spanner of the set, `wrench` as it is given: a round head about (x, y), a jaw to the upper right and a handle not half
    as wide to the lower left, `long` from the middle of the head to that of its round end. The sides of the jaw point at the middle of the
    head, so its tips are square ends. Between parallel sides they are hooks, and the white in them a needle."""
    fork = -((head+neck)**2-(grip+neck)**2)**.5
    wheels = [(0, 0, head), (fork, grip+neck, -neck), (-long, 0, grip), (fork, -grip-neck, -neck), (0, 0, head),
              (*polar(0, 0, head-tip, -open), tip), (deep, 0, -jaw), (*polar(0, 0, head-tip, open), tip)]
    return round_(*[(x+(u+v)*sqrt(.5), y+(v-u)*sqrt(.5), r) for u, v, r in wheels])


def little_spanner(x, y, part=1):
    """That spanner as a mark about its middle, and the middle of its head, about which it turns. A plate in both, as `little_heart`: drawn
    with the pen, a handle and a hook were a twig."""
    x, y = x+.7, y-.7
    return plates(part, spanner(x, y, 2.25, 1, 3.75, 1, .5, 44, .75, .75)), (x, y)


def dot(x, y, r=1, part=1):
    return [('K', part, 0, [(x, y), (r, 0)])]


def eye_line(x, y, half=7):
    """An eye by its outside, `half` to either side of x, y. A lid is three circles that touch: a small one over the iris, a long one down each
    side, and a round corner where the lids meet. Of one circle to a lid it was a flat almond."""
    high, brow, flank, corner = (max(.75, _of_eye(v, half)) for v in (5, 6, 9, 1.25))
    top, tip = (0, brow-high), (half-corner, 0)
    # The long circle holds the other two, so its middle lies below them and to the left.
    (u, v), _ = circle_circle_intersect(top, flank-brow, tip, flank-corner, 1)
    lid = [(*top, brow), (u, v, flank), (*tip, corner), (u, -v, flank)]
    return belt(*[(x+way*a, y+way*b, r) for way in (1, -1) for a, b, r in lid])


def open_eye(x=8, y=8, half=7, pupil=0):
    """An open eye as lines and as its solid, `pupil` the part its pupil is. That of the set is 14 x 10 with a pupil of 2, so lid and white are
    each as wide as the pen; a smaller one has the same measures by its size, to the quarter. The solid keeps the white: with a hole for a
    pupil it was a leaf. The third is a point in the white of the lines: that is the eye's body, though the solid has most of it white (`turned`)."""
    line, r = eye_line(x, y, half), _of_eye(2, half)
    full = plates(0, cut(solid(line), disc(x, y, _of_eye(3.5, half)))), plates(pupil, disc(x, y, r))
    return [('V', 0, 0, line), *dot(x, y, r, pupil)], [part for parts in full for part in parts], (x-half*.6, y)


def _of_eye(v, half):
    return round(4*v*half/7)/4


def query(x, y, r=2, part=1):
    """A question mark as a mark, 5.5 wide and as high as the chevrons of `user-switch`: `y` is the middle of its hook. The hook ends on
    the axis of the dot, without the turn into a stem. Under the cut corner of a page it takes the hook of `help-circle`, of 1.75. The least
    is one of 1.5, for a seal and a bubble: it begins a little later, or a heavy pen shuts its mouth."""
    hook = circle_arc(x, y, r, -155 if r > 1.5 else -140, 60)
    end = x, y+r/sin(radians(60))
    return [curve(part, hook, line(hook[-1], end)), *dot(x, end[1]+2.7, part=part)]


def small_cog(x, y, part=1):
    """A small `settings`: six teeth, 8 across, and solid as the small padlock is. The hole is as wide as a dot is."""
    return plates(part, cut(solid(gear_from_circles(x, y, 6, 4, 3, .5, 1)), disc(x, y, 1.25)))


def hours(x, y):
    """A small clock. Its two hands are lines of their own, so the quick one can go round as it does in `clock`."""
    return [('C', 0, 0, [(x, y), (4.25, 0)]), ('G', 0, 0, [(x, y), polar(x, y, 1.25, 30)]), ('G', 1, 0, [(x, y), (x, y-1.25)])]


def bow(x, foot, r, high, opened=False, part=1):
    """The bow of a small lock: two legs that come out of its body at height `foot`, and half a circle over them, whose middle is `high` above.
    Opened it is one line, as that of `unlock` is, and cut short a little sooner: so it is as high as when it is shut, comes no nearer to what
    stands beside it, and leaves more white over the body, which closes first at 16 px."""
    top = foot-high
    left, over = line((x-r, foot), (x-r, top)), circle_arc(x, top, r, 180, 310 if opened else 360)
    return curve(part, left, over, *([] if opened else [line((x+r, top), (x+r, foot))]))


def padlock(x, y, part=1, opened=False):
    """A small lock, 6 x 8, shut or open: a solid body and a bow over it. The white in the bow is two units, or it is a weight. Open, there are
    one and three quarters over the body."""
    return [*plates(part, box(x-3, y-.25, x+3, y+4, 1.25)), bow(x, y+.75, 1.75, 2.25, opened, part)]


def loupe(x, y, r=2.5, hold=(14.25, 14.25), part=1):
    """A small magnifying glass that swings about the end of its handle. Its ring is an open line that begins and ends under
    the handle, so in the solid it is a ring too: shut, it is a second head or a dot."""
    return [curve(part, circle_arc(x, y, r, 45, 404)), ('L', part, 0, [polar(x, y, r, 45), hold])]


def note(x, foot, high=5.5, fall=2.5, part=1, k=1):
    """One note: `x` is its stem, `foot` the middle of its head, `fall` how far its flag hangs down. The stem runs on round the
    head, so that the two are one line at every pen: a stem that only ends in a disc looks out beside it under the bold one.
    `k` makes the whole of it smaller, its head too: with a head that kept its size the stem was gone and the note a blot."""
    high, fall, r = high*k, fall*k, round(5*k)/4
    head = x-r, foot
    return [curve(part, fillet_chain([(x+2.5*k, foot-high+fall), (x, foot-high), (x, foot)], [0, .5, 0]), circle_arc(*head, r, 0, 359)),
            *dot(*head, r, part)]


def play_mark(x, y, wide=4.25, high=5):
    """The triangle of `play` as a mark, solid in both. `x` is its flat side, `y` its axis."""
    return round_((x+.75, y-high/2+.75, .75), (x+wide-.75, y, .75), (x+.75, y+high/2-.75, .75))


def sparkle(x=12.25, y=3.75):
    """The mark of what a model does. It has one size, that of `sparkle-wand`, and stands free in the upper right."""
    return spark(x, y, 2.5)


def bang(top, bottom, dot, part=0, x=8):
    """An exclamation mark: one tall stroke and a dot, with air between them.
    The stroke is as thick as the pen, so it gets shorter as the pen grows."""
    tight = [(x, top + 0.5), (x, bottom - 0.375)]
    return (('I', part, HEAVIEST, [(x, top), (x, bottom), (x, top), (x, bottom)] + tight),
            ('K', part, 0, [(x, dot), (1, 0)]))


def low_bang(x, y, stem=3, gap=.75, part=1):
    """An exclamation mark about its middle, for a white that is no more than 8 high. `bang` has a dot of 2, which beside a stem so short was the
    larger half of the sign. This dot is as wide as its stem at every pen, and the stem about twice as long, or at 12 px they are two dots. Under the
    bold pen the walls come nearer, and stem and dot draw together."""
    half = (stem+gap+PEN)/2
    top, foot, base = y-half+PEN/2, y-half+stem-PEN/2, y+half-PEN/2
    return [('I', part, 1.75, [(x, top), (x, foot)]*2+[(x, top+.25), (x, foot-.25)]), ('O', part, 0, [(x, base), (.75, 0), (x, base-.25), (.875, 0)])]


def percent(x, y, part=1):
    """A percent sign, 7 across. A ring so small has no white, so it is a dot, a little larger than a full stop."""
    return [('L', part, 0, [(x+2.5, y-2.5), (x-2.5, y+2.5)]), *dot(x-2.25, y-2.25, 1.25, part), *dot(x+2.25, y+2.25, 1.25, part)]


def lightning(x, y, k=1, part=1):
    """A bolt for the white of a body and for a corner, 4.5 x 8.5: one line, as that of `ev-charger` is. A plate as small as this is a plus at
    16 px, and a star under a light pen."""
    return [('L', part, 0, [(x+a*k, y+b*k) for a, b in ((1.25, -3.5), (-1.5, 0), (1.5, 0), (-1.25, 3.5))])]


def small_link(x, y, part=1):
    """`link` as a mark, 9 x 6.5: two halves of a ring and the bar that runs from one into the other, a unit of white round it. It lies. On the
    diagonal of the large one it was a small pencil at 16 px. And what a body keeps clear of."""
    r, mid = 2.5, 1.25
    left, top = x-mid-r-PEN/2, y-r-PEN/2
    return [*[curve(part, circle_arc(x+s*mid, y, r, 90*s, 90*s-180)) for s in (-1, 1)], pen((x-mid, y), (x+mid, y), part=part)], box(
        left, top, 20, 20, [r+PEN/2, r+PEN/2, 1, r+PEN/2])


def little_heart(x, y, r=2, side=9, tip=.75):
    """`heart` at a little over half its size: its lobes at height y, each side one large circle that runs into the tip."""
    left, right, foot = (x-r, y, r), (x+r, y, r), (x, y+2.5*r-tip, tip)
    flank, _ = min((circle_circle_intersect(right[:2], side-r, foot[:2], side-tip, s) for s in (1, -1)), key=lambda p: p[0][0])
    return solid(belt(left, (*valley(left[:2], r, right[:2], r, .5, -1), -.5), right, (*flank, side), foot, (2*x-flank[0], flank[1], side)))


def ban(x, y, r=3.75, part=1):
    """`ban` as a mark, and its solid: the disc, parted by the strike. The strike ends in the ring and not on it, or it looks out."""
    k = (r-1)*sqrt(.5)
    return [('C', part, 0, [(x, y), (r, 0)]), ('S', part, 0, [(x-k, y-k), (x+k, y+k)])], plates(
        part, *apart(ease(cut(disc(x, y, r), bar((x-9, y-9), (x+9, y+9), 1.25)), .25)))


def small_refresh(x, y, r=3, part=1):
    """The one arrow that goes round, as a mark: `r` is that of its line."""
    ring, head = round_arrow(r=r, start=52, tip=8.75+r, arm=3.45)
    return [(kind, part, 0, [(a+x-8, b+y-8) for a, b in run]) for kind, run in (('U', ring), ('S', head))]


def small_swap(x, y, w=2.25, dy=1.25, part=1):
    """Two arrows past each other, one there and one back: each is one line with half a head."""
    return [bend([(x+s*w, y+s*dy), (x-s*w, y+s*dy), (x-s*(w-1.5), y+s*(dy+1.5))], [0, .5, 0], part) for s in (-1, 1)]


def small_cloud(x, y, part=1):
    """`cloud` as a mark, 6.5 x 4.5, solid."""
    return plates(part, cloud((x-1.75, y+.75, 1.5), (x+.25, y-.5, 2), (x+1.75, y+.75, 1.5)))


def crest(x=11.75, top=7.5, foot=15, half=3.25, R=6, tip=.75):
    """A small shield, built as the large one is: slopes to round shoulders, two equal circles, a round point."""
    side = foot-tip-sqrt((R-tip)**2-(R-half)**2)
    return solid(belt((x-half+1.25, top+1.75, 1.25), (x, top+2, 2), (x+half-1.25, top+1.75, 1.25), (x+half-R, side, R), (x, foot-tip, tip), (x-half+R, side, R)))


def little_bell(x, y, part=1):
    """`bell` as a mark, 6 x 8, solid: its shoulders, its lip, and the clapper as a dot under it. `y` is a unit under the middle of its dome."""
    dome = ease(join(round_((x, y-1, 2.25), (x+2, y+1.25, .75), (x-2, y+1.25, .75)), box(x-3, y+.75, x+3, y+2.25, .75)), .25)
    return [*plates(part, dome), *dot(x, y+4, .75, part)]


def small_moon(x, y, r=3, part=1):
    """`moon` as a mark, solid, opening to the upper right as that does. It is the one of `cloud-moon`."""
    return plates(part, sickle(x, y, r, r-.25, r-.5))


def small_pin(x, y, r=2.75, eye=1.25, part=1):
    """`map-pin` as a mark, solid, with its eye: `x`, `y` is the middle of its head. It is the one of `store-pin`."""
    return plates(part, cut(solid(belt((x, y, r), (x, y+r+.25, .75))), disc(x, y, eye)))


def small_camera(x, y, wide=6.25, high=3.5, part=1):
    """`video` as a mark, solid: its box and, clear of it, the wedge of its lens."""
    left, top, lens = x-wide/2, y-high/2, x+wide/2-1.75
    return plates(part, box(left, top, lens-.75, top+high, .75), poly(
        [(lens, y-.75), (lens+1.75, top), (lens+1.75, top+high), (lens, y+.75)], .5))


def small_thumb(x, y, down=False, part=1):
    """`thumbs-up` as a mark, 7 x 5: the cuff is a line, the hand solid. Down, it is `thumbs-down`."""
    s = -1 if down else 1
    cuff = pen((x-2.75, y-(1.75 if down else .25)), (x-2.75, y+(.25 if down else 1.75)), part=part)
    hand = poly([(x-1, y-.5*s), (x+.5, y-2.5*s), (x+1.5, y-2.25*s), (x+1.25, y-.75*s), (x+2.75, y-.75*s), (x+2.25, y+2*s), (x-1, y+2*s)],
                [.25, .75, .5, .25, .75, .75, .5])
    return [cuff, *plates(part, ease(hand, .25))]


def small_bulb(x, y, part=1):
    """`light-bulb` as a mark, 4 x 6.5, solid: the glass, and its foot, a line of the pen clear of it."""
    return plates(part, round_((x, y-1.25, 2), (x+.75, y+.5, .5), (x-.75, y+.5, .5)), box(x-1.25, y+1.75, x+1.25, y+3.25, .75))


def small_trash(x, lid, foot, half=2.75, part=1):
    """`trash` as a mark, its lid at `lid`, `half` its width without the ends of that: the pail is solid and stands clear of the lid. That of `trash` made smaller had walls that met."""
    return [*plates(part, poly([(x-half, lid+1.75), (x+half, lid+1.75), (x+half-.5, foot), (x-half+.5, foot)], [.25, .25, 1, 1])),
            pen((x-half, lid), (x+half, lid), part=part), *plates(part, box(x-1.25, lid-1.75, x+1.25, lid+.25, [.75, .75, .25, .25]))]


def small_leaf(x, y, part=1):
    """`leaf` as a mark, solid: a blade with two points, and its stalk."""
    return plates(part, ease(join(box(x-1.75, y-2.75, x+2.75, y+1.75, [3.25, .25, 3.25, .25]), bar((x, y), (x-2.75, y+2.75), 1.5)), .25))


def small_flame(x, y, k=.42, part=1):
    """`flame` as a mark, solid: the tall tongue, the short one at its left, and the round they stand on. `k` is its share of the large one."""
    at = lambda a, b, r: (x+(a-8)*k, y+(b-8.25)*k, r)
    return plates(part, round_(at(8.75, 2.25, .5), at(8, 9.5, round(22*k)/4), at(4, 5.75, .5), at(6.25, 5.5, -.25)))


def small_plug(x, y, lying=False):
    """`plug` as a mark: two pins, the body and an end of its cord, which stays within what holds it. The middle is (x, y);
    `lying`, its pins point to the right."""
    at = lambda u, v: (x - v, y + u) if lying else (x + u, y + v)
    lines = [pen(at(u, up), at(u, down), part=1) for u, up, down in ((-1.25, -2.5, -1), (1.25, -2.5, -1), (0, 1, 2.5))]
    body = poly([at(-2.5, -1.25), at(2.5, -1.25), at(2.5, 1.5), at(-2.5, 1.5)], [.5, .5, 2, 2])
    return *plates(1, body), *carved(lines, whole=True)


def small_pushpin(x, y, reach=3.75, part=1):
    """`pin` as a mark, solid: head, waist and guard on the diagonal, and its needle, `reach` long. `x`, `y` is
    the middle of its waist."""
    at = lambda u, v: (x+(u-v)*sqrt(.5), y-(u+v)*sqrt(.5))
    bar_ = lambda u, v, side, r: poly([at(*p) for p in ((v, side), (u, side), (u, -side), (v, -side))], r)
    body = ease(join(bar_(1.5, 2.75, 2, .5), bar_(-.75, 2, 1, .25), bar_(-1.25, 0, 2.5, .5)), .25)
    return [*plates(part, body), pen(at(-1, 0), at(-reach, 0), part=part)]


def small_package(x, y, part=1):
    """`package` as a mark, 6.5 x 6.5, solid: its lid, and its box with the tape."""
    lid = poly([(x-2.25, y-3.25), (x+2.25, y-3.25), (x+3.25, y-1.25), (x-3.25, y-1.25)], [.5, .5, .25, .25])
    return plates(part, lid, ease(cut(box(x-3.25, y-.5, x+3.25, y+3.25, [.25, .25, 1, 1]), bar((x, y-3), (x, y+1.25), AIR)), .25))


def small_home(x, y, part=1):
    """`home` as a mark, 6.5 x 6.5, solid, with its door."""
    return plates(part, ease(cut(poly([(x-3.25, y), (x, y-3.25), (x+3.25, y), (x+3.25, y+3), (x-3.25, y+3)], [.75, .75, .75, 1, 1]), bar((x, y+1.25), (x, y+6), 1.5)), .25))


def medical_cross(x, y, arm=2.5, part=1):
    """The cross of a chemist, solid: its arms are twice the pen, where a plus is a line."""
    return plates(part, ease(join(box(x-arm, y-1, x+arm, y+1, .5), box(x-1, y-arm, x+1, y+arm, .5)), .25))


def cursor_mark(x, y, k=.5, part=1):
    """The pointer of `mouse-pointer` as a mark, solid: `x`, `y` is its tip."""
    return plates(part, poly([(x+k*a, y+k*b) for a, b in ((0, 0), (13.25, 5), (7.25, 7.25), (5, 13.25))], [.75, .75, .25, .75]))


def carved(mark, whole=False):
    """The same mark inside a body: ink in the outline, a cut in the solid. A cut that ends near an edge is a seam and runs out over it;
    one that is `whole` stays a mark."""
    kinds = {'L': 'G', 'S': 'G', 'U': 'Q'}
    return [(kinds.get(kind, kind), part, (0, 0) if whole and kind in kinds else side, run) for kind, part, side, run in mark]


def seat(mark):
    """The plain shape a mark takes up, for a body to stand clear of: the disc of a round one, the box of any other. A wall
    that followed the arms of a plus would have a fringe. A box that reaches the edge of the square runs on past it, or its
    round corner leaves a hook on the wall of a solid."""
    if mark[0][0] == 'C' or mark[0][0] == 'K' and len(mark) == 1:
        (x, y), (r, _) = mark[0][3]
        return disc(x, y, r)
    reach = [(p, pts[1][0] if kind == 'K' else 0 if kind in 'PVB' else PEN/2)
             for kind, _, _, pts in mark for p in (pts[:1] if kind == 'K' else pts)]
    low, high = [min(p[i]-r for p, r in reach) for i in (0, 1)], [max(p[i]+r for p, r in reach) for i in (0, 1)]
    return box(*[-2 if v < 2 else v for v in low], *[18 if v > 14 else v for v in high], .75)


# ---------------------------------------------------------------- how a body carries a mark
def _way(p, q):
    return degrees(atan2(q[1]-p[1], q[0]-p[0]))


def open_frame(points, side, *tools, part=0):
    """The walls of a frame, stopped one unit short of what stands before it. Its corners follow the look, as those of the
    whole frame do. A wall that would end in the bend of a corner ends before it."""
    walls = [rail(grow(poly(points, 0), -PEN/2)[0], True)]
    for tool in tools:
        walls = [run for wall in walls for run in trim(wall, grow(tool, HALO))]
    out = []
    for wall in walls:
        spots = [first(s) for s in segments(wall)]+[last(segments(wall)[-1])]
        for end in (0, -1):
            if len(spots) > 2 and dist(spots[end], spots[1 if end == 0 else -2]) < side/4+.25:
                spots.pop(end)
                near = spots[1 if end == 0 else -2]
                spots[end] = polar(*spots[end], side/4, _way(spots[end], near))
        out_at = lambda p, a, b: polar(*p, PEN/2, _way(a, b)-90)
        # A hollow corner leaves an arc when it is moved inwards: two spots of one corner.
        corners = list(dict.fromkeys(min(points, key=lambda c: dist(c, p)) for p in spots[1:-1]))
        if dist(spots[0], spots[-1]) > PEN or corners:
            out.append(('A', part, side, [out_at(spots[0], *spots[:2]), *corners, out_at(spots[-1], *spots[-2:])]))
    return out


@dataclass(frozen=True)
class Body:
    """A thing that carries marks. Its outline is the corners of a frame with the side its corners are made for, or a closed
    curve; `middle` is the middle of its white; `rest` is what else is seen of it and stays."""
    family: str
    outline: tuple
    middle: tuple = (8, 8)
    side: float = 0
    rest: tuple = ()
    pivot: tuple = (8, 8)

    def wall(self):
        return ('B', 0, self.side, list(self.outline)) if self.side else ('V', 0, 0, list(self.outline))

    def shape(self):
        return poly(list(self.outline), self.side/4) if self.side else solid(list(self.outline))

    def holds(self, add, name, *mark, turn=None, **more):
        """The mark in the middle of the white."""
        add(name, self.family, self.wall(), *self.rest, *carved(mark), pivots=[self.pivot, turn or self.middle], **more)

    def yields(self, add, name, *mark, turn=CORNER, room=(), **more):
        """The mark over a corner, and the body stopped short of it. `room` is what the mark needs besides its own seat."""
        tools = [seat(mark), *room]
        walls = open_frame(self.outline, self.side, *tools) if self.side else rails(0, yielding(self.shape(), *tools))
        add(name, self.family, *walls, *self.rest, *mark, pivots=[self.pivot, turn],
            solid=(*plates(0, ease(cut(self.shape(), *[grow(t) for t in tools]), .5)), *self.rest, *mark), **more)


# The wheel of whatever is seen from the side. Any smaller, and a heavy pen fills it.
TYRE = 2.5

# The git family stands on two columns and three rows. Its commits are rings of one size, and a line ends in the wall of its ring.
NEAR, FAR = 3.5, 12.5
TRUNK = pen((NEAR, 5.5), (NEAR, 10.5))
# The branch leaves the trunk half way: the white over it is the white under it.
BRANCH = bend([(FAR, 5.5), (FAR, 8), (NEAR, 8)], [0, 1.75, 0])
# The arrow of a request, level with the middle of the commit it asks for. Its arms end before the line behind them comes down.
ASKS = bend([(FAR, 10.5), (FAR, NEAR), (8.9, NEAR)], [0, 1.5, 0]), ('S', 0, 0, arrowhead((8, NEAR), 180, 2.25))


def commit(x, y, part=0):
    return 'C', part, 0, [(x, y), (2.5, 0)]


def calendar(add, name, mark, engraved=None):
    """A calendar with a shape on its page. The mark stands in the middle of the white under the band, not of the page, and
    in the solid, where the band is parted by a slit, that is three quarters lower. `engraved` is a mark of lines for the
    solid, in place of the shape."""
    page, band = box(1.5, 3, 14.5, 15, 2.75), box(1.5, 3, 14.5, 6, [2.75, 2.75, .25, .25])
    head, sheet = box(1.5, 3, 14.5, 5.75, [2.25, 2.25, .25, .25]), box(1.5, 6.75, 14.5, 15, [.25, .25, 2.75, 2.75])
    pegs = [('L', 0, 0, [(x, 1.75), (x, 4)]) for x in (5.25, 10.75)]
    add(name, 'square', *shell(0, page), *plates(0, band), *pegs, *plates(1, mark), pivots=[(8, 8), (8, 9.75)],
        solid=(*plates(0, head, sheet), *engraved, *pegs) if engraved else
              (*plates(0, head, cut(sheet, shift(mark, 0, .75))), *pegs, *plates(1)))


def lock_bow(part=1, end=360):
    """The bow of `lock`, one line that ends inside the body. Open, it is the same line cut short at `end`."""
    return 'T', part, 0, chain(line((5.25, 6), (5.25, 4.5)), circle_arc(8, 4.5, 2.75, 180, end), *([line((10.75, 4.5), (10.75, 6))] if end == 360 else []))


def before(add, name, body, mark, room, turn, filled=None, plate=None):
    """A mark with a body of its own over the lower right of another. The wall may end where its bend does, which `open_frame` takes for a
    stump and draws back to the corner before, so it is asked for half the corner and draws the whole. `plate` is the body of the solid where it is
    more than the same body cut out."""
    walls = [(kind, part, body.side, pts) for kind, part, _, pts in open_frame(body.outline, body.side/2, room)]
    add(name, body.family, *walls, *body.rest, *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, plate or ease(cut(body.shape(), grow(room)), .5)), *body.rest, *(filled or mark)))


# A parcel, so tall that both its walls come down from the lid before a corner gives way to a mark. Its lid in the solid is lower and parted
# by the tape.
PARCEL = poly([(4, 1), (12, 1), (15, 5.5), (15, 14.5), (1, 14.5), (1, 5.5)], [1, 1, .75, 2, 2, .75])
LID = apart(ease(cut(poly([(4, 1), (12, 1), (15, 5), (1, 5)], [1, 1, .5, .5]), bar((8, 0), (8, 9)))))


def parcel(add, name, mark, notch, *room, at=CORNER, filled=None):
    """The parcel of `package` with a mark, that takes its `room` of the lower right corner. Its tape runs over the seam as there,
    as far as the mark leaves room. Solid, the lid is lower and the front has one round `notch`, or what is left of it over the mark is a thin arm."""
    front = cut(box(1, 6, 15, 14.5, [.5, .5, 2, 2]), notch)
    add(name, 'square', *rails(0, yielding(PARCEL, *room)), ('G', 0, 0, [(2, 6.25), (14, 6.25)]),
        ('G', 0, 0, [(8, 2), (8, 8)]), *mark, pivots=[(8, 8), at],
        solid=(*plates(0, *LID, ease(front, .5)), *(filled or mark)))


FILE = Body('upright', PAGE, (8, 8.25), 10)
DIRECTORY = Body('tray', FOLDER, (8, 8.75), 11)
# The crown and the right lobe are a quarter larger than those of `cloud`: what points into its clefts, as a cross does, would run into them.
CLOUD_BODY = Body('tray', shell(0, cloud((4.5, 10, 3.5), (8.75, 7, 4.75), (11.75, 10.25, 3.25)))[0][3], (8.5, 8.125))
CHAT = Body('tray', BUBBLE_OUTLINE, (8, 6.875), pivot=(2, 14))
SHIELD = Body('upright', shield_line(), (8, 7.625))
SEAL = Body('disc', seal_line())
# Bodies that stand further to the upper left than those of the set, as `mail-clock` does, so that a mark over their corner stays on the
# square: a folder a unit higher, which keeps its flap and the bend beside it, the board of `clipboard-paste`, and a page of half a unit
# less all round.
RAISED = Body('tray', [(x, y-1) for x, y in FOLDER], side=11)
PAD = Body('square', [(1, 2.5), (12.5, 2.5), (12.5, 14), (1, 14)], side=10, rest=tuple(plates(0, box(4, 1, 9.5, 4.5, 1.25))))
LEAF = Body('upright', [(1.5, 1), (8.75, 1), (13, 5.25), (13, 14), (1.5, 14)], side=10)
BOOKMARK = Body('upright', [(3, 1), (13, 1), (13, 15), (8, 12.67), (3, 15)], (8, 6.75), 8)
# The body of `smartphone`. It is known by the bar at its lower end, which is no part of this.
PHONE = Body('narrow', [(3, 1), (13, 1), (13, 15), (3, 15)], side=10)
# Screens for marks. The monitor stands one unit higher than `monitor`, so that a mark has white all round. That of the laptop is as
# high, and stops a whole unit short of its keys on either side: with half a unit it was a picture on a shelf.
MONITOR = Body('square', [(1, 1), (15, 1), (15, 11.5), (1, 11.5)], (8, 6.25), 10,
               (('L', 0, 0, [(8, 11), (8, 14.25)]), ('L', 0, 0, [(5.25, 14.25), (10.75, 14.25)])))
LAPTOP = Body('square', [(2, 1), (14, 1), (14, 11.5), (2, 11.5)], (8, 6.25), 9, (('L', 0, 0, [(1.75, 13.75), (14.25, 13.75)]),))
# A field and the word over it, which says that it is one: without it this is a card or a screen.
FIELD = Body('square', [(1, 4), (15, 4), (15, 10), (1, 10)], (8, 7), 8, (pen((1.75, 1.75), (6.25, 1.75)),))
# The case of a battery, and its pole, whose inner edge stays where it is: as a line it grew both ways and came up to the case.
CELL = ('B', 0, 10, [(1, 3.5), (12.5, 3.5), (12.5, 12.5), (1, 12.5)])
POLE = plates(0, box(13.5, 6, 15, 10, [.25, .75, .75, .25]))


def charged(add, name, share, part=0):
    """A battery that is full to this share: in the outline a mass that keeps its size, in the solid black as far as the charge goes
    and white from there to the wall. `part` is that of the white. The outline has white before the charge too, so half of it by the numbers
    was read as less."""
    end = {.25: 5.25, .5: 7, .75: 8.5, 1: 9.75}.get(share)
    rest = box(2.5+8.5*share, 5, 11, 11, [.5, 1, 1, .5] if share else 1) if share < 1 else []
    add(name, 'strip', CELL, *POLE, *(steady(1, box(3.75, 6.25, end, 9.75, .5)) if share else ()), pivots=[(8, 8), (3.75, 8)] if share else [(8, 8)],
        solid=(CELL, *POLE, *[('Q', part, 0, rail(loop, True)) for loop in rest]), turned=[(10.25, 5.5)] if share < .75 else ())
