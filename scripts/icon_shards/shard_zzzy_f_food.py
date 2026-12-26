"""Food and the kitchen: a loaf, an egg, roots, a pepper, a cloche and a scale."""
from icon_bodies import carved
from icon_cut import almond, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, round_, shell, trim, turn
from icon_geom import circle_arc, fillet_chain, line, polar, spin, valley
from icon_parts import bead, bend, curve


def draw(add):
    # Three cuts that begin at one flank and end in the crumb: right across they were the stripes of a pole.
    loaf = turn(box(4.5, .25, 11.5, 15.75, 3.5), 45)
    add('baguette', 'square', *shell(0, loaf), *[('G', 0, 0, spin([(4.75, y), (8.75, y-1.75)], 45)) for y in (5.5, 9, 12.5)],
        solid=plates(0, ease(cut(loaf, *[bar(*spin([(3, y+.75), (8.75, y-1.75)], 45)) for y in (5.5, 9, 12.5)]), .25)), soft=True)

    # The whole egg of `egg`, and one crack from wall to wall
    white = round_((8, 9.5, 5.5), (8, 4.5, 3.5))
    within = cut(box(-9, -9, 25, 25, 0), grow(white, -1))
    crack = max(trim(fillet_chain([(1, 9.85), (5, 7), (8, 9.5), (11, 7), (15, 9.85)], [0, .25, .25, .25, 0]), within), key=len)
    add('egg-cracked', 'upright', *shell(0, white), ('Q', 0, 0, crack), soft=True)

    # A ball that runs out in its tail, and two leaves. Three bare stems were the prongs of a fork.
    ball, tip, leaf = (8, 10.25, 4.25), (8, 14.75, .5), almond(5.75, 3, 3, 3.75, 35)
    waist = lambda s: (*valley(ball[:2], ball[2], tip[:2], tip[2], 1.5, s), -1.5)
    root, leaves, stem = round_(ball, waist(-1), tip, waist(1)), ease(join(leaf, mirror(leaf)), .25), pen((8, 6.25), (8, 4))
    add('beet', 'upright', *shell(0, root), *plates(0, leaves), stem, solid=(*plates(0, root, leaves), stem), soft=True)

    # Two high shoulders and three lobes at the foot, one circle each, and the seams swell with it. With two lobes it was `apple`.
    over = lambda w: (16-w[0], *w[1:])
    shoulder, side, middle = (4.75, 7.5, 3.25), (5, 12, 2.5), (8, 12.5, 2.25)
    dip = *valley(shoulder[:2], 3.25, over(shoulder)[:2], 3.25, .75, -1), -.75
    nick = *valley(over(side)[:2], 2.5, middle[:2], 2.25, .5, -1), -.5
    fruit = round_(shoulder, dip, over(shoulder), over(side), nick, middle, over(nick), side)
    stalk, seams = bend([(8, 5.75), (8, 1.75), (10.25, 1.75)], [0, 1, 0]), carved([curve(0, circle_arc(x, 9.5, 5, a-18, a+18)) for x, a in ((10.5, 180), (5.5, 0))], True)
    add('bell-pepper', 'square', *shell(0, fruit), *seams, stalk, solid=(*plates(0, fruit), *seams, stalk), soft=True)

    # Three circles of unlike size, and three eyes that lie the way it does.
    lump = round_((4.75, 10, 3.75), (10.75, 6.25, 4.25), (9.5, 9.75, 4))
    add('potato', 'square', *shell(0, lump), *[('G', 0, (0, 0), [(x-.5, y+.35), (x+.5, y-.35)]) for x, y in ((5, 10), (9.25, 5.75), (9.75, 9.75))], soft=True)

    # The dome of a cloche is the icon, nearly as wide as its tray and a little higher than half a ball
    lid = curve(0, line((2.75, 13.25), (2.75, 10.25)), circle_arc(8, 10.25, 5.25, 180, 360), line((13.25, 10.25), (13.25, 13.25)))
    tray, knob = pen((1.75, 13.25), (14.25, 13.25)), disc(8, 3.5, 1.25)
    filled = join(common(join(disc(8, 10.25, 6), box(2, 10.25, 14, 16, 0)), box(0, 0, 16, 11.5, 0)), knob)
    gleam = lambda r, a, b: ('Q', 0, (0, 0), circle_arc(8, 10.25, r, a, b))
    add('cloche', 'tray', lid, tray, gleam(2.5, 185, 260), *plates(0, knob),
        solid=(*plates(0, ease(filled, .5)), tray, gleam(3, 190, 255)), soft=True)

    # A pan on its post and one needle on its hub. The arc of a dial over them left no white.
    case, hub = poly([(2.5, 4.25), (13.5, 4.25), (14.75, 14.75), (1.25, 14.75)], [1.25, 1.25, 2.25, 2.25]), (8, 11)
    pan, end = (pen((1.75, 1.75), (14.25, 1.75)), pen((8, 1.75), (8, 5))), polar(*hub, 3.5, -60)
    add('kitchen-scale', 'square', *pan, *shell(0, case), pen(hub, end, part=1), bead(*hub, 1.25, 1), pivots=[(8, 8), hub],
        solid=(*pan, *plates(0, case), ('G', 1, (0, 0), [hub, end]), *plates(0)))
