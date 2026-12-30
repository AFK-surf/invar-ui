> **Writing an app with this package? This page is not for you.** In the app's own folder run `new` of the `ui.py` that lies in the package beside this one:
> `python3 …/packages/invar_guide/ui.py new`. It puts a `ui.py` into the app and leaves its pages alone; `python3 ui.py guide` is then the guide that fits the
> version the app is pinned to. What follows is for those who change the library itself.

# Working in invar-ui (Mobile)

Rules for anyone (person or agent) changing this repository. Keep them true in what you change.

## Before a commit

- `bash scripts/gates.sh` passes: format, check (native + `wasm32`, the tool packages too), one Invar revision in every
  manifest and lock, every test, glass in one place, hygiene, layers (README, "Gates").
- Where a colour of the look or how one is worked out changes (`palette`, `color`, `look`, `preset` or `control.pion` of
  `mobile_tokens`), `pionc test packages/mobile_tokens --filter "theme contrast"` says in seconds whether every look
  still reads: each choice with each of the others, as the gates and CI hold them.
- A visible change comes with its 3x pictures from `packages/mobile_shots`, before and after, same size and data.
- One component per file in `packages/mobile_ui/src/`, its tests beside it in `<file>_test.pion`, its pictures in `packages/mobile_shots/src/shots_<name>.pion`.

## Two layers: what never moves, and the look a product chooses

The rules below are of two kinds; tell them apart before changing anything.

