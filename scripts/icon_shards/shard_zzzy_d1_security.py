"""Security, keys, locks, fingerprints, scans, passwords and badges."""
from math import asin, degrees

from icon_bodies import (
    CORNER, SHIELD, bow, carved, crest, cross, loupe, low_bang, note, open_frame, padlock, person, small_camera, sparkle, tick)
from icon_cut import box, cut, disc, ease, grow, join, pen, plates, poly, rails, shell
from icon_geom import chain, circle_arc, line, polar, round_arrow
from icon_parts import CORNER_MARKS, bead, bend, curve, star, yielding
from icon_shards.shard_n_files_stores import SKY
from icon_shards.shard_zzzc_people_homes import pencil_at


def standalone_security(add):
    # police-badge: shield silhouette with 5-point star centered inside
    badge_star = star(8.0, 7.75, 3.5, .5)
    SHIELD.holds(add, 'police-badge', *plates(1, badge_star), turn=(8.0, 7.75))


def keys_locks_clouds_cpus(add):
    # lock-network: a lock on the line and the knot of `network-drive`
    lock, line_ = padlock(8, 4.75, part=0), [pen((8, 8.75), (8, 10.5)), ('C', 0, 0, [(8, 12.75), (2.25, 0)]), *[pen((8 + s * 5.5, 12.75), (8 + s * 2.25, 12.75)) for s in (-1, 1)]]
    add('lock-network', 'square', *lock, *line_, pivots=[(8, 8)])

    # cloud-shield: exact cloud-lock layout (cloud yields lower-right corner to bold shield)
    sh = crest(11.75, 8.25, 15.0, half=3.0)
    sh_room = box(8.5, 7.25, 20, 20, 2.0)
    add('cloud-shield', SKY.family,
        *rails(0, yielding(SKY.shape(), sh_room)), *shell(1, sh),
        pivots=[SKY.pivot, (11.75, 11.5)],
        solid=(*plates(0, ease(cut(SKY.shape(), grow(sh_room)), .5)), *plates(1, sh)))

    # cpu-lock / alert / zap: exact `cpu-sparkle` chip body + 8 pins, swap center mark only
    cpu_body = ('B', 0, 10, [(2.5, 2.5), (13.5, 2.5), (13.5, 13.5), (2.5, 13.5)])
    cpu_solid = box(2.5, 2.5, 13.5, 13.5, 2.5)
    legs = [pen(*run) for q in (6, 10) for run in ([(q, 1.75), (q, 3)], [(q, 14.25), (q, 13)], [(1.75, q), (3, q)], [(14.25, q), (13, q)])]
    zap_m = [('L', 1, 0, [(9.0, 5.5), (6.75, 8.0), (9.25, 8.0), (7.0, 10.5)])]
    add('cpu-alert', 'square', cpu_body, *low_bang(8.0, 8.0, 2.5), *legs,
        pivots=[(8, 8), (8, 8)])
    add('cpu-zap', 'square', cpu_body, *zap_m, *legs,
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cpu_solid), *carved(zap_m), *legs))

    # key-sparkle: classic key ring/blade + sparkle in upper-left open room
    bow_c = (11.25, 4.75)
    blade = ('L', 0, 0, [polar(*bow_c, 3.0, 135), (1.75, 14.25)]), *[('S', 0, 0, [(x, 16 - x), (x + 1.75, 17.75 - x)]) for x in (3.5, 5.75)]
    sp_at = (3.75, 3.75)
    gem = plates(1, sparkle(*sp_at))
    add('key-sparkle', 'square', ('C', 0, 0, [bow_c, (3.5, 0)]), *blade, *gem,
        pivots=[bow_c, sp_at],
        solid=(*plates(0, cut(disc(*bow_c, 3.5), disc(*bow_c, 1.5))), *blade, *gem))

    # lock-sparkle: star free in upper-right, lock bow shifted left clear of star (matching mail-sparkle)
    l_at = (12.5, 3.5)
    l_gem = plates(1, sparkle(*l_at))
    l_b = box(1, 6.25, 10.5, 14.5, 2.0)
    l_bw = curve(0, line((3.5, 6.25), (3.5, 4.5)), circle_arc(5.75, 4.5, 2.25, 180, 360), line((8, 4.5), (8, 6.25)))
    add('lock-sparkle', 'square', *shell(0, l_b), l_bw, pen((5.75, 9.5), (5.75, 11.5)), *l_gem,
        pivots=[(5.75, 10.25), l_at],
        solid=(*plates(0, l_b), l_bw, ('G', 0, 0, [(5.75, 9.5), (5.75, 11.5)]), *l_gem))

    # lock-refresh: circular arrow ring around compact centered padlock
    run, head = round_arrow(r=6.5, start=36, tip=14, arm=3.25)
    add('lock-refresh', 'disc', ('U', 1, 0, run), ('S', 1, 0, head), *plates(0, box(5, 8.25, 10.5, 12, 1.25)), bow(7.75, 9, 1.5, 1.75, False, 0),
        pivots=[(8, 8)] * 2)


