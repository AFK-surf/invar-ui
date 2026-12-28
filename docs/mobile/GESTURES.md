# Gestures

How every component takes a finger, after Apple's Human Interface Guidelines › Gestures. One contract per gesture:
the components below keep it, their tests hold them to it, and a new component takes a gesture through the primitive
named here, never one of its own. Sizes in points (iOS pt = Android dp). [CATALOG.md](CATALOG.md) lists the
components by category.

## A new component

Takes every gesture through the primitive named below and ships, with its first version and in the same commit, the
tests that hold it to the contract here and to the motion rules in [AGENTS.md](../../packages/mobile_ui/AGENTS.md) (continuity on the
compositor, interruption from where it is drawn, Reduce Motion). Never a gesture of its own, never tests added later.

## Everything a finger touches

- **Target.** Never under a finger's reach: `44pt` on iOS, `48dp` on Android (`hit_of`, `mobile_tokens::press_hit`),
  reaching past what is drawn where the control is smaller, never taking more room for it.
- **Feedback on the down, the act on the up.** A press shows the moment the finger comes down; what it does runs as
  the finger lifts on it, not as it comes down. Slid off before it lifts, nothing is done and the feedback goes back.
- **Slop.** A finger that moves past `ui::touch_slop()` (`press_slop`: 6pt, Android 8dp) before anything claims it is
  what scrolls round it's: the press is called off, the scroll goes on from the finger.
- **Disabled.** Drawn at `press_off_alpha` (0.4), it takes no press, no focus, no key, and a screen reader hears it
  disabled; a drag it had already started still gets its end (`Up` / `Off`), so nothing is left holding.
- **Reduce Motion.** Every gesture still works; what it moves arrives at once or fades, never travels.

## Tap

`Pressable` (`pressable`, `pressable_sink_of`, `pressable_wash`) for everything pressed. It sinks on the press
spring (`m_press_in`, back on `m_press`) to one of three tiers, `press_scale` 0.98, rows `press_scale_row` 0.99,
menus `press_scale_menu` 0.995, never more than `press_max_inset` 3.5pt a side; its ground washed with the theme's
`press`. Nested pressables never both sink. With Reduce Motion it washes without scaling. A control that is a button
has a name (`.says`, `headless::button`).

What does something by where it is pressed (a value under the finger, a part of a chart) asks `pressable_point` in its
`on_press`. Enter, Space and a screen reader's Activate press with no place, and it does nothing then: the arrows and a
reader's steps are its own. `window_down_point` there is wherever a finger last went down, on it or not.

One of a few that stand together (a segment, a scope, a range, a chosen month) shows no press of its own: what a press
does there is choose, and the chosen capsule setting out as the finger lifts is the answer. Everything else pressed
answers the finger while it is held: a photograph and a star row sink, a legend's row washes.

A press that takes something away is a `Pressable` named for it ("Remove <name>"): an `AttachmentCard` shrinks and
fades where it stands on `m_move` and is told gone only as it ends (pressed again on its way, nothing more), an
`AgentComposer` reference goes at once, as does the last one by Backspace with nothing typed before it.

## Haptics

Every press is felt, as strongly as what it does weighs: six strengths, lightest first, each the system's own feedback
on both platforms (`mobile_tokens::haptic_*`, `Haptic` on a `Pressable`), never a pattern of our own. A disabled
control plays nothing; a press called off (slid off, taken by a scroll) plays nothing; a press plays once, as it is
done (on the up), a hold as what it opens opens, a drag as it passes a step. A component says its strength by its
role; a caller changes it only where the role is not the one the component guesses (`Button(haptic=)`,
`IconButton(haptic=)`).

