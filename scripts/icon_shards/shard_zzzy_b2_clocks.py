"""Clock variants, alarm-clock variants and standalone clocks (cuckoo, pendulum, hanging, newtons-cradle)."""
from icon_bodies import (
    CORNER, arrow, ban, carved, dot, lightning, little_bell, small_camera, small_cloud, small_flame, small_moon, small_pin)
from icon_cut import pen, plates, poly, shell
from icon_geom import round_arrow
from icon_parts import bead, bend
from icon_shards.shard_zm_dates_clocks import dial
from icon_shards.shard_zzzc_people_homes import pencil_at
from icon_shards.shard_zzzy_b2_marks import (
    b2_share, b2_sleep, b2_smile)


def draw(add):
    # Corner-yielding clock variants matching clock-plus / clock-settings
    # Notice `clock-fast` is a duplicate of `time-flies`, and `clock-user`/`clock-phone` invert `user-clock`/`phone-clock`
    dial(add, 'clock-down', arrow(12.25, 11.75, 90, 2.0, 2.5), (12.25, 11.75), 3.25)
    dial(add, 'clock-up', arrow(12.25, 11.75, -90, 2.0, 2.5), (12.25, 11.75), 3.25)
    dial(add, 'clock-bell', little_bell(12.0, 11.25), (12.0, 11.5), 3.75, (6.75, 6.75, 5.75), 2.5, 1.75)
    ring, full = ban(11.5, 11.5, 3.5)
    dial(add, 'clock-block', ring, (11.5, 11.5), 4, (6.75, 6.75, 5.75), 2.5, 1.75, filled=full)
    dial(add, 'clock-cloud', small_cloud(12.25, 12.5), (12.25, 12.25), 3.5)
    pencil, full, _ = pencil_at(8.25, 15, 6.75)
    dial(add, 'clock-pen', pencil, (11.75, 11.5), 4, (6.75, 6.75, 5.75), 2.5, 1.75, filled=full)
    dial(add, 'clock-zap', lightning(12.25, 12.0, 0.75), (12.25, 12.0), 3.25)
    dial(add, 'clock-moon', small_moon(12, 12), CORNER, 3.25)
    pct_sm = [pen((14.25, 10.0), (10.25, 14.0), part=1), *dot(10.5, 10.25, 1.0, 1), *dot(14.0, 13.75, 1.0, 1)]
    dial(add, 'clock-percent', pct_sm, CORNER, 3.5)
    dial(add, 'clock-pin', small_pin(12.25, 11.25, 2.5, 1), CORNER, 3.25)
    dial(add, 'clock-share', b2_share(12.25, 12), CORNER, 3.25)
    dial(add, 'clock-sleep', b2_sleep(12.0, 12.0, 1.75, 2.0), (12.0, 12.0), 3.25)
    dial(add, 'clock-video', small_camera(12.25, 12.25, 5.5), CORNER, 3.25)
    dial(add, 'clock-flame', small_flame(12.25, 12), CORNER, 3.25)

    # clock-forward: exact clockwise pair of `history`
    fwd_run, fwd_head = round_arrow(arm=3.25, left=False)
    add('clock-forward', 'disc',
        ('U', 1, 0, fwd_run), ('S', 1, 0, fwd_head),
        ('L', 0, 0, [(8, 8), (9.95, 9.125)]),
        ('L', 0, 0, [(8, 8), (8, 5.25)]),
        pivots=[(8, 8), (8, 8)])

    # alarm-clock variants matching alarm-clock-check
    face = ('C', 0, 0, [(8, 8.75), (6.25, 0)])
    lugs = [pen((14.25, 4), (12, 1.75)), pen((1.75, 4), (4, 1.75))]
    add('alarm-clock-zap', 'square', face, *carved(lightning(8, 8.75, 0.75)), *lugs, pivots=[(8, 8.75)] * 2)
    add('alarm-clock-flame', 'square', face, *carved(small_flame(8, 8.5)), *lugs, pivots=[(8, 8.75)] * 2)
    add('alarm-clock-smile', 'square', face, *carved(b2_smile(8, 9.25)), *lugs, pivots=[(8, 8.75)] * 2)
    add('alarm-clock-sleep', 'square', face, *carved(b2_sleep(8, 8.75, 2.0, 2.0)), *lugs, pivots=[(8, 8.75)] * 2)

    # cuckoo-clock: chalet gable house with thick eave shoulders, hands inside, two weights on chains (6 marks)
    chalet = poly([(8, 1.5), (14.25, 5.75), (14.25, 7.25), (12.75, 7.25), (12.75, 10.5),
                   (3.25, 10.5), (3.25, 7.25), (1.75, 7.25), (1.75, 5.75)],
                  [1.0, .5, .5, .25, 1.25, 1.25, .25, .5, .5])
    ch_hands = ('G', 0, 0, [(8, 5.0), (8, 7.5), (9.75, 7.5)])
    chains = [pen((x, 10.5), (x, 13.0), part=i) for i, x in enumerate((5.75, 10.25), 1)]
    cones = [bead(x, 13.5, 1.25, part=i) for i, x in enumerate((5.75, 10.25), 1)]
    add('cuckoo-clock', 'upright', *shell(0, chalet), ch_hands, *chains, *cones,
        pivots=[(8, 8), (5.75, 10.5), (10.25, 10.5)],
        solid=(*plates(0, chalet), ch_hands, *chains, *cones))

    # hanging-clock: wall mounting bar + bracket arm + round hanging station clock
    mount = pen((1.75, 1.75), (1.75, 10))
    arm = pen((1.75, 3), (9.5, 3))
    link = pen((9.5, 3), (9.5, 5.25), part=1)
    hface = ('C', 1, 0, [(9.5, 9.75), (4.5, 0)])
    hhnd = ('G', 1, 0, [(9.5, 8.25), (9.5, 9.75), (11.0, 9.75)])
    add('hanging-clock', 'square', mount, arm, link, hface, hhnd, pivots=[(1.75, 3), (9.5, 3)])

    # newtons-cradle: top bar joined with left string (1 bend) + 1 middle + 1 swung ball (6 marks)
    frame_l = bend([(3.25, 10.5), (3.25, 2.5), (14.5, 2.5)], [0, .5, 0])
    mid_string = pen((7.25, 2.5), (7.25, 10.5))
    pair_balls = [bead(3.25, 12.0, 1.5), bead(7.25, 12.0, 1.5)]
    sw = [pen((11.0, 2.5), (13.25, 9.25), part=1), bead(13.75, 10.5, 1.5, part=1)]
    add('newtons-cradle', 'square', frame_l, mid_string, *pair_balls, *sw, pivots=[(8, 2.5), (11.0, 2.5)])
