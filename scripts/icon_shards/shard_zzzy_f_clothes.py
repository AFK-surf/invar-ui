"""Clothes icons (batch f): underwear, hats, shirts, and laundry items."""
from icon_cut import PEN, apart, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, shell, trim
from icon_parts import spark


def draw(add):
    # bikini: solid triangle cups connected by thin string + halter straps + brief bottom (no tiny holes)
    top_l_s = poly([(1.75, 7.5), (4.5, 3.25), (7.0, 7.5)], [.5, .75, .5])
    top_r_s = poly([(9.0, 7.5), (11.5, 3.25), (14.25, 7.5)], [.5, .75, .5])
    strap_l = pen((4.5, 1.5), (4.5, 3.5))
    strap_r = pen((11.5, 1.5), (11.5, 3.5))
    bridge = pen((6.75, 7.25), (9.25, 7.25))
    bot_b = poly([(2.5, 10.25), (13.5, 10.25), (9.25, 14.5), (6.75, 14.5)], [.5, .5, .75, .75])
    add('bikini', 'square', *plates(0, top_l_s, top_r_s), strap_l, strap_r, bridge, *shell(0, bot_b),
        solid=(*plates(0, top_l_s, top_r_s, bot_b), strap_l, strap_r, bridge), soft=True)

    # bra: flat-laid bra with curved cups and slender straps
    straps = [pen((4.5, 2.0), (4.5, 6.25)), pen((11.5, 2.0), (11.5, 6.25))]
    bra_sh = poly([(1.75, 12.25), (1.75, 7.0), (5.0, 5.75), (8.0, 9.75), (11.0, 5.75), (14.25, 7.0), (14.25, 12.25)],
                  [.75, 2.0, 1.5, .75, 1.5, 2.0, .75])
    add('bra', 'square', *straps, *shell(0, bra_sh),
        solid=(*straps, *plates(0, bra_sh)), soft=True)

    # briefs: classic underwear briefs silhouette with waist band
    br_sh = poly([(1.25, 2.75), (14.75, 2.75), (14.75, 7), (10.5, 14), (5.5, 14), (1.25, 7)],
                 [.75, .75, 1.0, .75, .75, 1.0])
    waist = pen((2, 6.25), (14, 6.25))
    add('briefs', 'square', *shell(0, br_sh), waist,
        solid=(*plates(0, br_sh), ('G', 0, 0, [(2, 6.25), (14, 6.25)])), soft=True)

    # boxers: boxy shorts with elastic waist and short straight leg notch
    bx_sh = poly([(1.5, 2.5), (14.5, 2.5), (14.5, 13.75), (9.0, 13.75), (8.0, 10.5), (7.0, 13.75), (1.5, 13.75)],
                 [.75, .75, .75, .75, .5, .75, .75])
    bx_waist = pen((2.25, 5.75), (13.75, 5.75))
    add('boxers', 'square', *shell(0, bx_sh), bx_waist,
        solid=(*plates(0, bx_sh), ('G', 0, 0, [(2.25, 5.75), (13.75, 5.75)])))

    # tank-top: sleeveless singlet flat lay with wide shoulder straps & scooped neck
    tk_pts = [(4.25, 1.5), (6.0, 1.5), (8.0, 5.0), (10.0, 1.5), (11.75, 1.5),
              (12.25, 6.0), (13.0, 14.5), (3.0, 14.5), (3.75, 6.0)]
    tk_sh = poly(tk_pts, [.5, .5, 2.0, .5, .5, 1.5, .75, .75, 1.5])
    add('tank-top', 'upright', *shell(0, tk_sh), solid=plates(0, tk_sh), soft=True)

    # fedora: tall pinched crown + hatband line + narrow flat brim
    crown = poly([(3.5, 12.5), (4.75, 2.75), (8.0, 4.25), (11.25, 2.75), (12.5, 12.5)], [0.5, 1.25, 1.0, 1.25, 0.5])
    band = pen((4.75, 8.25), (11.25, 8.25))
    brim_line = pen((1.75, 11.75), (14.25, 11.75))
    add('fedora', 'square', *rails(0, trim(rail(grow(crown, -PEN / 2)[0], True), box(-2, 11.5, 18, 20, 0))), band, brim_line,
        solid=(*plates(0, poly([(3.55, 12), (4.75, 2.75), (8.0, 4.25), (11.25, 2.75), (12.45, 12)], [.25, 1.25, 1.0, 1.25, .25])), ('G', 0, 0, [(4, 8.25), (12, 8.25)]), brim_line), soft=True)

    # dress-shirt: collared shirt with pointed collar, placket, and 2 buttons
    tee = [(5.25, 1.5), (8, 4.25), (10.75, 1.5), (15.0, 4.0), (13.75, 8.0), (12, 8.0),
           (12, 14.5), (4, 14.5), (4, 8.0), (2.25, 8.0), (1.0, 4.0)]

    def collar(foot):
        """The solid: the collar is a V cut into it, with the inside of the back over it, and the placket goes on from its point to `foot`."""
        whole = poly([tee[0], (8, 2.5), *tee[2:]], [.75, 1.0, .75, .75, .75, .25, .75, .75, .25, .75, .75])
        return (*plates(0, whole), *[('G', 0, 0, [(8 + s * 3.5, .25), (8, 5.75)]) for s in (-1, 1)], ('G', 0, (0, 0), [(8, 5.75), (8, foot)]))

    ds_sh = poly(tee, [.75, 2.0, .75, .75, .75, .25, .75, .75, .25, .75, .75])
    col_l = pen((5.25, 2.0), (7.25, 5.0))
    col_r = pen((10.75, 2.0), (8.75, 5.0))
    placket = pen((8.0, 5.0), (8.0, 14.0))
    add('dress-shirt', 'square', *shell(0, ds_sh), col_l, col_r, placket,
        solid=collar(15.75))

    # shirt-tie: dress shirt collar + centered necktie
    tie_sh = poly([(6.75, 5.25), (9.25, 5.25), (10.25, 11.75), (8.0, 14.0), (5.75, 11.75)], [.5, .5, .75, .75, .75])
    shirt_fr = box(1.75, 2.0, 14.25, 14.5, 1.5)
    neck = poly([(3.5, -1), (12.5, -1), (8, 6.75)], 0)
    tie_cut = apart(ease(cut(shirt_fr, neck, grow(tie_sh, .75)), .25))
    add('shirt-tie', 'square', *shell(0, shirt_fr), pen((3.0, 2.75), (8.0, 6.0)), pen((13.0, 2.75), (8.0, 6.0)), *plates(0, tie_sh),
        solid=plates(0, *tie_cut, tie_sh))

    # polo-shirt: short-sleeve tee with folded collar flaps and short placket
    ps_sh = poly(tee, [.75, 2.0, .75, .75, .75, .25, .75, .75, .25, .75, .75])
    pcol_l = pen((5.25, 2.25), (7.25, 4.75))
    pcol_r = pen((10.75, 2.25), (8.75, 4.75))
    short_pl = pen((8.0, 4.75), (8.0, 8.75))
    add('polo-shirt', 'square', *shell(0, ps_sh), pcol_l, pcol_r, short_pl,
        solid=collar(9.0))

    # long-sleeve-shirt: plain round-neck tee with long angled sleeves
    ls_pts = [(5.25, 1.75), (8.0, 4.0), (10.75, 1.75), (13.25, 2.75), (15.0, 11.75),
              (12.25, 12.25), (11.5, 7.25), (11.5, 14.5), (4.5, 14.5), (4.5, 7.25),
              (3.75, 12.25), (1.0, 11.75), (2.75, 2.75)]
    ls_sh = poly(ls_pts, [.75, 2.0, .75, 1.0, .75, .5, .25, .75, .75, .25, .5, .75, 1.0])
    add('long-sleeve-shirt', 'square', *shell(0, ls_sh), solid=plates(0, ls_sh))

    # shirt-sparkle: shirt body with sparkle in lower-right corner (part 1)
    sh_body = poly([(3.75, 2.0), (6.5, 4.25), (9.25, 2.0), (12.25, 4.0), (11.0, 7.25),
                    (8.75, 7.25), (8.75, 13.75), (3.0, 13.75), (3.0, 7.25), (1.75, 7.25), (1.0, 4.0)],
                   [.75, 1.75, .75, .75, .75, .25, .75, .75, .25, .75, .75])
    sp = spark(12.75, 11.75, 2.0)
    add('shirt-sparkle', 'square', *shell(0, sh_body), *plates(1, sp),
        pivots=[(6.0, 8.0), (12.75, 11.75)],
        solid=(*plates(0, sh_body), *plates(1, sp)))

    # clothesline: horizontal rope with small hanging tee + 2 pegs
    rope = pen((1.75, 3.25), (14.25, 3.25))
    peg_l = pen((5.25, 1.75), (5.25, 4.75))
    peg_r = pen((10.75, 1.75), (10.75, 4.75))
    hang_tee = poly([(5.0, 4.5), (11.0, 4.5), (13.75, 7.25), (12.0, 9.75), (11.0, 9.25),
                     (11.0, 14.25), (5.0, 14.25), (5.0, 9.25), (4.0, 9.75), (2.25, 7.25)],
                    [.5, .5, .75, .75, .25, .75, .75, .25, .75, .75])
    add('clothesline', 'square', rope, peg_l, peg_r, *shell(1, hang_tee),
        pivots=[(8, 3.25), (8, 3.25)],
        solid=(rope, peg_l, peg_r, *plates(1, hang_tee)))

    # lint-roller: wide upright roller drum + straight grip handle
    drum = box(2.5, 1.75, 13.5, 7.25, 1.5)
    shaft = pen((8.0, 7.25), (8.0, 10.0))
    grip = box(6.25, 10.0, 9.75, 14.75, 1.25)
    add('lint-roller', 'upright', *shell(0, drum), shaft, *shell(0, grip),
        solid=(*plates(0, drum, grip), shaft))

    # stain: organic irregular puddle blotch + 2 small loose droplets
    blob = ease(join(disc(6.25, 9.25, 4.75), disc(10.75, 11.0, 3.0), disc(4.75, 12.0, 2.5)), 1.0)
    d1 = disc(12.75, 3.75, 1.25)
    d2 = disc(3.75, 2.5, .75)
    add('stain', 'square', *shell(0, blob), *plates(0, d1, d2),
        solid=plates(0, blob, d1, d2), soft=True)
