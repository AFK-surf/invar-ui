"""The bubble of `chat` with more marks: a small one in the middle of its white, a larger one before its lower right corner."""
from functools import partial

from icon_bodies import (
    CHAT, arrow, ban, crest, lightning, loupe, medical_cross, note, play_mark, small_camera, small_cog, small_trash)
from icon_cut import box, cut, disc, ease, grow, join, pen, plates, rails, shell
from icon_geom import circle_arc
from icon_parts import bead, yielding
from icon_shards.shard_o_dates_talk import zed
from icon_shards.shard_zo_files_folders import coming_round
from icon_shards.shard_zzzy_b1_home_doc import tack, three_bars


def draw(add):
    x, y = CHAT.middle
    hold = partial(CHAT.holds, add, seated=False)
    yld = partial(CHAT.yields, add, seated=False)

    def over(name, mark, room, turn, filled=None):
        """The mark before the lower right corner. `room` is what the bubble gives up for it."""
        add(name, CHAT.family, *rails(0, yielding(CHAT.shape(), room)), *mark, pivots=[CHAT.pivot, turn], seated=False,
            solid=(*plates(0, ease(cut(CHAT.shape(), grow(room)), .5)), *(filled or mark)))

    hold('chat-back', *arrow(x, y, 180, 2.25, 2.25))
    hold('chat-forward', *arrow(x, y, 0, 2.25, 2.25))
    hold('chat-chart', *three_bars(x, y+2.625, 2.5, 5.25, 3.5))
    # The weight of it is at the flat side, so that stands nearer to the middle than the tip does.
    hold('chat-play', *plates(1, play_mark(x-1.75, y)))
    hold('chat-video', *small_camera(x, y, 7.5, 4.5))
    hold('chat-sleep', zed('Q', 1, x, y, 2.25, 2.25))
    # `hash` leans, and so does this. Its cell is as wide as the pen.
    hold('chat-hash',
         *[pen((x-2.75, y+way*1.5), (x+2.75, y+way*1.5), part=1) for way in (-1, 1)],
         *[pen((x+way*1.5+.375, y-2.75), (x+way*1.5-.375, y+2.75), part=1) for way in (-1, 1)])
    hold('chat-medical', *medical_cross(x, y))
    hold('chat-smile',
         bead(x-1.75, y-1, .75, 1),
         bead(x+1.75, y-1, .75, 1),
         ('U', 1, 0, circle_arc(x, y+.25, 2, 30, 150)))

    # Both walls end before the head of the arrow, as those of `folder-sync` do.
    arrow_, ring, at = coming_round()
    over('chat-refresh', arrow_, join(ring, box(13.75, -4, 20, 20, 0)), at)
    over('chat-music', note(11.75, 12.5), box(8.25, 6, 20, 20, 1.5), (11.75, 12.5))
    over('chat-zap', lightning(12.25, 10.75), box(9.75, 6.5, 20, 20, 1.5), (12.25, 10.75))
    # The bin of `file-trash`: inside, its lid and its pail had no air.
    over('chat-trash', small_trash(11.25, 8.75, 15), box(7.75, 6.75, 20, 20, 1), (11.25, 8.75))
    over('chat-pin', tack(11.75, 6.5), box(8.5, 6.5, 20, 20, 1.5), (11.75, 14.25))
    yld('chat-search', *loupe(11, 11, 2.25, hold=(14.25, 14.25)), turn=(14.25, 14.25), room=[disc(11, 11, 3.25)])
    yld('chat-settings', *small_cog(11.25, 11.25), turn=(11.25, 11.25), room=[disc(11.25, 11.25, 4)])
    yld('chat-shield', *shell(1, crest(12, 7.5, half=3)), turn=(12, 11.25), room=[box(8.75, 7.25, 20, 20, 1.5)])
    at = 11.25, 11.25
    lines, full = ban(*at)
    add('chat-block', CHAT.family, *rails(0, yielding(CHAT.shape(), disc(*at, 3.75))), *lines, pivots=[CHAT.pivot, at], seated=False,
        solid=(*plates(0, ease(cut(CHAT.shape(), grow(disc(*at, 4.25))), .5)), *full))
