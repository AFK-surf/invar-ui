"""Cars with a mark, a brake, a windscreen and steering wheels."""
from icon_bodies import carved, crest, cross, loupe, small_cog, tick
from icon_cut import apart, box, common, cut, disc, ease, grow, pen, plates, poly, shell
from icon_geom import circle_arc, polar
from icon_parts import curve, ring_, spark
from icon_shards.shard_z_traffic import car_with


def cars_badged(add):
    car_with(add, 'car-check', tick(11.875, 11.25, .9), 7.5, box(8.25, 7.75, 21, 21, [3, 0, 0, 0]))
    car_with(add, 'car-search', loupe(11.25, 11.25, 2.25, hold=(14.25, 14.25)), 6.25, box(7.5, 7.5, 21, 21, 3.25), pivots=[(8, 8), (14.25, 14.25)])
    guard = crest(11.75, 7.75, 15, 3, 5.75, .75)
    car_with(add, 'car-shield', shell(1, guard), 6.75, box(7.75, 6.75, 21, 21, 2.5), filled=plates(1, guard))
    # The gear of every icon with settings, as low as the square lets it, clear of the shoulder.
    hub = 11.5, 11.75
    car_with(add, 'car-settings', small_cog(*hub), 5.75, disc(*hub, 5), pivots=[(8, 8), hub])
    car_with(add, 'car-sparkle', plates(1, spark(12, 11.5, 2.25)), 7.25, box(8.25, 8.0, 21, 21, 3.0), pivots=[(8, 8), (12, 11.5)])


def parts(add):
    # The disc is open where the caliper holds it, so the three parts share one circle and one air.
    caliper = ease(common(cut(disc(8, 8, 7), disc(8, 8, 4)), poly([(8, 8), polar(8, 8, 20, -36), polar(8, 8, 20, 36)], 0)), .75)
    add('brake-disc', 'disc', curve(0, circle_arc(8, 8, 6.25, 54, 306)), ring_(8, 8, 2.75), *plates(1, caliper), pivots=[(8, 8)]*2,
        solid=(*plates(0, ease(cut(disc(8, 8, 7), grow(caliper), disc(8, 8, 1.5)), .5)), *plates(1, caliper)))

    # The pane of `defrost` and `windshield-wiper`, with a long and a short glint in its middle.
    pane = ease(common(cut(disc(8, 16.25, 14), disc(8, 28, 16)),
                       poly([(3.75, -1), (12.25, -1), (15.95, 16), (.05, 16)], 0)), 1.25)
    glints = [pen((5.5, 9.25), (7.75, 6), part=1), pen((8.75, 9), (10.25, 6.75), part=1)]
    add('windshield', 'square', *shell(0, pane), *glints, pivots=[(8, 8), (8, 9)],
        solid=(*plates(0, pane), *carved(glints, True)))


def wheels(add):
    # The mark has the lower right quarter of the wheel to itself: rim and spokes end on each other there, so no end hangs loose.
    lines = (curve(0, circle_arc(8, 8, 6.25, 90, 360)), pen((2.1, 8), (14.25, 8)), pen((8, 8), (8, 14.25)), *plates(0, disc(8, 8, 2)))
    panes = cut(disc(8, 8, 5), box(0, 7, 16, 9, 0), box(7, 7.5, 16, 16, 0), disc(8, 8, 2.5))
    body = cut(ease(cut(disc(8, 8, 7), box(9, 9, 20, 20, 0)), .5), *apart(ease(panes)))
    for name, mark, at in (('check', tick(12.625, 12, .9), (12.625, 12)), ('x', cross(12.5, 12.5), (12.5, 12.5))):
        add('steering-wheel-'+name, 'disc', *lines, *mark, pivots=[(8, 8), at], solid=(*plates(0, body), *mark))


def draw(add):
    cars_badged(add)
    parts(add)
    wheels(add)
