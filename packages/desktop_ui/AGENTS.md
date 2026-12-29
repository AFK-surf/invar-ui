> **Writing an app with this package? This page is not for you.** In the app's own folder run `new` of the `ui.py` that lies in the package beside this one:
> `python3 …/packages/invar_guide/ui.py new`. It puts a `ui.py` into the app and leaves its pages alone; `python3 ui.py guide` is then the guide that fits the
> version the app is pinned to. What follows is for those who change the library itself.

# Working in invar-ui

Rules for anyone (person or agent) changing this repository. Keep them true in what you change. Desktop components for
[Invar](https://github.com/AFK-surf/invar), in pure Pion.

## Before a commit

- `bash scripts/gates.sh` passes: format, check (native and `wasm32`), every test, glass in one place, painting only
  in atoms, tokens never reaching up, hygiene.
- One component per file, its tests beside it in `<file>_test.pion`, in the same commit as the component.
- A visible change comes with same-size, same-data before and after pictures (Invar's offscreen renderer, never a
  browser or simulator screenshot).

## Architecture: four layers, one direction

| Layer | Where | May |
|---|---|---|
| Tokens | `packages/desktop_tokens` | Hold every value: theme, suite preset, type, spacing, radius, shadows, springs, material, optical shifts, each component's own measures. No `view` node is built here. |
| Atoms | `packages/desktop_ui/src/a_*.pion`, `text.pion`, `base.pion`, `direction.pion`, `words.pion` (the words components say) | The only files that paint: a ground, an ink, a radius, an edge, a shadow (and a layered lift, `elevate`), a tint, a shape, glass. |
| Molecules | `packages/desktop_ui/src/m_*.pion` | Lay atoms out and drive their motion; never paint. |
| Organisms and pages | `packages/desktop_ui/src/*.pion` past the above, `packages/desktop_pages` | Compose molecules; pages use public components only. |

- Dependencies only point down: tokens import no `desktop_ui`; atoms read tokens; nothing imports Invar's `lg` or `glass`.
- A control that a `Field` may name (`label?`) is called by `field_name_of`, makes itself that field's by `field_control` on
  the node that says what it is (`FIELD_CONTROL`), and, where it takes the width of what it stands in, says once how wide it is
  in a row, by `natural_w` on what it returns. What draws an edge of its own reads `field_invalid_here`. What lays rows says so
  (`row_holds`), and neither a field nor a row is told to what opens over the page: a component asks what place it stands in
  (`row_set_of`, `RowPlace`, `field_state_ctx`), never which other one holds it.
- Every control asks once, first of all, whether it is off: `let disabled = pressable_off(parent, disabled)`, its own say or
  that of what holds it. All it does, says and draws goes by that value, whatever the atoms it is made of ask for themselves
  (each stands alone too); it fades itself once, by `pressable_off_alpha`. What holds controls and is off says it to them:
  `pressable_goes_off` where it is off as one picture (a field, a row, a month's days), `pressable_tells_off` where each
  control in it is (a form).
- Invar icons follow the craft standard and motion vocabulary in `docs/invar-icons-spec.md`: shapes cut from true circles
  on one ladder of radii, tangent joints, a real silhouette, full and shared corners, flowing lines, few marks, no crumbs.
  A new icon moves only as the thing it shows moves in life (`icon_gesture`, on the beats of `icon_beat`); otherwise it
  rests. `python3 scripts/check_icon_ir.py --strict` must pass.
- An icon in a component is still: its other state is there at once and nothing acts, unless an app says icons move
  (`desktop_tokens::provide_icon_motion`); no component says it for itself. Only what runs while work does goes on (a
  spinner, a `loader`). Ask `icons_move`, or set out on `icon_way_on`, never `reduced_motion` alone.
- Where icons move, one moves when what it stands for happens, never because a pointer passes: `AnimatedGlyph` with
  `active` for another state, `done` for an act that is done again and again, `act` with `brisk` and `place` where a place
  is chosen (only what turns or swings acts there), `WorkMark` for the state of a piece of work. See "When an icon moves"
  in the spec. `INVAR_UI_FILM=1 DESKTOP_SHOTS_ONLY=icons-ui` films all of them in one window.
- `packages/invar_icons` holds the original Invar drawings; `packages/desktop_icon_pack` four imported open-source packs (Lucide ISC, Tabler MIT, Phosphor MIT, Remix
  Icon 4.8.0 Apache-2.0) and precomputed mathematical optical offsets (`icon_pack`, `pack_shapes_in`,
  `optical_offset_in`). See `THIRD_PARTY_NOTICES.md`.

## Two layers of rules

- **Layer A, engineering invariants (never negotiable, whatever a look says):** four layers pointing down, painting
  only in atoms, zero hard-coded values in `desktop_ui`, one ladder per measure, glass in one atom, `tree_laid == 0` on a
  frame of motion and `idle == 0` at rest, every way through `go_way` / `go_way_from` / `put_way_at`, every press
  through `a_pressable.pion`, a focus ring always seen (at least `focus_w_least` wide, `focus_contrast_least` on its
  canvas), words that read on what they stand on (`ensure_lc`), hygiene. The gates hold these (`scripts/gates.sh`).
- **Layer B, the visual baseline:** the default look below (Linear-like greys, an ink call to action, one blue accent,
  hairlines, key caps, restrained motion) is what `SuitePreset::default()` draws, value for value
  (`desktop_tokens/src/theme_test.pion`). It is a default, not a law: a product turns it only through the suite preset
  (`SuitePreset`, its five product looks `warm_paper`, `finance_high_contrast`, `brand_saas`, `brutalist`,
  `consumer_soft`) and a subtree through `provide_look`, never by a colour, a width or a shadow passed to a component.
  Gates of Layer B measure what the preset says (`Theme::corner`, `Theme::gap`, `NeutralChroma::chroma_most`), never
  the default's numbers.

## Tokens: zero hard-coded values

- A size, colour, radius, gap, shadow or spring goes into `desktop_tokens` first, never as a literal in `desktop_ui`.
- One ladder per measure, said by name:
  - type `TextStyle`: Caption 11, Footnote 12, Body 13, Callout 14, Headline 16, Title3 18, Title2 20, Title1 24, in
    Inter Variable, each at its own tracking (`TextStyle::tracking`), and two steps between them for a dense
    workbench (`between_text_styles`: Subheadline 15/20, Title22 22/28), never a half point (`12.5`); weights `w_regular` / `w_medium` / `w_semibold` /
    `w_bold`, and `w_light` / `w_heavy` / `w_black` for a display weight's titles and figures alone (`DisplayWeight`);
    no prose under 11pt: the micro steps Micro9 9 and Micro10 10 are a chrome role's alone (`TextRole`: a badge, a tag,
    a key cap, a ruler's tick), said through `Label(..., role=)` and held by `desktop_audit` (`t_min_for`).
  - the size of words (Dynamic Type): the host grows words itself, so a field is told its size and line through
    `field_size_of` / `field_line_of` (`FIELD_TYPE_SCALED`, its weight `field_weight_of`, `FIELD_WEIGHT`). For a line height
    in drawn points, use `type_told(px, scale, size~)` with the font size given to the same node. The two-argument
    form is for font sizes. Giving the node drawn measures directly (`style_size_of`, `style_line_of`) would grow them twice.
    Rows and columns measured in points grow with their words (`row_grown`, `column_grown`).
    See `desktop_ui/src/type_scale_test.pion`.
  - a person's own size of words is `WordSize`, five closed steps given once at the window's root (`provide_word_size`); a
    product keeps it in its own settings, no preset says it; words alone grow, never a control.
  - spacing `Spacing` (19 steps, `0` … `160`, every even step to `16`) or `sp_*`.
  - corners `Radius` (`0/2/4/6/8/10/12/16/20/9999`) by role `r_xs` … `r_dialog` (a menu, a dropdown, a popover
    `menu_r` / `float_r`, `r_ml` 10), concentric inside (`concentric`,
    `Radius::inner`); never a radius written as a number.
  - shadows `ShadowStep` `Xs` … `Xl` (`shadow.pion`: each one light and one dark, as the finish draws it), read through
    `Theme::shadow` or the theme's names that stand on them (`shadow_raised`, `shadow_key`, `shadow_knob`,
    `shadow_float`, `shadow_overlay`); a state of one thing keeps its own token (a switch's knob, a slider's knob held,
    a key cap's lip, glass); never a `Shadow` written in place (`SHADOW_LADDER`). A component's set role reads the name, a
    product's own surface the step; `shadow_knob` and `SurfaceLift::Knob` stay as they are under every `Finish`,
    `shadow(Md)` and `Step(Md)` turn with it.
  - glyphs `g_12` … `g_24`, stroked `glyph_stroke` (1.5pt) at every size in the imported packs; Invar's own are drawn on
    a 24-unit grid with a 2.25-unit line, 1.5pt at `g_16`, and the pen grows with the root of the size
    (`invar_icons::invar_pen`); the suite's `IconVariant` turns corners, stroke, fill and stance, one `IconManner` all four
    and the feel, and nothing else says how an icon looks (`skills/invar-icons/STYLES.md`). A control is a step of the one
    table `ControlStep` (`controls.pion`: 24 … 40, its words, glyph, padding `(h - 8) / 2`, gap and corner), read through
    `Theme::control`; a row a `row_*` step through `Theme::row_h`; what is neither (an avatar, a media app's 48 / 56
    round button) a `mark_*`. No component keeps a size table of its own; the ladder's own names never leave
    `controls.pion` (`CONTROL_LADDER`, `ROW_FIXED`).
- Colour (Layer B by default): at least 95% neutral grey at the `Whisper` neutral (a `BaseColor` only whispers a tint;
  `Soft` and `Paper` keep their greys under `NeutralChroma::chroma_most`), the main call to action in ink (`cta`:
  `#0D0D0D` light, `#F5F5F5` dark; the accent where the preset says `CtaSource::Accent`), one accent (the palette's blue
  by default, or a brand's seed made a light and a dark accent by `brand_pair`, never written by hand). The
  accent as words, a link, a mark and the focus ring is `Theme::accent` (`brand_least` on the canvas); as a solid ground that
  holds words (a filled button, a solid badge or card, a solid selection, a bold menu row) it is `Theme::accent_fill`
  (a brand's own colour as it is, though too light for words) with `Theme::on_accent_fill` on it (`Lc 60`); without a
  brand the fill is the accent's hue at `S9`, one solid in both looks (`Tone::fill`, `Tone::on`). Every colour comes off
  the palette (`desktop_tokens/src/palette.pion`: seventeen hues, twelve OKLCH steps each for light and dark, one job a
  step) or a `grey`, never a hex literal (`scripts/check_color.py`); words are held by APCA (`apca`, `ensure_lc`, the
  `lc_*` floors), never WCAG 2's ratio. The states are split the same way: `Theme::danger` /
  `positive` / `warning` as words (`Lc 60` on the canvas, a well and a pill), `danger_mark` / `positive_mark` /
  `warning_mark` as what is no word (a bar, a ring, a dot, a glyph on its own) and what a wash is mixed from (`mark_of`,
  `mark_on`: in dark more colourful than the pale words), `danger_fill` / `positive_fill` / `warning_fill` as a solid
  ground (a destructive button, a solid badge: never lifted; white on the red and the green, near black on the amber).
  What is chosen by its ground alone (a ticked box, a radio, a switch, a chosen day, a badge's dot) is `Theme::chosen` with `on_chosen`
  on it: the accent's fill, or the accent where a brand's own colour is too faint to be seen (`chosen_least`, `Lc 20`; `lc_mark` at high contrast). What stands on a solid
  ground is worked out from that ground (`Tone::on`, `Ink::OnDanger`, `ink_on_color`), never the accent's
  `on_accent` on another colour; over a picture it is `Ink::OnMedia`. A
  floating surface is solid with the look's edge (a hairline, `Theme::edge_w`, by default) and the finish's lift; in
  dark each floating step is lighter. A flat fill never takes its holder's colour (`surface_fill_on`, `fill_ladder`).
  What a thing stands on is asked one way, `surface_fill_here(v)`: what draws another colour under what it holds (a
  notice, a row, a surface in a tone or a fill of its own) says it (`provide_fill_under`), and works its own out from
  what is round it (`surface_fill_round`). Colours are mixed premultiplied (`lerp_color`); a press and a hover are
  derived (`Theme::pressed`, `Theme::hovered`), never said per component.

## The suite preset is the one source of a look

- `SuitePreset` (`desktop_tokens/src/preset.pion`) says style, base, accent, chart, heading and body faces, icon style,
  material and dark, and neutral (`NeutralChroma`), brand colour, call to action (`CtaSource`), edge (`EdgeStyle`),
  finish (`Finish`), motion feel (`MotionFeel`), contrast (`Contrast`), canvas tone (`CanvasTone`), the brand's own ink
  on its fill (`brand_on`), corners apart from the style's density (`RadiusOverride`), controls' shape (`ControlShape`),
  menus (`MenuLook`, `MenuAccent`), display weight (`DisplayWeight`), fields (`FieldStyle`, `FocusRingStyle`), a second
  brand colour for the call to action (`cta_brand`), the leading of running words (`LineHeightScale`), how far its
  `Optical::Auto` glyphs are moved (`OpticalStrength`) and what kind of app its chrome is measured for
  (`MetricsProfile`: a toolbar's, a menu's rows', a tree's, a table's, a segmented control's measures,
  `Theme::metrics`), its modal scrim (`ScrimTone`), how close its controls and rows stand (`Density`: one step along the
  ladder, nothing else) and its running words' weight (`BodyWeight`: 400 or 450): a few closed choices and three seed colours, nothing continuous.
  `normalized` is the one place a combination that cannot stand is corrected. It is written as a code (`encode` /
  `decode`: a preset the first code says keeps its 7-character `d` code, one the second says its 8-character `e` code,
  `.rrggbb` (or 14-hex Display P3 `.pppppppprrggbb`) after it for a brand colour; one the third says an 11-character `f`
  code, `.rrggbb` (or 14-hex P3) after it for a brand colour and `-rrggbb` (or 14-hex P3) for its ink; any other (a
  sixth canvas tone, a lighter display weight, a second brand colour, a leading) an 11-character `g` code, `+rrggbb`
  (or 14-hex P3) after those for the second brand colour; one past the default optical
  strength or metrics a 12-character `h` code, its colours as a `g` code's (the metrics its most significant place, so
  an `h` code written before them reads as it did); one past an `h` code's canvas tones, the default scrim, density or
  body weight a 13-character `i` code (density and body weight its most significant places); one with an icon variant
  (`IconVariant`) past the default a 14-character `j` code (an `i` code's places, then the variant, of which it counts
  the first thirty); a finish past the first four (`Finish::Tactile`) a 15-character `k` code (a `j` code's places, then the
  finish); a variant past those thirty or a feel past the first three (`MotionFeel::Brisk`) a 17-character `l` code (a
  `k` code's digits, then two of its own for both); the `d`, `e`, `f` and `g` codes' tables are frozen, and an icon library past the first four counts in a
  block of its own above every other place, so every code ever written reads as it did) and as Pion (`to_pion`). Nothing
  else in the repository defines a preset, a code or a style table: the playground and the create page read this one.
- `Theme::from_preset` is the one derivation (contrast kept, dark twins, presses); a theme keeps its preset
  (`Theme::preset`). An app never writes a `Theme` literal.
- A subtree takes it through `provide_theme_by` / `provide_material_by` (`provide_suite` for both), or takes its
  holder's on through `provide_look(v, fn(p) { p.inverted() })` (a dark sidebar, a high-contrast panel, a brand's card,
  a branded sidebar `p.branded()`, a menu `p.menu_preset()`): the preset is changed, never a colour. A style moves
  every corner and gap along its ladder (`Theme::corner`, `Theme::gap`), never off it.
- A component is styled by role, never by value: `ButtonStyle` (a `Tone` and an `Emphasis`, `control_paint`),
  `SurfaceTone` (`Kind`, `Tinted`, `Solid`: what it holds reads on it through `ink_on`; `Wash`: a tone fading from its
  top, the one place `View::gradient` is drawn, in `a_surface.pion`), an `EdgeStyle` said on a surface, a look said by
  name (`SidebarLook`, `AvatarShape`, `SliderLook`). A new public parameter says a role, never a colour, a width, a
  radius or a shadow; `fill_by` is for what an atom's own motion turns (a switch's track), never for an
  app to dress a component with.
- Switching colours, corners, edges, finishes, the brand and its ink, the neutral, the contrast, the material, the
  canvas tone, the corner override, the control shape, the menus, the fields, a second brand colour or a wash (a wash's
  band, `WashExtent`, too), the optical strength (only `Auto` glyphs draw again) or a layered lift (`Elevation`, drawn by
  `elevate` alone) lays nothing out (`tree_laid == 0`; every edge is drawn inside its box and `shadow_float_room` is the
  largest lift of any finish, every layer of a layered lift within it); the motion feel draws nothing at all; density,
  the style's spacing, fonts, the display and body weights, the leading and the metrics lay out once, then the window rests (`idle == 0`). Tests
  hold them all (`desktop_ui/src/suite_switch_test.pion`).

## Material

Solid by default. Liquid glass is a material a subtree switches its floating chrome to (`SurfaceMaterial::LiquidGlass`);
it is drawn by the one atom `a_liquid_glass.pion`, the only file that touches `View::glass` or `paint`'s glass, every
number of it in `desktop_tokens/src/liquid_glass.pion`. Glass the system draws solid (less transparency asked for) is
drawn as `Solid`. No blur at rest, but where a video shows through what stands over it (its bar, its close button, its
scrim: `media_glass`), and those are there only while they are used. Progressive blur (`ScrollEdgeEffect`,
`ProgressiveBlur`) is an explicit opt-in via `provide_scroll_edge` or `ScrollArea` / `Page` `scroll_edge=`; the default
remains `ScrollEdgeEffect::None` (zero blur at rest), drawn only inside `a_liquid_glass.pion`. Frosted glass (`SurfaceMaterial::Frosted`: what is
under a regular sheet blurred, no bend, drawn once and at rest after) is a subtree's alone, said with
`provide_material`; a suite preset draws it `Solid`.

## Motion: 240 Hz

- Frame budget `frame_budget_ms` (4.167 ms). On a frame of motion nothing lays out (`tree_laid == 0`); at rest nothing is
  drawn (`idle == 0`; the one frame a screen at rest may draw is the system's text caret blinking where the keys are in
  a field, `desktop_audit::caret_blink_frames`); work never grows with how much data a component holds (windowed, not
  walked).
- Four crisp tempos (`Motion::Micro`, `Small`, `Medium`, `Large`), each a critically damped spring in and a quicker one
  out (`exit_share`). Every animation goes on from where it is drawn when interrupted; Reduce Motion arrives at once or
  fades. Every moving `NodeWay` goes through `moved_by_way`; every way is set going through `go_way` / `go_way_from` /
  `put_way_at` (`WAY_BYPASS`), where its landing and the subtree's feel are said (`feel_spec`: `Restrained` as said,
  `Lively` slower with a give for what moves or sizes on its own, never a colour nor what makes way for another; `Brisk` quicker; `Instant` there at once), read once as
  it sets out.
- What moves because another comes, goes or is carried past it (a list's rows, the well round them, what follows a word)
  goes through `make_way` / `make_way_from` (a room on `way_on`: `gives=false`), never past its end in any feel, so what
  stands together goes together. What goes on its own (the row carried, a mark, a card that floats) goes through `go_way`.
- What takes another size, and all that stands round it, goes by the reshape (`m_reshape.pion`): laid out once, at the
  change, and drawn on from there. `reshape_turns` for a part that opens, closes or says something else, `reshape_worded`
  for a control as wide as its words, `reshape_for` for a card of several parts; never `motion::moves_for`, which asks
  no feel (`WAY_BYPASS`). It tells its own change, so what the app turns goes as what a press turns does.
- Words that turn into others in one place go by `words_turn` / `words_turning`, a figure by its digits rolling
  (`figure_roll`), rows that come and go by `rows_way_each`: never one drawn over another, never there or gone in one frame.

## Interaction (desktop)

- Every press goes through `a_pressable.pion`: hover wash (`hover_share` of a press, `m_hover_in` / `m_hover_out`), what
  a press shows reads `press_shown()`, a keyboard focus ring (`focus_w`, `focus_gap`, `Theme::focus`; a gate takes any
  width from `focus_w_least`, always at least `focus_contrast_least` on its canvas), the pointer an
  arrow over a control and a hand over a link only (`pressable_cursor`; a button that goes to another page or out of
  the app is one, whatever it looks like: `Button(link=true)`, `IconButton(link=true)`), an open hand over what is only carried (Invar
  closes it while it is held), never the I-beam over words that are pressed (`words_pressed`;
  `desktop_audit::pointer_shape_faults` sweeps a window for all of it, each overlay of `overlay_focus_test.pion` open), nothing pressed through a control faded under
  `press_seen_least`, a disabled control takes no press and no focus but what it has: turned off with the keys on it, it
  keeps them, read out as off, till they go on from there (`View::focusable` and `View::presses` with `keeps`,
  what `headless` makes doing so by itself; as `ui::field` does; one of a group gives them to the one beside
  it): never a component's own reading of `focused()`. `disabled` never says that a thing is not seen: that
  is `shown`, or its holder's `View::presses`, and lets go of them. Targets are at least `hit` (24pt).
- What takes `disabled` takes a row in `turned_off_test.pion`, which holds each, off by itself and by its form, to telling
  nothing, being no stop of Tab and being read out off.
- Hover and press are two steps, both from `a_pressable.pion` (`pressable_wash`, `pressable_lift`, `pressable_lit`), never
  `pointed() || press_shown()` written by hand. What is chosen and cannot be chosen again (a radio, a tab, a list's row)
  shows neither.
- What stays when the pointer has gone (a row chosen, a toggle on) is firmer than what the pointer is only passing over:
  `selection_fill_of`, two steps off what it stands on, held to it on every surface of every look
  (`a_selection_test.pion`). A row the keys are on is not chosen yet (a menu's, a palette's, an open select's): it is lit
  as a hover is, one row at a time (`menu_lit`).
- What the pointer chooses (a highlight, a panel, the focus) is `on_pointer_moved`; `pointed()` says only whether a thing
  itself is lit: it turns true too as a list scrolls or narrows a row under a pointer that stays still, which would take
  the choice from the keys (`POINTER_STILL`).
- What the pointer over a thing brings in, the keys bring in while their focus is on it or in it and seen:
  `focus_seen_in(v)` (`a_focus_ring.pion`), never `focused()` or `focus_within()` beside the pointer
  (`HOVER_FOCUS_UNSEEN`), true too of the focus a menu the pointer opened gives back.
  Turned off with that focus in it, it goes on showing what they brought in, faded with it and doing nothing, till they
  go on (`Item`'s actions): `!disabled()` is asked of the pointer alone.
- The focus ring is always whole. A row filling what holds it (`PressFeel::RowWash`) is ringed inside its own box; any
  other control outside, and what clips round it leaves it `focus_ring_room` (or the ring goes on the part that is seen,
  `focus_ring_on`). In a menu or a listbox the active row's ground is the mark; in a text field the caret and its edge.
  What a pointer opened shows no ring till a key is used in it. `desktop_audit::focus_ring_faults` fails a ring cut by a
  clip; `focus_sweep_test.pion` tabs through every holder that clips: put a new one in it.
- One stop of Tab a group, the arrows inside it, Home and End to its ends, what they come to scrolled into sight: one of
  a few is `one_of` (`m_one_of.pion`), a grid or several `choice_grid` (← / → round it in reading order, ↑ / ↓ round a
  column), buttons `headless::toolbar`, a column of buttons `one_of_column`, a column whose lines out of
  sight are no nodes `LineKeys` (`m_lines.pion`; → ← on what folds there are its `LineFolds`), what can be taken away by the keys `taken_row` (`m_taken_row.pion`: a mail's
  people, attachments, pictures; the one taken gives the keys to the one in its place, else the one before, else what
  comes after them all), anything else `headless::RovingFocus`; never hand-kept stops. A table's body is
  one stop: ↑ / ↓ go row to row, Space chooses, Enter opens, a row's check box is no stop of its own. The button at a
  field's end is a stop unless a key does the same (a stepper's `−` / `+`).
- The focus goes into an overlay as it opens and back as it starts closing by `headless::overlay` alone
  (`auto_focus`, `return_focus`; a modal one through `base_overlay_modal`), its ring as it was; an overlay's file never
  hands it over nor remembers who had it (`OVERLAY_FOCUS`). Where it lands is `focus_opens(target)`, whom it goes back
  to `focus_returns(...).opened_by(...)`; a wrapper that takes no focus is `keeps`, never `anchor`. A menu of any kind is
  a `MenuCard`'s: `Tab` stays in it, ↑ ↓ Home End and a letter go round it, → and ← a submenu. A new overlay goes in the
  table of `overlay_focus_test.pion`.
- A modal surface is left through its `ModalLife` alone: an answer or the app's `close` leaves it, a person with no answer
  dismisses it, which `closes` may refuse. A card beside a control that holds what an app puts in it is a `float_card`; a
  box round a control says so (`float_holds`), so what floats stands at the control, not at the column the box fills; Tab
  between such a card and its control is `tab_apart`'s.
- Every overlay is drawn in the one layer `overlay_layer` makes (`base.pion`; a modal one through `dialog_layer`): over
  the window, looking as what opened it looks, over every layer made before it. The toasts alone are over all of them
  (`View::over_all`, in `Sonner`), and with them the tip of a control in one. `overlay_look` is the one list of what that is; a new `provide_*` that
  says how a subtree looks goes in it and in `overlay_layer_test.pion`, one that says what box a thing is in does not.
- An open overlay never goes past its window, however that is made smaller while it is open: its sizes follow
  `base_overlay_size(layer)`, never read once; a card its caller places says how it is placed again (`realign`); more
  rows than there is room for scroll. On its way out it stays where it stands, however its
  control moves (`float_stays`, the one place that says so).
- What is held, lit or carried is known by its own key, never by its place: a list whose rows are numbered
  (`scrolls_reused`) numbers them by `FollowIds`, one whose rows are known by their place (`list_uniform`) asks
  `follow_hand` which row the hand went down on. The one held gone, letting go does nothing, whatever stands there now;
  the one lit gone, the next to stand there is lit.
- What is not seen yet is not pressed: what comes to another line of a wrapping row (`reshape_turns`, its `lines`) takes no
  press under `press_seen_least`, what is drawn there does. The hand alone is kept from it (`View::takes`, never
  `View::presses`, which lets go of the keys): the keys go to it, and stay in it, on its way.
- A key kept down takes one thing away, never one after another (`taken_row_kept`, `m_taken_row.pion`): known by its going
  up (`ui::on_window_key_up`), as a host counts each time it is told again as another going down.
- What holds nothing is not shown: a menu with nothing in it does not open (`MenuCard`'s `holds`), a card with nothing to
  say is not laid out.
- A control's own keys are `on_focused_key`: `on_key` is the whole window's, whatever has the focus. The window's
  keymap is the app's: `View::keymap` replaces all of it, so no component calls it (`WINDOW_KEYMAP`); what floats takes
  `Escape` with `on_key_first` on a node of its own, while it shows alone (`m_tip.pion`).
- Every slider goes through `m_slide.pion`: it answers on the press, not past a slop, a press on its knob moves nothing,
  the knob is carried by the point it was taken at; the arrows a step (or `slider_key_share`), Page Up / Down a tenth,
  Home and End its ends.
- Anything pressable has a name, and says all it shows: a screen reader reads a control as one thing, never the words drawn
  in it. Its name is its title, its second line its `description`, its count or what is chosen in it its `value`, given to
  `Pressable` (or `pressable_says_more` for a menu's row), never joined into the name; a group's or a menu's own words for
  it keep them. `desktop_audit::unheard_words` finds what is shown and not said, over the whole catalog.
- What is drawn as a glyph alone says its name to the eye too, in the window's one tip (`tip_names`, `m_tip.pion`); only
  the marks everybody knows on the very control they are a part of (a chip's ×, a number's − and +, a row's chevron) say
  none. `m_tip_test.pion` holds every row of `m_words_follow_test.pion` to it.
- What every row has again (its check box, its actions) says which row's it is (`TableWords::act_on_row`). What the keys
  pick up says so, and its place as it goes, as its own value (`TableWords::picked_up`).
- A side is a start or an end (`padding_logical`, `margin_logical`, `over_logical`: top, end, bottom, start), never a left
  or a right (`LOGICAL_SIDES`); what only ever reads left to right (a figure, code, a plot, a clock) says so once, at its
  root (`reads_ltr`). `desktop_mirror_test.pion` holds each demo, what it opens and the states none shows to its mirror.
- No component asks which way it reads (`ONE_DIRECTION`): what slides is pinned at its start and goes `slid_along`, a hand's
  place is `span_from_start`, its travel `along_reading`, an arrow `direction_step`, a glyph `Glyph` alone (`chevron-right`
  is the next page). What slides or takes a hand has a row in `direction_motion_test.pion` or `direction_input_test.pion`.
- What a person (or an assistant) wrote runs the one way it is written, not the page's: `reads_as_written` once at the
  root of the piece (a message, an answer, its reasoning, a comment or the passage it is about, a question, a Markdown
  text, a letter), by its first character that has a way
  (`direction_of_words`; code and citations apart), never a paragraph at a time. The interface's own words read as the page.
  What is written in a field (`Input`, `Textarea`, `EmailDraft`) does the same through `field_reads_as_written`, a
  document of many (`MarkdownEditor`) once at its root through `reads_as_typed`; its placeholder reads as the page.
- The system is read in one place, `detect_platform` (`desktop_tokens/src/platform.pion`; a component asks
  `platform_now`): the host's, and in a browser the one under it (`ui::keys_system`), so a page on a Mac writes `⌘K`;
  `Web` only where the browser does not say. Never `ui::platform()` in a component (`PLATFORM_READ`).

## Optical centring

How a glyph is centred is a decision said once per glyph (`Glyph(..., optical=)`, `desktop_tokens::Optical`), never a
reflex applied to every glyph:

- `Off` (the default): a symmetric glyph (`plus`, `close`, `search`, `check`), a vector already balanced in its own
  grid, a glyph inline with words, a glyph that turns about its middle.
- `Auto`: a directional or asymmetric glyph alone in a disc, a square or a capsule's end (`play-filled`, `chevron-*`,
  `arrow-*`, `send`), moved from its ink box's middle `OpticalStrength` of the way towards its perceptual centre
  (`Balanced`, half way, by default; `SuitePreset::optical_strength`), so a vector drawn off its grid's middle is never
  pushed twice.
- `Measured(dx, dy)`: a shift measured off a reference (a 1:1 port), shares of the glyph's size.

An asymmetric glyph in a disc or a square says its decision (`OPTICAL_DISC_MISSING`); `Auto` never takes a hand nudge
on top (`OPTICAL_AUTO_STACKED`); no local `dx` / `dy` numbers, no local optical helpers. A compact capsule
(`capsule_compact_pad`) keeps its glyph's ink as far in as its words. `desktop_audit` holds each glyph to what was said
of it and fails any perceptual centre pushed past its holder's middle (`optical-overcomp`). When to use which:
`docs/desktop/TOKENS.md` §8 (optical weight boundaries).

## Glyphs beside words

- A glyph's ink is `glyph_rest_ink` at rest and `glyph_lit_ink` lit (`glyph_lifted_ink` on the way), never the words' own
  ink, which leaves it pale under a thin stroke: `Glyph(ink=…)` takes them itself. Where words and glyph turn together,
  the words by `ink_lift_ink` and the glyph by `ink_lift_glyph`; in a menu `menu_ink` and `menu_glyph_ink`.
- The gap beside a word is counted from the glyph's ink: `glyph_leads` before it, `glyph_trails` after it, `glyph_ends` for
  a glyph alone at a row's end. Not in a column whose words start on one line, and not at the end of a box the form makes
  wide. A button in a field's suffix stands as far in from its end as from its top and foot, never past the words' pad.
- A sign among letters (`⌘`, an arrow on a key cap) is a letter: `glyph_letter_shapes`, as wide a line as their stem and
  as tall as their capitals. A bare mark on a solid ground takes a semibold pen, an eighth fuller.
- What draws a glyph's shapes itself takes them from `glyph_shapes_on`, draws them with `glyph_inked` and measures them
  with `glyph_clear`, so the suite's style, corners, stroke and paler body are kept: a tint of its own would fill the body
  in. A mark that stands for a state takes its pen from `status_pen`.
- A state's colour is asked for on the ground it stands on (`status_on`, `tone_mark`); a fill on a fill is `fill_apart`.
- `DESKTOP_SHOTS_ONLY=icons-ui` draws icons in a list, a menu, settings, an item, a palette and controls at every stroke.

## Code

- Pion-JSX components: first parameter `parent : view::View`, return `view::View`, `#render_thread`, `///|` doc comments.
- Read signals while building only through `untracked`; reactive reads live in `view::Live::By(...)` or `v.reacts(...)`.
- What a component shows of its data always follows its source; only what belongs to the design (a glyph, a tone, a
  size) may be read once (`ARRAYS_FOLLOW_NOT_DATA` in `check_words.py`). An array of data is `() -> Array[T]` (`ARRAYS_FOLLOW`), its items made through `follow` (`m_follow.pion`: known by
  their `id` where they have one, else by their place; `follow_eq` where they can be told apart by what they hold). It is
  read once a change, through `follow_once` where the component asks in more than one place, and never at rest. What has no
  `id` and is told apart by its words is known by them, a rename or another language keeping its place (`follow_called`).
  What opens over a page follows its source while it is up, and goes out as it stood (`follow_until`): a menu's entries
  through `menu_rows`, tested on each component in `m_menu_follow_test.pion`. The component takes a row in
  `m_follow_test.pion`, which holds all of it.
- A word a component shows or says is `() -> String`, one type and no alias, so it goes on with the language
  (`WORDS_FOLLOW`); a plain `String` is what nobody reads (an id, a key: `WORDS_FOLLOW_NOT_WORDS` in
  `check_words.py`). There is one way to say there is no word: `""`. It takes no room and no gap, is said to
  nobody, and comes and goes with what it follows: laid out by `while_said` (a
  label alone by `stands_while_said`), a name with another to fall back on by
  `said_or`, never `untracked(word) != ""`. An `Option` of a word says which shape the component is made in (a toggle
  of a glyph alone, or with words), once. The component takes a row in `m_words_follow_test.pion`, and what it may do
  without a line in `words_come_and_go_words` there.
- A parameter is tested by what it promises, in the same commit: a callback takes a row in `told_once_test.pion`, one that
  turns how a thing looks, stands or is said a row in `said_otherwise_test.pion`, words a component may be given a `w(...)`
  in its row of `m_words_follow_test.pion` (each has to be drawn or read out there). One that says nothing true fails by name.
- What a component says of its own (`Close`, a chart's `No data`, what a screen reader hears) is in the one table
  `words.pion`, in every language it knows, and is read `words_here(v)` where it is said, never written in the component
  (`WORDS_TABLE`). An app says its language once at its root (`provide_words`); the library never picks the system's. A
  word an app may say itself is `label? : () -> String` with the table's behind it, a group of them
  `words~ : () -> XWords`. A sentence with a number or a name in it is a function, never joined from pieces. Turning the
  language lays out once. `m_words_language_test.pion` takes the rows of `m_words_follow_test.pion` in Chinese and fails
  any English left.
- Non-public top-level names carry their file's prefix.

## Publishing hygiene

Public repository: no private paths, machine names, personal e-mail addresses, internal product names or tokens in
files or commit messages (`scripts/check_hygiene.py`). Example data uses invented names and `example.com`. Commits carry
no generated-by or co-author trailers. Only open-source icon sets are committed.

## CI

One Linux job (`.github/workflows/ci.yml`), `timeout-minutes: 3`, a warning past 60 seconds, caches saved on `main`
only. Never split the job or raise the timeout: make the gates faster.
