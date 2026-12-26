"""Batch h: head-* and *-sparkle icons."""
from icon_bodies import carved, lightning, little_heart, query
from icon_cut import box, cut, disc, ease, grow, pen, plates, rail, rails, round_, shell, solid
from icon_geom import arrowhead, circle_circle_intersect
from icon_parts import bend, spark, yielding
from icon_shards.shard_b_agent_state_comm import CLAPPER
from icon_shards.shard_o_dates_talk import OPEN_BELL
from icon_shards.shard_p_people_body import PROFILE


def _heads(add):
    """A head and what is in it. Every mark has its middle in that of the skull, with as much white over it as beside it."""
    x, y = 7.25, 7.5

    def holds(name, mark, cut_out=None):
        add(name, 'square', ('F', 0, 14, PROFILE), *mark, pivots=[(8, 8), (x, y)], solid=(('F', 0, 14, PROFILE), *(cut_out or carved(mark, True))))

    # A bulb and its foot, a whole unit apart.
    bulb = plates(1, round_((x, y-1.25, 2.25), (x+.75, y+.75, .5), (x-.75, y+.75, .5)), box(x-1.25, y+2.25, x+1.25, y+3.75, .75))
    holds('head-bulb', bulb, bulb)
    holds('head-question', query(x, y-1.5, 1.5))
    holds('head-zap', lightning(x, y, .85))
    heart = little_heart(x, y-1, 1.5, 6.5, .5)
    holds('head-heart', plates(1, heart), [('Q', 1, 0, rail(heart[0], True))])
    holds('head-code', [pen((x+s*1.25, y-1.5), (x+s*2.75, y), (x+s*1.25, y+1.5), part=1) for s in (-1, 1)])


def _sparkles(add):
    # bell-sparkle: reuse OPEN_BELL + CLAPPER (both part=0 so ONLY sparkle twinkles!).
    dome = solid(OPEN_BELL)
    sp = spark(12.75, 3.25, 2.25)
    bite = disc(12.75, 3.25, 2.75)
    clapper = [(kind, 0, *rest) for kind, _, *rest in CLAPPER]
    add('bell-sparkle', 'upright', *rails(0, yielding(dome, grow(bite, .25))), *clapper, *plates(1, sp),
        pivots=[(8, 1.75), (12.75, 3.25)],
        solid=(*plates(0, ease(cut(dome, grow(bite)), .75)), *clapper, *plates(1, sp)))

    # apps-sparkle: 2x2 rounded squares matching layout-grid, top-right replaced by sparkle.
    tiles_2 = [box(x, y, x + 5.75, y + 5.75, 1.5)
               for x, y in ((1.5, 1.5), (1.5, 8.75), (8.75, 8.75))]
    add('apps-sparkle', 'square', *shell(0, tiles_2[0]), *shell(0, tiles_2[1]), *shell(0, tiles_2[2]),
        *plates(1, spark(11.75, 4.25, 2.5)),
        pivots=[(8, 8), (11.75, 4.25)],
        solid=(*plates(0, *tiles_2), *plates(1, spark(11.75, 4.25, 2.5))))

    # The two ways of `shuffle`. The one that would leave at the top gives its place to the star, and stops short of the other.
    add('shuffle-sparkle', 'square',
        bend([(1.75, 5), (4.25, 5), (9.75, 12.25), (13.35, 12.25)], [0, 2, 2, 0]),
        bend([(1.75, 12.25), (4.25, 12.25), (5.35, 10.8)], [0, 1.75, 0]),
        ('S', 0, 0, arrowhead((14.25, 12.25), 0, 2.5)),
        *plates(1, spark(12, 3.75, 2.25)),
        pivots=[(8, 8), (12, 3.75)])

    # filter-sparkle: `filter` horizontal bars (NOT funnel), top bar shortened for sparkle.
    add('filter-sparkle', 'square',
        pen((1.75, 3.5), (8.25, 3.5)),
        pen((3.75, 8.0), (12.25, 8.0)),
        pen((6.0, 12.5), (10.0, 12.5)),
        *plates(1, spark(12.5, 3.25, 2.25)),
        pivots=[(8, 8), (12.5, 3.25)])

    # The whole brush of `paintbrush`, and the star at its upper left, as `pencil-sparkle` has it.
    handle = round_((9.25, 6.75, 1.25), (14, 2, 1))
    back, tip = (5.5, 10.5, 2.5), (2, 14, 1)
    flank = [(*circle_circle_intersect(back[:2], 9-back[2], tip[:2], 9-tip[2], k)[0], 9) for k in (1, -1)]
    tuft = round_(back, min(flank), tip, max(flank))
    add('paintbrush-sparkle', 'square', *plates(0, handle, cut(tuft, grow(handle))), *plates(1, spark(4, 4, 2.5)), pivots=[(8, 8), (4, 4)])


def draw(add):
    _heads(add)
    _sparkles(add)
