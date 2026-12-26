"""Holiday, celebration, ribbon, and Halloween icons (E shard)."""
from icon_cut import box, pen, plates, poly, round_, shell
from icon_geom import circle_arc, line
from icon_parts import bead, bend, curve, dome


def draw(add):
    # sleigh: scoop-shaped body + runner curling up into semicircle at front
    body_s = poly([(1.5, 2.25), (4.25, 2.25), (5.5, 6.25), (12.25, 6.25), (11.5, 11), (2.25, 11)], [1, 1, 1, 1, 1.5, 1.5])
    runner = curve(0, line((1.5, 14.25), (12.25, 14.25)), circle_arc(12.25, 12, 2.25, 90, -30))
    struts = [pen((x, 10.5), (x, 14.25)) for x in (4.5, 9.25)]
    add('sleigh', 'square', *shell(0, body_s), runner, *struts,
        pivots=[(8, 11)], solid=(*plates(0, body_s), runner, *struts))


    # balloons: 3 oval balloons (native `balloon` silhouette proportions), strings meeting at bottom
    def _oval_balloon(cx, cy, r=2.25):
        return round_((cx, cy - .5, r), (cx, cy + .5, r - .5))


    # party-hat: conical hat with pom-pom and stripe
    hat = poly([(8, 3.5), (14, 14.5), (2, 14.5)], [.5, 1, 1])
    pom = bead(8, 1.75, 1.25, 1)
    stripe = ('G', 0, (0, 0), [(5.25, 10.75), (10.75, 10.75)])
    add('party-hat', 'upright', *shell(0, hat), pom, stripe,
        pivots=[(8, 14), (8, 1.75)], solid=(*plates(0, hat), pom, stripe))

    # bunting: cord with 3 triangular pennants
    cord = pen((1.5, 3.5), (14.5, 3.5))
    flags = [poly([(x - 2, 3.5), (x + 2, 3.5), (x, 10.5)], [.25, .25, .5]) for x in (3.5, 8, 12.5)]
    add('bunting', 'tray', cord, *plates(1, *flags), pivots=[(8, 3.5), (8, 3.5)])

    # christmas-stocking: thick folded cuff + curved sock foot
    cuff = box(2.75, 1, 11, 5, 1.25)
    foot = poly([(3.75, 6), (10, 6), (10, 10), (13.75, 11.5), (12.75, 14.5), (3.75, 14.5)], [.25, .25, .5, 1.75, 1.75, 2.25])
    add('christmas-stocking', 'upright', *shell(0, cuff), bend([(4.5, 4.25), (4.5, 13.75), (13, 13.75), (13, 11.5), (9.25, 10.25), (9.25, 4.25)], [0, 1.5, 1, 1, .5, 0]),
        pivots=[(6.75, 1.75)], solid=plates(0, cuff, foot))

    # beanie: knitted dome cap + folded brim cuff + top pom-pom
    dome_b = dome(8, 9.5, 5.5, 1)
    brim = box(2, 10.5, 14, 14.5, 1.5)
    bpom = bead(8, 2, 1.25, 1)
    add('beanie', 'square', *shell(0, dome_b), *shell(0, brim), bpom,
        pivots=[(8, 12), (8, 2)], solid=(*plates(0, dome_b, brim), bpom))

    # awareness-ribbon: looped ribbon crossing at bottom
    loop_r = curve(0, circle_arc(8, 5, 3, 145, 395))
    add('awareness-ribbon', 'upright', loop_r,
        pen((5.5, 6.75), (10.5, 14.5)), pen((10.5, 6.75), (5.5, 14.5)), pivots=[(8, 8)])

    # coffin: hexagonal coffin with cross inside
    cof = poly([(5.5, 1.25), (10.5, 1.25), (13, 5.75), (10.5, 14.75), (5.5, 14.75), (3, 5.75)], .75)
    add('coffin', 'upright', *shell(0, cof), pen((8, 4.75), (8, 10.5)), pen((6.5, 6.75), (9.5, 6.75)),
        pivots=[(8, 8)],
        solid=(*plates(0, cof), ('G', 0, (0, 0), [(8, 4.75), (8, 10.5)]),
               ('G', 0, (0, 0), [(6.5, 6.75), (9.5, 6.75)])))
