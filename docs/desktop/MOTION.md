# invar-desktop motion

How the Desktop library moves, with every number, and how to add motion that keeps its contract. Tokens are in
`packages/desktop_tokens/src/motion.pion` (and each component's own token file); the molecules that drive motion are
`packages/desktop_ui/src/m_*.pion`; the gates are `packages/desktop_audit/src/perf.pion`.

Contents: [1 The contract](#1-the-contract) · [2 Should it move at all](#2-should-it-move-at-all) ·
[3 The four tempos](#3-the-four-tempos) · [4 Springs and curves](#4-springs-and-curves) · [5 Coming in](#5-coming-in) ·
[6 Going out](#6-going-out) · [7 Interruption and handoff](#7-interruption-and-handoff) ·
[8 Continuity when layout changes](#8-continuity-when-layout-changes) · [9 Press and hover](#9-press-and-hover) ·
[10 Landing and rest](#10-landing-and-rest) · [11 Reduced motion](#11-reduced-motion) ·
[12 Writing a motion](#12-writing-a-motion) · [13 Testing a motion](#13-testing-a-motion)

## 1 The contract

Two layers, as everywhere (`STYLES.md` §10). The contract of this section, no way at all for what a key
calls up or a pointer sweeps (§2), interruption (§7), continuity (§8), landing (§10) and reduced motion (§11) are
Layer A: they hold in every look.
How a way travels (how fast, with or without a give) is the look's: the default feel is restrained and critically
damped, and a preset may say another (`MotionFeel`, §3.1). The numbers below are the default feel's unless said.

Three numbers, held by tests on every component, in every feel:

| Rule | Token / gate | Meaning |
|---|---|---|
| 240 Hz | `frame_budget_ms` = 1000 / 240 = 4.167 ms | every frame of a motion is drawn within it; what steps by the clock steps at least this often |
| `tree_laid == 0` | `desktop_audit::assert_motion_composited`, `assert_240hz_budget` | on a frame of motion nothing is laid out: only what the compositor draws changes (a place, a scale, an opacity, a colour, a ground's shape). A test of your own asks `t.frame_perf().tree_laid`; the `laid` beside it counts no node of a window made of views and is always 0 |
| `idle == 0` | `desktop_audit::assert_idle_quiet` (2000 ms) | at rest nothing is drawn and nothing asks for a frame (the one frame a screen at rest may draw is the system's caret blinking in the text field that has the keys) |

And one about data: work never grows with how much a component holds. Lists are windowed (`DataTable`, `Command`,
`Select`, `PeopleList`, `MessageScroller` make only the rows in sight), never walked; what stands in a page as tall as all
its lines or paragraphs (`CodeBlock`, `InlineDiff`, `MarkdownView` and its tables) makes those near what
shows as the page is scrolled (`invar_long::rows_near`), those as tall as their words come out too.

The way to keep `tree_laid == 0`: lay out once, at the act, at the final shape; then move only what the compositor draws.
Never animate a `width`, a `height`, a `padding` or a `gap`.

## 2 Should it move at all

Decide by how often a person does it and whether the keyboard did it. What is done a hundred times a day, or called up
by a key, is answered on the next frame with no way between, in every feel. A menu is both: opened or closed by the
pointer it has a way, a short one; by a key it has none. One thing asks which (`press_by_now`, `MenuCard`): a component
never does.

| No animation (whole on the frame it changes) | Source |
|---|---|
| `CommandDialog` opening and closing, its scrim with it | `command_at_once = true` |
| A solid menu opened or closed by a key; the next menu as the pointer goes along a `Menubar`; a submenu after the one beside it | `m_menu_card.pion`, `m_menu_panel.pion` |
| `Select`'s option card opening and closing | `select.pion` |
| The highlight the pointer sweeps and the keys step: a palette's row, a menu's row, a select's option, a list `Item`, a table's row (hover and chosen) | `selection_fill(instant=true)`, `a_menu_mark.pion`, `a_select_face.pion`, `a_table_row.pion` |
| A check box's tick and a radio's dot ("a state, not a motion") | `a_check_box.pion`, `a_radio_mark.pion` |
| A tooltip shown while its neighbour's is up (no delay, no way between) | `m_tip.pion` |

| Animated | Tempo |
|---|---|
| A hover or press wash, a colour turning, a link's underline, a field's clear button | `Micro` |
| A solid menu the pointer opens or closes (`DropdownMenu`, `MenuButton`, `ContextMenu`, `EditMenu`, `ProfileMenu`, a `Menubar`'s first) and the first submenu of it | `Micro` (`menu_motion`) |
| What pops over beside its control: a popover, a tooltip (first of its group), a hover card; a field's error; a chip, an attachment coming or going; a tree row opening; a data table's sort arrow | `Small` |
| What moves or reshapes inside a bar or a panel: a segmented knob, a tab's mark, an accordion, a sidebar turning into a rail, a composer growing, a message coming in, a dropdown card of a combobox or a date picker | `Medium` |
| A dialog, a sheet, a drawer | `Large` |

What a menu opens out of stays drawn held from the press till the menu starts closing, so it never lets go under the
hand on the way. Where a subtree's material is `LiquidGlass`, the control itself turns into its menu and back
(`MenuMorph`).

## 3 The four tempos

`desktop_tokens::Motion`: each a spring in and a quicker one out, critically damped as said (the default feel).
`exit_share = 0.7`: an exit takes 70% of its entry's response.

| `Motion` | Response in (s) | Response out (s) | For |
|---|---|---|---|
| `Micro` | 0.12 | 0.084 | a hover, a press, a colour or a wash turning |
| `Small` | 0.16 | 0.112 | what pops over beside its control |
| `Medium` | 0.22 | 0.154 | what moves or reshapes within a bar or a panel |
| `Large` | 0.26 | 0.182 | a dialog, a sheet, a drawer |

```pion frag
desktop_tokens::Motion::Small.enter()       // motion::Spec: spring_of(1.0, 0.16)
desktop_tokens::Motion::Small.exit()        // spring_of(1.0, 0.112)
desktop_tokens::Motion::Small.toward(open)  // enter where `open`, else exit
```

Every one is under 300 ms. Named uses: `m_hover_in` / `m_hover_out` (`Micro`), `float_tempo` (`Small`), `slide_tempo`
and `sidebar_tempo` (`Medium`), `m_fold_open` / `m_fold_close` (`Medium`), `m_present` / `m_dialog` (`Large`).

### 3.1 The feel (`MotionFeel`)

A suite preset says how its motion feels (`SuitePreset::feel`, `with_feel`; a subtree's through `provide_look`). It is
said over every spring in one place, as a way sets out (`feel_spec`, inside `go_way` / `go_way_from` / `put_way_at`):

| `MotionFeel` | A spring | A way that moves or sizes something (`reach > 0`) | A colour or an opacity | For |
|---|---|---|---|---|
| `Restrained` (default) | as said | critically damped: lands without passing its end | the same | most products |
| `Lively` | `feel_lively_slower` 1.15 times slower: `Micro` 0.14 s, `Small` 0.18, `Medium` 0.25, `Large` 0.30 | where it was critically damped, damping `feel_lively_ratio` 0.8: a touch of give past its end, settling back | never passes its end | a consumer product that wants a little play |
| `Brisk` | in `feel_brisk_quicker` 0.8 of its time: `Micro` 0.10 s, `Small` 0.13, `Medium` 0.18, `Large` 0.21 | as said: critically damped | the same | a product about speed, or an instrument |
| `Instant` | none: `motion::Spec::Snap`, there at once, no fade | at once | at once | a terminal, a console, a brutalist look |

- The feel is read once, untracked, as each way sets out (`motion_feel(n)`), so switching it draws nothing at all; a
  way already going finishes as it set out.
- It changes how a way travels and nothing else. `tree_laid == 0`, `idle == 0`, interruption from where it is drawn,
  Reduce Motion, the entrance scales of §5 and the no-animation list of §2 are the same in every feel.
- What makes way for another never passes its end, in any feel, and all of it goes in one feel, the card's that
  changed shape (every reshape): two things side by side on two springs close on each other and part. The give is for
  what goes alone: a knob, a card that pops up, a glyph.
- Anything but a spring (a tween by the clock) stays as said under `Lively` and `Brisk`; a spring tuned to its look (a glass
  menu's morph) keeps its own landing (`lands=false`).
- The acts of Invar's icons go in the same feel: an act takes `MotionFeel::tempo` of its time and does
  `MotionFeel::give` of what it does besides its way, winding up, passing its place, swinging back (`Lively` 1.45,
  `Brisk` 0.4). `with_icon_manner` says a feel with the icons' look, for the two belong together.
- Do not write a feel by hand: no spring of your own with a lower damping to make a control bounce. Say the feel in
  the preset and every way of the subtree follows.

## 4 Springs and curves

`spring_of(damping, response)`: unit mass, stiffness = (2π / response)², damping ratio 1.0 (critical) unless a hand
threw it. Critical damping never passes its end, so it never draws frames that show nothing new.

| Spring | Damping / response (s) | For |
|---|---|---|
| `m_press_in` | 1.0 / 0.08 | a press going in the moment the pointer comes down (there in about 80 ms) |
| `m_press` | 1.0 / 0.16 | the press's release |
| `m_choose` | 1.0 / 0.17 | a choice's colours, a tick, an icon turning into another |
| `m_leave` (`m_select_leave`) | 1.0 / 0.10 | a small thing taken away, quicker than any way it came |
| `m_move` | 1.0 / 0.22 | a pill sliding, a row making way |
| `m_knob` | 1.0 / 0.13 | a switch's knob |
| `m_snap` | 1.0 / 0.22 | settling back, a height changing after a release |
| `m_present` / `m_present_close` | 1.0 / 0.26 · 0.182 | a sheet or an overlay |
| `m_dialog` / `m_dialog_close` | 1.0 / 0.26 · 0.182 | a dialog's card |
| `m_sonner` / `m_sonner_out` | 1.0 / 0.36 · 0.252 | a toast's place in its stack |
| `m_lift` | 0.7 / 0.30 | a row taken to be moved |
| `m_select_pop` | 0.72 / 0.16 | a chosen mark popping (a thumb, a selection circle) |
| `m_slider_lift_in` / `_out` | 0.95 / 0.16 · 1.0 / 0.12 | a slider's knob under the pointer |

In the default feel only what a hand lifts or pops is under-damped: a button, a menu, a dialog does not bounce.
Under `Lively` a way that moves or sizes something takes its small give from the feel, never from a spring of its
own; a colour still never passes its end.

The token file also defines springs no desktop component calls at this revision (`m_fling` 0.8 / 0.30, `m_push_pt`
1.0 / 0.30, `m_toast` 1.0 / 0.20, `m_menu_open` 0.75 / 0.24, `m_menu` 1.0 / 0.19). Take one of them by name before
adding a new spring.

Curves by the clock (for a fade that follows no spring):

| Curve | Bezier | For |
|---|---|---|
| `emil_ease_out` | `cubic-bezier(0.23, 1, 0.32, 1)` | anything coming in or going out: quickest on its first frame, settling softly |
| `emil_ease_in_out` | `cubic-bezier(0.77, 0, 0.175, 1)` | something already on screen moving from one place to another (defined; components move on springs instead) |
| `emil_ease_drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | a panel sliding in from an edge (defined; `Sheet` and `Drawer` slide on `m_present`) |

| Tween | ms | For |
|---|---|---|
| `m_fade_reduced` | 120 | any fade with motion reduced |
| `m_fade_out` (`fade_out_ms`) | 95 | an overlay closed part way in, faded where it stands |
| `m_menu_fade_out` | 95 | a glass menu's group going |
| `m_step_in` / `m_step_out` | 160 / 100 | a card's step crossing to the next (§8) |

Never an ease-in for what comes or goes: it delays the first frame, the one a person is watching for.

## 5 Coming in

Never from nothing. A thing that comes in grows a touch and fades, its words readable from the first frame.

| From scale | Token | What |
|---|---|---|
| 0.96 | `float_from_scale`, `menu_come_scale`, `menu_from_scale`, `dropdown_from_scale`, `dialog_from_scale`, `msg_from_scale`, `viewer_from_scale`, `video_float_from` | a popover, a tooltip, a hover card, a menu, a dropdown, a dialog, a sent message, the photo viewer, a video's small picture (about its corner) |
| 0.94 | `video_window_from` | a video over the whole window |
| 0.92 | `pop_from_scale`, `media_from_scale` | a field's clear button, a new thumbnail |
| 0.90 | `badge_from_scale` | a badge changing |

0.90 is the floor: nothing in the library enters from a smaller scale.

Where it grows from (`about=` on `View::scale`):

| Pivot | What |
|---|---|
| `view::Pivot::FromBeside` | anything anchored to a control: the side it stands off (`m_float.pion`, `m_dropdown.pion`, a model picker's list, a composer's plugins). It grows out of its control, flipped with it when it turns to the other side |
| `view::Pivot::At(0.5, 0.5)` | a dialog (the middle of the window), a badge, an item-aligned select |
| `view::Pivot::At(0.5, 0.0)` | the command palette (its top) |
| `view::Pivot::At(1.0, 1.0)` / `At(0.0, 1.0)` | one's own bubble (the foot's end) / an answer (the foot's start) |

A floating card also starts a little nearer its control (`tooltip_rise` 4pt, `dialog_rise` 8pt for a morphing tray,
`msg_rise` 12pt for a message, `field_error_rise` 4pt for an error). It is made as it first
opens (`float_host`): that frame lays out the card alone, every one after it nothing. A popover, a hover card and a
player's volume are kept from then on, what was written in them there the next time; a tooltip holds nothing of
anyone's, and is let go once it has faded out. A page of controls has no node for what none of them has opened, and a
pointer going over them makes none.

Delays before a hover opens anything: a tooltip 500 ms (`tooltip_delay_ms`), a hover card 500 ms to open and 200 ms to
close, a submenu 120 ms to open and 150 ms to close. A pointer passing over a toolbar opens nothing.

## 6 Going out

- Quicker than it came: `exit_share` 0.7 on every tempo; a toast leaves its stack on 0.252 s against 0.36 in; a step
  fades out in 100 ms against 160 in.
- The window is given back on the first frame of the way out. A closing dialog, sheet, drawer, popover, dropdown or
  menu takes no press and no key and is read out as nothing from the moment it starts to go: a press on what is
  under the fading card reaches it. Nothing waits for an exit to finish.
- A control faded under `press_seen_least` (0.5) takes no press: nothing is pressed through where it is no longer seen.
- Those after a thing taken away close in on `m_move` at the same time; they never wait for it.
- The keys go back to what had them as the overlay opened.

## 7 Interruption and handoff

Every way goes on from where it is drawn when it is turned, as fast as it was going. There is no "finish, then
reverse", no snap to an end.

- `go_way(way, n, to, spec, …)` reads the way's place and speed at the cause's moment (`way.value_at`,
  `way.speed_at`) and sets out from there, the subtree's feel said over `spec` first. `go_way_from(way, n, from, to,
  spec, …)` puts it at `from`, still, and sets off anew; `put_way_at(way, n, from, to, spec, at, …)` puts it on a way
  from the moment `at`. Inside the library these three are the only places a way is set going: a bare
  `NodeWay::go` / `go_from` / `put_at` is a gate failure (`WAY_BYPASS`), since it would skip both the landing and the
  feel. `way_on(v, on, spec?, back?, …)` is one way from 0 to 1 that follows a
  boolean, with `back` the quicker spring out.
- A release hands its speed on: a segmented knob, a switch's knob and a drawer land where their speed would carry them.
  `move_handoff(speed, d)` caps a speed at what the spring can stop by its end (ω · |d|), and takes none of a speed
  pointing away from the end, so a hand-off never overshoots.
- A drawer comes to rest at the place nearest to where its speed would take it `drawer_project_ms` 160 ms ahead, or
  goes away flung down faster than `drawer_fling_speed` 1.2pt/ms; past its top it gives `drawer_rubber_share` 0.3pt a
  point.
- A dialog, a sheet, a popover or a dropdown asked again on its way out turns back from where it is drawn.
- A toast said while the one before is still on its way in sets out as fast as that one goes: a burst comes in as a
  train.

## 8 Continuity when layout changes

When an act changes a card's size (a fold opened, a view switched, a row added), nothing may jump: not the card, not
what is inside it, not what stands round it.

### 8.1 `m_reshape`: one layout, then the compositor

The card is laid out once, at the act, at the height it comes to. Then, worked out from the card up to the window's
root at that moment:

- the card and every box holding it draw their ground, and what cuts what they hold, from the shape they stood in to
  the one they are laid out in;
- everything else those boxes hold (what stands under the card, over it in a centred stage, beside it in a row) goes
  from where it was drawn to its place;
- what the card holds and said to go with it (`Reshape::rides`) does the same.
- where one of those is laid out another size than it stood (a page beside a sidebar that folds), what it holds goes
  from where it was drawn too, less what carries it there, and so on inwards from each whose size is another: a button
  at a row's end, the right columns of a table, words about the middle stay where they were or go straight to where they
  come to, never past either. One as big as it was takes all it holds with it, and nobody looks inside.
- what a scroller scrolls goes so too as the act changes the scroller's room along the axis it scrolls: a page at its end
  and a chat at its newest are carried by the edge that moves. Where the scroller itself is at rest and keeps its own
  cross-axis size unchanged, the same change
  makes what it scrolls another size by itself in that old room (not when a floor such as `min_height_share(1.0)` keeps
  the content box's size unchanged there), leaves the scroll and effective insets (scroller padding plus scrolled content
  child margin) where they were, does not bare either end of either axis (scroll or cross, accounting for both scroller
  padding and scrolled content child margins) of the scroller or any nested scroller inside it that was filled before or
  after the act, does not push either axis's start, end, or span of a nested scroller's viewport outside its pre/post-act
  bounds `[A, B]` or snap a nested scroller's size when its probed size matches its post-act size, does not encounter a
  nested scroller whose observed scroll offset exceeds what its content box length explains (e.g. overflowing
  `height_share`/`width_share` content) or whose probed scroll offset escapes the closed interval between its pre-act
  and post-act scroll offsets, and does not alter a scrollbar track relative to its pre-act track or conflict
  with an active in-flight motion, that content is there at once and goes only as the room does rather than drawing
  growing words over what stands under them; otherwise the probe aborts atomically so the whole subtree glides
  coherently from its pre-act geometry to its settled layout without gaps, jumps, or reversals.

All that one change moves in a window is one act: every card it changes says so, and as it is over they set out at one
moment on one spring, the slowest any of them asked for, taking along what still goes for the act before. So what touches
at both ends touches on every frame between, whatever tempo each card names and whichever is said first.
While anything of the act before is not there yet the next goes no slower than it did, so nothing passes its end.

A column that makes only the lines in sight (`LineColumn`, `m_lines.pion`) is part of the act, whether its own lines turn
or something over it does: its lines and all round it go on the one spring. What is out of sight is gathered to the edge
of the sight, as the page was drawn and as it is laid out now, and each edge goes from the one place to the other
(`m_reshape_sight.pion`): a thousand lines folded to none bring what stands under them from the edge, not from thirty
screens down, and nothing in sight comes apart from what it stands on. Where a page cannot go so without a fault (a
block across the edge of the sight beside a long column that folds; wheeled a screen or further on the way), all of it is
there at once, and `reshape_falls` counts it: a component's own page holds that to none.

What the change makes, said to go with the card and cutting what it holds (`clips`, `reshape_hides`), sets out in the
room there is between what stands over it and under it: a row put in opens out of nothing, one in another's place takes
that place at once. Anything else it makes stands where it is laid out.

Left alone on the way inwards: what a motion of its own places (`motion_owns`), though what that holds goes; the rows a
windowed list draws; and what stands further out of sight than the window is tall. A motion that draws only the ground
of a node, a slider's fill, says `placed=false`, and the node still goes. What binds `drawn_off` or `ground_drawn` itself
says one or the other (`MOTION_NOT_OWNED`); a well as tall as its rows are many is `reshape_tall`. What draws something
by where a thing it holds is laid out (a knob over a row) is told as the act sets out and goes the difference on the act's own spring from the
same moment (`reshape_told`), so it stays on that thing on every frame, neither reading the other. How big a part is, is
said to the layout (`width_share`, edges), never told back a frame later: that comes too late for the act. On the frame of
the press all of it is drawn where it was (`m_reshape_still_test.pion`: a component that draws itself takes a line in its
page). What cannot be drawn between two sizes is drawn at its new one from the first
frame: words are wrapped as they come to be, a chart or a picture is as big as it comes to be. The way a window reads
turned round meanwhile, all that goes is there at once.

Nothing is laid out on a frame of its way, nothing is drawn at rest, a second change on its way goes on from where
each node is drawn. This recipe compiles and passes `assert_240hz_budget` opened, folded and turned back mid-way:

```pion
#render_thread
pub fn DeploymentCard(parent : view::View, open~ : signals::Signal[Bool]) -> view::View {
  // (the cause: any value naming the state that changes the card's height)
  let reshape = desktop_ui::reshape_for(parent, fn() { open.get() })
  desktop_ui::Card(parent, style=desktop_ui::CardStyle::CardRaised, children=fn(card) {
    // (said as the card is made, before what it holds)
    reshape.card(card)
    let _ = desktop_ui::CardHeader(card, title=fn() { "Production" }, description=fn() { "Deployed 5 minutes ago" }, action=fn(end) {
      let _ = desktop_ui::Button(
        end,
        label=fn() { if open.get() { "Hide details" } else { "Show details" } },
        // (the change made as one transition: every node sets out from where it is drawn)
        on_press=fn() { reshape.change(fn() { open.set(!open.untracked()) }) },
        kind=desktop_ui::ButtonKind::Ghost,
        size=desktop_ui::ButtonSize::S,
      )
    })
    let _ = card.box(fn(more : view::View) -> Unit {
      // (hidden: as tall as nothing, cut, unpressable, unread, its gap taken back; laid out all along)
      let _ = desktop_ui::reshape_hides(more, fn() { !open.get() }, gap=fn() { desktop_tokens::theme(more).gap(desktop_tokens::card_gap) })
      reshape.rides(more)
      let _ = desktop_ui::DataList(more, label=fn() { "Deployment" }, items=fn() { [
        desktop_ui::DataItem::new("Commit", desktop_ui::DataValue::Copy("3f9c2ab")),
        desktop_ui::DataItem::new("Region", desktop_ui::DataValue::Words("eu-west")),
        desktop_ui::DataItem::new("Status", desktop_ui::DataValue::Tag("Healthy", desktop_ui::Ink::Positive)),
      ] })
    })
  })
}
```

The four parts: `reshape_for(parent, by, motion=Motion::Medium)` (the cause; its exit spring is used as the cause
turns back to where it began), `Reshape::card(card)`, `Reshape::change(fn)` (a `view::transition`) and
`Reshape::rides(v)` for what moves inside. Set the state anywhere but inside `change` and the card jumps: the test
below then fails.

`Accordion`, `Collapsible`, `TreeView`, `Sidebar`, `DataTable`'s column toggles, `ChatComposer` and `Dialog` already do
this. Reach for `reshape_for` only for a card of your own.

What changes for no press of its own (an answer come, a list one longer, a tag that takes a second line) goes by
`reshape_turns(card, by)`: whatever turned `by`, everything round the card, and what it holds, goes to its place. Say it
after what `by` turns is made, and cut a place that comes to hold more with `reshape_cuts(v)`, so the new words are
never over what is still on its way. Where `by` turns often and seldom changes the height (words written), say `closes`:
taller goes on `spec`, shorter on `closes`, and as tall as it was nothing goes. A row that wraps (chips) is said in
`lines`, and there alone (it goes itself with what `inside` names): what stays on its line goes along it, what comes to another line fades in there once the rest have made way
(its opacity is the reshape's: a chip that turns its own says it on what it holds). What such a row lets go of closes to
nothing right after the one before it, on the spring the rest go on, its ground narrowed and its words cut in it: make it
with `each(…, at_once=true, leave=reshape_leave_ms, pop_leave=true)`, never draw a second copy of what goes. What comes
says `reshape_pops(v, pop)` on its box and what that holds: it opens from right after the one before it the same way, and
`pop` grows as it comes and shrinks as it goes. So two side by side stay a gap apart, whatever is done to the row and
however soon. `ContentSwap(by=, children=)` is
both at once, for a place that holds this, then that: a skeleton and what it stood for, a chart lying down and standing
up.

The rows of a windowed list (`View::scrolls_window`) are that list's own to move: it alone knows where a row stood that
comes into sight only with the change. Say `flips=true` of the list, `reshape_list(area)` of where it is and `motion_owns(slot)`
of each row; a card in a row then says `reshape_turns` as anywhere, and what holds the list says it for what stands round
it, going as the rows do (`spec=list_moves`: `CommentsPanel`).

### 8.2 `SlideMark`: a chosen mark that slides

A tab's underline, a segmented knob, a navigation menu's panel: one node laid over the whole row once, drawn as a
shape off its box. Where each choice stands is told as the row is laid out, never measured on a frame of motion. It
is drawn at the choice it goes to, off it by what is left of its way there (`SlideMark::off`: points, `0` at rest), on
`slide_tempo`: sent elsewhere on its way, or let go by a hand (`take`, `hold`), it goes straight on from where it is
drawn, as fast as it goes, however many choices it passes. What one change turns (another chosen, choices come, gone or
said otherwise) is worked out once, as that change is over, to where its choice stands laid out by it (`SlideMark::goes`);
at rest it goes at once wherever its own choice does. Words are lit by as much as it covers of them. Use `Tabs`,
`Segmented`, `TabNav`; do not move a highlight by animating a margin.

### 8.3 Steps that cross, never a gap

A floating card going from one step to the next (`MorphTray`, `QuestionCard`): the next is laid out at once and fades
in from the first frame on a ground of the card's own colour (`step_in_ms` 160), the one it leaves fades out at the
same time, quicker (`step_out_ms` 100). At every frame what the two show together is more than half seen. Waiting for
the old step to be gone before the new comes is a gate failure (`STEP_FADE_GAP`). Where the card stands in a page
(`QuestionCard`, `OptionFormCard`, `InspectorCard`), what stands over it and under it goes with its top and its foot,
from the same moment on the same spring as its height.

### 8.4 Everything else the library already carries

A field's error fades in over its description's kept line (nothing round the field moves). A clear button's room is
kept whether it shows or not. A sorted column's arrow turns half a turn. A streamed word fades in where it is laid
out. In each case the room is reserved first, and only an opacity, a turn or a place is animated.

## 9 Press and hover

- A press is shown at once, lays nothing out and reads `press_shown()`: that is Layer A. That it is shown as a colour
  and not a scale is the library's own at this revision, in every look and every feel: the ground turns a little
  darker on `m_press_in` the moment the pointer comes down (never as it lifts) and back on `m_press`; nothing is
  shrunk, swelled or lifted. One rule for every ground (`Theme::pressed(base)`): the theme's `press` laid over it, or
  where that wash would not show (ink, a near-white call to action in dark) the ground turned `press_ink_to_canvas`
  18% towards the canvas. A brand's colour, a state's solid and a `ButtonStyle` of any tone press by the same rule.
- Hover is a quieter press: `hover_share` 0.6 of the press's wash, on `m_hover_in` / `m_hover_out` (`Micro`). On rows
  a pointer sweeps (a menu, a table, a list) it is drawn on the very frame, with no way.
- What a press shows reads `View::press_shown()`, never `pressed()` (`VISUAL_PRESSED`): `press_shown` is the press as
  it should be seen, at once, but a moment late inside what scrolls, so a scroll flashes nothing. Gating it by
  `window_held()` swallows a quick tap's pulse (`HELD_GATES_PRESS_SHOWN`).
- A look only a hover reaches is a fault: show it under a finger and to the keyboard too
  (`hovered() || press_shown() || focus_shown()`: `HOVER_WITHOUT_PRESS`).
- What a hover brings in over a thing (a row's actions, a message's, a video's bar) the keys bring in too, at once and to
  be pressed at once, while their focus is on it or in it and seen: `focus_seen_in(v)` in the library, never `focused()`
  or `focus_within()` beside the pointer (`HOVER_FOCUS_UNSEEN`). Those are true too of a focus nobody sees, as a menu
  the pointer opened gives it back, and what the pointer brought in would never go. Gone, it takes no press and no
  key, though the focus is still in it. What one of its controls opened holds it there too, or the keys have nothing to
  come back to: `near.opener_active_in()` (a menu, a `Popover`).
- A control a hover fades in must not take presses while it is unseen: gate `.presses(` or `.show(` by the same state
  (`HOVER_CLICK_THROUGH`).
- What a menu's button, a bar's title or a picker opens comes as the mouse's button goes down (`PressableStroke`): let go
  within `press_stroke_ms` 200 or on what opened it, it stays; on a row, that is chosen; on the page, it closes and the
  page is not pressed. A finger, which may be going to scroll, opens it as it is let go.
- A press that turns into a scroll (past the touch slop) is called off. A pointer slid off the target lets the wash
  go back and does nothing as it lifts there.

All of it comes with `desktop_ui::Pressable` (or `pressable(v, …)`); never rebuild it.

## 10 Landing and rest

A spring is stopped when what it draws can no longer be told from its end, so it never asks for frames no one sees:

- a place or a size lands within `land_px` 0.5 of a device pixel;
- a colour or an opacity lands within `land_level` 1/255 of a channel;
- measured against the slowest frame a host draws a spring's tail at (`land_frame_ms`, 60 Hz).

`go_way` works the threshold out for each way from how far it moves (`reach`, points a unit) and how much it turns a
colour (`tint`: `turn_tint`, `fade_tint` of the theme's colours). Say them truthfully: a way with `reach` and `tint`
left at their defaults lands as late as the widest change there is. What may never pass its end, whatever the
feel (it stands on an edge there: a drawer's answers at the window's foot), says `gives=false`.

A host may draw only the frames it is asked for. `moved_by_way(v, way, f)` subscribes to the way so a way said anew
from rest moves `v` there too; every moving `NodeWay` goes through it. Something as big as the window (a sheet, a
drawer, a pushed page) uses `moved_by_way_on_pixels`, which sets it on whole device pixels so its words are moved, not
set again at each phase between pixels.

## 11 Reduced motion

`ui::reduced_motion()` (the system's Reduce Motion). Nothing is removed: a state still changes, it stops travelling.
It is the person's setting and holds over any feel. (`MotionFeel::Instant` is a look's choice and goes further:
every way there at once with no fade, where reduced motion keeps the fades below.)

| What | With motion reduced |
|---|---|
| Any way said through `go_way` / `way_on` | there at once, or a fade where `reduced_fade_ms` is given |
| A fade that stays | `m_fade_reduced`: 120 ms on `emil_ease_out` |
| A popover, a tooltip, a hover card, a menu (`FloatWays`) | only fades, in place: no scale, no rise |
| A dropdown card | only fades (`dropdown_reduced_fade_ms` 120) |
| A dialog | only fades, in place (`fade_out_ms` 95) |
| A sheet | fades in place, no slide |
| A drawer | fades in and out where it rests; a drag lets go at once to where it lands |
| A reshaped card, an accordion, a tree, a sidebar | at its new shape at once |
| A tab's mark, a segmented knob | there at once |
| A toast stack | each toast there at once |
| A message coming in | fades |
| A streamed answer, a thinking mark | there at once |
| A press or hover wash | there at once |
| A skeleton | held still, asking for no frame |
| A spinner, a working button | fades in place, ten steps a second |
| A glass menu | not scaled |
| A progress bar or ring whose value is not known yet | fades in place, ten steps a second |

A new motion says its own reduced form the same way: read `signals::untracked(ui::reduced_motion)` once where the way
is said, or pass `reduced_fade_ms`.

## 12 Writing a motion

For app code, in this order:

1. Use the component that already moves (`Tabs`, `Accordion`, `Popover`, `Sonner`, …).
2. A card of your own that changes size: `reshape_for` (§8.1).
3. A floating card of your own beside a control: `FloatWays` + `float_beside` (`m_float.pion`).
4. A two-state look of your own: one way that follows a boolean, drawn by the compositor (compiled, and held to
   `assert_240hz_budget` in and out):

```pion
#render_thread
pub fn SavedHint(parent : view::View, on~ : () -> Bool) -> view::View {
  parent.box(fn(hint : view::View) -> Unit {
    // (one way from 0 to 1 that follows `on`: in on the tempo's spring, out on its quicker one, from where it is drawn)
    let shown = desktop_tokens::way_on(
      hint,
      on,
      spec=desktop_tokens::Motion::Small.enter(),
      back=desktop_tokens::Motion::Small.exit(),
      // (how far a unit of it turns a colour here, so it lands as soon as no channel can tell)
      tint_by=fn() { desktop_tokens::fade_tint(desktop_ui::surface_fill_here(hint), desktop_tokens::theme(hint).ink2) },
      reduced_fade_ms=120.0,
    )
    let _ = hint.owns(fn() { shown.stop() })
    // (an opacity alone: nothing is laid out as it comes and goes, and unseen it is not read out)
    let _ = hint.group_alpha(view::Live::By(fn() { shown.shown(hint) })).hides(view::Live::By(fn() { !on() }))
    let _ = desktop_ui::Footnote(hint, text=fn() { "All changes saved" })
  })
}
```

Rules for every motion:

- A tempo from `Motion`, or a named `m_*` token. A new spring goes into `desktop_tokens` first.
- Compositor properties only: a place (`moved_by_way`), a `scale`, an opacity (`group_alpha`), a `turn`, a colour, a
  ground's drawn shape.
- From where it is drawn (`go_way`), an exit quicker than its entry (`back=`), a reduced form.
- No way for what a key called up or a pointer sweeps.
- Say `reach` (points a unit of the way moves its farthest edge) and `tint` truthfully: they set where it lands (§10)
  and whether a `Lively` feel gives it a give (only a way with `reach > 0` moves or sizes something).
- Inside the library: every moving `NodeWay` through `moved_by_way`, every way set going through `go_way` /
  `go_way_from` / `put_way_at` (`WAY_BYPASS`); molecules drive, atoms paint.

## 13 Testing a motion

`desktop_audit` (a dev-dependency) reads a screen through `ui::Tester` as a host that draws only the frames asked for:

```pion
test "deployment card: opens and folds on the compositor, turned back mid-way, and rests" {
  let open = signals::signal(false)
  let t = ui::Tester::tree(fn(root : view::View) {
    let _ = root.box(fn(p : view::View) -> Unit {
      desktop_tokens::provide_suite(p, fn() { desktop_tokens::SuitePreset::default() })
      let _ = p.fill().padding(view::Live::Is((desktop_tokens::sp_24, desktop_tokens::sp_24, desktop_tokens::sp_24, desktop_tokens::sp_24))).gap(view::Live::Is(desktop_tokens::sp_12))
      let _ = DeploymentCard(p, open~)
      // (what stands under the card rides down with it: it never jumps)
      let _ = desktop_ui::Body(p, text=fn() { "Next section" })
    })
  }, w=720.0, h=480.0, dark=false, platform=0)
  let _ = t.frames(30, ms=16.0)
  let _ = desktop_audit::assert_240hz_budget(t, during=fn() { t.tap_by_name("Show details") }, label="open")
  desktop_audit::assert_idle_quiet(t, label="open, at rest")
  // (pressed again a few frames into its way back: it turns from where it is drawn, still laying nothing out)
  t.tap_by_name("Hide details")
  let _ = t.frames(3, ms=4.0)
  let _ = desktop_audit::assert_240hz_budget(t, during=fn() { t.tap_by_name("Show details") }, label="turned back")
  desktop_audit::assert_idle_quiet(t, label="turned back, at rest")
  // (motion reduced: there at once)
  t.set_reduce_motion(true)
  t.tap_by_name("Hide details")
  let _ = t.frames(4, ms=16.0)
  desktop_audit::assert_idle_quiet(t, label="reduced")
  t.dispose()
}
```

| Assertion | Holds |
|---|---|
| `assert_240hz_budget(t, during~, frames=120, exempt=1, opens=2, max_nodes?, max_insts?)` | at 4.167 ms a frame, every motion frame after the change's own first lays out nothing; at least one motion frame was drawn; optional node and instance caps |
| `assert_motion_composited(t, during~, frames=60, exempt=1)` | the same at the Tester's own frame period |
| `assert_idle_quiet(t, ms=2000.0, most=0)` | at rest no frame is drawn over 2 s, but the system's text caret blinking where the keys are in a text field (`caret_blink_frames`) |
| `assert_host_driven_motion(t, act~, probe~)` | it moved, not jumped: at least 5 frames, 3 distinct values, 1pt of travel |
| `assert_lands_near(t, act~, probe~)` | how a spring lands, in least steps |

A change that should be at once (a highlight, a menu a key opens) is tested the other way round: at most one frame drawn,
nothing laid out, then rest.

A motion is tested in the feel it ships in and holds in the others. Give the Tester's window a preset with
`with_feel(desktop_tokens::MotionFeel::Lively)` and `assert_240hz_budget` passes as it did; the way is slower and
settles after its give, so step the Tester on (`t.frames(60, ms=16.0)`) before `assert_idle_quiet`. With `Instant`
the change is whole on its first frames, so test it as a change at once (the card above was run in all three). Switching the feel itself
lays nothing out and draws nothing (`desktop_ui/src/suite_switch_test.pion`, `desktop_tokens/src/motion_feel_test.pion`).
