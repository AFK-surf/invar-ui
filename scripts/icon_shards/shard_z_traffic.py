"""Traffic: what is done with a car, what is seen in it and on it, and how one travels without one."""

from icon_bodies import TYRE, bang
from icon_cut import apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell, shift, trim, turn
from icon_geom import chain, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, bend, curve, lean, leaned, moored, ring_, spokes, steady, wisp

# The front of `car` in two lines: the body, whose upper edge is the lower one of the window and turns down into the far shoulder, and the
# roof. Whole up here, it is known for a car whatever stands before its lower corner. Cut through roof and body, it was a heap of open ends.
BELT, LAMP = 5.75, disc(4.75, 8.875, .75)


def car_with(add, name, mark, end, room, pivots=((8, 8), (12, 11.5)), filled=None):
    """The car with a mark over its lower right corner. Its floor ends at `end`, a unit before the mark, and `room` is what the solid
    leaves white round the mark."""
    # The shoulder stops before it is round: a line that hangs down there is a hook over the mark.
    body = chain(fillet_chain([(end, 12), (1.75, 12), (1.75, BELT), (13, BELT)], [0, 1.25, 1.25, 0]), circle_arc(13, BELT+1.25, 1.25, -90, -25))
    roof = bend([(3.5, BELT), (4.75, 1.75), (11.25, 1.75), (12.5, BELT)], [0, 1.25, 1.25, 0])
    front = ease(cut(box(1, BELT-.75, 15, 12.75, [2, 2, .25, 2]), room), .25)
    add(name, 'square', curve(0, body), roof, *plates(0, LAMP), *mark, pivots=pivots, solid=(*plates(0, *apart(cut(front, LAMP))), roof, *(filled or mark)))


# What is seen from the side stands on two tyres of one size, also a lorry. They run into its end walls: a hair clear of them, they left two
# needles of white.
SPOTS = (4.25, 11.75), (11.75, 11.75)
TYRES = [disc(*p, TYRE) for p in SPOTS]
WHEELS = [(*p, TYRE) for p in SPOTS]


def on_tyres(body):
    """The plates of the solid: the body ends over the wheels, and the wheels are full."""
    return *apart(ease(cut(body, box(0, 9.5, 16, 16, 0), *[grow(t) for t in TYRES]), .25)), *TYRES


def side_view(add, name, body, *lid, plate=None, mouth=()):
    """`mouth` is where the wall stands open, and `plate` the body of the solid where that is another one, and has what the lines say cut out of it."""
    walls = [run for wall in moored(body, *TYRES) for run in (trim(wall, mouth) if mouth else [wall])]
    lines = () if plate else lid
    add(name, 'square', *rails(0, walls), *[ring_(*p, TYRE) for p in SPOTS], *lid, *spokes(*WHEELS), hidden=(1, 2), pivots=[(8, 8), *SPOTS],
        solid=(*plates(0, *on_tyres(plate or body)), *lines, *spokes(*WHEELS, full=True)))