- **Layer A, engineering and the native floor (hard, every look).** Targets of `44pt` / `48dp`; one vertical scroll; no
  box in a box (a crisp look's line goes round a card or a field on the page, never round one inside another); HIG text styles; words that read (`theme_contrast_test`); liquid glass drawn in one
  atom; corners concentric, `r_sheet` / `r_display` and capsules as they are (a look's rounded keys are its buttons' own
  shape, `key_corner`, never a roundness squaring a capsule; every key of a page is of one family: what is pressed as a
  button, an `IconButton`, a chip, a chosen segment, a stepper, a slid knob, a composer's send, takes
  `SurfaceRadius::Key` and in a tactile look its lip, `pressable_key_lip` / `key_stands`; a switch, a slider's knob, an
  avatar and the floating tab bar with the round button beside it stay round); a finger followed `1:1` and its speed
  handed to the spring; every way interruptible, nothing laid out on a frame of motion or of a look switched
  (`tree_laid == 0`), zero frames at rest; the four layers; tokens before values. No preset moves any of it, and there is no
  free `EdgeStyle` (`MobileEdge::Subtle` and `Crisp` are two fixed lines worked out of the well), no density shift, no `Instant` motion and no general `Card` on mobile.
- **Layer B, the look (a default, then a product's).** The library's own look (white paper, the blue accent, pure
  greys, soft solid shadows, Inter Variable, the native springs) is `MobilePreset::default()`, and `Theme::from_preset` of it is
  `Theme::light()` / `dark()` value for value (`preset_test`). A product turns it only through a `MobilePreset`
  (`provide_preset`) or, for a subtree, `provide_look(v, fn(p) { ... })`: its accent or brand seed, neutral chroma, its
  commit's colour, roundness, finish, motion feel, faces, material, and (`look.pion`) how its accent's solid grounds
  are drawn (`AccentFill::Vivid`: the brand's own colour, its words the brand's or worked out, `vivid_on`), its canvas tone (`OledBlack`,
  `Tinted`), its tab bar (`TabBarStyle::Docked`, `tab_labels`, a framed chosen tab `DockedTabSelection::FramedBox`), its
  button shape (`MobileButtonShape::Rounded`), a line round cards and fields (`MobileEdge::Subtle` a hairline,
  `Crisp`, never round one inside another), a sharp look's corners (`Roundness::Sharp`), a tactile key's lip
  (`MobileFinish::Tactile3D`: a lined key's lip its line's colour), the brand's own words on its keys (`brand_on`, kept
  as said above `brand_declared_least`), its words' ink apart from its fill (`brand_ink`), its tones (`BrandTones`), a
  switch's tint (`SwitchTint`), whether rows are ruled (`row_dividers`) and how heavy its figures and titles stand
  (`DisplayWeight`, `w_black` for those alone).
  Two things a look's choices do not reach are a product's to say for a subtree, each a recipe read by the atoms alone
  and never an argument of a component: how its tactile keys are cast (`provide_key_face`: the shades inside and round
  a key in its lip's place, the key that closes told from the others by `KeyRole` and alone given a tone; one answer
  for all of a key, asked of its own ground and the press as it stands) and the well its fields are sunk in
  (`provide_field_well`: fill, line and the shade inside; its line only where Layer A lets a field have one). A third
  is the plate its panels are cast in (`provide_panel_face`: a sheet's, a tray's, a dialog's and a floating card's
  ground from head to foot, its line and the shades inside, the plate at the screen's foot told from the floating one
  by `PanelKind`; asked of a panel's own plate alone, the surfaces of kind `Sheet` and `Dialog`: a tray, a dialog, an
  alert and a floating card all stand on a `Dialog` plate, so `PanelKind::Floating` is that kind's, and what floats as
  a control, `SurfaceKind::Floating`'s round button, capsule, tab bar or toast, is no panel and is never asked, nor a
  menu, a well or a pill; a morphing tray (`MorphTray`) casts its plate in an opaque solid fill (`fill.1` when flat, or
  the midpoint of `fill.0` and `fill.1` composited over `ask.ground`, matching its step crossfade backing) and draws the
  face's rim and inset bevels on a lazily-mounted non-interactive overlay sibling over its steps so crossfade backings
  never cover them, while sheets, dialogs and alerts keep vertical gradients; when no panel face activates, a caller's
  own `gradient`/`inset_shadows` on the same node are
  left untouched, and once a panel face activates, `surface` owns those two slots alongside `ground`/`edge` and restores
  only a pre-existing static snapshot if the face later returns `None` — a caller needing a live `Live::By` gradient or
  inset shadow to survive a dynamic panel face places it on an inner node). All are followed with where a key, a field or a panel hangs. With none said nothing is drawn otherwise.
  Each is a product's opt-in: the rules below that name a capsule button, a borderless field, a floating tab bar or the
  four weights say the library's own look, and a look that turns them keeps every Layer A rule. What a component draws comes of the theme by role
  (`ButtonStyle`, `SurfaceTone`, `Theme::corner`, `motion_feel_ctx`), never a colour, a radius or a spring of its own:
  no component takes a raw colour or number for its look, no theme is written as a struct literal, no state colour
  (pressed, hovered) is said apart from `Theme::pressed` / `hovered`.

Where a rule below names a colour, a shadow or a corner, it is Layer B's default: say it as the theme's role
(`theme(v).accent`, `theme(v).corner(r_l)`), never as the default's value.

## Design rules (hard)

- Colours come off the palette (`mobile_tokens/src/palette.pion`: seventeen hues, twelve OKLCH steps each for light and
  dark, one job a step; the same file as the desktop's) or a `grey`, never a hex literal (`scripts/check_color.py`); words
  are held by APCA (`apca`, `ensure_lc`, the `lc_*` floors). Words anybody is to read are never in the third ink: it is a
  mark's, a placeholder's and what is off (`lc_mark`); the quietest they take is the second (`lc_text`).
- A solid ground that holds words is `tone_fill` / `tone_solid` (the accent's fill, a state's `S9`, the same in both looks)
  with `Lc 60` words worked out from it (`tone_on_color`, `Ink::Control` of a solid style, `solid_words`), never
  `Ink::OnAccent` on another colour; `Theme::danger` / `positive` / `warning` are a mark's and a switch's brighter colours.
  What is chosen by its ground alone is `Theme::chosen` with `on_chosen` (the accent's fill, or the accent where that is
  fainter than `chosen_least`, `Lc 20`); over a picture words are `Ink::OnMedia`.
- Values come from `mobile_tokens`. A new size, color, radius or spring goes into tokens first, never as a local literal.
- One ladder per measure, said by name (`scripts/check_arch.py`): spacing `sp_*` or a `Spacing` step (`spacing.pion`:
  `None` 0 … `X11l` 160; `Gap`, `Padded` lay them out), glyphs `g_*`, corners `r_*` / `concentric` or a `Radius` step
  (`radius.pion`: `None` 0 … `X4l` 24, `Full`; `SurfaceRadius::Step` / `StepIn`), words in `TextStyle` and named
  weights (`w_*`), round buttons by `IconButton(tier=Regular|Compact)` (44 / 22, 32 / 16), capsules 50 / 44 / 36 and
  the compact 32. What only a mark draws inside itself is named one by one in `MARK_TOKENS`. A flat fill (a well, a
  pill) never takes its holder's colour (`surface_fill_on` steps it up `fill_ladder`): one a component draws itself comes
  from `surface_fill_at`, and what it lays over a ground drawn beside it, not round it, is told of that ground by
  `surface_tells`.
- One look on both platforms. `MobilePlatform` only changes hit size (44pt / 48dp), back behaviour and haptics. It is
  read in one place, `detect_platform` (`mobile_tokens/src/platform.pion`; a component asks `platform_now`): the host's,
  and in a browser the one under it (`ui::keys_system`), so a page on an Android phone is Android. Never
  `ui::platform()` in a component (`PLATFORM_READ`).
- Core navigation, rows, groups, toggles, directional glyphs, separators and swipe rows follow the page's reading
  direction (`View::dir_is_rtl` via `base_runs_rtl` / `base_along_reading` / `padding_logical` / `margin_logical` /
  `over_logical`), keeping LTR pixel-identical. Directional glyphs mirror or swap via `mobile_tokens::glyph_mirrors` /
  `glyph_rtl_own`.
- Solid floating surfaces with solid shadows, by default. Liquid glass is a material a subtree switches its chrome to
  (`mobile_tokens::provide_material`, `SurfaceMaterial::LiquidGlass`, `Solid` unless said): only the chrome that floats
  over what scrolls under it says how it is glass (`surface`'s `liquid`: the tab bar, a page's round buttons and their
  capsules, a sheet's head, a menu, a popover, and the knob a finger lifts into a lens), drawn by the one atom
  `a_liquid_glass.pion` (the only file that touches `paint`'s glass or `View::glass`), every number of it in
  `mobile_tokens/src/liquid_glass.pion`. A product may opt its docked bars alone into frosted glass
  (`SurfaceMaterial::Frosted`: what scrolls under a docked tab bar blurred through its own ground, no lens, drawn by the
  same atom, `frosted_glass`; at rest, the one blur a product may say), the rest of its chrome solid. `Solid` draws no glass at all, and glass the system draws solid (less
  transparency, a device slowed by its heat) is drawn as `Solid`. No blur pass, no `lg` / `glass` packages. Two
  blurs, both only on their way, never at rest: a single figure's motion blur while it turns in or out
  (`AmountDisplay`), none from `amount_blur_done` of its way; and a glass menu's rows coming into focus and going out of
  it as a control turns into its menu and back (`MenuMorph`, `View::content_lens` bound by `liquid_content_lens` in
  `a_liquid_glass.pion`, `ContentLens::none()` at rest, none of it `Solid`).
  One exception at rest, by design and for one view only: the opened run of an agent (`RunScreen`, `BackdropBlur`) blurs
  copies of its own picture (a backdrop behind it, the card's foot blurring towards the foot), by `View::blur`, never by
  glass; where the system draws glass solid (`View::glass_solid`) there is none of it. `scripts/gates.sh` allows `.blur(` in
  those two files and `amount_display.pion` only.
- No web idioms (`docs/mobile/CATALOG.md`, "Never"): no select dropdowns, no in-place disclosure instead of a push, no bordered inputs (a `MobileEdge::Crisp` look's one line aside) or boxes in boxes, nothing only hover reaches (a `Tooltip` repeats what a control already says), no nested vertical scrolling, no checkbox instead of a confirmation, no hit target under 44pt / 48dp, no `·`-joined metadata, no full-width bars, rules or color strips (a `TabBarStyle::Docked` look's system tab bar aside).
- A button is as wide as its words beside others: a field beside it gives way, it never does. A row of several that may
  not fit a phone 320 wide wraps (`View::wraps`), or goes past its screen.
- Text: HIG text styles only, weights 400 / 500 / 600 / 700 (a `DisplayWeight::Black` look's display figure and two
  largest titles `900`), nothing under 12pt. The host grows words itself (Dynamic Type), so a node of words is told its
  size and line by `words_told` (a field too), never what is drawn, which would grow twice; what is laid out round words
  asks `style_size_of` / `style_line_of`, never a style's measure times `type_scale()` (`TYPE_BY_HAND`).
- Corners are concentric: inner radius = outer radius - inset.
- Corners are drawn in the look (`scripts/check_arch.py`: `RADIUS_STATIC`, `RADIUS_CAPSULE_AS_R`): a role corner
  (`r_xs` … `r_l`, or a token said as one) is set through a `SurfaceRadius` or `surface_corner_by` (`Theme::corner`,
  followed), never `.radius(view::Live::Is(<role corner>))`; round ends said by a height are `SurfaceRadius::Half(h)`,
  never `R(h / 2.0)`, so a crisper look never squares a capsule.
- Corners come from one ladder (`mobile_tokens/src/metrics.pion`): `r_sheet` 38 floating off the screen's edges (sheet,
  dialog, alert), `r_l` 24 cards and what pops over (wells, menu, popover, carousel cards), `r_m` 16 a control's box
  (fields, choice tiles, media and action tiles), `r_s` 12 compact (thumbnails), `r_xs` 6 small marks, a capsule for
  what is pressed or chosen (buttons, chips, segments, the tab bar, toasts). These are steps of the `Radius` ladder
  (`r_xs` `Sm`, `r_s` `Xl`, `r_m` `X2l`, `r_l` `X4l`, a capsule `Full`); a corner no role names takes a step of it. What
  stands inside one takes `concentric(outer, inset)` (`Radius::inner`). No radius written as a number in a component.
- One visual language: a dialog's or an alert's head is its title at the start (Title 3, 600) and a 32pt round quiet ×
  at its end; a sheet's head is balanced, its quiet × at the start, its title centred, an accent ✓ at the end; fields
  are a soft solid fill with no border at rest (in the library's own look); a chosen row shows an accent badge with a white tick, a chosen tile a
  2pt accent ring, a chosen period or segment a quiet capsule.
- Curves are drawn round, never in a fixed count of pieces (`scripts/check_arch.py`: `POLYLINE_ARC`, `COARSE_CURVE_TOL`,
  `PEN_FIXED_TOL`, `FIXED_STEP_CURVE`): a ring or an arc stroked is `paint::arc_line`, a round corner a node's `radius` or
  a `paint::rect`'s corners; an outline that must be points is cut for the pixels it is drawn at
  (`tol=paint::curve_tol(v.pixel_scale())`, or `curve_tol_once` / `curve_arc_into` / `curve_quad_into` of
  `a_curve.pion` for one built once), never a tolerance written as a number, never `paint::Pen`.
- One line of words in a capsule, a disc or a key is trimmed to its cap height and baseline (`words_trim(true)`), never
  to its ink (`words_optical_ink`: `NO_OPTICAL_INK`); paragraphs and lines that must share a line height are not.
- A capsule of a glyph and words balances optical center of gravity (`mobile_tokens::capsule_sides` with `glyph_clear`
  and `lead_glyph`/`trail_glyph`, targeting `capsule_glyph_ink(pad)` = `0.75 * pad` with a `pad / 3` floor);
  `mobile_audit` measures the ink of every capsule a screen draws and rejects geometric equality (`optical weight`).
  A component says that end once, with `glyph_end` (`a_glyph_end.pion`): its `side()` is the room laid
  out, measured in the look's own library, and `holds(glyph)` keeps the ink there as the look turns to another, nothing
  laid out.
- Glyphs are Invar's own (`packages/invar_icons`, `docs/invar-icons-spec.md`) unless a look says another library
  (`MobileIcons`). One the set lacks is drawn into the set by its rules, never by hand in a component: a state, a
  priority, a tick and a cross are the set's too (`Glyph`, `glyph_shapes_in`). `share` on a phone is `share-up`, the box
  with an arrow up out of it.
- What draws a glyph's shapes itself takes them from `glyph_shapes_here`, draws them with `glyph_inked` and measures them
  with `glyph_clear(style=)`, so the look's library, corners, stroke and paler body are kept: a tint of its own would fill
  the body in.
- An icon in a component is still: its other state (`IconTurn`, `eye_toggle_glyph`, `send_stop_glyph`) is there at once,
  unless an app says icons move (`mobile_tokens::provide_icon_motion`); no component says it for itself. A glyph that
  turns goes on `icon_way_on`. Only what runs while work does goes on (a spinner).
- Optical glyph alignment (`scripts/check_arch.py`: `OPTICAL_LOCAL_FN`, `OPTICAL_LITERAL_DX`, `OPTICAL_DISC_MISSING`;
  `mobile_audit`: `optical:`): every glyph inside a round disc, square button or pill uses `Glyph(..., optical=true)`
  (or `glyph_optical_offset`), scaled by `mobile_tokens::optical_*`; never define local `optical_dx` helpers or pass
  literal `dx`/`dy` numbers in `mobile_ui`.
- What a press shows reads `press_shown()`, never `pressed()`, never gated by `window_held()`, and a hover's look shows
  under a finger too (`VISUAL_PRESSED`, `HELD_GATES_PRESS_SHOWN`, `HOVER_WITHOUT_PRESS`).
- Whatever is pressed shows it while held (a sink, a wash); one of a group that only chooses (a segment, a scope, a
  range, a month, a tab) turns its words to the body's ink at the finger's down (`choice_pressed`), lit already as its
  capsule comes.
- The keyboard and the screen reader come from the shared pieces, never a component's own (`docs/mobile/GESTURES.md`):
  `adjustable` a value along a range, `choice_group` one of a few, `menu_keys` / `menu_item` a menu (its keys, not its look: the
  attach menu's rows and an edit menu's actions are drawn their own way), `TabPage` a tab's
  page. What is drawn in a target is not told by itself: its name is its title alone, a second line its description
  (`description`), a count or what is chosen its value (`value`), said to `pressable`, `menu_item` or a row, never joined into the
  name (`mobile_audit::told_faults` fails any left out). Two controls on one screen never have one name. One thing is told
  once (`mobile_audit::told_twice`): what a group says of itself is hidden where it is drawn, or the group says nothing.
  A control stands beside what is read as one thing (a button, a picture, a slider, a toast), laid over it, never in it: on an
  iPhone nobody comes to it there (`told_faults` too). A target that holds one, or what its caller draws, says `holds=true`.
  A component's own keys are `on_focused_key` (its keys only while the focus is in it); `on_key` is the whole
  window's (`scripts/check_mobile_arch.py`: `WINDOW_KEY`): an overlay's Escape (`base.pion`), a showing tip's
  (`tooltip.pion`) and a stack's way back a page (`nav_stack.pion`), no other. The window's keymap is the app's: `View::keymap`
  replaces all of it, so no component calls it (`WINDOW_KEYMAP`). What a pointer chooses is `on_pointer_moved`, never a
  reaction to `pointed()`, true too for what is scrolled under a pointer that stays still (`POINTER_STILL`).
  What opens over a screen says where the focus goes as it opens (`OverlayFocus`:
  `First`, `This`, `Keeps`), an argument of the one way to be modal, `base_overlay_modal`, or
  `base_overlay_up` for what stays there closed (`MODAL_ONE_PLACE`), which says how it is put away too. It is given back as that sets out to go. What a key's focus is on shows one
  ring (`a_focus_ring.pion`, the only file that draws it), had from `pressable` / `adjustable` / `choice_pressed` with nothing
  said; a part that draws its own look says `focus_ring_on`. None for a finger. What a finger cannot see (a tray closed,
  a page not chosen) takes no focus, said by its holder's `View::presses`, never by `disabled`: a control turned off
  with the keys on it keeps them, read out as off, till they go on from there (`View::focusable` and `View::presses`
  with `keeps`, what `headless` makes doing so by itself; as `ui::field` does, its phone's keyboard let go
  of), never a component's own reading of `focused()`. What a caller puts in a control or a row is off with it: a slot
  says so once, before it is filled (`pressable_holds`), and a control asks what holds it (`pressable_off_in`), so it
  is inert, read out off and keeps the keys, drawn off once. What is public and takes `disabled` has a row in
  `turned_off_test.pion`, or its reason in `TURNED_OFF_NO_ROW` (`scripts/check_mobile_arch.py`: `TURNED_OFF_ROW`).
- A raised thing in a row that scrolls across has room above and below for its shadow (`mobile_audit`: `shadow:`); an
  overlay takes presses only while it is not closing (`base_overlay_modal`'s `active`).

## Motion rules (hard)

- Frame budget: a 240Hz display's frame, `4.167ms` (`mobile_tokens::frame_budget_ms`). A component's work on a frame
  of its motion or a gesture fits in it with room to spare; nothing on such a frame lays out (`tree_laid == 0`), nothing
  grows with how much data it holds (windowed, not walked), and nothing is stepped by a clock slower than it. Motion
  tests run at 120Hz and 240Hz where the rate could show.
- What opens over a page and holds what the library knows before it is asked for (a sheet's days, the reactions) is laid
  out once ahead in the quiet and let go of: `sheet_rehearsed`, `dialog_rehearsed`. Its words are measured by then, and
  the first opening costs what the next ones do. Nothing of it stays in the page.

Every new or reworked component ships these with its first version, its tests in the same commit, never added later:

- Continuity: what slides (a chosen capsule or ring, a disclosure, a value or progress, an overlay coming or going)
  moves on a spring on the compositor (`tree_laid == 0` on its frames, `idle_2s == 0` at rest), never a cut and never a
  fade out here and in there instead of travelling. Interrupted (closed while opening, opened while closing, tapped
  back and forth, the window or keyboard changing, its anchor gone, unmounted) it goes on from where it is drawn, as
  fast; Reduce Motion fades. Its tests cover each that applies.
- Gestures: only through the primitives `docs/mobile/GESTURES.md` names (`Pressable`, `pressable_hold`, `View::claims`,
  `rubber_band`, `base_overlay_modal`), with its contract held: a finger's reach, disabled mid-drag ending safely, the
  system's Back and `Escape` in stack order.
- Springs from `mobile_tokens` (damping ratio + response). Press feedback on down, not up. A subtree's feel
  (`MobileFeel`, `motion_feel_ctx`) turns them in one place only, `go_way` / `put_way_at` (`feel_spec`, read once as a
  way sets out): `Snappy` a quicker response, `Lively` a place or a size let go at `0.8`, never a colour; a finger's
  `1:1` and the speed it hands on are never touched, and there is no `Instant`. What moves because another comes, goes
  or is carried past it (a list's rows, a bar over the keyboard, what follows a word) goes through `make_way` /
  `make_way_from` (a room on `way_on`, a card in a page: `gives=false`), never past its end in any feel; what goes on its
  own (the row carried, a card that floats) through `go_way`.
- What takes another size, and all that stands round it, goes by `reshape_go` (`m_reshape.pion`): laid out once, at the
  change, and drawn on from there; never `motion::moves_for`, which asks no feel (`WAY_BYPASS`). It tells its own change, so
  what the app turns goes as what a press turns does.
- Words that turn into others in one place go by `words_turn`, a figure by its digits rolling (`FigureLabel`), rows that
  come, go or change places by `rows_way_each`: never one drawn over another, never there or gone in one frame.
- Gestures follow the finger 1:1 and keep the grab offset; release hands the velocity to the spring.
- Every animation is interruptible from its presented value.
- Every moving `NodeWay` goes through `mobile_tokens::moved_by_way`, so on-demand hosts are woken by it. `assert_host_driven_motion` tests this.
- At rest a screen draws zero frames. `assert_idle_quiet` tests this.
- Reduce Motion: things arrive at once or fade, never travel.

## Tests

Each component test covers, where it applies: sizes from `docs/mobile/CATALOG.md` read from `t.drawn()` / `t.all(...)`; light and dark; `assert_mobile_native` on iOS (`platform=1`) and Android (`platform=2`); 320 / 390 / 430 widths with long English and Chinese text; Dynamic Type 1.3; host-driven motion, interruption and zero idle frames; Android back closing overlays.

## Code

- Pion-JSX components: first parameter `parent : view::View`, return `view::View`, `#render_thread`, `///|` doc comments.
- Read signals while building only through `untracked`; reactive reads live in `view::Live::By(...)` or `v.reacts(...)`.
- What a component shows of its data always follows its source; only what belongs to the design (a glyph, a tone, a
  size) may be read once (`ARRAYS_FOLLOW_NOT_DATA` in `check_words.py`). An array of data is `() -> Array[T]` (`ARRAYS_FOLLOW`), its items made through `follow` (`m_follow.pion`: known by
  their `id` where they have one, else by their place; `follow_eq` where they can be told apart by what they hold). It is
  read once a change, through `follow_once` where the component asks in more than one place, and never at rest. What
  opens over a screen goes out as it stood, whatever its source says by then (`follow_until`). The component takes a row
  in `m_follow_test.pion`, which holds all of it.
- A word a component shows or says is `() -> String`, one type and no alias, so it goes on with the language
  (`WORDS_FOLLOW`); a plain `String` is what nobody reads (an id, a key: `WORDS_FOLLOW_NOT_WORDS` in
  `check_words.py`). There is one way to say there is no word: `""`. It takes no room and no gap, is said to nobody, and
  comes and goes with what it follows (`while_said`, `stands_while_said`); a name with another to fall back on is
  `said_or`, never `untracked(word) != ""` (`WORDS_NONE_ONCE`). A word left out (`None`) and one that says `""` are drawn
  and said alike, to the point, so what asks whether there is one asks `says_word`, never `is Some(_)`; only an `Option`
  with something to do beside it (a bar's action, a promo's second button) says which shape the component is made in,
  once. What a host opens (a dialog, a toast) is given its words the same way and goes on with them while it is up. The
  component takes a row in `m_words_follow_test.pion` (one for its own `XWords` too, in the states that show them), and
  what it may do without a line in `words_come_and_go_words` there, given by `words_follow_may`.
- What a component says of its own (`Close`, `No data`, what a screen reader hears) is in the one table `words.pion`, in
  every language it knows, and is read `words_here(v)` where it is said, never written in the component (`WORDS_TABLE`).
  An app says its language once at its root (`provide_words`); the library never picks the system's, nor guesses one from
  the words it is given. A word an app may say itself is `label? : () -> String` with the table's behind it, a group of
  them `words~ : () -> XWords`. A sentence with a number or a name in it is a function, never joined from pieces. Turning
  the language lays out once. `m_words_language_test.pion` takes the rows of `m_words_follow_test.pion` in Chinese and
  fails any English left. The desktop has a table of its own: one thing said by both is said alike in both.
- What a finger holds is known by its own key, never by its place: a list whose rows are taken again for others
  (`scrolls_reused`) asks `follow_hand` which row the finger went down on; that one gone, letting go does nothing.
- Anything pressable has a name (`headless::button`, or `.says(...)`).
- Non-public top-level names carry their file's prefix, so files in one package never clash.

## Publishing hygiene

No private paths, machine names, personal e-mail addresses or tokens in files or commit messages (`scripts/check_hygiene.py`). Example data uses invented names and `example.com`. Commits carry no generated-by or co-author trailers. Never commit Central Icons (Iconists, licensed) path data: they reach
`packages/mobile_icon_pack` only through `INVAR_MOBILE_ICONS=central bash scripts/deps_mobile_icons.sh` (README, "Icons").
