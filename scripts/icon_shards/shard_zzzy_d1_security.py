"""Security, keys, locks, fingerprints, scans, passwords and badges."""
from math import asin, degrees

from icon_bodies import CORNER, SHIELD, crest, cross, low_bang, note, open_frame, padlock, sparkle, tick
from icon_cut import box, cut, disc, ease, grow, pen, plates, poly, rails, shell
from icon_geom import chain, circle_arc, line, polar
from icon_parts import CORNER_MARKS, bead, curve, dome, star, yielding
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

    # cpu-alert: the chip of `cpu-sparkle`, and the sign as high as its white allows
    cpu_body = ('B', 0, 10, [(2.5, 2.5), (13.5, 2.5), (13.5, 13.5), (2.5, 13.5)])
    legs = [pen(*run) for q in (6, 10) for run in ([(q, 1.75), (q, 3)], [(q, 14.25), (q, 13)], [(1.75, q), (3, q)], [(14.25, q), (13, q)])]
    add('cpu-alert', 'square', cpu_body, *low_bang(8.0, 8.0, 3), *legs,
        pivots=[(8, 8), (8, 8)])

    # key-sparkle: classic key ring/blade + sparkle in upper-left open room
    bow_c = (11.25, 4.75)
    blade = ('L', 0, 0, [polar(*bow_c, 3.0, 135), (1.75, 14.25)]), *[('S', 0, 0, [(x, 16 - x), (x + 1.75, 17.75 - x)]) for x in (3.5, 5.75)]
    sp_at = (3.75, 3.75)
    gem = plates(1, sparkle(*sp_at))
    add('key-sparkle', 'square', ('C', 0, 0, [bow_c, (3.5, 0)]), *blade, *gem,
        pivots=[bow_c, sp_at],
        solid=(*plates(0, cut(disc(*bow_c, 3.5), disc(*bow_c, 1.5))), *blade, *gem))

    # lock-sparkle: the lock stands low at the left, so the round of its bow falls away from the point of the sparkle
    l_at = (12.5, 3.5)
    l_gem = plates(1, sparkle(*l_at))
    l_b = box(1, 7, 10.5, 15, 2.25)
    l_bw = curve(0, line((3.5, 7), (3.5, 5.25)), circle_arc(5.75, 5.25, 2.25, 180, 360), line((8, 5.25), (8, 7)))
    slot = [(5.75, 10.25), (5.75, 11.75)]
    add('lock-sparkle', 'square', *shell(0, l_b), l_bw, pen(*slot), *l_gem,
        pivots=[(5.75, 11), l_at],
        solid=(*plates(0, l_b), l_bw, ('G', 0, (0, 0), slot), *l_gem))


def fingerprints(add):
    def ridge(top, left, end):
        side = top + 22
        parts = [circle_arc(30, 8, side, 180 - degrees(asin(left / side)), 180),
                 circle_arc(8, 8, top, 180, end)]
        return chain(*parts)

    def fp_with(name, mark, turn, *core, outer=360, inner=360):
        add('fingerprint-' + name, 'square',
            ('U', 0, 0, ridge(6.25, 2.75, outer)),
            ('U', 0, 0, ridge(3.25, 6.25, inner)),
            *core, *mark, pivots=[(8, 8), turn])

    fp_with('check', tick(12.25, 12.25), (12.25, 12.25), pen((8, 8), (8, 9.75)))
    fp_with('x', cross(*CORNER), CORNER, pen((8, 8.75), (8, 12.25)))
    # A lock is higher than a tick: under it there is no room for the core, and what was left of that was a dot.
    fp_with('lock', padlock(12.0, 11.0), (12.0, 11.0), outer=336, inner=306)


def scans_and_face(add):
    # scan-image: the corners are the frame of the picture, so the hills and the sun stand in them as large as in `image`
    hills = poly([(3.25, 11.5), (6.5, 6.25), (8.5, 9.5), (10, 7.75), (12.75, 11.5)], [.75, 1, .25, .75, .75])
    add('scan-image', 'square', *CORNER_MARKS, *plates(1, hills), bead(10.75, 5, 1.25, 1), pivots=[(8, 8)] * 2)

    # scan-music: the note of `file-audio`
    add('scan-music', 'square', *CORNER_MARKS, *note(8, 10.25), pivots=[(8, 8)] * 2)

    # scan-user: the person of `shield-user`, for open shoulders under a dot are the mouth of a sad face
    add('scan-user', 'square', *CORNER_MARKS, *plates(1, disc(8, 5.25, 1.75), dome(8, 11.75, 3.25)), pivots=[(8, 8)] * 2)

    # face-id-x: face-id with sad frown mouth
    add('face-id-x', 'square', *CORNER_MARKS,
        ('K', 1, 0, [(5.5, 5.5), (1, 0)]),
        ('K', 2, 0, [(10.5, 5.5), (1, 0)]),
        curve(0, circle_arc(8.0, 12.0, 3.0, 215, 325)),
        pivots=[(8, 8), (5.5, 5.5), (10.5, 5.5)])


def passwords_and_shields(add):
    p_pts = [(1, 2.5), (15, 2.5), (15, 11.5), (1, 11.5)]
    p_box = poly(p_pts, 2.0)
    # password-x: the three dots of `password`, and the corner gives way to the cross no further than it must
    row = [disc(x, 7, 1) for x in (5, 8, 11)]
    x_room = box(9.75, 9.75, 20, 20, .75)
    add('password-x', 'square', *open_frame(p_pts, 8, x_room), *[('O', 0, 0, [(x, 7), (1, 0)] * 2) for x in (5, 8, 11)], *cross(*CORNER),
        pivots=[(8, 8), CORNER],
        solid=(*plates(0, cut(ease(cut(p_box, grow(x_room)), .5), *row)), *cross(*CORNER)))

    # password-pen: the pencil leaves room for the first two of them
    mark, filled, way = pencil_at()
    add('password-pen', 'square', *open_frame(p_pts, 8, way), *[('O', 0, 0, [(x, 7), (1, 0)] * 2) for x in (5, 8)], *mark,
        pivots=[(8, 8), (10.25, 11.5)],
        solid=(*plates(0, cut(ease(cut(p_box, grow(way), box(11.5, -4, 20, 20, 0)), .5), *row[:2])), *filled))

    # shield-wifi: dot + ONE clean bold arc (zero fusion at 12px!)
    sx, sy = 8.0, 10.25
    SHIELD.holds(add, 'shield-wifi',
                 bead(sx, sy, 1.0, 1),
                 curve(1, circle_arc(sx, sy, 3.75, 228, 312)),
                 turn=(8.0, 7.625))



def draw(add):
    standalone_security(add)
    keys_locks_clouds_cpus(add)
    fingerprints(add)
    scans_and_face(add)
    passwords_and_shields(add)
