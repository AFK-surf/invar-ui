"""The window of `window-plus` with more marks, each before its lower right corner."""
from functools import partial

from icon_bodies import Body, arrow, ban, before, little_heart, loupe, tick
from icon_cut import box, cut, disc, ease, join, plates
from icon_parts import bend, star, steady
from icon_shards.shard_q_struck_marked import WINDOW
from icon_shards.shard_zo_files_folders import coming_round
from icon_shards.shard_zzzc_people_homes import pencil_at
from icon_shards.shard_zzzy_b1_home_doc import three_bars


def brackets(x, y, h=2.0, part=1):
    """Compact angle brackets < >."""
    return [bend([(x - 1.25, y - h), (x - 3, y), (x - 1.25, y + h)], .25, part),
            bend([(x + 1.25, y - h), (x + 3, y), (x + 1.25, y + h)], .25, part)]


def draw(add):
    still = partial(add, seated=False)
    # A mark that is wider than a lock leaves room for two lights, as in `window-clock`.
    two = Body(WINDOW.family, WINDOW.outline, WINDOW.middle, WINDOW.side, WINDOW.rest[:2], WINDOW.pivot)

    WINDOW.yields(still, 'window-check', *tick(12.25, 12.25))
    WINDOW.yields(still, 'window-down', *arrow(12.25, 11.75, 90, 2, 2.5))
    WINDOW.yields(still, 'window-up', *arrow(12.25, 11.75, -90, 2, 2.5))
    before(still, 'window-heart', WINDOW, plates(1, little_heart(12, 11.25, 1.5, 6.5, .5)), box(9, 8.25, 20, 20, 1.5), (12, 11.5))
    before(still, 'window-star', WINDOW, plates(1, star(12, 11.75, 3.5, .5)), box(8.5, 8, 20, 20, 1.5), (12, 12))
    # The brackets under the lights had half their height.
    before(still, 'window-code', WINDOW, brackets(11, 11.5, 2.25), box(7.25, 8.5, 20, 20, 1.5), (11, 11.5))
    before(still, 'window-chart', two, three_bars(11.375, 14.25, 2.25, 5.5, 3.75), box(7.75, 8, 20, 20, 1.5), (11.375, 14.25))
    pencil, full, _ = pencil_at(7, 15, 7.75)
    before(still, 'window-pen', two, pencil, box(7.25, 7.5, 20, 20, 1.5), (10.25, 11.5), full)
    lines, full = ban(11.25, 11.25)
    before(still, 'window-block', two, lines, disc(11.25, 11.25, 4), (11.25, 11.25), full)
    before(still, 'window-search', two, loupe(10.75, 10.75), disc(10.75, 10.75, 3.5), (14.25, 14.25),
           plate=ease(cut(two.shape(), box(6.25, 6.25, 20, 20, [4.5, 0, 0, 0])), .5))
    # A unit higher, as the folder of `folder-sync`: the arrow is taller than any other mark, and its bay came up to the second light. Both walls
    # end before the head, as there.
    arrow_, ring, at = coming_round()
    high = Body(two.family, [(x, y-1) for x, y in two.outline], side=two.side, rest=steady(0, *[disc(x, 4.5, .75) for x in (4.5, 7)]))
    before(still, 'window-refresh', high, arrow_, join(ring, box(13.75, -4, 20, 20, 0)), at)