def cars(add):
    # The lock of `padlock` with its bow a unit further in, so that the window stays whole above it.
    x, y = 12, 11.25
    bow = curve(1, line((x-1.75, y+1), (x-1.75, y-.5)), circle_arc(x, y-.5, 1.75, 180, 360), line((x+1.75, y-.5), (x+1.75, y+1)))
    beside = box(13, 7.75, 21, 21, 0)
    car_with(add, 'car-lock', [*steady(1, box(x-3, y, x+3, y+3.75, 1)), bow], 7.25, join(box(8, 7.25, 16, 20, [3.75, 3.75, 0, 0]), beside))
    bolt = poly([(12.71, 7.17), (9.11, 11.73), (11.51, 11.73), (10.79, 15.33), (14.39, 10.77), (11.99, 10.77)], [.5, .5, .25, .5, .5, .25])
    car_with(add, 'car-electric', steady(1, bolt), 7, join(disc(11.5, 11.25, 4.75), box(13, 7.5, 21, 21, 0)))
    # What flies off stands round the corner that was hit, clear of floor and shoulder.
    hit = 9, 9.5
    bits = [curve(i, line(polar(*hit, 3.5, a), polar(*hit, 4.75, a))) for i, a in enumerate((0, 45, 90), 1)]
    car_with(add, 'car-crash', bits, 6, join(disc(12.75, 13.25, 6), beside), pivots=[(8, 8), *[hit]*3])
    # The lid was the wall of the tail and is as long as the hole it leaves. On a tail that is shut it is an aerial. The body is one line
    # from the open tail round to the hinge, and gives way to the tyres.
    hinge = 5, 4.5
    lid = curve(1, line(hinge, polar(*hinge, 4.25, 221)))
    body = [bend([(1.75, 8.5), (1.75, 11.75), (14.25, 11.75), (14.25, 8.25), (11.75, 7.75), (9.25, 4.5), hinge], [0, 1, 1, 1.25, 1.5, 1, 0])[3]]
    for tyre in TYRES:
        body = [run for whole in body for run in trim(whole, grow(tyre, -.5))]
    plate = poly([(1, 12.5), (1, 7.75), (4.25, 7.75), (4.25, 3.75), (9.75, 3.75), (12.25, 7.1), (15, 7.65), (15, 12.5)], [.25, .75, .5, 1.5, 1.75, 1, 1.75, .25])
    add('car-trunk', 'square', *[('U', 0, 0, run) for run in body], *[ring_(*p, TYRE) for p in SPOTS], lid, pivots=[(8, 8), hinge],
        solid=(*plates(0, *on_tyres(plate)), lid))
    # The bed is longer than the bonnet, and deep: a shallow one is a slit over the wheel, and in the solid a blade. The bonnet is level, as on
    # `car-side`.
    side_view(add, 'pickup-truck',
        poly([(1, 12.5), (1, 6.25), (6.5, 6.25), (6.5, 2), (10.5, 2), (13, 6.75), (15, 6.75), (15, 12.5)], [1, .75, .25, 1.25, 1.5, .25, 1.5, 1]))
    # The cross has the middle of the wall.
    van = poly([(1, 2.5), (9.75, 2.5), (15, 7.25), (15, 12.5), (1, 12.5)], [1.5, 1.75, 1.5, 1, 1])
    slit = join(bar((7, 4), (7, 8)), bar((5, 6), (9, 6)))
    side_view(add, 'ambulance', van, pen((7, 5.5), (7, 8.5)), pen((5.5, 7), (8.5, 7)), plate=cut(van, slit))
    # The floor runs on as the tow bar, and the one wheel is in it.
    tyre, glass = disc(6.5, 11.75, TYRE), box(4, 5, 9.5, 7.5, .75)
    home_ = trim(fillet_chain([(1.75, 3.25), (11.75, 3.25), (11.75, 11.75), (1.75, 11.75)], [3, 1.25, .25, 1.25], True), grow(tyre, -.5))
    full = poly([(1, 2.5), (12.5, 2.5), (12.5, 11), (15, 11), (15, 12.5), (1, 12.5)], [3.75, 2, .25, .75, .75, 1.5])
    add('caravan', 'square', *[('U', 0, 0, run) for run in home_], *steady(0, glass), pen((11.75, 11.75), (14.25, 11.75)), ring_(6.5, 11.75, TYRE), *spokes((6.5, 11.75, TYRE)), hidden=(1,), pivots=[(8, 8), (6.5, 11.75)],
        solid=(*plates(0, *apart(ease(cut(full, grow(tyre), glass), .25)), tyre), *spokes((6.5, 11.75, TYRE), full=True)))
    # The key of the house with a box for its head. One button and the wave it sends: two buttons in a head are a face.
    fob, button = box(4.5, 2.5, 11.5, 11, 2.5), disc(8, 6.5, 1)
    blade = leaned(0, (8, 10), (8, 16.5)), leaned(0, (8, 14), (10.75, 14))
    wave = 'U', 2, 0, spin(circle_arc(8, 5.5, 5.25, -125, -55), 45)
    add('car-key', 'square', *shell(0, lean(fob)), *blade, *plates(1, lean(button)), wave,
        pivots=[(8, 8), spin([(8, 6.5)], 45)[0], spin([(8, 5.5)], 45)[0]], solid=(*plates(0, cut(lean(fob), lean(button))), *plates(1), *blade, wave))


