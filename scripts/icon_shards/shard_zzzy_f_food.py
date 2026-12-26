"""Food icons (batch f): bakery, dishes, produce, and kitchen tools."""
from math import cos, radians, sin

from icon_bodies import carved
from icon_cut import bar, box, common, cut, disc, ease, join, pen, plates, poly, shell, turn
from icon_geom import circle_arc, polar, spin
from icon_parts import bend, curve, dome


def draw(add):
    # baguette: diagonal long loaf with three score cuts
    loaf = turn(box(5.0, 0.25, 11.0, 15.75, 3.0), 45)
    scores = [('L', 0, 0, spin([(6.5, y), (9.5, y - 1.25)], 45)) for y in (5.0, 8.75, 12.5)]
    score_bars = [turn(bar((6.5, y), (9.5, y - 1.25)), 45) for y in (5.0, 8.75, 12.5)]
    add('baguette', 'square', *shell(0, loaf), *scores,
        solid=plates(0, ease(cut(loaf, *score_bars), .25)), soft=True)

    # fast-food: compact burger on lower-left + tall cup with straw on right
    cup = poly([(9.75, 5.25), (14.5, 5.25), (13.75, 14.5), (10.5, 14.5)], [.5, .5, 1.0, 1.0])
    straw = bend([(12.0, 5.25), (12.0, 2.25), (14.0, 1.5)], [0, .75, 0])
    bun_top = dome(4.75, 9.5, 3.5, .5)
    bun_bot = box(1.25, 12.5, 8.25, 14.5, [.5, .5, 1.0, 1.0])
    patty = pen((1.75, 11.0), (7.75, 11.0))
    add('fast-food', 'square', *shell(0, cup), straw, *shell(0, bun_top), *shell(0, bun_bot), patty,
        solid=(*plates(0, cup, bun_top, bun_bot), straw, patty), soft=True)

    # egg-cracked: egg shell cracked into two slightly parted halves with jagged edge
    top_e = ease(common(disc(8, 7.25, 5.25), poly([(2, 0), (14, 0), (14, 7.0), (11, 5.25), (8, 7.5), (5, 5.25), (2, 7.0)], 0)), .5)
    bot_e = ease(common(disc(8, 9.25, 5.25), poly([(2, 16), (14, 16), (14, 9.5), (11, 7.75), (8, 10.0), (5, 7.75), (2, 9.5)], 0)), .5)
    add('egg-cracked', 'square', *shell(0, top_e), *shell(0, bot_e),
        solid=plates(0, top_e, bot_e), soft=True)



    # beet: plump round root tapering to fine tail + 3 tall upright leafy stems
    root_b = ease(join(disc(8, 9.25, 4.25), poly([(5.5, 11.5), (10.5, 11.5), (8.0, 15.0)], [.25, .25, .5])), .75)
    stems_b = [
        bend([(8.0, 5.0), (8.0, 1.5)], [0, 0]),
        bend([(6.5, 5.25), (4.5, 2.25)], [0, 0]),
        bend([(9.5, 5.25), (11.5, 2.25)], [0, 0]),
    ]
    add('beet', 'square', *shell(0, root_b), *stems_b,
        solid=(*plates(0, root_b), *stems_b), soft=True)

    # bell-pepper: blocky 3-lobed sweet pepper with short top stem
    lobe = lambda x0, x1, x2, x3, top, foot, r: poly([(x0, top), (x1, top), (x2, foot), (x3, foot)], r)
    bp_body = ease(join(lobe(2, 8, 8, 3.25, 4.5, 14.25, 2), lobe(5, 11, 10.5, 5.5, 5.5, 15, 2), lobe(8, 14, 12.75, 8, 4.5, 14.25, 2)), .5)
    folds = [pen((6.25, 8.0), (6.5, 11.25)), pen((9.75, 8.0), (9.5, 11.25))]
    bp_stem = bend([(8.0, 5.5), (8.0, 2.5), (9.5, 1.5)], [0, 1.0, 0])
    add('bell-pepper', 'square', *shell(0, bp_body), *folds, bp_stem,
        solid=(*plates(0, bp_body), *carved(folds, True), bp_stem), soft=True)

    # raspberry: inverted triangle of 6 drupelets (3-2-1) with crisp AIR + calyx on top
    dr_pts = [
        (4.5, 7.25), (8.0, 7.25), (11.5, 7.25),
        (6.25, 10.25), (9.75, 10.25),
        (8.0, 13.25),
    ]
    drupes = [disc(x, y, 1.25) for x, y in dr_pts]
    cal = bend([(5.0, 2.5), (8.0, 4.0), (11.0, 2.5)], [0, .5, 0])
    cal_stem = pen((8.0, 1.5), (8.0, 4.0))
    add('raspberry', 'square', *plates(0, *drupes), cal, cal_stem,
        solid=(*plates(0, *drupes), cal, cal_stem), soft=True)

    # cauliflower: puffy floret head cradled by two rounded leaves wrapping its base
    floret = ease(join(disc(8, 5.0, 3.25), disc(4.75, 6.75, 2.75), disc(11.25, 6.75, 2.75), disc(8, 8.0, 3.0)), .75)
    cradle = bend([(2.0, 8.75), (3.5, 13.0), (8, 14.25), (12.5, 13.0), (14.0, 8.75)], [0, 2.5, 3, 2.5, 0])
    stem = pen((8.0, 11.25), (8.0, 13.75))
    add('cauliflower', 'square', *shell(0, floret), cradle, stem,
        solid=(*plates(0, floret), cradle, stem), soft=True)

    # durian: round body ringed by 12 short sharp spikes + slightly thicker stem
    d_pts_o = []
    for i in range(24):
        r = 6.5 if i % 2 == 0 else 5.0
        d_pts_o.append(polar(8, 9.0, r, -90 + i * 15))
    d_body = ease(poly(d_pts_o, [.25] * 24), 0.25)
    d_stem = box(7.25, 1.0, 8.75, 3.25, .5)
    add('durian', 'square', *shell(0, d_body), *plates(0, d_stem),
        solid=plates(0, ease(join(d_body, d_stem), .25)), soft=True)

    # fig: cut cross-section showing outer skin and 3 center seeds (no inner ring, matches solid)
    f_out = disc(8.0, 9.5, 5.5)
    f_top = poly([(6.25, 5.0), (8.0, 1.0), (9.75, 5.0)], [.25, .75, .25])
    f_body = ease(join(f_out, f_top), .5)
    f_seeds = [disc(x, y, .75) for x, y in ((8.0, 7.75), (6.5, 10.25), (9.5, 10.25))]
    add('fig', 'upright', *shell(0, f_body), *plates(0, *f_seeds),
        solid=plates(0, cut(f_body, *f_seeds)), soft=True)

    # lychee: round fruit with 3 dimple dots + single smooth leaf
    ly_body = disc(7.5, 9.25, 5.25)
    ly_dots = [disc(x, y, .75) for x, y in ((5.75, 8.25), (9.0, 9.25), (7.0, 11.25))]
    ly_leaf = curve(0, circle_arc(10.5, 4.75, 3.0, 195, 315))
    add('lychee', 'square', *shell(0, ly_body), *plates(0, *ly_dots), ly_leaf,
        solid=(*plates(0, cut(ly_body, *ly_dots)), ly_leaf), soft=True)

    # melon: round melon with smooth true circular vertical ribs ('Q') + T-shaped stem
    mel_body = disc(8, 9.25, 5.5)
    almond_ = lambda r: ease(common(disc(12.25, 9.25, r), disc(3.75, 9.25, r)), .5)
    rib_l_arc = circle_arc(12.25, 9.25, 6.25, 130, 230)
    rib_r_arc = circle_arc(3.75, 9.25, 6.25, -50, 50)
    stem_t = bend([(5.75, 1.75), (10.25, 1.75)], [0, 0])
    stem_v = pen((8.0, 1.75), (8.0, 3.75))
    add('melon', 'square', *shell(0, mel_body), curve(0, rib_l_arc), curve(0, rib_r_arc), stem_t, stem_v,
        solid=(*plates(0, cut(mel_body, almond_(6.5)), almond_(5.25)), stem_t, stem_v), soft=True)

    # papaya: halved pear shape (narrow top, wide bottom) with inner cavity + seed column
    p_top = disc(8.0, 5.0, 3.0)
    p_bot = disc(8.0, 10.25, 4.75)
    p_body = ease(join(p_top, p_bot, poly([(5.0, 5.0), (11.0, 5.0), (12.75, 10.25), (3.25, 10.25)], 0)), .5)
    p_seeds = [disc(8.0, y, .75) for y in (6.25, 8.75, 11.25)]
    add('papaya', 'upright', *shell(0, p_body), *plates(0, *p_seeds),
        solid=plates(0, cut(p_body, *p_seeds)), soft=True)


    # potato: irregular plump tilted oval with NO waist + 2 short diagonal sprout eye marks (avoids cookie)
    pot_body = turn(box(2.5, 1.5, 13.5, 14.5, [5.25, 4.5, 5.25, 4.25]), 30)
    e1 = ((5.75, 7.25), (7.0, 6.5))
    e2 = ((8.75, 9.75), (10.25, 9.0))
    add('potato', 'square', *shell(0, pot_body), pen(*e1), pen(*e2),
        solid=(*plates(0, pot_body), ('G', 0, (0, 0), list(e1)), ('G', 0, (0, 0), list(e2))), soft=True)

    # starfruit: fat 5-point rounded star slice with internal segment lines + seeds in both
    outer = []
    for i in range(10):
        r = 7.75 if i % 2 == 0 else 4.75
        a = -90 + i * 36
        outer.append(polar(8, 8.25, r, a))
    sf = ease(poly(outer, [1.5 if i % 2 == 0 else 1.0 for i in range(10)]), 0.5)
    segs = [pen(polar(8, 8.25, 2.0, a), polar(8, 8.25, 4.0, a)) for a in (-54, 18, 90, 162, 234)]
    sf_seeds = [disc(8 + 2.0 * cos(radians(a)), 8.25 + 2.0 * sin(radians(a)), 0.75) for a in (-90, 30, 150)]
    add('starfruit', 'square', *shell(0, sf), *segs,
        solid=plates(0, cut(sf, *sf_seeds)), soft=True)

    # cloche: wide flat serving plate + smooth dome + solid knob dot (no neck)
    cover = dome(8, 12.25, 5.0, .75)
    tray = pen((1.75, 12.25), (14.25, 12.25))
    knob = plates(0, disc(8, 4.75, 1.0))
    add('cloche', 'tray', *shell(0, cover), tray, *knob,
        solid=(*plates(0, cover), tray, *knob), soft=True)

    # kitchen-scale: flat pan + short neck + trapezoid body + roomy dial + needle
    pan_bar = pen((3.0, 1.75), (13.0, 1.75))
    stem = pen((8, 1.75), (8, 4.75))
    base = poly([(2.25, 4.75), (13.75, 4.75), (15, 14.5), (1, 14.5)], [1.25, 1.25, 1.75, 1.75])
    dial_c = (8, 11.5)
    dial = curve(0, circle_arc(*dial_c, 3.5, 195, 345))
    needle = pen(dial_c, polar(*dial_c, 1.25, -60), part=1)
    add('kitchen-scale', 'square', pan_bar, stem, *shell(0, base), dial, needle,
        pivots=[(8, 8), dial_c],
        solid=(pan_bar, stem, *plates(0, base), *carved([dial, needle], True)))

    # oven-mitt: thick tall oven glove with quilted horizontal cuff band (distinct from mitten)
    mitt = ease(join(box(4.5, 1.25, 13.5, 14.75, [4.5, 4.5, 1.25, 1.25]),
                     box(1.5, 6.25, 6.5, 10.75, [2.0, 1.0, 1.0, 2.0])), .75)
    cuff_line = pen((5.25, 11.75), (12.75, 11.75))
    add('oven-mitt', 'upright', *shell(0, mitt), cuff_line,
        solid=(*plates(0, mitt), ('G', 0, 0, [(5.25, 11.75), (12.75, 11.75)])), soft=True)
