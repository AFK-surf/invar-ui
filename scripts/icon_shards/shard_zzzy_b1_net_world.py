"""Batch 1: network, globe, wifi, radio-tower and search-bar/marked-search icons."""
from icon_bodies import cross, loupe, open_frame, small_pin, small_refresh
from icon_cut import HALO, bar, box, common, cut, disc, ease, grow, join, oval, pen, plates, poly, rail, rails, trim, turn
from icon_geom import circle_arc, fillet_chain, line, polar
from icon_parts import bead, curve, star, yielding
from icon_shards.shard_zq_money import tag
from icon_shards.shard_zzzc_people_homes import pencil_at
from icon_shards.shard_zt_maps import globe_with


def search_and_marked(add):
    # search-bar: horizontal rounded input box with a small magnifying glass at left.
    bar_frame = ('B', 0, 12, [(1, 2.75), (15, 2.75), (15, 13.25), (1, 13.25)])
    lx, ly, lr = 6.0, 7.5, 1.75
    s_loupe = [
        curve(1, circle_arc(lx, ly, lr, 45, 404)),
        pen(polar(lx, ly, lr, 45), (8.25, 9.75), part=1),
    ]
    add('search-bar', 'strip', bar_frame, *s_loupe,
        pivots=[(8, 8), (6.5, 8.0)],
        solid=(bar_frame,
               ('Q', 1, 0, circle_arc(lx, ly, lr, 45, 404)),
               ('G', 1, 0, [polar(lx, ly, lr, 45), (8.25, 9.75)])))

    # barcode-search: barcode shifted left/up, yielding lower-right to loupe.
    bc_bars = [
        box(4.25, 2.5, 6.75, 12.75, .75),
        bar((1.75, 2.5), (1.75, 12.75)),
        bar((9.0, 2.5), (9.0, 6.5)),
        bar((12.0, 2.5), (12.0, 6.25)),
    ]
    hold = (14.25, 14.25)
    add('barcode-search', 'square', *plates(0, *bc_bars), *loupe(10.75, 10.75, 2.5, hold),
        pivots=[(6.5, 8), hold],
        solid=(*plates(0, *bc_bars), *loupe(10.75, 10.75, 2.5, hold)))

    # bookmark-search: `bookmark` with the loupe where `bookmark-sparkle` has its sparkle, so that the notch stays.
    ribbon = poly([(2, 1), (12, 1), (12, 15 + 2**.5), (7, 10 + 2**.5), (2, 15 + 2**.5)], [2, 2, 1, 1, 1])
    bm_room = box(7.75, -9, 20, 7.75, [0, 0, 0, 3.25])
    glass = loupe(11, 4, 2.25, (14.25, 7.25))
    add('bookmark-search', 'square', *rails(0, yielding(ribbon, bm_room)), *glass,
        pivots=[(7, 8), (14.25, 7.25)],
        solid=(*plates(0, ease(cut(ribbon, grow(bm_room)), .5)), *glass))

    # tag-search: tag yielding lower right to loupe (matching tag-plus).
    t_pts = tag(1, 1, .74)
    t_room = disc(11, 11, 3.5)
    t_shape = poly(t_pts, 1.5)
    t_walls = open_frame(t_pts, 6, t_room)
    add('tag-search', 'square', *t_walls, ('K', 0, 0, [(4.75, 4.75), (1, 0)]),
        *loupe(11, 11, 2.25, hold),
        pivots=[(6.5, 6.5), hold],
        solid=(*plates(0, ease(cut(t_shape, grow(t_room), disc(4.75, 4.75, 1)), .5)),
               *loupe(11, 11, 2.25, hold)))


