"""Holiday, celebration and Halloween icons (E shard)."""
from math import cos, radians, sin

from icon_cut import AIR, PEN, apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell
from icon_geom import circle_arc, line, polar
from icon_parts import curve, moored


def draw(add):
    # sleigh: one swept body, high at the back and turned up in front, on a runner that curls
    body = round_((3, 3, 1.5), (8, 2.75, -3), (12.25, 4.75, 1.25), (10.25, 8.25, 2), (4.75, 8.25, 2))
    runner = curve(0, line((1.75, 14.25), (12, 14.25)), circle_arc(12, 11.75, 2.5, 90, -50))
    struts = [pen((x, 9.75), (x, 14.25)) for x in (5.25, 9.75)]
    add('sleigh', 'square', *shell(0, body), runner, *struts, pivots=[(8, 11)], solid=(*plates(0, body), runner, *struts))

    # party-hat: a cone on a round foot with one slanting band, and the pompom sits on its tip
    cone = round_((8, 3.5, .75), (12.5, 13, 1), (8, 13-(13**2-4.5**2)**.5, 14), (3.5, 13, 1))
    pom, band = disc(8, 2.75, 1.75), lambda w: bar((-2, 11.25), (18, 7.25), w)
    add('party-hat', 'square', *shell(0, cone), *plates(0, pom, ease(common(band(PEN), grow(cone, -.5)), .25)),
        pivots=[(8, 14)], solid=plates(0, *apart(ease(cut(join(cone, pom), band(AIR)), .25))))

    # bunting: the cord sags, and each flag hangs a little less askew than the cord where it is tied
    r, high = 14, 3.75
    on = lambda a: polar(8, high-r, r, 90-a)
    flags = [poly([on(a+8), on(a-8), (on(a)[0]+6.75*sin(radians(.4*a)), on(a)[1]+6.75*cos(radians(.4*a)))], [.25, .25, .5]) for a in (-19, 0, 19)]
    add('bunting', 'tray', curve(0, circle_arc(8, high-r, r, 117.5, 62.5)), *plates(1, *flags), pivots=[(8, 3.5), (8, 3.5)])

    # christmas-stocking: the cuff is fur and so a mass, as that of `santa-hat`; the boot is one line that ends in it
    cuff = box(2.75, 1, 11.75, 5, 1.25)
    boot = round_((4.5, 3, .25), (9.75, 3, .25), (12, 7.25, -2), (11.5, 12, 2.75), (6.75, 12.25, 2.5))
    add('christmas-stocking', 'square', *rails(0, moored(boot, cuff)), *plates(0, cuff),
        pivots=[(6.75, 1.75)], solid=plates(0, cuff, ease(cut(boot, box(0, -2, 16, 6, 0)), .25)))

    # beanie: the turned-up brim is the mass, wider than the crown that stands in it, and the pompom sits on the crown
    brim, pom = box(1.5, 10.25, 14.5, 14.75, 2), disc(8, 2.5, 1.5)
    crown = ease(join(box(2.25, 3.25, 13.75, 9.25, [5.5, 5.5, .25, .25]), pom), .25)
    add('beanie', 'square', curve(0, line((3, 11), (3, 9)), circle_arc(8, 9, 5, 180, 360), line((13, 9), (13, 11))), *plates(0, brim, pom),
        pivots=[(8, 12)], solid=plates(0, crown, brim))

    # coffin: hexagonal coffin with cross inside
    cof = poly([(5.5, 1.25), (10.5, 1.25), (13, 5.75), (10.5, 14.75), (5.5, 14.75), (3, 5.75)], .75)
    add('coffin', 'upright', *shell(0, cof), pen((8, 4.75), (8, 10.5)), pen((6.5, 6.75), (9.5, 6.75)),
        pivots=[(8, 8)],
        solid=(*plates(0, cof), ('G', 0, (0, 0), [(8, 4.75), (8, 10.5)]),
               ('G', 0, (0, 0), [(6.5, 6.75), (9.5, 6.75)])))
