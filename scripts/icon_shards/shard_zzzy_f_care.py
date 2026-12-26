"""Laundry care label icons (batch f): ISO 3758 care symbols and iron variants."""
from icon_cut import SLASH, box, cut, disc, pen, plates, poly, shell
from icon_geom import circle_arc, fillet_chain
from icon_parts import bend, curve, ring_


def wash_tub(y_top=4.0, y_bot=12.5):
    """Shared trapezoid wash tub used across the care-wash-* family."""
    return bend([(1.5, y_top), (3.0, y_bot), (13.0, y_bot), (14.5, y_top)], [0, 1.25, 1.25, 0])


def wash_wave_pts(y=5.75):
    return fillet_chain([(2.5, y), (5.25, y - 0.75), (8.0, y + 0.75), (10.75, y - 0.75), (13.5, y)],
                        [0, 1.0, 1.0, 1.0, 0])


def wash_wave(y=5.75):
    return ('U', 0, 0, wash_wave_pts(y))


def tub_solid(y_top=4.0, y_bot=12.5):
    return poly([(1.5, y_top + 1.5), (14.5, y_top + 1.5), (13.0, y_bot), (3.0, y_bot)], [.25, .25, 1.25, 1.25])


def draw(add):
    # care-wash: trapezoid tub + wave line (all care-wash-* use unified solid tub in filled mode)
    add('care-wash', 'square', wash_tub(), wash_wave(),
        solid=(wash_tub(), *plates(0, tub_solid())))

    # care-wash-30/40/60/95: ISO 3758 dot system (1, 2, 4 (2x2), 6 (2x3) dots) inside shared tub
    tub_t = wash_tub(3.5, 13.0)
    tub_ts = tub_solid(3.5, 13.0)
    dot_layouts = (
        ('care-wash-30', ((8.0, 9.25),)),
        ('care-wash-40', ((6.25, 9.25), (9.75, 9.25))),
        ('care-wash-60', ((6.25, 7.75), (9.75, 7.75), (6.25, 10.5), (9.75, 10.5))),
        ('care-wash-95', ((5.5, 8.0), (8.0, 8.0), (10.5, 8.0), (5.5, 10.75), (8.0, 10.75), (10.5, 10.75))),
    )
    for name, pts in dot_layouts:
        r_d = .75
        dots_o = [plates(0, disc(x, y, r_d))[0] for x, y in pts]
        dots_s = [disc(x, y, r_d) for x, y in pts]
        wy = 4.25 if name == 'care-wash-95' else 5.0
        add(name, 'square', tub_t, wash_wave(wy), *dots_o,
            solid=(tub_t, *plates(0, cut(tub_ts, *dots_s))))

    # care-wash-gentle: tub + 1 horizontal bar beneath (unified solid tub)
    add('care-wash-gentle', 'square', wash_tub(3.0, 10.75), wash_wave(4.75),
        pen((3.0, 13.75), (13.0, 13.75)),
        solid=(wash_tub(3.0, 10.75), *plates(0, tub_solid(3.0, 10.75)), pen((3.0, 13.75), (13.0, 13.75))))

    # care-wash-delicate: tub + 2 horizontal bars beneath (unified solid tub)
    add('care-wash-delicate', 'square', wash_tub(2.0, 8.75), wash_wave(3.75),
        pen((3.0, 11.5), (13.0, 11.5)), pen((3.0, 14.0), (13.0, 14.0)),
        solid=(wash_tub(2.0, 8.75), *plates(0, tub_solid(2.0, 8.75)),
               pen((3.0, 11.5), (13.0, 11.5)), pen((3.0, 14.0), (13.0, 14.0))))


    # care-wash-off: tub with standard Invar SLASH (drop wave so no tiny struck crumb between pens)
    add('care-wash-off', 'square', wash_tub(), SLASH,
        solid=(wash_tub(), *plates(0, tub_solid()), SLASH))

    # care-bleach-oxygen: triangle + 2 parallel diagonal stripes inside
    tri = poly([(8.0, 1.25), (15.0, 14.5), (1.0, 14.5)], [1.0, 1.0, 1.0])
    st1 = pen((6.25, 13.5), (10.25, 7.0))
    st2 = pen((9.75, 13.5), (12.0, 9.75))
    add('care-bleach-oxygen', 'triangle', *shell(0, tri), st1, st2,
        solid=(*plates(0, tri), ('G', 0, 0, [(6.25, 13.5), (10.25, 7.0)]), ('G', 0, 0, [(9.75, 13.5), (12.0, 9.75)])))

    # care-bleach-off: triangle with standard Invar SLASH
    # The strike runs on past the ground of the triangle and not into its corner.
    raised = poly([(8.0, 1.0), (15.0, 13.0), (1.0, 13.0)], [1.0, 1.0, 1.0])
    add('care-bleach-off', 'triangle', *shell(0, raised), SLASH,
        solid=(*plates(0, raised), SLASH))

    # care-tumble-dry family: outer square frame + inner circle
    sq = box(1.5, 1.5, 14.5, 14.5, 2.0)
    add('care-tumble-dry', 'square', *shell(0, sq), ring_(8.0, 8.0, 4.25))

    for name, pts in (
        ('care-tumble-dry-low', ((8.0, 8.0),)),
        ('care-tumble-dry-medium', ((6.75, 8.0), (9.25, 8.0))),
        ('care-tumble-dry-high', ((8.0, 6.7), (6.85, 8.6), (9.15, 8.6))),
    ):
        dots = [plates(0, disc(x, y, .75))[0] for x, y in pts]
        add(name, 'square', *shell(0, sq), ring_(8.0, 8.0, 4.25), *dots)

    # care-tumble-dry-off: square with two clean arcs flanking the SLASH; solid keeps visible circle cutout
    td_arc_ur = curve(0, circle_arc(8.0, 8.0, 3.0, -75, -15))
    td_arc_ll = curve(0, circle_arc(8.0, 8.0, 3.0, 105, 165))
    small = box(2.25, 2.25, 13.75, 13.75, 1.5)
    add('care-tumble-dry-off', 'square', *shell(0, small), td_arc_ur, td_arc_ll, SLASH,
        solid=(*plates(0, cut(small, disc(8, 8, 3.5))), SLASH))

    # care-line-dry: square with true smooth circular arc ('Q') in solid
    ld_arc = circle_arc(8.0, 0.25, 7.25, 42, 138)
    add('care-line-dry', 'square', *shell(0, sq), curve(0, ld_arc),
        solid=(*plates(0, sq), ('Q', 0, 0, ld_arc)))

    # care-drip-dry: square with 3 vertical lines inside
    d_lines = [((5.25, 4.75), (5.25, 11.25)), ((8.0, 4.75), (8.0, 11.25)), ((10.75, 4.75), (10.75, 11.25))]
    add('care-drip-dry', 'square', *shell(0, sq), *[pen(a, b) for a, b in d_lines],
        solid=(*plates(0, sq), *[('G', 0, (0, 0), [a, b]) for a, b in d_lines]))

    # care-flat-dry: square with 1 horizontal line inside
    add('care-flat-dry', 'square', *shell(0, sq), pen((4.75, 8.0), (11.25, 8.0)),
        solid=(*plates(0, sq), ('G', 0, (0, 0), [(4.75, 8.0), (11.25, 8.0)])))

    # care-shade-dry: square with 2 diagonal lines in top-left corner
    sd1, sd2 = ((2.75, 7.25), (7.25, 2.75)), ((2.75, 11.0), (11.0, 2.75))
    add('care-shade-dry', 'square', *shell(0, sq), pen(*sd1), pen(*sd2),
        solid=(*plates(0, sq), ('G', 0, (0, 0), list(sd1)), ('G', 0, (0, 0), list(sd2))))

    # care-dry-clean-off: circle ring with standard Invar SLASH
    add('care-dry-clean-off', 'disc', ring_(8.0, 8.0, 5.25), SLASH,
        solid=(*plates(0, disc(8.0, 8.0, 5.25)), SLASH))

    # iron-* family (reusing exact geometry of `iron` from shard_j_goods.py)
    press = fillet_chain([(1.75, 11), (4.25, 6), (14.25, 6), (14.25, 11)], [.5, 3.5, .25, .5], True)
    hold = bend([(6.5, 6), (6.5, 1.75), (14.25, 1.75), (14.25, 6)], [0, 1.75, 1.75, 0], 1)
    board = bend([(1.75, 14.25), (14.25, 14.25)], [0, 0])
    whole = poly([(5.75, 1), (15, 1), (15, 11.75), (.54, 11.75), (3.79, 5.25), (5.75, 5.25)], [2.5, 2.5, 1.25, 1.25, 2.5, .25])
    iron_solid_body = cut(whole, box(7.25, 2.5, 13.5, 5.25, [1, 1, .25, .25]))

    for name, xs in (('iron-low', (9.25,)), ('iron-medium', (7.25, 11.25)), ('iron-high', (6.25, 9.0, 11.75))):
        dots_o = [plates(1, disc(x, 8.5, .75))[0] for x in xs]
        dots_s = [disc(x, 8.5, .75) for x in xs]
        add(name, 'square', board, ('U', 1, 0, press), hold, *dots_o, pivots=[(8, 13), (8, 13)],
            solid=(board, *plates(1, cut(iron_solid_body, *dots_s))))

    add('iron-off', 'square', board, ('U', 1, 0, press), hold, SLASH, pivots=[(8, 13), (8, 13)],
        solid=(board, *plates(1, iron_solid_body), SLASH))

    # iron-steam: lifted iron with three steam lines below
    press_up = fillet_chain([(1.75, 9.25), (4.25, 4.25), (14.25, 4.25), (14.25, 9.25)], [.5, 3.5, .25, .5], True)
    hold_up = bend([(6.5, 4.25), (6.5, 1.75), (14.25, 1.75), (14.25, 4.25)], [0, 1.25, 1.25, 0], 0)
    whole_up = poly([(5.75, 1), (15, 1), (15, 10.0), (.54, 10.0), (3.79, 3.5), (5.75, 3.5)], [2.0, 2.0, 1.25, 1.25, 2.5, .25])
    iron_up_solid = cut(whole_up, box(7.25, 2.25, 13.5, 3.5, [.75, .75, .25, .25]))
    steams = [pen((x, 12.0), (x, 14.25), part=i) for i, x in enumerate((4.5, 8.0, 11.5), 1)]
    add('iron-steam', 'square', ('U', 0, 0, press_up), hold_up, *steams,
        pivots=[(8, 7), (4.5, 12), (8, 12), (11.5, 12)],
        solid=(*plates(0, iron_up_solid), *steams))