def fingerprints(add):
    def ridge(top, left, end):
        side = top + 22
        parts = [circle_arc(30, 8, side, 180 - degrees(asin(left / side)), 180),
                 circle_arc(8, 8, top, 180, end)]
        return chain(*parts)

    def fp_with(name, mark, turn, mid=(8.75, 12.25), outer=360, inner=360):
        add('fingerprint-' + name, 'square',
            ('U', 0, 0, ridge(6.25, 2.75, outer)),
            ('U', 0, 0, ridge(3.25, 6.25, inner)),
            ('L', 0, 0, [(8, mid[0]), (8, mid[1])]),
            *mark, pivots=[(8, 8), turn])

    fp_with('check', tick(12.25, 12.25), (12.25, 12.25), (8, 9.75))
    fp_with('x', cross(*CORNER), CORNER)
    fp_with('lock', padlock(12.0, 11.0), (12.0, 11.0), (8, 9.5), 338, 315)
    fp_with('search', loupe(11.75, 11.75, 2.25, (14.5, 14.5)), (14.5, 14.5), (7.5, 8.75), 355, 345)


def scans_and_face(add):
    # scan-fingerprint: 2 nested U-arches + 4 corners = 6 marks!
    add('scan-fingerprint', 'square', *CORNER_MARKS,
        curve(1, line((5.0, 10.5), (5.0, 7.5)), circle_arc(8.0, 7.5, 3.0, 180, 360), line((11.0, 7.5), (11.0, 10.5))),
        pen((8.0, 7.5), (8.0, 11.25), part=1), pivots=[(8, 8)] * 2)

    # scan-image: frame + hill = 2 marks + 4 corners = 6 marks!
    img_b = box(4.5, 4.5, 11.5, 11.5, 1.25)
    hill = bend([(5.0, 10.5), (7.25, 8.0), (10.75, 11.0)], [0, .5, 0], 1)
    add('scan-image', 'square', *CORNER_MARKS, *shell(1, img_b), hill,
        pivots=[(8, 8)] * 2, solid=(*CORNER_MARKS, *plates(1, img_b), *carved([hill], True)))

    # scan-music: the note of `file-audio`
    add('scan-music', 'square', *CORNER_MARKS, *note(8, 10.25), pivots=[(8, 8)] * 2)

    # scan-video: `video`, solid as the heart of `scan-heart` is
    add('scan-video', 'square', *CORNER_MARKS, *small_camera(8, 8, 8, 5), pivots=[(8, 8)] * 2)

    # scan-user: compact person inside CORNER_MARKS (6 marks, part=1 for Aim gesture)
    add('scan-user', 'square', *CORNER_MARKS,
        *[(k, 1, s, pts) for k, _, s, pts in person(8.0, 1.5, 5.25, 10.75, base=11.75)],
        pivots=[(8, 8), (8, 8)])

    # face-id-x: face-id with sad frown mouth
    add('face-id-x', 'square', *CORNER_MARKS,
        ('K', 1, 0, [(5.5, 5.5), (1, 0)]),
        ('K', 2, 0, [(10.5, 5.5), (1, 0)]),
        curve(0, circle_arc(8.0, 12.0, 3.0, 215, 325)),
        pivots=[(8, 8), (5.5, 5.5), (10.5, 5.5)])


def passwords_and_shields(add):
    p_pts = [(1, 2.5), (15, 2.5), (15, 11.5), (1, 11.5)]
    p_box = poly(p_pts, 2.0)
    dots = [bead(x, 7.0, 1.0, 0) for x in (4.25, 7)]

    x_room = box(9.25, 8.25, 20, 20, 1.0)
    add('password-x', 'square', *open_frame(p_pts, 8, x_room), *dots, *cross(*CORNER),
        pivots=[(8, 8), CORNER],
        solid=(*plates(0, ease(cut(p_box, grow(x_room)), .25)), *carved(dots, True), *cross(*CORNER)))


    mark, filled, way = pencil_at()
    add('password-pen', 'square', *open_frame(p_pts, 8, way), *dots, *mark,
        pivots=[(8, 8), (10.25, 11.5)],
        solid=(*plates(0, ease(cut(p_box, grow(way)), .25)), *carved(dots, True), *filled))

    # shield-wifi: dot + ONE clean bold arc (zero fusion at 12px!)
    sx, sy = 8.0, 10.25
    SHIELD.holds(add, 'shield-wifi',
                 bead(sx, sy, 1.0, 1),
                 curve(1, circle_arc(sx, sy, 3.75, 228, 312)),
                 turn=(8.0, 7.625))

    # shield-cross: shield holding thick medical cross (distinct from thin shield-plus)
    med = ease(join(box(6.75, 4.5, 9.25, 10.5, .5), box(5.0, 6.25, 11.0, 8.75, .5)), .25)
    SHIELD.holds(add, 'shield-cross', *plates(1, med), turn=(8.0, 7.5))


def draw(add):
    standalone_security(add)
    keys_locks_clouds_cpus(add)
    fingerprints(add)
    scans_and_face(add)
    passwords_and_shields(add)