def networks(add):
    # folder-network: compact folder above connected to network node bar below (matches cloud-node).
    f_pts = [(3, 2), (6.5, 2), (8, 3.5), (13, 3.5), (13, 8.75), (3, 8.75)]
    f_shape = poly(f_pts, [1.25, .75, .75, 1.25, 1.25, 1.25])
    f_stem = pen((8, 8.75), (8, 10.5), part=1)
    f_node = ('C', 1, 0, [(8, 12.75), (2.25, 0)])
    f_lead_l = pen((2.5, 12.75), (5.75, 12.75), part=1)
    f_lead_r = pen((10.25, 12.75), (13.5, 12.75), part=1)
    add('folder-network', 'square', ('B', 0, 5, f_pts), f_stem, f_node, f_lead_l, f_lead_r,
        pivots=[(8, 5.5), (8, 12.75)],
        solid=(*plates(0, f_shape), f_stem, f_node, f_lead_l, f_lead_r))

    # cloud-network: compact cloud above 3 forked nodes (distinct from single-node cloud-node).
    c_small = ease(join(box(3.25, 4.0, 12.75, 7.75, 1.75), disc(6.75, 3.75, 2.25), disc(9.75, 4.25, 1.75)), .25)
    trunk = pen((8, 7.75), (8, 11.75), part=1)
    branches = ('U', 1, 0, fillet_chain([(3.0, 11.75), (3.0, 9.75), (13.0, 9.75), (13.0, 11.75)], [0, 1.25, 1.25, 0]))
    dots3 = [bead(x, 12.75, 1.25, 1) for x in (3.0, 8.0, 13.0)]
    add('cloud-network', 'square', ('V', 0, 0, rail(c_small[0], True)), trunk, branches, *dots3,
        pivots=[(8, 5), (8, 11.5)],
        solid=(*plates(0, c_small), trunk, branches, *dots3))

    # network-ring: 5 nodes connected in a ring (6 marks total, hollow ring in both outline & solid).
    nr_r = 5.75
    nr_pts = [polar(8, 8, nr_r, -90 + i * 72) for i in range(5)]
    nr_ring = ('U', 0, 0, circle_arc(8, 8, nr_r, 0, 359.9))
    nr_nodes = [bead(x, y, 1.25, 0) for x, y in nr_pts]
    add('network-ring', 'disc', nr_ring, *nr_nodes, pivots=[(8, 8)],
        solid=(nr_ring, *nr_nodes))

    # circle-nodes: central ring + 5 outer spoke-node plates (6 marks total, hollow hub in both looks).
    cn_angles = [-90 + i * 72 for i in range(5)]
    cn_center = ('U', 0, 0, circle_arc(8, 8, 2.25, 0, 359.9))
    cn_spokes = [
        plates(1, ease(join(bar(polar(8, 8, 3.0, a), polar(8, 8, 5.75, a), 1.5),
                            disc(*polar(8, 8, 5.75, a), 1.25)), .25))[0]
        for a in cn_angles
    ]
    add('circle-nodes', 'disc', cn_center, *cn_spokes, pivots=[(8, 8), (8, 8)],
        solid=(cn_center, *cn_spokes))

    # radio-tower: tripod A-frame tower with top dot, cross brace, and 1 clean wave per side (5 marks).
    rt_top = (8, 4.75)
    rt_head = bead(*rt_top, 1.25, 0)
    rt_legs = ('S', 0, 0, [(5, 14.25), rt_top, (11, 14.25)])
    rt_cross = pen((6.25, 10.75), (9.75, 10.75), part=0)
    rt_waves = [
        ('U', 1, 0, circle_arc(*rt_top, 4.75, -38, 22)),
        ('U', 1, 0, circle_arc(*rt_top, 4.75, 158, 218)),
    ]
    add('radio-tower', 'square', rt_head, rt_legs, rt_cross, *rt_waves,
        pivots=[(8, 14), rt_top])

    # square-wifi: rounded square frame containing wifi waves + dot (matches square-zap).
    sq_w = ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)])
    wy = 10.75
    w_mark = [
        ('U', 1, 0, circle_arc(8, wy, 4.75, 226, 314)),
        ('U', 1, 0, circle_arc(8, wy, 2.5, 224, 316)),
        bead(8, wy, 1.0, 1),
    ]
    w_cut = [
        ('Q', 1, 0, circle_arc(8, wy, 4.75, 226, 314)),
        ('Q', 1, 0, circle_arc(8, wy, 2.5, 224, 316)),
        ('Q', 1, 0, rail(disc(8, wy, 1.0)[0], True)),
    ]
    add('square-wifi', 'square', sq_w, *w_mark, pivots=[(8, 8), (8, wy)],
        solid=(sq_w, *w_cut))


