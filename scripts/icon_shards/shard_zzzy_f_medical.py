"""Medical and heart icons (batch f): anatomy, labware, hygiene, and hearts."""
from icon_bodies import heart_line, little_heart, medical_cross
from icon_cut import apart, bar, box, cut, disc, ease, grow, join, pen, plates, round_, shell, solid, turn
from icon_geom import circle_arc
from icon_parts import bend, curve, ring_
from icon_shards.shard_ze_people_hands import flesh


def draw(add):
    # joint: two bone ends meeting vertically at a knee/elbow joint gap
    upper = ease(join(box(6.0, 1.0, 10.0, 5.5, [0.5, 0.5, 0, 0]), disc(6.0, 5.5, 2.0), disc(10.0, 5.5, 2.0)), .75)
    lower = ease(join(box(6.0, 10.5, 10.0, 15.0, [0, 0, 0.5, 0.5]), disc(6.0, 10.5, 2.0), disc(10.0, 10.5, 2.0)), .75)
    add('joint', 'square', *shell(0, upper), *shell(0, lower),
        solid=plates(0, upper, lower), soft=True)

    # flask-round: round-bottom boiling flask with narrow neck and liquid line
    rb = ease(join(disc(8, 10.0, 5.0), box(6.0, 1.75, 10.0, 6.25, [.5, .5, 0, 0])), .75)
    lip_f = pen((5.25, 1.75), (10.75, 1.75))
    liq = pen((3.75, 10.0), (12.25, 10.0), part=1)
    add('flask-round', 'square', *shell(0, rb), lip_f, liq,
        pivots=[(8, 1.75), (8, 10.0)],
        solid=(*plates(0, rb), lip_f, ('G', 1, 0, [(3.75, 10.0), (12.25, 10.0)])), soft=True)

    # petri-dish: flat round dish with inner rim ring + colonies of varying sizes (avoids bowling)
    pd = disc(8.0, 8.0, 6.75)
    pd_in = disc(8.0, 8.0, 4.5)
    colonies = [disc(7.1, 7.1, .75), disc(8.9, 8.9, .75)]
    add('petri-dish', 'disc', *shell(0, pd), ring_(8.0, 8.0, 4.25), *plates(0, *colonies),
        solid=(*plates(0, cut(pd, pd_in)), *plates(0, *colonies)), soft=True)


    # pills: one diagonal capsule + one round scored tablet
    cap_p = turn(box(2.0, 5.5, 6.5, 13.5, 2.25), 35)
    tab_p = disc(11.5, 5.75, 3.25)
    add('pills', 'square', *shell(0, cap_p), *shell(0, tab_p), pen((9.25, 5.75), (13.75, 5.75)),
        solid=plates(0, cap_p, *apart(ease(cut(tab_p, bar((7, 5.75), (16, 5.75))), .25))), soft=True)

    # hand-sanitizer: pump bottle with medical cross on body
    san_b = box(2.75, 5.5, 13.25, 14.75, 2.0)
    san_pump = [pen((8.0, 1.75), (8.0, 5.5), part=1), bend([(5.75, 1.75), (11.5, 1.75), (11.5, 3.5)], [0, .75, 0], 1)]
    mc_v = pen((8.0, 8.5), (8.0, 11.5))
    mc_h = pen((6.5, 10.0), (9.5, 10.0))
    add('hand-sanitizer', 'upright', *shell(0, san_b), *san_pump, mc_v, mc_h,
        pivots=[(8, 10), (8, 1.75)],
        solid=(*plates(0, san_b), *san_pump, ('G', 0, (0, 0), [(8.0, 8.5), (8.0, 11.5)]), ('G', 0, (0, 0), [(6.5, 10.0), (9.5, 10.0)])))

    # bandages-crossed: top bandage overlapping bottom with crisp AIR + center pad cutout in solid
    b_top = turn(box(5.5, -0.25, 10.5, 16.25, 2.5), 45)
    b_bot = turn(box(5.5, -0.25, 10.5, 16.25, 2.5), -45)
    b_bot_cut = ease(cut(b_bot, grow(b_top, 1.5)), .25)
    pad_c = disc(8.0, 8.0, 0.75)
    add('bandages-crossed', 'square', *shell(0, b_top), *shell(0, b_bot_cut),
        solid=plates(0, b_bot_cut, cut(b_top, pad_c)), soft=True)

    # face-mask: medical pleated mask with side ear loops
    mask_b = box(3.5, 3.75, 12.5, 12.25, 2.25)
    loop_l = bend([(3.5, 5.5), (1.5, 6.5), (1.5, 9.5), (3.5, 10.5)], [0, 1.0, 1.0, 0])
    loop_r = bend([(12.5, 5.5), (14.5, 6.5), (14.5, 9.5), (12.5, 10.5)], [0, 1.0, 1.0, 0])
    pleat = pen((6.5, 8), (9.5, 8))
    add('face-mask', 'square', *shell(0, mask_b), loop_l, loop_r, pleat,
        solid=(*plates(0, mask_b), loop_l, loop_r, ('G', 0, (0, 0), pleat[3])), soft=True)

    # star-of-life: thick 6-armed medical star
    arms = [turn(box(6.75, 1.0, 9.25, 15.0, .5), a) for a in (0, 60, 120)]
    sol = ease(join(*arms), .25)
    add('star-of-life', 'square', *plates(0, sol), solid=plates(0, sol))

    # square-hospital: square frame with bold H inside
    sq_h = box(1.75, 1.75, 14.25, 14.25, 2.75)
    h_l = pen((5.5, 4.75), (5.5, 11.25))
    h_r = pen((10.5, 4.75), (10.5, 11.25))
    h_m = pen((5.5, 8.0), (10.5, 8.0))
    add('square-hospital', 'square', *shell(0, sq_h), h_l, h_r, h_m,
        solid=(*plates(0, sq_h), ('G', 0, (0, 0), [(5.5, 4.75), (5.5, 11.25)]),
               ('G', 0, (0, 0), [(10.5, 4.75), (10.5, 11.25)]), ('G', 0, (0, 0), [(5.5, 8.0), (10.5, 8.0)])))

    # hand-medical: EXACT same hand as hand-heart (shard_ze_people_hands.py) with medical cross
    hold = bend([(9.5, 11.25), (7.75, 11.25), (5.5, 9), (1.75, 9), (1.75, 14.25), (10, 14.25), (14.25, 10)],
                [0, .75, 1, 1, 1, 2, 0])
    under = round_((2.5, 9.75, 1.5), (5.25, 9.25, 1), (8, 10, -.5), (9.5, 11.25, .75), (8.25, 12.5, -.5),
                   (9.75, 12.5, -.5), (14.25, 10, .75), (9.75, 13, 2), (2.5, 13.5, 1.5))
    over = plates(0, under)
    mc = medical_cross(10.25, 4, 3)
    add('hand-medical', 'square', hold, *mc, pivots=[(8, 8), (10.25, 4)],
        solid=(*over, *mc), body=plates(0, flesh(hold)))

    # hearts: one big heart + one small heart beside it (no overlap)
    h_big = little_heart(5.75, 6.25, 2.5, 13.25)
    h_sm = little_heart(13, 2.5, 1.25, 6.75)
    add('hearts', 'square', *shell(0, h_big), *plates(1, h_sm),
        pivots=[(5.75, 9.75), (13, 4.25)],
        solid=(*plates(0, h_big), *plates(1, h_sm)), soft=True)

    # heart-keyhole: heart with keyhole cutout (distinct from heart-lock)
    kh_c = disc(8.0, 7.25, 1.25)
    kh_s = box(7.25, 7.5, 8.75, 10.25, .25)
    kh = ease(join(kh_c, kh_s), .25)
    h_whole = heart_line()
    h_sh = solid(h_whole)
    add('heart-keyhole', 'square', ('V', 0, 0, h_whole), *plates(0, kh),
        solid=plates(0, cut(h_sh, kh)), soft=True)

    # heart-smile: heart with smooth true circular smile ('Q') inside
    sm_arc = circle_arc(8.0, 6.75, 3.0, 35, 145)
    add('heart-smile', 'square', ('V', 0, 0, h_whole), curve(0, sm_arc),
        solid=(*plates(0, h_sh), ('Q', 0, (0, 0), sm_arc)), soft=True)