def car_seat():
    """A seat from the side: its body, its head rest, and the spot at the top of the back that the head rest nods about."""
    # The back leans by 11.5 degrees about its foot, and the head rest with it. That is as wide as the back: smaller, it was a crumb.
    tilt = lambda points: spin(points, -11.5, (3.25, 15))
    a, b, c = tilt([(3.25, 4.5), (7.75, 4.5), (7.75, 14)])
    lap = b[0]+(10.5-b[1])/(c[1]-b[1])*(c[0]-b[0]), 10.5
    body = poly([a, b, lap, (15, 10.5), (15, 14.75), (3.25, 14.75)], [1.5, 1.5, .5, 1.75, 1.75, 1.75])
    return body, poly(tilt([(3.25, .5), (7.75, .5), (7.75, 3.5), (3.25, 3.5)]), 1.25), a


def inside(add):
    # The waves stand in the glass. Coming through its lower edge, as on a switch, they left crumbs of it. The glass is a third
    # wider than it is high: nearly square, it was a slice of toast.
    glass = ease(common(cut(disc(8, 16.25, 14), disc(8, 28, 16)), poly([(3.75, -1), (12.25, -1), (15.95, 16), (.05, 16)], 0)), 1.25)
    warm = [wisp(x, 7.375, i, 1.25, 40) for i, x in ((1, 6), (2, 10))]
    add('defrost', 'square', *shell(0, glass), *[('Q', *w[1:]) for w in warm], pivots=[(8, 8), (6, 10), (10, 10)])
    block = poly([(4, 4.5), (10.5, 4.5), (10.5, 7.5), (15, 7.5), (15, 14), (7, 14), (4, 11.5)], [1, 1, .25, 1, 1.25, .75, .75])
    cap, fan = [pen((7.25, 1.75), (7.25, 5)), pen((4.75, 1.75), (9.75, 1.75))], [pen((1.75, 9), (4.5, 9)), pen((1.75, 6.5), (1.75, 11.5))]
    add('engine', 'square', *shell(0, block), *cap, *fan, pivots=[(8, 14)])
    # The lane under the knob begins in its middle, and the lanes keep their places at every pen, or the knob slides off its lane.
    lanes = [('S', 0, 0, ends) for ends in ([(3.25, 3), (3.25, 13.75)], [(8.25, 1.75), (8.25, 13.75)], [(13.25, 1.75), (13.25, 13.75)], [(3.25, 7.75), (13.25, 7.75)])]
    add('gearbox', 'square', *lanes, bead(3.25, 3, 2, 1), pivots=[(8, 8), (3.25, 8)])
    add('headlight', 'tray', *shell(0, poly([(8, 2.5), (15, 2.5), (15, 13.5), (8, 13.5)], [1, 5.5, 5.5, 1])),
        *[pen((5.25, y), (1.75, y), part=i) for i, y in ((1, 8), (2, 4), (2, 12))], pivots=[(8, 8)]*3)
    # A tyre cut through: the rim is open above, and the tread is three short feet.
    wall = bend([(4.75, 1.75), (5.25, 4), (1.25, 7.5), (3, 12.25), (13, 12.25), (14.75, 7.5), (10.75, 4), (11.25, 1.75)],
                [0, 1.25, 3, 1.5, 1.5, 3, 1.25, 0])
    add('tire-pressure', 'square', wall, *[pen((x, 12.5), (x, 14.25)) for x in (4.5, 8, 11.5)], *bang(4, 6.75, 9.5, 1), pivots=[(8, 8)])

    body, head, a = car_seat()
    add('seat', 'square', *shell(0, body), *plates(1, head), pivots=[(8, 8), a])
    add('seat-heated', 'square', *shell(0, body), *plates(0, head), wisp(9.25, 5), wisp(13, 5, 2), pivots=[(8, 8), (9.25, 11), (13, 11)])