def globes_and_wifi(add):
    # globe-pen, globe-refresh: marks that reach over the equator, so all the globe gives way to them, in the solid too.
    g_ball, g_far = disc(8, 8, 7), turn(oval(8, 8, 7, 9.5, 1.5), 90)
    g_sides, g_mid, g_north = cut(g_ball, grow(g_far, .5)), grow(g_far, -.5), box(0, 0, 16, 7.5, 0)
    hub = (9.75**2 - 6.25**2)**.5

    def globe_before(name, mark, filled, at, room, *bay):
        parts = (common(g_sides, g_north), common(g_mid, g_north), common(g_sides, box(0, 8.5, 8, 16, 0)),
                 cut(g_mid, box(0, 0, 16, 8.5, 0), box(7.25, 8.0, 16, 16, 0), *bay))
        lines = (circle_arc(8, 8, 6.25, 0, 360), circle_arc(8.04 - hub, 8, 9.75, -39.8, 0),
                 circle_arc(8 + hub, 8, 9.75, 180, 219.8), line((2.0, 8), (7.0, 8)))
        left = [ease(cut(part, grow(room)), .5) for part in parts]
        add(name, 'disc', *rails(0, [run for way in lines for run in trim(way, grow(room, HALO))]), *mark,
            pivots=[(8, 8), at], solid=(*plates(0, *[part for part in left if part]), *filled))

    pencil, full, p_room = pencil_at(8, 15, 6.75)
    globe_before('globe-pen', pencil, full, (11.25, 11.5), p_room, box(0, 13.25, 16, 16, 0))

    # globe-star: globe yielding lower-right to small 5-point star
    st = plates(1, star(11.75, 11.75, 3.5, .5))
    globe_with(add, 'globe-star', st, (11.75, 11.75), disc(11.75, 11.75, 3.5),
               box(8, 8.25, 16, 16, 0), box(0, 13.25, 16, 16, 0))

    # globe-pin: globe yielding lower-right to small map pin
    globe_with(add, 'globe-pin', small_pin(12.0, 11.25), (12.0, 11.75),
               disc(12, 11.25, 3.5), box(8.0, 8.25, 16, 16, 0), box(0, 13.25, 16, 16, 0))

    # globe-refresh: globe yielding lower-right to shared small_refresh(x, y) with full AIR
    cx, cy = 11.0, 11.25
    ref = small_refresh(cx, cy)
    globe_before('globe-refresh', ref, ref, (cx, cy), join(disc(cx, cy, 3.75), box(cx, 7, 20, cy, .5)),
                 box(0, 8, 16, 16, 0))

    # wifi-search, wifi-refresh, wifi-x: match wifi-lock / wifi-alert waves (extra room for refresh)
    waves = [('U', 0, 0, circle_arc(8, 12, r, 232.5, 307.5)) for r in (10.25, 7.25)]
    waves_hi = [('U', 0, 0, circle_arc(8, 11.0, r, 238, 302)) for r in (9.5, 6.75)]
    add('wifi-search', 'square', *waves, *loupe(7.5, 10.5, 2.25, hold=(10.75, 13.75)),
        pivots=[(8, 8), (10.75, 13.75)])
    add('wifi-refresh', 'square', *waves_hi, *small_refresh(8.0, 11.5), pivots=[(8, 8), (8.0, 11.5)])
    add('wifi-x', 'square', *waves, *cross(8, 11.25, 1.75), pivots=[(8, 8), (8, 11.25)])


def draw(add):
    search_and_marked(add)
    networks(add)
    globes_and_wifi(add)
