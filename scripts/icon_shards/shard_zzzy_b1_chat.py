"""Batch 1: chat-* marked family (32 icons, matching chat-code/lock/clock/up/down)."""
from functools import partial

from icon_bodies import (
    CHAT, arrow, ban, crest, lightning, loupe, medical_cross, note, play_mark, small_camera, small_cog, small_flame, small_home,
    small_pushpin, small_refresh, small_thumb, small_trash)
from icon_cut import box, cut, disc, ease, grow, pen, plates, poly, rails, shell
from icon_geom import arrowhead, circle_arc, fillet_chain, polar
from icon_parts import bead, yielding
from icon_shards.shard_o_dates_talk import zed
from icon_shards.shard_zzzy_b1_home_doc import _dollar_mark


def draw(add):
    x, y = CHAT.middle  # (8, 6.875)
    hold = partial(CHAT.holds, add, seated=False)
    yld = partial(CHAT.yields, add, seated=False)

    # Directional / navigation inside bubble (matching chat-up / chat-down)
    hold('chat-back', *arrow(x, y, 180, 2.25, 2.25))
    hold('chat-forward', *arrow(x, y, 0, 2.25, 2.25))

    # Home / chart / trend / dollar / play
    hold('chat-home', *small_home(x, y))

    hold('chat-chart',
         pen((x - 2.5, y + 2.25), (x - 2.5, y + .25), part=1),
         pen((x, y + 2.25), (x, y - 2.25), part=1),
         pen((x + 2.5, y + 2.25), (x + 2.5, y - .75), part=1))

    t_tip = (x + 2.75, y - 2.0)
    t_line = ('U', 1, 0, fillet_chain([(x - 2.75, y + 1.75), (x - 1.0, y), (x - .25, y + .75), polar(*t_tip, -1.5, -45)], [0, .5, .5, 0]))
    hold('chat-trend', t_line, ('S', 1, 0, arrowhead(t_tip, -45, 2.75)))

    hold('chat-dollar', *_dollar_mark(x, y, r=1.0, stub=0.5))
    hold('chat-play', *plates(1, play_mark(x - 1.5, y, 3.75, 4.25)))

    # Refresh (shared small_refresh(x, y) with full AIR) / music / zap / mic / video
    yld('chat-refresh', *small_refresh(11.0, 11.0), turn=(11.0, 11.0), room=[disc(11.0, 11.0, 4.0)])
    hold('chat-music', *note(x + .5, y + 1.5, k=.8))
    hold('chat-zap', *lightning(x, y, .7))


    hold('chat-video', *small_camera(x, y))

    # Like / dislike / trash / filter / flame
    hold('chat-like', *small_thumb(x, y))
    hold('chat-dislike', *small_thumb(x, y, down=True))

    hold('chat-trash', *small_trash(x, y - 1.75, y + 3.25, 2.25))

    hold('chat-filter',
         pen((x - 2.5, y - 2.25), (x + 2.5, y - 2.25), part=1),
         pen((x - 1.5, y), (x + 1.5, y), part=1),
         pen((x - .5, y + 2.25), (x + .5, y + 2.25), part=1))

    hold('chat-flame', *small_flame(x, y))

    # Hash / pin / send / sleep / percent / medical / smile / swap / wifi
    hold('chat-hash',
         pen((x - 2.25, y - 1.0), (x + 2.25, y - 1.0), part=1),
         pen((x - 2.25, y + 1.0), (x + 2.25, y + 1.0), part=1),
         pen((x - 1.0, y - 2.25), (x - 1.0, y + 2.25), part=1),
         pen((x + 1.0, y - 2.25), (x + 1.0, y + 2.25), part=1))

    hold('chat-pin', *small_pushpin(x + .75, y - .5))

    # Send: larger paper plane matching chat-play's visual weight
    s_plane = poly([(x - 3.25, y - .25), (x + 3.25, y - 2.75), (x + .75, y + 3.25), (x - .5, y + .75)], [.5, .5, .5, .25])
    hold('chat-send', *plates(1, s_plane))

    hold('chat-sleep', zed('Q', 1, x, y, 1.75, 2.0))

    hold('chat-percent',
         ('L', 1, 0, [(x + 2.0, y - 2.0), (x - 2.0, y + 2.0)]),
         bead(x - 1.75, y - 1.75, 1.0, 1),
         bead(x + 1.75, y + 1.75, 1.0, 1))

    hold('chat-medical', *medical_cross(x, y))

    hold('chat-smile',
         bead(x - 1.75, y - 1.0, .75, 1),
         bead(x + 1.75, y - 1.0, .75, 1),
         ('U', 1, 0, circle_arc(x, y + .25, 2.0, 30, 150)))

    hold('chat-wifi',
         ('U', 1, 0, circle_arc(x, y + 2.0, 4.5, 226, 314)),
         ('U', 1, 0, circle_arc(x, y + 2.0, 2.25, 224, 316)),
         bead(x, y + 2.0, .75, 1))

    # Corner-badge variants (`chat-lock` / `chat-clock` pattern)
    yld('chat-search', *loupe(11.0, 11.0, 2.25, hold=(14.25, 14.25)),
        turn=(14.25, 14.25), room=[disc(11.0, 11.0, 3.25)])
    yld('chat-settings', *small_cog(11.25, 11.25), turn=(11.25, 11.25),
        room=[disc(11.25, 11.25, 4.0)])
    shield = crest(12.0, 7.5, half=3)
    yld('chat-shield', *shell(1, shield), turn=(12.0, 11.25), room=[box(8.75, 7.25, 20, 20, 1.5)])

    at = 11.25, 11.25
    ring, full = ban(*at)
    add('chat-block', CHAT.family, *rails(0, yielding(CHAT.shape(), disc(*at, 3.75))), *ring,
        pivots=[CHAT.pivot, at], seated=False,
        solid=(*plates(0, ease(cut(CHAT.shape(), grow(disc(*at, 4.25))), .5)), *full))
