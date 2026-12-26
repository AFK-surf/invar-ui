"""Home icons (batch f): bedroom, doors, pitchers, signage, and desk items."""
from icon_bodies import pencil, small_plug
from icon_cut import box, cut, disc, pen, plates, poly, shell
from icon_geom import arrowhead, circle_arc, fillet_chain
from icon_parts import bend, curve
from icon_shards.shard_zzzc_people_homes import HOME


def draw(add):
    # bed-side: side profile of a bed with headboard, pillow, mattress, and footboard
    headboard = pen((1.75, 3.0), (1.75, 14.25))
    footboard = pen((14.25, 8.0), (14.25, 14.25))
    frame_base = pen((1.75, 12.0), (14.25, 12.0))
    pillow = box(3.25, 6.25, 6.75, 8.5, 1.0)
    mattress = pen((1.75, 9.25), (14.25, 9.25))
    add('bed-side', 'square', headboard, footboard, frame_base, mattress, *plates(0, pillow),
        solid=(headboard, footboard, frame_base, *plates(0, pillow, box(1.75, 9.25, 14.25, 12.0, .25))))

    # bed-sleep: bed-side + z in upper right
    z_big = bend([(10.25, 1.75), (13.75, 1.75), (10.25, 5.25), (13.75, 5.25)], [0, .25, .25, 0], 1)
    add('bed-sleep', 'square', headboard, footboard, frame_base, mattress, *plates(0, pillow), z_big,
        pivots=[(8, 10), (12, 3.5)],
        solid=(headboard, footboard, frame_base, *plates(0, pillow, box(1.75, 9.25, 14.25, 12.0, .25)), z_big))

    # door-enter / door-exit: the leaf hangs in its frame by the two corners they share, so there both are one line
    for name, s, tail, tip in (('enter', 1, 1.75, 5.75), ('exit', -1, 10.25, 14.25)):
        at = (lambda x: x) if s > 0 else (lambda x: 16-x)
        frame = bend([(at(8), 1.75), (at(14.25), 1.75), (at(14.25), 14.25), (at(8), 14.25)], [0, 1.5, 1.5, 0])
        leaf = 'U', 0, 0, fillet_chain([(at(8), 1.75), (at(11.25), 3.5), (at(11.25), 12.5), (at(8), 14.25)], [.25, .5, .5, .25], closed=True)
        full = poly([(at(7.25), .75), (at(12), 3.25), (at(12), 12.75), (at(7.25), 15.25)][::s], .75)
        way = pen((tail, 8), (tip-.9, 8), part=1), ('S', 1, 0, arrowhead((tip, 8), 0, 2.25))
        add('door-'+name, 'square', frame, leaf, *way, pivots=[(at(10), 8), (4 if s > 0 else 12, 8)], solid=(frame, *plates(0, full), *way))

    # squat-toilet: top-down oval pan with footpads on left/right
    pan = box(4.5, 1.5, 11.5, 14.5, 3.5)
    pad_l = box(1.25, 4.75, 3.5, 11.25, 1.0)
    pad_r = box(12.5, 4.75, 14.75, 11.25, 1.0)
    drain = disc(8.0, 10.75, 1.0)
    add('squat-toilet', 'square', *shell(0, pan), *shell(0, pad_l), *shell(0, pad_r), *plates(0, drain),
        solid=plates(0, cut(pan, drain), pad_l, pad_r), soft=True)

    # wc-sign: bold WC letters centered
    w_let = bend([(1.5, 4.5), (2.75, 11.5), (4.25, 6.75), (5.75, 11.5), (7.0, 4.5)], [0, .5, .5, .5, 0])
    c_let = curve(0, circle_arc(12.25, 8.0, 2.75, 45, 315))
    add('wc-sign', 'strip', w_let, c_let)

    # wastebasket: its rim, and the wires of its wall
    basket = poly([(2.25, 1.5), (13.75, 1.5), (12.5, 14.75), (3.5, 14.75)], [.25, .25, 2, 2])
    wires = [pen((1.75, 2.25), (14.25, 2.25)), pen((6.25, 2.25), (6.75, 14)), pen((9.75, 2.25), (9.25, 14)), pen((3, 7.75), (13, 7.75))]
    add('wastebasket', 'square', bend([(3.05, 2.25), (4.1, 14), (11.9, 14), (12.95, 2.25)], [0, 1.25, 1.25, 0], 0), *wires,
        solid=(*plates(0, poly([(2.3, 2), (13.7, 2), (12.5, 14.75), (3.5, 14.75)], [.25, .25, 2, 2])), wires[0], *[('G', 0, 0, w[3]) for w in wires[1:3]], ('G', 0, 0, [(2, 7.75), (14, 7.75)])))

    HOME.holds(add, 'home-plug', *small_plug(8, 9.25))

    # pencil-cup: what stands in the cup comes out of it, and ends in its rim
    cup = poly([(2.75, 7.25), (13.25, 7.25), (12.25, 15), (3.75, 15)], [.5, .5, 2, 2])
    lead_ = bend([(4.5, 8), (4.5, 4), (6, 1.75), (7.5, 4), (7.5, 8)], [0, .5, .25, .5, 0])
    add('pencil-cup', 'square', *shell(0, cup), lead_, pen((10.25, 8), (11.5, 2)),
        solid=(*plates(0, cup, poly([(3.75, 6.25), (3.75, 3.75), (6, .5), (8.25, 3.75), (8.25, 6.25)], [.25, .5, .5, .5, .25])), pen((10.5, 5.5), (11.25, 2))))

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