| Strength | `Haptic` / token | iOS | Android | Played by |
|---|---|---|---|---|
| Select: a choice made, a step passed | `Select` / `haptic_select` | `UISelectionFeedbackGenerator` `selectionChanged` | `TEXT_HANDLE_MOVE` | `TabBar`, `Segmented`, `Toggle`, `Chip` / `FilterBar`, chosen `ListRow` (radio, check), `Wheel`, `ChoiceTiles`, `MonthBars`, `ShareChart` / `TrendLine` scrub, `DateSheet` days, `ColorPicker`, `ReorderList` a slot crossed, `Slider` each step and either end, `RangeSlider` a stop, `PullToRefresh` past its pull, `Stepper`, `IndexBar` |
| Tap: an everyday press | `Tap` / `haptic_tap` | `UIImpactFeedbackGenerator(.light)` | `KEYBOARD_TAP` | `Button` `Secondary` / `Tinted` / `Text`, `IconButton` (every kind but `Accent`: back, close, tools, `RemoveBadge`), `NumberPad` keys and delete, `DisclosureGroup`, `SelectField`, `PasswordField`'s eye, `Composer` / `AgentComposer` tools, `Banner` action and ×, `ShareSheet` targets, `AttachmentCard` removed, `FilterBar` clear all, a closing `FAB` dial |
| Rigid: a commit locked in | `Rigid` / `haptic_menu` | `UIImpactFeedbackGenerator(.rigid)` | `CONTEXT_CLICK` | `Button` `Primary` / `Ink`, `IconButton` `Accent` (send, a sheet's ✓), `AgentComposer` send / stop, `FAB`, a menu opened by a hold (`ContextMenuTrigger`, `EditMenuHost`), `SwipeRow` dragged out to its whole tray |
| Impact: a heavy act | `Impact` / `haptic_impact` | `UIImpactFeedbackGenerator(.medium)` | `LONG_PRESS` | `Button` `Destructive` / `DestructiveFilled` (an `Alert`'s or `ConfirmationDialog`'s destructive answer), a `SwipeRow` destructive action, a row, tile or block lifted to be carried (`ReorderList`, `MediaPickerField`, `MarkdownEditor`), `MarkdownEditor` blocks deleted, `Composer` voice |
| Confirm: something done | `Confirm` / `haptic_confirm` | `UINotificationFeedbackGenerator` `.success` | `CONFIRM` | `Toast` success, a copy made (`MarkdownView` code block, `SummarySection` once the clipboard says so), a `SwipeRow` action other than destructive |
| Reject: something refused | `Reject` / `haptic_reject` | `UINotificationFeedbackGenerator` `.error` | `REJECT` | `AmountDisplay` / `AmountField` / `AmountPair` a key refused, `OTPField` a code refused, `FieldGroup` an error again, `TokenField`, `Toast` failure |
| None | `None` | nothing | nothing | a plain `Pressable` (the default), a navigation row with nothing chosen, menu rows, what is disabled, words and containers |

## Double tap

Only where a control says it zooms or toggles by a double tap (a photograph's viewer, `ImageViewer`: `1×` ↔ `2.5×` about
the point tapped, turned on its way from where it is drawn). Never on a
control that is also tapped: no control waits to see whether a second tap comes.

## Touch and hold

`pressable_hold` (atom), for everything that opens something by a hold: held still for `ui::long_press_ms` (400ms),
or asked for its menu (the secondary button, the menu key). It sinks from the finger's down, so the hold shows before
it opens, and is back as what it opens opens or the finger lifts; the opening plays the menu's tick
(`mobile_tokens::haptic_menu`, `long_press=true` on the host), a row lifted to be carried the heavier one
(`mobile_tokens::haptic_impact`). Past the slop before then, the finger is what scrolls round it's.

Inside `ContextMenuTrigger`, a `MarkdownView` link takes the tap. Holding it clears the pressed mark and opens the
enclosing menu only if it is still enabled. Lifting after a hold leaves the link alone. Moving past the slop first cancels both.

| Opens | Component |
|---|---|
| A context menu out of what is held | `ContextMenuTrigger`, `MessageBubble(on_long_press)` |
| An edit menu over what is held | `EditMenuHost::show(long_press=true)` |
| Lifting a row to reorder it | `ReorderList`, `MediaPickerField(on_move)`, `MarkdownEditor` (a block: the hold chooses and lifts it; the drag then follows) |
| Reading a chart's values under the finger | `TrendLine(on_scrub)` |
| Deleting on by itself, ever faster, a tick each (its lift deletes no more) | `NumberPad` (delete) |

## Drag

- **Claimed by its axis.** A drag is a control's only once it has gone past the slop more along the control's axis
  than across it (`View::claims`); across, it is what scrolls round it's (a row's swipe hands a vertical drag to the
  page, a page's back swipe hands a vertical one to its list).
- **One to one.** What is dragged follows the finger, the grab kept (where the finger took it stays under the
  finger), moved on the compositor (`moved_by_way`, `moved_by_way_on_pixels`): no frame of a drag lays anything out.
- **Past a bound, a rubber band.** `rubber_band` 0.55 (UIScrollView's), a swipe row's tray `swipe_rubber` 0.35.
- **Let go, the speed goes on.** The finger's speed is handed to the spring that settles it (`go_way(velocity=…)`),
  so nothing stops dead and jumps.
- **Caught.** A finger put on something moving on its own catches it where it is drawn and holds it. Lifted with no
  drag, however long it was held and wherever along the way, it goes on to where it was going, as fast as it was caught;
  dragged, it is the finger's from there (`caught_on_its_way`, the one place that says so). Held, and sent elsewhere by
  what was pressed, it sets out there from its stand; tapped too short for a frame of a 60 Hz screen to show it held
  (`press_seen_ms`), it never stood, and goes there as fast as it went.
- **Gone or disabled mid-drag.** Called off at once, nothing committed; unmounted, its subscriptions and deadlines go
  with it (`View::owns`).

| Drags | Component |
|---|---|
| A voice message's played share, one to one across its waveform (called off back where it began) | `VoiceBubble` |
| A value along a line, stepped or not, from wherever the finger takes it | `Slider`, `ColorPicker`'s tracks, `RatingIndicator`, `MoodPad` |
| Either thumb of a range, never past the other by its least gap | `RangeSlider` |
| Down an index, section by section, a tick each (the first chosen on the down) | `IndexBar` |
| Across a pager of tabs' pages, one to one, a rubber band past the ends | `SwipeTabs` |

A press on the first row of a menu's choices opened in place, or on what shows of a card behind, takes back the cards in front (`MenuItem(children=)`); a press on a question card's answer answers it and goes on (`QuestionCard`, never modal: the conversation over it takes presses). Back and `Escape` take back a menu's front card, dock an open `DockWindow`, step a `MorphTray` back and close a `QuestionCard`.

A promotion (`PromoStage`, `GuideStep`, `Walkthrough`, `FeaturePromo`) adds no gesture of its own: it is read and
scrolled; what its stage's card holds keeps its own (a switch, a row), and its one commit is a `Button` on its foot.

## Flick

A drag let go fast enough goes where its speed takes it: a scroll's deceleration `decel_normal` (0.998), a sheet's and
a pager's `decel_fast` (0.99). Past a speed, a flick commits whatever the distance: a swipe row at
`swipe_velocity_threshold` (0.45pt/ms), a sheet one detent on (`ui::flung_away`), a page back at
`nav::nav_commit_velocity_pt_s`. Below it, where it would land decides (a swipe row opens past `swipe_open_threshold`
40% of its tray, a page goes back past half the screen, a sheet closes landing 40% of its lowest detent under it).

## Swipe

| Swipe | Component |
|---|---|
| From the left edge, back one page (iOS; Android's system Back gesture is the system's) | `NavStack` (28pt edge zone, over a `SwipeRow` in it) |
| Across a row, its actions revealed (never a full swipe that deletes by itself: an action runs only when pressed) | `SwipeRow` (one row open at a time; scrolling closes it) |
| Down a sheet, to its next detent or closed | `Sheet` |
| Across a pager, to the next card | `SnapCarousel`, `DateSheet` (months), `SwipeTabs` (pages) |
| Across a deck's top card, thrown aside (past 32% of its width or flicked; else home with its speed; up or down stays the page's) | `SwipeDeck` |
| From the left edge, back from a detail to its list (folded) | `SplitView` (its `NavStack`) |
| Down a photograph at `1×`, closed (past 18% of the screen or flicked; else back with its speed) | `ImageViewer` |
| A docking window by its head (docked or open) or its body from its top (the empty room under a short one too), one to one, rubber-banded past the window and the docked head; let go, docked or opened (where it would land or where flicked) | `DockWindow` |
| Down a list past its top, a refresh (let go past `refresh_pull`; held open while it runs) | `PullToRefresh` |
| Across a table or a code block wider than its room, which goes across alone (down stays the page's; at its start, back from the screen's edge is the stack's) | `MarkdownView` |

## The keyboard and a screen reader

Everything a finger does, a keyboard and a screen reader do too, from the shared pieces, never by a component of its own:

- **Tab** stops at each control once, at a group of choices once (`choice_group`: the arrows go on and choose), at a
  menu once (`menu_keys`), at a page of tabs once (`TabPage`). A row that scrolls across brings what Tab lands on into
  sight. What is not in sight for a finger either (a swipe row's actions while it is closed) takes no focus. In a `MarkdownEditor`
  Tab steps a block in while it can, else goes on; Shift+Command+U ticks a task from its words.
- **A screen reader goes along a list of stops**, each read whole: its name, its value, its description. On an iPhone it
  never goes into one (a button, a picture, a slider, a toast), so a control stands beside it, laid over it. What is
  pressed whole and holds one says `Pressable(holds=true)`: it is then told, and has the keys, beside what it holds, as a
  row does with what its caller draws in it. `mobile_audit::told_faults` names a control nobody comes to, and so does
  `page_faults` on an app's own page.
- **A value along a range** (`adjustable`: a slider, a rating, a wheel, an index, a carousel, a pad's two ways): the
  arrows a step, Page Up and Page Down a larger one, Home and End the ends; a screen reader's swipe up or down a step, on a
  slider steps enough to make a twentieth of its range.
  In a row of places (a wheel, an index, a carousel: `adjustable_places`) down and right go to the one drawn after, up
  and left to the one before; standing on none, any key but End goes to the first. A carousel's way along is a stop
  before its cards, and the card the keys come into is chosen. A picture that can be carried to another place
  (`MediaPickerField(on_move)`), a row by its grip (`ReorderList`) goes there the same way, saying the place it is at.
- **From row to row** up and down go, over what is off and across the groups of what scrolls them (`a_rows.pion`: every
  pressed row, nothing said by the list); a row deleted with the keys on it hands them to the next. A field, a slider, a
  group of radios or a grip in a row keeps its own arrows.
- **Where the keys are is seen.** Once a key has brought the focus to a control a ring goes round what is seen of it, not
  the finger's reach: `focus_w` (2) wide, `focus_gap` (2) out, in the accent as far from the canvas as a mark must be
  (`focus_ink`), concentric with its corners (`a_focus_ring.pion`). Where one round it would be cut (a row that scrolls,
  a card's edge, the window's) it is within the control's edge, a band of the canvas inside it; a slider's by its
  track's ends, one kind at every value (`focus_ring_on`'s `along`). A control hard against something that
  clips in an overlay's card, the first to have the focus there, says so itself (`focus_ring_on(b, by=b, inside=true)`):
  it is ringed while the card is still on its way, before what clips it can be seen. It is paint: nothing is laid out, and it is there
  or gone at once. A finger never brings it, and one put down takes it away. A field of words has its caret instead.
  `mobile_audit::focus_walk_faults` walks a screen by Tab and the arrows and says where it fails.
- **What opens over a screen** says where the focus goes each time it opens (`OverlayFocus`, which `base_overlay_modal` asks
  for), and gives it back to what opened it as it sets out to go; the page under it never scrolls for that. `First`: the first in its card that takes it (a sheet, a
  dialog, a popover, a tray's step, a photograph, a dock window), or the card itself where that is a field, so a finger's
  opening brings up no keyboard. `This`: the one it names, a menu's card, the field an alert or an option form asks for.
  `Keeps`: where it is (a list beside the field that narrows it).
- **A menu** has it with no row lit yet: up and down (left and right in a capsule) go round its rows, Home and End to the
  first and last, a letter to the next row beginning with it, Return and Space press; right opens a row's own menu, left
  goes back.
- **A swipe row**: one that holds nothing the keys stop on is a stop itself (else what it holds is); the arrow the row moves along opens a side, its first action focused; `Escape`, the arrow back or an
  action closes it, the focus back on the row. A screen reader has a button a side, named by its actions.
- **What a finger holds or pulls** (`ContextMenuTrigger`, a message, a link's page, `PullToRefresh`): a screen reader has a
  button for it ("Show actions", "Refresh"). Where the keys stop on nothing in what is held it is a stop itself, Return and Space
  opening its menu; else the menu key does.

A component hears its keys only while the focus is in it (`on_focused_key`): with the focus on what stands beside it, an
arrow is not its. A photograph over the whole window (`ImageViewer`) hears them wherever the focus is on it.

## Pinch

Only where a control says it zooms (a photograph's viewer, `ImageViewer`, `1×` … `4×`): about the middle of the two fingers, held within its least
and most zoom by a rubber band, springing back into them as the fingers lift. A trackpad's pinch does the same;
`+`, `-` and a screen reader's step draw it nearer and further about its middle (`viewer_zoom_by`), `0` whole again, and the
arrows move it once it is larger than the screen.

## The system's Back

Android's Back key or gesture, and `Escape` on a keyboard, close the topmost thing first, one at a time, and the
moment one starts closing, Back is what is under it's:

`Alert` (answers Cancel; one with no Cancel stays) → `ConfirmationDialog` → `EditMenu`, `ContextMenu`, `Popover` →
`Sheet` (a `ShareSheet` too) → a floating button's speed dial (`FAB`) → a split view's detail, folded (`SplitView`) → a
pushed page (`NavStack`, what is open in it before it; Command-[ and Alt with the left arrow too, `Escape` not while a field has the
keys) → the first tab (Android's Back alone).

What holds something unsaved says `closes` (`NavPage`, `Sheet`): it is asked once, on every way a person has out of it (these, a swipe, a pull, the
scrim, its ×, its Back button, the tab pressed again, a screen reader's Dismiss), what stands in it first; `false` keeps it, a
page or a sheet under a finger springing home. `NavController::pop` and `SheetHost::close` ask nothing.

An overlay takes Back, presses and the screen reader only while it is up and not on its way out
(`base_overlay_modal`).