def ways(add):
    # Mudguard, seat and floor are one line, a unit clear of the rear wheel. The step in it is what a scooter to stand on has not.
    spots = (3.5, 12.25), (12.5, 12.25)
    tyres = [disc(*p, 2.5) for p in spots]
    frame = bend([(1.75, 8.5), (2.25, 6.75), (6.75, 6.75), (7.75, 12.25), (10.5, 12.25)], [0, 1, 1, 1, 0])
    column = bend([(9, 1.75), (10.6, 1.75), polar(*spots[1], 1.75, -100)], [0, .75, 0])
    axles = [(*p, 2.5) for p in spots]
    add('moped', 'square', frame, column, *[ring_(*a) for a in axles], *spokes(*axles), hidden=(1, 2), pivots=[(8, 8), *spots],
        solid=(frame, column, *plates(0, *tyres), *spokes(*axles, full=True)))
    arch = curve(0, line((1.75, 14.25), (1.75, 8)), circle_arc(8, 8, 6.25, 180, 360), line((14.25, 8), (14.25, 14.25)))
    # The train stands on the ground the arch stands on. On a rail of its own it was smaller, and its lamps were gone at 12 px.
    # Its cab is a wall of the pen, as thick as the arch at every stroke, and only the panel under it is a mass. That begins higher than the corners
    # of the wall, which are round under the bold pen, and the lamps have its middle.
    lamps = [disc(x, 12.75, 1) for x in (6.25, 9.75)]
    cab, panel = box(4, 4.75, 12, 11.75, [2.75, 2.75, .25, .25]), cut(box(4, 10.5, 12, 15, [.25, .25, 1.5, 1.5]), *lamps)
    face = cut(box(4, 4.75, 12, 15, [2.75, 2.75, 1.5, 1.5]), box(5.5, 6.25, 10.5, 10.5, [1.25, 1.25, .25, .25]), *lamps)
    add('subway', 'square', arch, *shell(1, cab), *steady(1, panel), pivots=[(8, 8), (8, 12)], solid=(arch, *plates(1, face)))
    # From the side one wing is seen, swept back to a round end, and the fin.
    jet = ease(join(poly([(1.25, 3.75), (3.25, 3.75), (5.25, 6.75), (15, 6.75), (15, 9.25), (2.5, 9.25)], [.75, .75, 1.5, 1.5, 1, 1.5]),
                    round_((9.25, 8, 1), (5.25, 12.75, 1), (8, 8, .75))), 1)
    for name, a, dx, up in (('plane-takeoff', -20, .5, 2.5), ('plane-landing', 20, 0, 1.25)):
        add(name, 'square', pen((1.75, 14.25), (14.25, 14.25)), *plates(1, shift(turn(jet, a), dx, -up)), pivots=[(8, 8), (8, 8)])
    # The arm turns about the middle of the round head and stands open: level, it was a hammer on its handle. Its stripes are dashes of
    # the pen, and the first comes out of the post. As three blocks beside the post it had come off.
    pin = 3.5, 9.5
    arm = [pen(polar(*pin, a, -32), polar(*pin, b, -32), part=1) for a, b in ((0, 4.5), (7.25, 8.75), (11.5, 12.75))]
    add('toll-gate', 'square', *plates(0, box(1.5, 7.5, 5.5, 14.5, [2, 2, .25, .25])), pen((1.75, 14.25), (14.25, 14.25)), *arm, pivots=[(8, 8), pin])
    # A letter and a number on a plate, which is high enough to keep off them with the heavy pen. Bars in their place were a battery, and
    # dots a face. Beside a 7 an L is its own mirror, and the two are the corners of a viewfinder.
    letter = [('Q', 1, 0, line(*ends)) for ends in (((4.25, 6.5), (6.75, 6.5)), ((5.5, 6.5), (5.5, 9.5)))]
    number = 'Q', 1, 0, fillet_chain([(9.25, 6.5), (11.75, 6.5), (10.25, 9.5)], [.5])
    add('license-plate', 'tray', *shell(0, box(1, 3, 15, 13, 2)), *letter, number, pivots=[(8, 8), (8, 8)])


def draw(add):
    cars(add)
    inside(add)
    ways(add)
