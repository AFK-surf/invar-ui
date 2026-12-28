# invar-mobile: motion

How everything in `mobile_ui` moves, after Apple's *Designing Fluid Interfaces* and the Human Interface Guidelines'
Motion and Gestures pages, with every number as `mobile_tokens` says it (`motion.pion` and each component's own
token file). Stiffness is worked out from the response (`(2π / response)²`, unit mass) and rounded. Read a spring by
its token name in code; the numbers here are for reasoning and review.

Two layers, as everywhere ([STYLES.md](STYLES.md#the-two-layers-whole)). **Layer A**, in every look: the eight laws, the
budget, every gesture threshold, the sheet's and the menu's models, the morphs, Reduce Motion. **Layer B**, a
default and then a product's: how a spring feels. The spring ladder's damping and response numbers below are the
`Native` feel (`MobilePreset::default()`); a preset's `feel` turns them in one place ("Motion feel"). No look turns
a law.

## The eight laws

1. **Answer on the down.** A press shows the moment the finger comes down (`m_press_in`, `m_sink_in`); what it does
   runs as the finger lifts on it. Nothing waits for the up to show it was touched.
2. **One to one.** What a finger drags follows it exactly, and the point it grabbed stays under it (the grab offset is
   kept). No easing, no lag, no snapping to a centre.
3. **Hand the speed over.** Let go, the finger's velocity becomes the spring's starting velocity
   (`go_way(velocity=…)`), so nothing stops dead and then starts again.
4. **Interruptible from where it is drawn.** Every animation can be caught, turned back or redirected at any frame,
   and goes on from its presented value at its presented speed. Never from its target, never restarted from zero.
5. **Springs, said by damping and response.** `spring_of(damping, response)`; no durations, no easing curves for
   things that travel. (How damped is the feel, not the law: `Native` is critically damped, `1.0`, unless a hand
   threw it or a little give is wanted on purpose.)
6. **Leaving is quicker than arriving.** Every exit is 20-35% quicker than its entry (a sheet rises on `0.24`, goes
   on `0.18`).
7. **Things travel, they do not teleport.** A selection slides to its new place, a card grows from its control and
   goes back into it, a row closes up over the one that left. Never a cut, never a fade out here and a fade in there.
8. **Moving costs no layout, resting costs no frame.** A frame of motion lays nothing out (`tree_laid == 0`); a screen at
   rest draws nothing (`idle == 0`); work never grows with how much data a component holds.

Reduce Motion keeps every gesture working and replaces travel with arriving at once or a 120ms fade
(`m_fade_reduced`).

## Budget

| What | Value | Token / gate |
|---|---|---|
| Frame budget | 4.167 ms (a 240 Hz display's frame) | `frame_budget_ms` |
| Layout on a frame of motion or a gesture | 0 nodes | `mobile_audit::assert_motion_composited` |
| Frames drawn at rest | 0 | `mobile_audit::assert_idle_quiet` |
| Nodes for a long list or a long text | a screenful, whatever its length | `WindowedList`, `across_window`, `assert_node_budget`; in a page, as `MarkdownView` and its tables, `invar_long::rows_near` |
| A spring's landing | within half a device pixel, or one 8-bit colour level | `land_px` 0.5, `land_level` 1/255 |
| Slowest host a landing is reckoned for | 60 Hz (16.67 ms) | `land_frame_ms` |
| Motion tests run at | 120 Hz and 240 Hz where the rate could show | |

How the budget is kept: every moving `NodeWay` goes through `moved_by_way` (or `moved_by_way_on_pixels` for something
as big as the screen, which snaps to whole device pixels so its words are moved, not set again), so the compositor
draws the motion and an on-demand host (ProMotion, Android's frame pacer) is woken for exactly the frames it needs.
`go_way` ends each spring the moment what it draws is within a least step of its end, so no host draws an unseen
tail.

## Spring ladder

Four tiers by how much moves. `damping` is the damping ratio, `response` in seconds. The tiers and which token a
thing takes are Layer A; the numbers are the `Native` feel.

**Tier 1: a small thing under a finger**

| Token | Damping | Response | Stiffness | Used for |
|---|---|---|---|---|
| `m_press_in` | 1.0 | 0.08 | 6169 | a wash coming on the down, seen on the first frame |
| `m_press` | 1.0 | 0.16 | 1542 | a wash going back, never past rest |
| `m_sink_in` | 0.78 | 0.15 | 1755 | a sink or swell on the down, a little give |
| `m_sink_out` | 0.65 | 0.22 | 816 | let go: springs back about a fourteenth past rest |
| `m_knob` | 1.0 | 0.13 | 2336 | a switch's knob |
| `m_choose` | 1.0 | 0.17 | 1366 | a choice's colours, a tick, an icon turning into another |
| `m_leave` | 1.0 | 0.10 | 3948 | a chip, attachment or thumbnail taken away |
| `m_select_pop` | 0.72 | 0.16 | 1542 | a chosen row's badge popping in |
| `m_slider_lift_in` / `_out` | 0.80 / 0.76 | 0.22 | 816 | a slider knob lifting and settling |
| `m_slider_stretch` | 0.82 | 0.14 | 2014 | a dragged knob's stretch easing off |

**Tier 2: within a row or a bar**

| Token | Damping | Response | Stiffness | Used for |
|---|---|---|---|---|
| `m_move` | 1.0 | 0.22 | 816 | a pill sliding, a row or chip making way, a value filling |
| `m_choice_ring` | 1.0 | 0.157 | 1599 | a choice tile's ring (`move_response / 1.4`) |
| `m_composer_grow` | 1.0 | 0.17 | 1366 | a composer's card growing |
| `m_composer_shrink` | 1.0 | 0.14 | 2014 | and shrinking |
| `m_amount_in` / `_out` / `_move` | 1.0 | 0.20 / 0.13 / 0.18 | 987 / 2336 / 1218 | a figure coming, going, the rest closing in |
| `m_disclosure` / `_close` | 1.0 | 0.35 / 0.20 | 322 / 987 | a disclosure group opening, closing; a `Timeline`'s step, a part of `ShareRows` coming or going; `m_branch`, a branch list folding and unfolding, an item of it coming or going |
| `m_reorder` | 1.0 | 0.35 | 322 | rows making way for a carried row, or for one put in or taken out, the group's foot with them |
| `m_tabbar_lift_in` | 0.8 | 0.16 | 1542 | the tab pill lifting |
| `m_tabbar_fly` | 0.85 | 0.30 | 439 | the pill flying to the chosen tab |
| `m_tabbar_lift_out` | 1.0 | 0.30 | 439 | the pill settling |
| `m_tabbar_pulse` | 0.6 | 0.28 | 504 | a reselect's pulse |

**Tier 3: what pops over**

| Token | Damping | Response | Stiffness | Used for |
|---|---|---|---|---|
| `m_menu_open` | 0.75 | 0.24 | 685 | a menu, popover or tooltip growing, launched at 14 units/s |
| `m_menu` | 1.0 | 0.19 | 1094 | shrinking back, launched at 15 units/s, never past its corner |
| `m_menu_morph_open_tall` / `_wide` | 0.78 / 0.84 | 0.26 / 0.27 | 584 / 542 | a control turning into its menu |
| `m_menu_morph_close_wide` / `_tall` | 1.0 | 0.19 / 0.18 | 1094 / 1218 | and back |
| `m_stack` | 0.84 | 0.24 | 685 | a stacked menu's branch |
| `m_toast` / `m_toast_out` | 1.0 | 0.20 / 0.15 | 987 / 1755 | a toast sliding in, going |
| `m_dialog` / `m_dialog_close` | 1.0 | 0.21 / 0.16 | 895 / 1542 | a dialog or alert card, a card's height (`CardMorph`), a poll's choice coming or going |
| `m_fab_dial` / `_close` | 0.90 / 1.0 | 0.20 / 0.14 | 987 / 2014 | a speed dial's actions |

**Tier 4: as big as the screen**

| Token | Damping | Response | Stiffness | Used for |
|---|---|---|---|---|
| `m_present` / `m_present_close` | 1.0 | 0.24 / 0.18 | 685 / 1218 | a sheet, drawer, tray or docking window |
| `m_snap` | 1.0 | 0.22 | 816 | settling back, a height changing, a pager |
| `m_push_pt` | 1.0 | 0.30 | 439 | a page pushed and popped |
| `m_fling` | 0.8 | 0.30 | 439 | a gesture let go with speed |
| `m_viewer_zoom` / `_fly` / `_glide` | 1.0 | 0.35 / 0.38 / 0.55 | 322 / 273 / 131 | a photograph's zoom, flight, coast |

A `_pt` twin (`m_present_pt`, `m_snap_pt`, ...) is the same spring for a way measured in points, at rest within a
quarter of a point.

**Clock-timed fades** (the only durations; nothing that travels uses one):

| Token | ms | Curve | Used for |
|---|---|---|---|
| `m_fade_reduced` | 120 | ease out | every fade with motion reduced |
| `m_fade_out` | 95 | ease out | an overlay closed part way in, fading where it stands |
| `m_menu_fade_in` | 135 | `cubic-bezier(0.22, 1, 0.36, 1)` | a menu's whole group coming in, from its first frame |
| `m_menu_fade_out` | 130 | ease out | going, in step with its shrink |
| `m_title_fade` | 120 | ease in-out | a bar's inline title, by the clock, not the scroll |
| `tray_out_ms` / `tray_in_ms` | 60 / 100 | ease out | a tray's step swapping |
| `m_step_out` / `m_step_in` | 100 / 160 | ease out | steps crossing over in a morphing card |
| `m_hold` | 250 (`400 − 150`) | ease in-out | a hold deepening before its menu opens |

## Motion feel

A product's look says how its motion feels (`MobilePreset`'s `feel : MobileFeel`, given to a subtree by
`provide_preset` / `provide_look` as `motion_feel_ctx`). It is applied in one place, where a way sets out: `go_way`
and `put_way_at` (and `way_on`, which goes through `go_way`) pass their spring through
`feel_spec(feel, spec, reach)`, read once, untracked. No component and no page names a feel.

| `MobileFeel` | A spring becomes | Leaves alone |
|---|---|---|
| `Native` | itself: the ladder above | |
| `Snappy` | the same damping, its response x0.85 (`snappy_response`: stiffness / 0.7225, so `m_move` 0.22 answers as 0.187, `m_present` 0.24 as 0.204) | tweens, delays, the speed handed on |
| `Lively` | a critically damped spring (ratio at least 1.0) that moves a place or a size (`reach > 0`) is let go at ratio 0.8 (`lively_ratio`): it lands a touch past its end and settles | a colour or an opacity (`reach == 0`: never past its end); a spring already under-damped (`m_menu_open`, `m_sink_in`, `m_fling`); tweens |

What no feel touches (Layer A): a finger is followed 1:1 and keeps its grab point; a release's speed is handed on
as it is; every way is still interruptible from where it is drawn; exits stay quicker than entries (both scaled
alike); Reduce Motion still lands at once or fades; `tree_laid == 0` and `idle == 0` hold, and switching the feel itself
draws no frame (it is read as the next way sets out). There is no `Instant`: a native screen always travels, and a
person who wants less motion has the system's Reduce Motion. A lively spring's landing is still reckoned to half a
device pixel (`spring_lands_ms` lands an under-damped spring past its last overshoot), so it asks for no extra
frames at rest.

A way a component drives itself rather than through `go_way` keeps its own numbers in every feel: the menu morph's
launch springs, the clock-timed fades. When you author a component, drive its ways with `way_on` / `go_way` and say
`reach` (points moved by one unit of the way) so a place or a size takes the feel and a colour (`reach` left 0)
never overshoots.

## A press

| What | Value | Token |
|---|---|---|
| Scale floor: a control (button, chip, card) | 0.95 | `press_scale` |
| A list row's content | 0.99 | `press_scale_row` |
| A menu or dialog row's content | 0.995 | `press_scale_menu` |
| Most a side may move, along the longer axis | 4 pt | `press_max_inset` |
| A small round face (longest side ≤ 48, near square) swells instead | 1.18, at most 4 pt a side | `press_grow`, `press_grow_side`, `press_grow_max_inset` |
| An ink ground pressed turns towards the canvas by | 18% | `press_ink_to_canvas` |
| A disabled control is drawn at | 0.4 | `press_off_alpha` |
| A finger moving this far makes it a scroll's | 6 pt (Android 8 dp) | `press_slop()` |

`press_scale_for(base, w, h)` gives the scale for a size: a wide button never moves more than 4pt a side, a compact
one keeps its whole tier. Nested pressables never both sink. With Reduce Motion a press washes without scaling.

**A tactile key** (a look of `MobileFinish::Tactile3D`; `pressable_key_lip`). A `Button` with a ground stands on a
hard lip 4pt deep (`lip_depth`). On the down it does not shrink (`pressable_sink_of`'s `still`): it goes 3pt down
(`lip_press`) into the lip on the press's own way, the lip as much shallower (`lip_at`), so its foot stays where it
stood; let go, it comes back up on the same way, from wherever it is drawn. An offset and a shadow, both on the
compositor: `tree_laid == 0` on every frame, nothing at rest. Its wash and its haptic are the press's own. No page and
no component says any of it: the same `Button` sinks in every other look.

**Touch and hold** (`pressable_hold`): the press sinks on the down; after `hold_delay_ms` 150 it deepens on `m_hold`
to `hold_scale` 0.95 (at most `hold_max_inset` 6pt a side) by `ui::long_press_ms` 400; as the hold is told it lifts
past rest to `lift_scale` 1.03 (at most 4pt a side) on `m_lift` (0.7 / 0.30) while what it opens comes, and is back
at rest on `m_press` as the finger lifts.

## A drag, a flick, a release

| Rule | Value | Token |
|---|---|---|
| A drag is a control's once past the slop more along its axis than across | | `View::claims` |
| Rubber band past a bound | 0.55 | `rubber_band` |
| A swipe row's tray past its width | 0.35 | `swipe_rubber` |
| A photograph past its least or most zoom | 0.5 | `viewer_zoom_band` |
| Deceleration, for where a scroll lands | 0.998 | `decel_normal` |
| Deceleration, for where a sheet or pager lands | 0.99 | `decel_fast` |
| A release's speed taken on, at most | ω × the distance left (ω = 2π / response) toward its end, none away from it | `move_handoff` |

Where a thing let go would land decides what it does, not where the finger left it:

| Component | Commits when | Tokens |
|---|---|---|
| `Sheet` | closes landing 40% of its lowest height under its lowest detent, or flicked down from it; a flick goes one detent on | `sheet_close_share` 0.4 |
| `NavStack` (iOS edge swipe) | from the left 28pt; pops past half the screen or thrown at 500 pt/s | `nav_stack_commit` 0.5 |
| `NavStack` (a page on its way) | a finger catches it till it is 2pt from its place, then presses what is in it | `nav_stack_there` 2 |
| `SwipeRow` | opens past 40% of its tray, or flicked at 0.45 pt/ms | `swipe_open_threshold`, `swipe_velocity_threshold` |
| `SlideAction` | confirms past 82%, or flung past 55% at 0.45 pt/ms | |
| `ToastOverlay` | dismissed pushed 16pt toward its edge (up at `Top`, down at `Foot`) or flicked at 0.5 pt/ms | `toast_dismiss_drag`, `toast_dismiss_flick` |
| `ImageViewer` | closes pulled past 18% of the screen at 1x, or flicked | `viewer_close_share` 0.18 |
| `PullToRefresh` | refreshes let go past 72pt; held open 56pt while it runs | `refresh_pull`, `refresh_hold` |
| `ReorderList` | a row held within 40pt of an edge scrolls the list at 0.4 pt/ms | `edge_scroll_zone`, `edge_scroll_speed` |
| `ComposerDrawer` | closes pulled past 40% or flicked | |

A finger put on something moving on its own catches it where it is drawn and holds it. A control disabled or
unmounted mid-drag is called off at once, nothing committed.

## The sheet's model

One number moves a sheet: its top. It rests at a detent (`Medium`: the window's middle, `sheet_medium_share` 0.5;
`Large`: 8pt under the status bar). Between detents it grows and shrinks, its foot kept; under the lowest it keeps
that height and goes down whole. The scrim's opacity is how much of the lowest detent's height is in sight. It rises
on `m_present`; held by its head, its grabber or its body, it follows 1:1, rubber-banded above its highest detent;
let go, the finger's speed goes on in a spring to the detent where it would land at `decel_fast`. Whatever closes it
sends it down on `m_present_close` from where it is drawn. From the moment it starts down it is let go of: Back and
every press go to what is under it while it is still on its way out, and are its own again if it is opened on the
way. A sheet presented sinks the tab bar 10pt (`tabbar_sink`) and fades it on the same spring.

## A menu's model

It grows out of the corner of its control nearest it, from `menu_from_scale` 0.78 to 1 on `m_menu_open`, launched at
`menu_open_velocity` 14 of what is left: quickest on its first frame, a touch past its size by about 150ms, at rest by
about 260ms. Its whole group (card, rim, shadow, icons, rules, words) fades in as one over 135ms. Closing, it shrinks
back on `m_menu` as it fades over 130ms, gone as it nears its corner. Closed while still growing (under
`menu_mid_open_k` 0.85) it eases to rest where it is and fades, never turned back.

**`MenuMorph`**: a control that opens a menu turns into it. The card is laid out once; its drawn bounds and four
corners move from the control's presented frame to the card's. Height and width set off together (launched at 7 and 5
of what is left), the height a step ahead so it draws out as a drop. The corners away from the control stay a full
round till 65% of the width, then settle into the card's corner by `(1 − k)^1.4`. The card shows by 9% of the way
while the control melts out from 3% over 14%; rows come in from 55% of the width; the shadow from 18% to 72%. Going
back is about a third quicker and never passes the control.

## The tab bar's pill

A capsule 48pt tall stands 4pt in under the chosen tab. Chosen elsewhere, it lifts (`tabbar_lift_scale` 1.16), flies
on `m_tabbar_fly` drawn stretched along its way (at most 10% of its width, squashed half that across), and lands with
a slight overshoot; a glyph it comes over pops 1.07; a flight shows it lifted at least 120ms. A finger on the pill
drags it 1:1, past the ends on a rubber band over 24pt. A press on the tab on screen pulses it. The chosen tab draws
its filled glyph, switched on `selected` and never by where the pill is drawn, so nothing lays out. Where a look
draws its tabs' names (`tab_labels`), a name takes its ink from the pill: the ink as the pill comes under it, `ink2` away.

A docked bar (`TabBarStyle::Docked`) has no pill. The chosen tab's glyph and name turn to the accent and the one
left to `ink2` on `m_tabbar_fly` (a colour: never past its end), its glyph switches to
its filled twin on `selected`, and a press sinks the tab's face as any press does. A sheet sinks and fades it as it
does the capsule (`tabbar_sink`). Which of the two a shell draws is read once, as it is made: no motion goes from
one to the other.

## Continuity: the morphs

| Morph | What stays one thing | How |
|---|---|---|
| `CardMorph` | a floating card as its content changes height | laid out at once at its new height, drawn from the old one on `m_dialog`, foot kept, content riding its top |
| `MorphTray` | one card from step to step, out to a whole page and back | edges and corners on `m_present_pt`; the old step fades out 60ms as the new fades in 100ms from the first frame, never an empty card |
| `MenuMorph` | a control and its menu | above |
| `RowSlide` | a row of chips, attachments or thumbnails | laid out at once; each cell drawn from where it stood and going home on `m_move`; one leaving shrinks on `m_leave` while the rest close in at the same moment |
| `ReorderList`, `BranchList`, `Timeline`, `ShareRows`, `PollDraftCard` | a list as a row is put in or taken out | laid out at once; the rows under it, the group's foot and what stands beside the list drawn from where they stood, on one spring (`m_reorder`, `m_branch`, `m_disclosure`, a poll's `m_dialog`); a new row's words fade in once they stand clear in the place it opens, one taken out is gone before its place closes, so no edge on its way cuts them; several under one another are uncovered and covered as one piece, their room never bare of them all; one that comes where another goes, no taller, is there in its stead at once. Put in another order, `ReorderList`'s rows go past one another; the others' are at their places at once, and the group's foot goes over them |
| Icon morphs | one glyph through its states | play ↔ pause (`VoiceBubble`), eye ↔ eye-off (`PasswordField`, `TxPrivacyToggle`, `ValueCarousel`), copy → check (`SummarySection`, `MarkdownView`), send → stop (`AgentComposer`): one figure whose outline is drawn again on `m_choose` (`play_pause_shapes`, `eye_toggle_shapes`, `copy_check_shapes`, `send_stop_shapes`), never two glyphs cross-faded. A button of your own draws one through `Button(figure=)` / `IconButton(figure=)`, in its ink by `glyph_inked`, never by a tint of its own (a look of two tones keeps its paler body so) |
| `AmountDisplay` | a number as it is typed (SwiftUI's `numericText`) | below |
| `PageDots` | a bounded row of dots | at most 7 slots laid out once; shrinking and lighting on `m_choose` |
| `ImageViewer` | a thumbnail and its photograph | grows out of the thumbnail and goes back into it on `m_viewer_fly`: place, size and corners |
| `MessageBubble(arrives=true)` | a sent message | rises 72pt from the composer on `m_message_send` (0.99 / 0.44) |

**Numbers that turn over** (`AmountDisplay`, laid out once per key, `tree_laid == 0` after): a digit is known by its place
in the figure, so it stays itself as separators come and go round it (`999` to `9,990`). A figure put on comes up from
`amount_pop_rise_em` 0.26 of its size lower and `amount_pop_from` 0.88 its size, on `m_amount_in`, in ink by 45% of
its way, blurred 4pt only on that figure and clean from 70% of its way on. A figure that changes in its place turns
over: the new one in, the old one out the other way (up for a larger figure, down for a smaller). One taken back
sinks 0.12 of its size and fades on the quicker `m_amount_out`. The rest close in, and the whole is drawn smaller
past 5 figures (never under 0.42), on `m_amount_move`. A refused key shakes it (`m_field_shake` 0.22 / 0.32) with the
refusal haptic. Nothing rests blurred. This and a glass menu's rows coming into focus are the only blurs in the
library, both only on their way.

## Reduce Motion

| Component | With motion reduced |
|---|---|
| Sheet, search capsule, composer height, a press's sink and wash, a state icon, NavBar snap and inline title | there at once |
| Segment and tab pills | put at once, cross-faded 120ms |
| Search Cancel, dialog, alert, toast, tray, docking window | fade in place |
| Menu, popover, tooltip | not scaled; fade as one group |
| `NavStack` | the page is there or gone at once (no cross-fade) |
| `ReorderList` | nothing scrolls by itself |
| A row put in or taken out of `ReorderList`, `BranchList`, `Timeline`, `ShareRows`, `PollDraftCard` | there or gone at once |
| `Spinner`, skeletons | held still |
| `AmountDisplay` | figures fade, nothing shakes (the haptic still plays) |
| Liquid glass | the glass stays, nothing lifts |

## Writing motion of your own

In a page you write none: you change a signal and the component moves. Authoring a component, take the spring from
the ladder by what moves (never a new number in the component), drive it with `way_on` so it follows a state from
wherever it stands, and draw it with `moved_by_way` so nothing is laid out. Say `reach` (how many points a unit of the
way moves the farthest edge) so the spring lands within half a device pixel and stops asking for frames, and so the
look's feel knows it is a place moving. Never read the feel or scale a spring yourself: `way_on` does.

```pion
///| What `children` builds, slid up 12pt into place while `shown` and back as it goes: on `m_move` in, the quicker
///| `m_leave` out, from wherever it is drawn. With motion reduced it does not travel.
#render_thread
pub fn MySlideIn(parent : view::View, shown~ : () -> Bool, children~ : (view::View) -> Unit) -> view::View {
  parent.box(fn(v : view::View) -> Unit {
    let rise = mobile_tokens::sp_12
    let way = mobile_tokens::way_on(v, shown, spec=mobile_tokens::m_move, back=mobile_tokens::m_leave_now(), reach=rise, marks_turn=true)
    let _ = mobile_tokens::moved_by_way(v, way, fn(_w : Double, _h : Double, t : Double) -> (Double, Double) {
      if signals::untracked(ui::reduced_motion) {
        (0.0, 0.0)
      } else {
        (0.0, (1.0 - way.value_at(t)) * rise)
      }
    })
    let _ = v.alpha(view::Live::By(fn() { way.shown(v) }))
    children(v)
  })
}
```

Its tests, in the same commit as the component: composited on every frame, driven on an on-demand host, interrupted
part way, and quiet at rest.

```pion test
test "my slide-in: composited, host-driven, turned back part way, quiet at rest" {
  let on = signals::signal(false)
  let t = ui::Tester::tree(fn(root : view::View) {
    let _ = root.box(fn(p : view::View) -> Unit {
      mobile_tokens::provide_theme(p, fn() { false })
      let _ = MySlideIn(p, shown=fn() { on.get() }, children=fn(c : view::View) -> Unit {
        let _ = mobile_ui::Tag(c, label=fn() { "Saved" })
      })
    })
  }, w=393.0, h=852.0, platform=1, dark=false)
  let _ = t.frames(10, ms=16.0)
  let at = fn() {
    let mut y = 0.0
    for d in t.drawn() {
      if d.words == "Saved" {
        y = d.y
      }
    }
    y
  }
  let seen = mobile_audit::assert_host_driven_motion(t, act=fn() { on.set(true) }, probe=at, min_travel=8.0, label="slides in")
  debug_assert(seen.length() >= 5, "drawn on its way")
  let _ = mobile_audit::assert_motion_composited(t, during=fn() { on.set(false) }, frames=4, label="going")
  // (turned back part way: on from where it is drawn)
  let _ = mobile_audit::assert_motion_composited(t, during=fn() { on.set(true) }, frames=60, label="turned back")
  mobile_audit::assert_idle_quiet(t, label="at rest")
  t.dispose()
}
```

## Review checklist

- Is the response on the down, and the action on the up?
- Does a drag keep the grab offset, and does a release hand its speed to the spring?
- Can every animation be interrupted at any frame, from where it is drawn?
- Is every exit quicker than its entry, and is each spring taken from the ladder by what moves?
- Does anything cut, or fade out here and in there, where it should travel?
- `tree_laid == 0` on every frame of it, `idle == 0` after, at 120 Hz and 240 Hz?
- Does Reduce Motion remove the travel and keep the gesture?
- Under a product's feel (`Snappy`, `Lively`): is every way still driven through `way_on` / `go_way` with its
  `reach` said, no component naming a feel, a drag still 1:1, a colour never past its end?
- Is the haptic the system's, played once, as strong as what the press does weighs ([TOKENS.md](TOKENS.md))?
