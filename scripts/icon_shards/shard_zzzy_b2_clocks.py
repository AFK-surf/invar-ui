"""Clocks with a mark over their lower right, and the alarm clock with a face."""
from icon_bodies import CORNER, arrow, carved, dot, lightning, little_bell, small_moon, small_pin
from icon_cut import pen
from icon_geom import circle_arc, round_arrow
from icon_parts import curve
from icon_shards.shard_b_agent_state_comm import CLAPPER
from icon_shards.shard_zm_dates_clocks import dial
from icon_shards.shard_zzzc_people_homes import pencil_at


def hung_bell(x, y):
    """The dome of the small bell over the clapper of `bell`, a unit apart as there: a dot was a loose speck. `y` is a unit under the middle of the dome."""
    return [*little_bell(x, y)[:-1], *[(kind, 1, side, [(u+x-8, v+y-9.75) for u, v in run]) for kind, _, side, run in CLAPPER]]


def draw(add):
    dial(add, 'clock-down', arrow(12.25, 11.75, 90, 2.0, 2.5), (12.25, 11.75), 3.25)
    dial(add, 'clock-up', arrow(12.25, 11.75, -90, 2.0, 2.5), (12.25, 11.75), 3.25)
    dial(add, 'clock-moon', small_moon(12, 12), CORNER, 3.25)
    dial(add, 'clock-pin', small_pin(12.25, 11.25, 2.5, 1), CORNER, 3.25)
    # What is higher than a plus takes the smaller clock of `clock-settings`.
    small = (6.75, 6.75, 5.75), 2.5, 1.75
    # It swings about the top of its dome, and not about the middle of the room it takes.
    dial(lambda *told, pivots, **more: add(*told, pivots=[pivots[0], (12, 7)], **more), 'clock-bell', hung_bell(12, 9.75), (12, 10.25), 4, *small)
    dial(add, 'clock-zap', lightning(12, 11.25, .9), (11.75, 11.25), 4, *small)
    pencil, full, _ = pencil_at(7.75, 15, 7.75)
    dial(add, 'clock-pen', pencil, (11.5, 11.25), 4, *small, filled=full)

    # clock-forward: exact clockwise pair of `history`
    fwd_run, fwd_head = round_arrow(arm=3.25, left=False)
    add('clock-forward', 'disc',
        ('U', 1, 0, fwd_run), ('S', 1, 0, fwd_head),
        ('L', 0, 0, [(8, 8), (9.95, 9.125)]),
        ('L', 0, 0, [(8, 8), (8, 5.25)]),
        pivots=[(8, 8), (8, 8)])

    # The face of `smile` on `alarm-clock`: its eyes are as large as there, and the mouth is a wide arc.
    face = ('C', 0, 0, [(8, 8.75), (6.25, 0)])
    lugs = [pen((14.25, 4), (12, 1.75)), pen((1.75, 4), (4, 1.75))]
    grin = *dot(6, 7.25), *dot(10, 7.25), curve(1, circle_arc(8, 8.5, 2.75, 30, 150))
    add('alarm-clock-smile', 'square', face, *carved(grin), *lugs, pivots=[(8, 8.75)] * 2)
