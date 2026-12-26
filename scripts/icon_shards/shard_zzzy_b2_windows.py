"""Window variants following window-plus, window-lock and window-clock."""
from functools import partial

from icon_bodies import FRAME, Body, arrow, ban, before, carved, little_heart, loupe, small_refresh, tick
from icon_cut import box, disc, pen, plates, shell
from icon_parts import star
from icon_shards.shard_q_struck_marked import WINDOW
from icon_shards.shard_zzzc_people_homes import pencil_at
from icon_shards.shard_zzzy_b2_marks import b2_bookmark, b2_code, b2_grid, b2_password, b2_terminal


def draw(add):
    still = partial(add, seated=False)
    two = Body(WINDOW.family, WINDOW.outline, WINDOW.middle, WINDOW.side, WINDOW.rest[:2], WINDOW.pivot)
    lined = Body('tray', FRAME, (8, 9.75), 12, (('G', 0, 0, [(1.75, 5.75), (14.25, 5.75)]),))

    # Corner-yielding badges matching window-plus / window-x / window-lock
    WINDOW.yields(still, 'window-check', *tick(12.25, 12.25))
    WINDOW.yields(still, 'window-down', *arrow(12.25, 11.75, 90, 2.0, 2.5))
    WINDOW.yields(still, 'window-up', *arrow(12.25, 11.75, -90, 2.0, 2.5))
    before(still, 'window-heart', WINDOW, plates(1, little_heart(12.0, 11.25, 1.5, 6.5, .5)), box(9.0, 8.25, 20, 20, 1.5), (12.0, 11.5))
    before(still, 'window-star', WINDOW, plates(1, star(12, 11.75, 3.5, .5)), box(8.5, 8, 20, 20, 1.5), (12.0, 12.0))
    before(still, 'window-bookmark', WINDOW, b2_bookmark(12.0, 11.75, 1.75, 2.5), box(9.25, 8.25, 20, 20, .75), (12.0, 11.75))
    pencil, full, _ = pencil_at(7.5, 15, 7.25)
    before(still, 'window-pen', two, pencil, box(7.75, 7.25, 20, 20, 1.5), (10.75, 11.5), full)
    ring, full = ban(11.25, 11.25)
    before(still, 'window-block', two, ring, disc(11.25, 11.25, 4), (11.25, 11.25), full)
    before(still, 'window-refresh', two, small_refresh(11.75, 11.75, 3.0), box(7.75, 7.25, 20, 20, 1.5), (11.75, 11.75))
    before(still, 'window-search', two, loupe(11.5, 11.25, 2.25, (14.5, 14.25)), disc(11.5, 11.25, 2.75), (11.5, 11.25))

    # Interior marks (using title-bar divider line on 3/4-mark items so total marks stay <= 6)
    lined.holds(still, 'window-chart', *[pen((x, 11.0), (x, y), part=1) for x, y in ((5.25, 9.5), (8.0, 8.0), (10.75, 9.0))])
    lined.holds(still, 'window-grid', *b2_grid(8.0, 9.5, .75, 1.5))
    win_plate = box(1, 2, 15, 14, 2.75)
    win_shell = shell(0, win_plate)
    code_m = b2_code(8.0, 9.375, 1.5)
    still('window-code', WINDOW.family, *win_shell, *WINDOW.rest, *code_m,
          pivots=[WINDOW.pivot, (8.0, 10.25)],
          solid=(*plates(0, win_plate), *WINDOW.rest, *carved(code_m, whole=True)))
    term_m = b2_terminal(8.0, 9.25, 1.625)
    still('window-terminal', WINDOW.family, *win_shell, *WINDOW.rest, *term_m,
          pivots=[WINDOW.pivot, (8.0, 10.25)],
          solid=(*plates(0, win_plate), *WINDOW.rest, *carved(term_m, whole=True)))
    lined.holds(still, 'window-password', *b2_password(8.0, 10.0))
