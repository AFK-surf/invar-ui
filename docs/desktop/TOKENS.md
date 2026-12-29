# invar-desktop tokens

Every value of the Desktop library, with its number. All of them live in `packages/desktop_tokens/src/` and are said by
name (`desktop_tokens::sp_8`, `desktop_tokens::theme(v).ink2`); a number or a `0x…` colour written in a component is a
gate failure (`RAW_COLOR`, `RAW_RADIUS`, `RAW_SPACING`, `WEIGHT_LITERAL`, `UI_LOCAL_VALUE` in `scripts/check_arch.py`).
Contrast ratios, the styled corner and gap values and every preset's colours and code below were measured by running
the library's own functions (`Theme::from_preset`, `contrast`, `brand_pair`, `Theme::corner`, `Theme::gap`,
`field_fill`, `surface_wash`, `SuitePreset::encode`).

The numbers of §2 to §9 are the default look's (`SuitePreset::default()`), value for value
(`desktop_tokens/src/theme_test.pion`). They are a default, not a law: a preset turns the greys and the canvas's
tone, the accent and a brand's own fill, the edges, the fields, the lifts, the menus, the corners, the gaps, the
faces, the display weight and the motion's feel (§10; how to choose them for a product, `STYLES.md`). What no preset
turns is said where it stands: the ladders themselves, 11pt as the least type, 24pt targets, the focus ring's least
width and contrast, and the contrast floors of §2.4.

Contents: [1 Reading a token](#1-reading-a-token) · [2 Colour](#2-colour) · [3 Surfaces and elevation](#3-surfaces-and-elevation) ·
[4 Lines and edges](#4-lines-and-edges) · [5 Type](#5-type) · [6 Spacing](#6-spacing) · [7 Corners](#7-corners) ·
[8 Glyphs, controls, targets](#8-glyphs-controls-targets) · [9 Component measures](#9-component-measures) ·
[10 The suite preset](#10-the-suite-preset) · [11 Platform and material](#11-platform-and-material)

## 1 Reading a token

| What | How | Why |
|---|---|---|
| A colour | `desktop_tokens::theme(v).ink` inside `view::Live::By(fn() { … })` | `theme(v)` is tracked: a look switched while the window is up redraws the node, nothing laid out |
| A gap or padding | `desktop_tokens::theme(v).gap(desktop_tokens::sp_12)` | moved along the spacing ladder by the suite's density; a bare `sp_12` ignores the style |
| A corner | `desktop_tokens::theme(v).corner(desktop_tokens::r_m)`, or `SurfaceRadius::Step(Radius::Md)` on a `Surface` | moved along the corner ladder by the suite's style, square under `Lyra` |
| A control's corner | `theme(v).control_corner(theme(v).control(step).r)` or `SurfaceRadius::ControlAt(step)` (`Control(r)` off the table) | a capsule where the style rounds controls |
| A capsule | `theme(v).capsule(h)` or `SurfaceRadius::Capsule` | `h / 2`, square under `Lyra` |
| An inner corner | `desktop_tokens::concentric(outer, inset)`, `Radius::inner(inset)`, `SurfaceRadius::Concentric(outer, inset)` | inner = outer − inset, never under 0 |
| A text style | `desktop_ui::Label(parent, text=…, style=desktop_tokens::TextStyle::Footnote)` | size, line box, tracking, weight and face come with the style |
| An ink for words of your own | `desktop_ui::ink_on(v, desktop_ui::Ink::Secondary)` | the theme's ink, or on a `SurfaceTone::Solid` what reads on that tone |
| The accent as a ground, and what reads on it | `desktop_tokens::Tone::Accent.fill(th)` / `.on(th)` (`Theme::accent_fill`, `Theme::on_accent_fill`) | a brand's own colour as it is, though too light for words; `Theme::accent` is the accent as words, a mark and the focus ring |
| An edge's width | `desktop_tokens::theme(v).edge_w`, `theme(v).outline_w()` for a control's outline | the look's edge (0, 0.5, 1 or 2pt); an outline never under 1pt where there is one |
| A control's colours by role | `desktop_tokens::control_paint(theme(v), style, under)` | ground, ink, glyph, edge, lift and sheen of a `ButtonStyle` on the solid `under` (an atom draws them) |
| A spring | `desktop_tokens::Motion::Small.enter()` / `.exit()` | see `MOTION.md` |

Colours are `Int64`: low 32 bits hold the `0xRRGGBBAA` sRGB8 fallback, and chromatic OKLCH colours also pack 10-10-10
Display P3 channels in the high 32 bits (bit 62 tag, rendered in Display P3 whenever the host enables
`hostapi::set_color_gamut(DisplayP3)`). Mix them with `lerp_color(a, b, k)` (alpha-premultiplied, so a clear wash turning
into a solid never passes through grey), lay a translucent one over a solid with `over(under, top)`, scale an alpha
with `with_alpha(c, k)`, tint a ground with `tinted(th, under, c)` (12% of `c` in light, 22% in dark). `apca(words, ground)`
is how far words read (`Lc`, §2.1), and every contrast floor check and search uses the conservative dual-gamut floor
`apca_min(words, ground)` so both sRGB and Display P3 screens meet the guarantee; `ensure_lc(words, ground, least)` moves the words' OKLCH lightness alone (hue kept)
the least way that reads; `Theme::pressed(base)` and `Theme::hovered(base)` are a ground pressed and under the pointer. A press, a hover,
a dark twin and what reads on a colour are always derived, never said per component.

## 2 Colour

### 2.1 The palette (`Theme`, default preset: `Neutral` base, `Blue` accent)

**The scales** (`palette.pion`, the same file in the desktop and the mobile tokens). Seventeen hues (`PaletteHue`), each twelve steps
(`PaletteStep::S1 … S12`) for light and twelve for dark, all said in OKLCH; the composition is Radix Colors', the values
are the library's own. `palette(hue, step, dark)` is a step, `palette_alpha(hue, step, dark)` the most see-through
colour drawn as it over the page (for a wash or an edge on a coloured ground, a picture or glass).

| Step | For |
|---|---|
| `S1`, `S2` | a page's ground, a subtle ground |
| `S3`, `S4`, `S5` | a control's ground: at rest, under the pointer, pressed or chosen |
| `S6`, `S7`, `S8` | a quiet edge or a rule, a control's edge, a stronger one |
| `S9`, `S10` | a solid ground (`S9` the same in light and dark), and it under the pointer; `S10` is also the accent as a mark in dark |
| `S11`, `S12` | words, words that lead |

A step is one OKLCH lightness whatever its hue. On its own `S2`, `S11` reads `Lc 60` at least and `S12` `Lc 90`; on
`S9`, white reads `Lc 60` at least, but on `Amber`, `Yellow` and `Lime`, whose solids are light and take dark words
(`PaletteHue::bright`). Greys are `grey(l)` or, with a cast, `grey_cast(l, chroma, hue)`. No colour is written as hex in
the libraries (`scripts/check_color.py`); a brand's own seed is the exception, given to the preset.

**How far words read** is APCA's `Lc` (`apca(words, ground)`, 0 to about 108; the order matters: light on dark is not
dark on light): `lc_body` 75 running words, `lc_text` 60 a control's or a secondary line's, `lc_solid` 50 words on a
solid, `lc_large` 45 large words, a link or a chosen mark, `lc_mark` 30 what is not words, and a placeholder.
`contrast(a, b)` is still WCAG 2's ratio, for an app that must report it; the library holds nothing by it, and a pair at a
floor above can read under WCAG's 4.5:1 (white on the blue solid is 3.6:1).

Greys are `preset_grey(preset, dark, l)` with `l` an OKLCH lightness: `base_grey(base, l)` at the default neutral
(`NeutralChroma::Whisper`), where a base colour other than `Neutral` casts a grey towards its hue by at most
`base_tint_most = 0.0105` of chroma, most at the middle grey and none at black and white. `Soft` doubles the cast;
`Paper` keeps it at the ends too and takes the light canvas to lightness 0.979 (§10.2). Hex below is the default preset:
the `Neutral` base at `Whisper` (its 8-bit level in brackets).

| Field | Role | Light | Dark |
|---|---|---|---|
| `canvas` | the window (at `CanvasTone::Standard`; the other tones, §10.3) | `#FFFFFF` (255) | `#121212` (18) |
| `sheet` | a dialog, a sheet | `#FFFFFF` | `#1C1C1C` (28) |
| `floating` | a popover, a toast, a raised card | `#FFFFFF` | `#262626` (38) |
| `menu` | a menu's card | `#FFFFFF` | `#292929` (41) |
| `well` | a grey well, a muted panel | `#F6F6F6` (246) | `#2C2C2C` (44) |
| `sidebar` | a sidebar's ground | `#EFEFEF` (239) | `#090909` (9) |
| `pill` | a chosen pill, a secondary button | `#EFEFEF` (239) | `#323232` (50) |
| `pill_on_well` | a pill on a well | `#E8E8E8` (232) | `#3C3C3C` (60) |
| `ink` | primary words | `#252525` (37), Lc 102 | `#F8F8F8` (248), Lc 103 |
| `ink2` | secondary words | `#5B5B5B` (91), Lc 83 | `#B7B7B7` (183), Lc 63 |
| `ink3` | tertiary: a placeholder, a hint | `#808080` (128), Lc 67 | `#8A8A8A` (138), Lc 39 (34 on `pill`) |
| `rule` | a `1pt` rule between groups | `#E2E2E2` (226) | `#222222` (34) |
| `rim`, `hair` | a hairline edge | `#00000016` (black 8.6%) | `#FFFFFF1A` (white 10.2%) |
| `cta` / `on_cta` | the main call to action: ink by default (`CtaSource::Ink`), the accent where the preset says `CtaSource::Accent` | `#0D0D0D` / `#FFFFFF`, Lc 108 | `#F5F5F5` / `#0F0F0F`, Lc 100 |
| `accent` / `on_accent` | the accent as words, a link, a chosen mark and the focus ring | `#0E87FF` (`S9`) / `#FFFFFF`, Lc 62 | `#4EA1FF` (`S10`) / `#FFFFFF`, Lc 49 |
| `accent_fill` / `on_accent_fill` | the accent as a solid ground that holds words (a filled button, a solid card, a solid selection, a bold menu row), and what reads on it | its hue's `S9`, the same in both looks: `#0E87FF` / `#FFFFFF` | `#0E87FF` / `#FFFFFF` |
| `focus` | the keyboard focus ring | the accent | the accent |
| `danger` | red `S11` as words, in dark raised to read on a pill; `danger_fill` red `S9` `#EB4344` in both | `#C7272C`, Lc 76 | `#FFA39E`, Lc 65 |
| `positive` | green `S11`; `positive_fill` green `S9` `#00A541` | `#008636`, Lc 72 | `#7AD28D`, Lc 68 |
| `warning` | amber `S11` as words, `S10` in dark; `warning_fill` amber `S9` `#FBAC16`, near-black words | `#9E5D00`, Lc 76 | `#FFBB44`, Lc 72 |
| `danger_mark`, `positive_mark`, `warning_mark` | a state as what is no word (a bar, a ring, a dot, a glyph on its own) and what its washes are mixed from; in dark `S10`, more colourful than the words | the words' own | `S10`: `#FF6361`, `#33BB5B`, `#FFBB44` |
| `chosen` / `on_chosen` | what is chosen by its ground alone (a ticked box, a radio, a switch, a chosen day) | `accent_fill` / `on_accent_fill`; the accent where a brand's own colour is too faint to be seen (under `chosen_least` Lc 20 on the canvas or the well; 30 at high contrast) | the same |
| `press` | laid over a pressed surface | `#0000000F` (5.9%) | `#FFFFFF14` (7.8%) |
| `hover` | laid over a surface under the pointer | `#00000008` (3.1%) | `#FFFFFF0A` (3.9%) |
| `scrim` | under a dialog or a sheet | `#0000004D` (30%) | `#00000080` (50%) |
| `scrim_soft()` | a `ScrimTone::Soft` scrim (Linear's drawer), drawn as it is | `#8F919964` (white under it `#D3D4D7`) | `#00000066` (40%) |
| `toggle_off` | a switch's track off, a check box's rim | `#78788052` (32%) | `#7878805C` (36%) |
| `track` | a progress track | `#78788033` (20%) | `#78788052` (32%) |
| `knob` | a slider's or a switch's knob | `#FFFFFF` | `#FFFFFF` |

Each `Lc` is read on `canvas`, but the call to action's: its words' on its own ground. White on the accent's solid reads Lc 68 in both looks. Under a brand's seed the solid is
the seed itself where it stands apart from the canvas (§10.3).

The default look's own choices (Layer B: each is one field of the preset, §10):

- At least 95% neutral grey (`neutral`, `base`). One call to action in ink (`cta`), one accent (`accent`, `brand`).
  In the default look the accent marks what is chosen and what has the keyboard focus and is not a decoration; the
  main button is `ButtonKind::Ink`, which the default draws in ink.

What the palette holds in every look (Layer A):

- Every light colour has a dark twin. In dark a shadow hardly shows, so each floating step is lighter than the one
  under it and takes a lighter hairline: `canvas` 18 < `sheet` 28 < `floating` 38 < `menu` 41 < `well` 44 < `pill` 50 <
  `pill_on_well` 60.
- A flat fill never takes its holder's colour. `fill_ladder(th)` is the order above (light: `canvas`, `well`, `pill`,
  `pill_on_well`); `fill_step(th, c)` is the next step up; `surface_fill_on(th, kind, on)` picks it for a `Surface`.
  A `CardFilled` on a well is drawn a step darker by itself: do not pick its colour by hand.
- Words use an `Ink` (`desktop_ui`): `Primary` → `ink`, `Secondary` → `ink2`, `Tertiary` → `ink3`, `Accent`, `Danger`,
  `Positive`, `Warning`, `OnAccent`, `OnAccentFill` (what reads on the accent's fill: a filled accent button's words),
  `OnDanger`, `OnPositive`, `OnWarning` (on a state's solid ground), `OnChosen`, `OnMedia` (white over a picture),
  `OnInk` (what reads on the call to action). On a `SurfaceTone::Solid` the first
  four are drawn in what reads on that tone (`ink_on`): pass no ink of your own.
- The contrast floors of §2.4.

### 2.2 Accents and chart colours (`AccentColor::pair`: light, dark)

Each is its hue's scale: `S9` in light (`S11` for `Amber`, `Yellow` and `Lime`, whose `S9` is too light for a mark on
white), `S10` in dark, each at least Lc 45 on its canvas (55 in light). `AccentColor::fill` is its solid ground, `S9` in both
looks. A preset picks one as `accent` and one as `chart`, or leads with a brand's own seed (`with_brand`, §10.3) in place
of `accent`.

| | Light | Dark | Solid | Words on the solid |
|---|---|---|---|---|
| `Neutral` | `#0D0D0D` | `#F5F5F5` | its look's | the canvas's white, near black |
| `Amber` | `#9E5D00` | `#FFBB44` | `#FBAC16` | `#3A2400`, Lc 63 |
| `Blue` | `#0E87FF` | `#4EA1FF` | `#0E87FF` | white, Lc 68 |
| `Cyan` | `#009AB2` | `#00B2CB` | `#009AB2` | white, Lc 66 |
| `Emerald` | `#00A26F` | `#0ABB83` | `#00A26F` | white, Lc 65 |
| `Fuchsia` | `#CD3DD8` | `#E15FEC` | `#CD3DD8` | white, Lc 72 |
| `Green` | `#00A541` | `#33BB5B` | `#00A541` | white, Lc 64 |
| `Indigo` | `#6A77FF` | `#8393FF` | `#6A77FF` | white, Lc 70 |
| `Lime` | `#557D00` | `#B6E749` | `#A7DD29` | `#202F00`, Lc 71 |
| `Orange` | `#DA5F00` | `#F27613` | `#DA5F00` | white, Lc 70 |
| `Pink` | `#E43C92` | `#F75DAA` | `#E43C92` | white, Lc 71 |
| `Purple` | `#AB56F5` | `#BC77FF` | `#AB56F5` | white, Lc 71 |
| `Red` | `#EB4344` | `#FF6361` | `#EB4344` | white, Lc 70 |
| `Rose` | `#EC3D61` | `#FF5E7C` | `#EC3D61` | white, Lc 70 |
| `Sky` | `#0093D3` | `#1EAAED` | `#0093D3` | white, Lc 67 |
| `Teal` | `#009F91` | `#23B6A7` | `#009F91` | white, Lc 65 |
| `Violet` | `#8E66FF` | `#A187FF` | `#8E66FF` | white, Lc 71 |
| `Yellow` | `#8D6800` | `#FCE049` | `#F5D31C` | `#312900`, Lc 77 |

`on_accent` is `ink_on_color(accent)`: white where white reads at least `ink_on_least` (Lc 50) on it, else `#0D0D0D`.

A chart's five inks (`Theme::chart`, `ChartTone::C1 … C5`) come from the one chart colour `c`: `c1 = c`,
`c2 = lerp_color(c, canvas, 0.45)`, `c3 = lerp_color(c, ink, 0.3)`, `c4 = lerp_color(c, ink, 0.6)`,
`c5 = lerp_color(c, canvas, 0.72)`; in dark `c2` takes 0.36 of the canvas and `c5` 0.56, so the fifth is still seen. Two series read apart without a second loud hue. `ChartTone` also has `Accent`,
`Positive`, `Warning`, `Danger`, `Neutral`.

### 2.3 Tones (`NoticeTone`, tinted faces, `Tone` and `Emphasis`)

`NoticeTone`: `Neutral`, `Info`, `Positive`, `Warning`, `Danger`. A toned face (`Callout`, `Badge`, `InlineCode`,
`Blockquote`) takes shares of its tone over what it stands on (`tone_face.pion`): a soft ground 10% light / 18% dark,
a surface ground 5% / 9%, its rim 30% / 40%, an outline 48% / 56%. Never mix a tone by hand: pick the `variant`.

A control or a surface is coloured by role (`buttons.pion`), never by a colour:

- `Tone`: `Neutral` (the ink and the greys), `Ink` (the call to action, `Theme::cta`), `Accent` (the accent or the
  brand), `Danger`, `Positive`, `Warning`. `Tone::color(th)` is its colour as words;
  `Tone::mark(th)` as what is no word and what a wash or an outline is mixed from (the same, but a state's `danger_mark`,
  `positive_mark`, `warning_mark`); `Tone::fill(th)` its solid ground (`Theme::accent_fill` for `Accent`, `danger_fill`,
  `positive_fill`, `warning_fill` for a state);
  `Tone::on(th)` what reads on that ground.
- `Emphasis`: `Solid` (the tone's fill, what reads on it, the key cap's shadow and top light), `Tinted` (a wash of
  it, `tinted`: 12% light / 22% dark, its words in it), `Outline` (a key cap edged in it: 48% / 56% of a coloured
  tone, the hairline for a neutral one, `Theme::outline_w` wide), `Quiet` (the well's grey, or a
  step further where that would not show: on a well, a dark floating surface, a coloured wash), `Plain` (no ground), `Dashed` (no ground
  till the pointer comes, a dashed hairline round it, its words a step quieter: "add one").
- `ButtonStyle::new(tone, emphasis)` is a control's whole look; `control_paint(th, style, under)` turns it into
  colours, its words kept at least `control_words_least` (Lc 45) on its ground in every look.
- `desktop_ui::SurfaceTone`: `Kind` (the surface's own fill), `Tinted(tone)` (its fill washed with the tone),
  `Solid(tone)` (the tone's fill), `Wash(tone)` (its own fill under the tone's fill fading from its top to nothing at
  its foot). On a solid tone the secondary and tertiary inks are 72% and 52% of what reads on it at the least
  (`surface_tone_secondary`, `surface_tone_tertiary`), more where that would not read (`solid_tone_inks`); a chosen
  pill on it is washed 20% (`surface_tone_pill_share`). A wash lays the tone at 32% in light and 48% in dark along
  its top (`surface_wash_light`, `surface_wash_dark`; straight down, `surface_wash_angle` 180°), thinned where the
  primary ink would read under Lc 75 on it (`surface_wash`). Measured tops on the canvas: the default blue `#B2D8FF`
  in light (ink Lc 77) and `#104A83` in dark (ink Lc 90, the secondary ink 50: only the primary ink is held
  there). It is the one gradient the library draws.

### 2.4 Contrast floors (every look)

`Theme::from_preset` keeps these whatever the preset says, by moving a colour's lightness alone (`ensure_lc`). All are APCA's `Lc`:

| What | On | `Contrast::Standard` | `Contrast::High` |
|---|---|---|---|
| `ink` | the canvas, the well, the pill | 75 (`contrast_ink`) | 80 |
| `ink2` | the same | 55 (`contrast_ink2`; the default draws 83 on the canvas in light, 63 in dark) | 75 |
| `ink3` | the same | 30 (`contrast_ink3`; the default draws 67 in light, 39 in dark) | 60 |
| `danger`, `positive`, `warning` as words | the same | 60 (`contrast_state`) | 60 |
| `on_cta` on `cta`, `on_accent` on `accent`, a control's words on its ground | | 50 (`ink_on_least`), a control's words 45 (`control_words_least`) | the same |
| `on_accent_fill` on the accent's fill | | 60 (`accent_fill_on_least`); a middling colour a brand says and keeps takes the more readable of white and a deep ink (black at the deepest), from 54 up to 60: `#F97316` 58, `#FF7A00` 55, `#14B8A6` 55 | 60 |
| A brand's own colour as the accent's fill | the canvas | 0.08 apart in OKLab (`accent_fill_least`, `oklab_apart`); under it the fill is the accent | the same |
| A field's accent focus line (`FocusRingStyle::Accent`) | the field's own fill | 30 (`focus_contrast_least`) | 30 |
| The accent, a brand's light and dark accents | the canvas | 55 in light (`brand_light_least`), 45 in dark (`brand_least`) | the same |
| The focus ring | the canvas | 30, at least 1.5pt wide and half opaque (`focus_contrast_least`, `focus_w_least`, `focus_alpha_least`) | the same |

At `High` a hairline is also twice as strong (`contrast_edge_times`) and each step of the fill ladder stands 1.5 times
further off the canvas (`contrast_fill_times`).

## 3 Surfaces and elevation

`desktop_ui::Surface(parent, kind=…)` is the one place a ground, its corners, its shadow and its rim are said.

| `SurfaceKind` | Fill | Lift (`SurfaceLift`) | Corner (`SurfaceRadius::Auto`) | For |
|---|---|---|---|---|
| `Canvas` | `canvas` | `Flat` | square | the window |
| `Floating` | `floating` | `Float` | `r_l` 12 | a floating card, a toast |
| `Raised` | `floating` | `Raised` | `r_l` 12 | a card lifted only a little |
| `Menu` | `menu` | `Overlay` | `menu_r` 10 | a menu, a popover, a hover card |
| `Sheet` | `sheet` | `Flat` | `r_sheet` 12 | a sheet's panel |
| `Dialog` | `sheet` (`well` in dark) | `Flat` | `r_sheet` 12 | a dialog's card |
| `Well` | `well` | `Flat` | `r_l` 12 | a grey group |
| `Sidebar` | `sidebar` | `Flat` | square | a sidebar |
| `Pill` | `pill` | `Flat` | capsule | a chosen pill, a secondary button |
| `Knob` | `knob` | `Knob` | capsule | a slider's knob |
| `Field` | `field_fill` | `Flat` | the step's 8 (`FieldAt(step)`; 6 at `Xs`) | a field's box |
| `InsetPage` | `canvas` | `Crisp` | `inset_page_r` (`r_s` 6) | the page set into a grey shell (`CanvasTone::InsetLight`) |

A `Floating`, `Raised`, `Sheet` or `Dialog` surface takes the look's edge as its rim (`Theme::edge_w`, `Theme::rim`:
a 1pt hairline by default) in both looks: white on white needs an edge as black on black does. A menu takes
`Theme::menu_rim()`: under hairlines its own quiet line (1pt, black 8% light, white 12% dark), under any other edge
the look's. A `Well` and a `Pill` are edged only where the look's edge is a `Line` or `Bold`. An `InsetPage` takes the
look's rule as its hairline (`Theme::edge_w`, `Theme::rule`; the rim under a `Line` or `Bold` edge). The modal
components (`Dialog`, `Sheet`, `CommandDialog`) add their own overlay shadow and scrim.

A surface may wear a tone and an edge of its own: `Surface(tone=SurfaceTone::Tinted(tone) | Solid(tone) | Wash(tone))`,
`Surface(edge=EdgeStyle::…)` (`edge_paint`), the same on `Card` (§2.3). The fills of the table are the theme's: a
canvas tone other than `Standard` stands each of them at its own grey (§10.3).

Shadows are one seven-step multi-layer ladder (`ShadowStep`, `shadow.pion`), expressed as CSS `box-shadow` layers
(`DropShadowLayer { dx, dy, blur, spread, ink }`, `blur` a CSS blur radius, drawn via `View::shadows`; light uses cool
slate `shadow_ink_light`, dark uses `#000000`), in the default finish (`Finish::Keycap`):

| Step | The theme's name | Layers (CSS `x y blur spread`, light / dark alpha) | Under |
|---|---|---|---|
| `Xs` | `shadow_raised` | `0 1 2 0` (5% / 32%) | a segmented control's pill, a raised card, a select face |
| `Sm` | `shadow_key` | `0 1 2 0` (6% / 36%), `0 1 3 0` (10% / 48%) | an outlined button, a filled control, a joined group, a drop well |
| `Md` | `shadow_knob` | `0 2 4 -2` (6% / 36%), `0 4 8 -2` (10% / 48%) | a slider's knob (this one under every finish) |
| `Lg` | `shadow_float` | `0 4 6 -2` (3% / 24%), `0 12 16 -4` (8% / 40%) | a popover, a hover card, a floating toolbar or composer |
| `Xl` | `shadow_overlay` | `0 8 8 -4` (3% / 24%), `0 20 24 -4` (8% / 40%) | a menu, a select's list, a toast, a tooltip, a dragged row |
| `X2l` | `shadow_layers(X2l)` | `0 24 48 -12` (18% / 56%) | a modal (`Dialog`, `CommandDialog`, `Sheet`, `Drawer`, `SideDrawer`) |
| `X3l` | `shadow_layers(X3l)` | `0 32 64 -12` (14% / 52%) | a hero overlay surface |

A component's set role reads the theme's name (`theme(v).shadow_float`); a product's own surface says a step:
`Surface(lift=SurfaceLift::Step(ShadowStep::Sm))`, or `theme(v).shadow(step)`. `shadow_knob` and `SurfaceLift::Knob`
stay as they are under every finish; `shadow(Md)` and `Step(Md)` turn with it. No shadow is `Shadow::none()`. A state of one thing keeps a token of its own, off the ladder: a
switch's knob (`shadow_switch`: blur 3, dy 1.5, black 16% in both looks), a slider's knob held (`slider_knob_shadow`), a
key cap's lip (`kbd_lip`), glass (`liquid_shadow`, `liquid_lens_shadow`).

A filled control also takes a faint light along its top (`Theme::sheen`: white 12%, `btn_solid_sheen`) in the default
finish alone. The other finishes (`ShadowStep::layers_finished`, `ShadowStep::finished`):

| `Finish` | `Xs` | `Sm` | `Md` | `Lg` | `Xl` | `X2l` | `X3l` | Top light |
|---|---|---|---|---|---|---|---|---|
| `Flat` | none | none | none | none | as `Keycap` | as `Keycap` | as `Keycap` | none |
| `Soft` | blur x2, dy x1.5, ink x1.2 on every layer | same | same | same | same | same | same | none |
| `Hard` (no blur, the ink at 90%: `finish_hard_drop`, `finish_hard_ink_share`) | dy 2 | dy 2 | dy 3 | dy 3 | dy 4 | dy 5 | dy 6 | none |
| `Tactile` (a hard lip in the look's soft line: `lip_raised`, `lip_depth`) | dy 2 | dy 3 | as `Keycap` | as `Keycap` | as `Keycap` | as `Keycap` | as `Keycap` | none |

A `Tactile` key stands on a lip `lip_depth` (3pt) deep, a solid one's its own colour a step darker (`lip_ink`), a lined
one's its line's, and goes `lip_press` (2pt) down into it as it is pressed, its foot staying where it stood. Its `Bold`
edge is a soft grey, never the ink.

Read a lift from the theme, by its name or its step as above, never from the table (`ShadowStep::plain`): the finish is
in the theme. `shadow_float_room` (22pt; `shadow_float_room_up` 10pt over its top: the largest `Lg` lift of any finish in
either look) is the room a clipping box leaves so a floating control's shadow inside it is drawn whole, so switching
the finish lays nothing out. Modal scrim (`modal_scrim(th, tone)`): `ScrimTone::Dim` (the default)
`modal_scrim_share = 0.7` of `Theme::scrim`; `ScrimTone::Soft` `Theme::scrim_soft()` as it is (a cool light grey in
light, black 40% in dark), said by the suite (`SuitePreset::scrim_tone`) or by one surface (`Dialog(scrim=…)`,
`Sheet(scrim=…)`, `Drawer(scrim=…)`); the palette's lighter, `command_scrim_share = 0.4`.

A layered lift (`Elevation` in `elevation.pion`: `drops : Array[DropShadowLayer]` cast outside the outline, the first
lowest, and `insets : Array[InsetShadowLayer]` inside it, each `{ dx, dy, blur, spread, ink }` as CSS's `box-shadow`
says it, `blur` a CSS blur radius) is what a surface casts over its lift's one shadow. The default look casts none
(`Theme::elevation_float`, `Theme::elevation_overlay` are `Elevation::none()`); a suite whose metrics say a layered lift
(`SuiteMetrics::layered_lift`: `MetricsProfile::DesignTool`, `Workspace`) stands its floating surfaces and overlays on
two more under a `Keycap` or `Soft` finish (`Elevation::of_finish`; none under `Flat` or `Hard`):

| Layer | Token | Light | Dark | Reach |
|---|---|---|---|---|
| contact | `elevation_contact_*` | dy 1, blur 2, black 6% | dy 1, blur 2, black 20% | 4pt |
| ring | `elevation_ring_*` | no blur, spread `hair_w`, black 6% | no blur, spread `hair_w`, black 40% | 1pt |

A crisp lift (`SurfaceLift::Crisp`, `Elevation::crisp(dark)`) is one layer alone, CSS's `0 1px 1px` pulled in at its
sides so no grey halo shows past them, only under its foot: a card, a key cap or an inset page set down on its
ground. It casts no soft shadow under it (`surface_shadow` gives none for `Crisp`).

| Layer | Token | Light | Dark | Reach |
|---|---|---|---|---|
| crisp | `elevation_crisp_*` | dy 1, blur 1, spread −0.25 (`elevation_crisp_spread`), black 10% | the same, black 40% | 2.5pt |

Every layer reaches no further than `shadow_float_room` (`Elevation::reach`), so turning a layered lift on lays nothing
out. It is drawn by `elevate(v, by)` (`desktop_ui`'s `base.pion`, through `View::shadows` / `View::inset_shadows`), the
one place one is said; `Surface` calls it for `Float`, `Overlay` (and `Step` `Lg` and `Xl`) and `Crisp` lifts, faded with the surface, none on
liquid glass.
`desktop_audit` holds a layered lift to the room a clipping box leaves as it holds a shadow (`Tree::shadows_of`).

## 4 Lines and edges

| Token | pt | Where |
|---|---|---|
| `hair_w` | 0.5 | one device pixel at 2x: a table's row line, a palette's rule; the default edge |
| `rule_w` | 1 | a rule between groups, a check box's rim, a button group's seam; the `Line` edge |
| `Theme::edge_w` | 0.5 by default | the look's edge (`EdgeStyle::width`): `None` 0, `Hairline` 0.5 (`hair_w`), `Line` 1 (`rule_w`), `Bold` 2 (`edge_bold_w`): a floating surface's rim, a raised card's |
| `Theme::outline_w()` | 1 by default | a control's outline (a key cap, an outlined button, a joined group, a field's line): the edge, never under `btn_outline_w` (1) where there is one, none under `EdgeStyle::None` |
| `menu_rim_w` | 1 | a menu's rim under hairlines (`Theme::menu_rim()`); the look's edge otherwise |
| `chip_rim_width(th)`, `mark_rim_w(th)` | 0.5 at least | a chip's rim and the rim round a swatch: the look's edge where wider, never none |
| `focus_w` / `focus_gap` | 2 / 2 | the keyboard focus ring: 2pt wide, 2pt out, concentric, in `Theme::focus`; a gate takes any ring from `focus_w_least` 1.5 that reads Lc 30 on its canvas |
| `focus_ring_room` | 4 | what a holder that clips leaves round a control for its ring to be whole |
| `tabs_underline_h` | 2 | the chosen tab's underline |
| `glyph_stroke` | 1.5 | an open-source glyph's stroke, at every size (`glyph_stroke_semibold` 1.75, `glyph_stroke_thin` 1.25); Invar's own is 1.5 at `g_16` and grows with the root of the size |

`Separator` tones: `Rule` (the 1pt rule), `RuleHair`, `Hair` (the 1pt full-bleed line of a table), `Cut` (between a
well's rows). Never two lines together, never a line on a surface's own edge.

The colour of an edge (`Theme::rim`, `Theme::hair`): under `Hairline` black 8.6% / white 10.2%; under `Line` the ink
at 14% (`edge_line_share`); under `Bold` the ink; under `None` clear. Every edge is drawn inside its box: switching
it lays nothing out.

A field (`a_field.pion`, every text control and field-like trigger), in the default look:

| State | Fill | Edge |
|---|---|---|
| rest | `field_fill`: white in light; the canvas with white 2.4% over it in dark (`field_fill_dark_lift`) | `field_edge_w` (1pt) in `Theme::hair` |
| pointer over | the same | 1pt, the ink at 22% (`field_hover_share`) |
| keys in it | the same | 1pt, the ink at 50% light / 45% dark: a deep grey, not the accent, not a second ring |
| invalid | the same | 1pt in `Theme::danger` |
| disabled | the whole drawn at `press_off_alpha` 0.5 | |

The edge is drawn inside its box in every state and every look, so nothing grows or jumps as the keys come and go
(`field_line_w(th)`: an outlined button's line, `Theme::outline_w`: 1pt, 2pt under `Bold`; in the default look one
width through every state). Under `EdgeStyle::None` a field is filled with the well's grey instead (`field_fill`), clear at rest,
its 1pt line coming with the pointer and the keys.

Two choices of the preset turn a field (`with_fields`, §10.2):

| Choice | Fill at rest | Edge at rest | Edge with the keys in it |
|---|---|---|---|
| `FieldStyle::Outlined`, `FocusRingStyle::Ink` (default) | as above | as above | the ink at 50% / 45%, `field_line_w` wide: Lc 58 on the white field, 32 in dark |
| `FieldStyle::Filled` | the well: `#F6F6F6` / `#2C2C2C` (`#E8E8E8` on `CanvasTone::RecessedLight`, `#383838` on `ElevatedDark`) | clear (`field_edge`), coming with the pointer | as `focus_style` says (the ink's line reads Lc 55 on the light well, 34 on the dark one) |
| `FocusRingStyle::Accent` | | | `Theme::focus`, held to Lc 30 on the field's own fill (`field_edge_focus`), `field_focus_line_w` wide: 1.5pt (`field_accent_focus_w`), or the look's edge where that is wider, grown inside the box. `#0E87FF` on a light field, `#4EA1FF` on a dark one |

## 5 Type

By default Inter Variable 4.1 (carried in the library, `wght` 100–900, optical size held at 14, `cv11` and `ss01` on)
for words; its display end (`numeral_face`) for figures standing alone and large; the host's monospaced face for code;
the system's face for Chinese, Japanese and whatever Inter lacks. Both of the library's are given to the host at once, by
the first `provide_theme` / `provide_suite` (`ui_face_ready`).

A preset sets headings and running words apart (`heading`, `body`), each a `FontChoice`: `Inter`, `System` (the
host's own), `Mono` (the host's monospaced), or `Brand`, the app's own face, given once before the first word is
drawn: `desktop_tokens::provide_brand_face(bytes, weight=0)` (a TrueType or OpenType file; `0` for a variable one;
`STYLES.md` §2.6). Never given, `Brand` words are drawn in the host's fallback face. The sizes, line boxes and weights
below hold in every face; the tracking column is Inter's own and is zero in any other face
(`TextStyle::tracking_in(face)`).

| `TextStyle` | Size / line (pt) | Tracking (em) | Weight | Face | Typical use |
|---|---|---|---|---|---|
| `Caption` | 11 / 14 | +0.004 | 400 | body | a group title, a key cap, meta |
| `Footnote` | 12 / 16 | −0.002 | 400 | body | a field label (500), a hint, a table head, a tooltip (500) |
| `Body` | 13 / 18 | −0.006 | 400 | body | running words, a row's title, a button at `M` (500) |
| `Callout` | 14 / 20 | −0.010 | 400 | body | a large field, a message, a card title (600) |
| `Headline` | 16 / 22 | −0.014 | 600 | heading | a dialog's title, a form group's title |
| `Title3` | 18 / 24 | −0.018 | 600 (display) | heading | a page section |
| `Title2` | 20 / 26 | −0.022 | 600 (display) | heading | a page title |
| `Title1` | 24 / 30 | −0.025 | 600 (display) | heading | a hero figure, a metric |
| `Micro10` | 10 / 13 | +0.008 | 500 | body | a compact tag, a key cap, a canvas label, dense meta (a chrome role only) |
| `Micro9` | 9 / 12 | +0.010 | 600 | body | a micro badge, a ruler's tick, an avatar's initials (a chrome role only) |

- No prose a person reads is under `t_min = 11`. The two micro steps (`micro_text_styles`, never in `text_styles`) are
  a chrome role's alone: `Label(..., style=Micro9, role=TextRole::Tag)`; the roles `Badge`, `Tag`, `Kbd`, `RulerTick`,
  `CanvasLabel`, `AvatarInitials`, `Meta` may go down to `t_micro_min = 9` (`t_min_for(role)`), `Prose` (the default)
  never under 11. `Label` says its role and a micro step on its own node (`text_role_ctx`, `text_micro_ctx`);
  `desktop_audit::assert_desktop_native` fails words under their role's floor, and a micro step asked as `Prose` (drawn
  at 11 by `scaled_font_size_for`, never quietly passed). `scaled_font_size` keeps the eight steps' sizes as they were.
- Weights by name only: `w_regular` 400, `w_medium` 500, `w_semibold` 600, `w_bold` 700, and `w_heavy` 800 and
  `w_black` 900 for a display weight's titles and figures alone (`snap_weight` keeps a weight to these six). Roles:
  `w_commit` (600, what a committing control says), `w_choice` (500, a chip, a segment, a tab), `w_section` (500),
  `btn_weight` (500: a button's words are medium in every look at this revision), `heading_weight` (600).
- The display words (`TextStyle::display`: `Title1`, `Title2`, `Title3`, where no weight is said for them) and a
  metric's figures take the preset's `DisplayWeight`: `Semibold` (default) titles 600, figures 700; `Bold` 700 and
  800; `Black` 800 and 900; `Regular` 400 and 500; `Light` 300 and 400 (`DisplayWeight::title`, `DisplayWeight::figure`). A `Headline` and every smaller style
  keep their own weight in every look.
- Tracking is a share of the size as drawn, so it survives Dynamic Type (`ui::font_scale`) and a subtree's own scale
  (`provide_type_scale(v, fn() { 0.92 })`, never under `t_min`). `tracking_at(size)` gives it for a size off the ladder.
- Past `Title1` the line box and the tracking tighten as the words grow, up to `display_most` 60: 28 on 34, 35 on 42,
  60 on 64, from −0.025 to −0.030 (`display_line(size)`, `display_tracking(size)`; `Label` and `Heading` take them by
  themselves). What gives a paragraph's lines room leaves a headline's apart.
- Lines that wrap: a heading style's and centred words' come out as long as one another (`balances`; CSS's
  `text-wrap: balance`), so a title never leaves one word alone on its last line. Running words fill each line in turn,
  but never end on one short word alone: one or two of the line above come down to it (CSS's `text-wrap: pretty`), on no more
  lines. `Label(balance=, pretty=)` say otherwise; words still being written take `pretty=false`, or a word goes to and
  fro. `MarkdownView` does all of it by itself, its headings balanced, and leaves what is written into it while it is
  shown as it came. Break a title by hand (`\n`) only where the sense asks for it.
- A line read well holds 45 to 80 letters, 25 to 40 in Chinese: words in a wide column take `measure_of(v, style)`
  (`measure_read` 40 ems) as their `max_width`, `MarkdownView(measured=true)` for a document. Code, tables and rules
  keep the whole column.
- A heading belongs to what follows it, and room says so before size does: `MarkdownView` keeps 24 over a heading
  (`md_block_gap` + `md_head_above`) and 8 under it (`md_head_below`), its running lines `md_line_gap` 2 taller than a
  control's (Body 13 on 20). Lay out a page of your own the same way, about three times as much over a heading as under
  it, and turn one thing for a level (size, weight or ink), not all three.
- Laid out round words, a height or a width said in points grows with them: `style_line_of(v, style)` is how tall a line
  is drawn now (`running_line_of`: one of words that wrap, in the suite's leading), `row_grown(v, h, lines)` a row holding
  such lines, `column_grown(v, w)` a column of words. A `ui::field` of your own is told `field_size_of(v, style)` and
  `field_line_of(v, style)`, not what is drawn: it grows its words itself, and `field_weight_of(v)`.
- A person's own size of words is five closed steps, `WordSize::Smallest` 0.875, `Small` 0.9375, `Standard` 1, `Large`
  1.125, `Largest` 1.25, given once at the window's root (`provide_word_size(v, fn() { size.get() })`). Put the choice in
  your product's own settings page and keep it with the person's settings: no preset and no code says it. Words alone
  grow; a control's height, glyph and gaps are the density's.
- Running words are 400, or 450 under `BodyWeight::Book`, put on in one place (`BodyWeight::of`); `w_medium` and heavier
  stay. A static face draws its nearest cut.
- Atoms: `Label` (any style), `Title(level=1…4)` (24, 20, 18, 16), `Body`, `Footnote`, `Caption`. `Heading(level=1…9)`
  is 12, 14, 16, 18, 20, 24, then the display sizes 28, 35, 60 (Title1 set larger by a type scale).
- Figures that line up or change: `tabular=true`. Lines: `Lines::One` (cut with an ellipsis, gives way first),
  `NoCut`, `Clip`, `Max(n)`, `Wrap`.
- A row's title is `row_title_style` (Body), its second line `row_sub_style` (Footnote).

## 6 Spacing

`Spacing` (19 steps) and the same points by number:

| Step | pt | Step | pt | Step | pt |
|---|---|---|---|---|---|
| `None` | 0 | `Lg` / `sp_12` | 12 | `X6l` | 48 |
| `Xxs` / `sp_2` | 2 | `Xl` / `sp_16` | 16 | `X7l` | 64 |
| `Xs` / `sp_4` | 4 | `X2l` / `sp_20` | 20 | `X8l` | 80 |
| `Sm` / `sp_6` | 6 | `X3l` / `sp_24` | 24 | `X9l` | 96 |
| `Md` / `sp_8` | 8 | `X4l` / `sp_32` | 32 | `X10l` | 128 |
| `Ml` / `sp_10` | 10 | `X5l` / `sp_40` | 40 | `X11l` | 160 |
| `Lx` / `sp_14` | 14 | | | | |

Every even step to 16 is on the ladder (0, 2, 4, 6, 8, 10, 12, 14, 16), then the 4pt grid. `sp_2` sits between two stacked
lines of one block, `sp_6` between a glyph and the words beside it in a compact control. `page_x` (24) is where words
stand from a page's sides.

A suite style's density moves a gap along `spacing_density_steps` (the ladder without the atomic `Ml` and `Lx`):
`Theme::gap(pt)` = `Spacing::of_pt(pt).styled(density_shift)`. Measured: at density +1 (`Maia`, `Luma`) 8 → 12 and
10 → 12, 14 → 16; at −1 (`Nova`, `Mira`) 8 → 6, 12 → 8, 2 → 2. A gap off the ladder is kept as said, which is why a bare
number breaks a style.

## 7 Corners

`Radius` (10 steps) and the roles that name them:

| Step | pt | Role token | What |
|---|---|---|---|
| `None` | 0 | | |
| `Xxs` | 2 | `r_xxs` | a hairline mark's ends, a swatch's inner rim, an editor's near-square tag (`TagRadius::Micro2`) |
| `Xs` | 4 | `r_xs` | a check box, a key cap, a little badge, an inline code run |
| `Sm` | 6 | `r_s` | a menu's row, a tag, a tooltip, a compact button |
| `Md` | 8 | `r_m` | a control's box: a button, a field, a select, a segmented track, a toast |
| `Ml` | 10 | `r_ml` (`menu_r`, `float_r`, `dropdown_r`) | what floats over a control: a menu, a dropdown, a popover, a hover card |
| `Lg` | 12 | `r_l`, `r_dialog`, `r_sheet` | a card, a well, a dialog, a sheet, a toolbar |
| `Xl` | 16 | `r_xl` | a panel, a large card, the command palette, a composer |
| `X2l` | 20 | | what a style two steps rounder makes of a card |
| `Full` | 9999 | `r_capsule(h)` = `h / 2` | a switch, a pill, a badge, an avatar |

`r_micro` (2.5) is the one corner off the even steps: a dense inline tag's (`TagRadius::Micro25`). A tag's micro
corners are never rounded along the ladder by a style, only squared by a square one (`TagRadius::in_theme`).

Rules:

- Concentric inside: inner = outer − inset. A menu's row highlight is `menu_r − menu_pad` = 10 − 4 = 6 (`menu_row_r`);
  a control inside a field stands `control_inset` 4 in and takes 8 − 4 = 4; a palette's row takes
  `command_r − command_pad` = 16 − 8 = 8.
- A style moves every role along `radius_style_steps` (4, 6, 8, 12, 16, 20; the atomic 2 and 10 go to the role step
  past them): `Theme::corner(r)`. Measured: `Maia` / `Rhea` (+1) 8 → 12, 10 → 12; `Luma` (+2) 8 → 16, 12 → 20, 16 → 20;
  `Mira` / `Sera` (−1) 8 → 6, 10 → 8, 4 → 4 (never under `Xs`); `Lyra` squares every corner, capsules included.
- A preset may say its corners apart from its style (`RadiusOverride`, §10.2): the style's corners are replaced, its
  gaps kept. Measured on the roles 4 / 6 / 8 / 10 / 12 / 16: `None` 0 throughout; `Small` 4 / 4 / 6 / 8 / 8 / 12;
  `Medium` as said; `Large` 8 / 12 / 16 / 16 / 20 / 20 (`radius_large_shift` 2). A control's corner
  (`Theme::control_corner`) is a capsule wherever the suite says `ControlShape::Capsule`, under `None` too.
- A corner is never drawn rounder than half its box's shorter side (`Radius::for_height`).

## 8 Glyphs, controls, targets

| Ladder | Steps | Use |
|---|---|---|
| glyphs | `g_12`, `g_14`, `g_16`, `g_18`, `g_20`, `g_24` | 12 a badge's mark, beside Caption; 14 beside Footnote and Body, in a compact control; 16 a regular control's and a row's lead; 18 beside glyphs of 20, one that fills its grid more (a player's download); 20 a large control, a toolbar; 24 an empty state |
| controls | `ControlStep::Xs` 24, `S` 28, `M` 32, `L` 36, `Xl` 40 | 24 a dense table or panel, a chip; 28 a toolbar's, a small one; 32 the regular button, field, select; 36 a form's lead field; 40 a hero's |
| rows | `row_xs` 24 … `row_xl` 40, read through `Theme::row_h` | 24 a dense inspector's; 28 a menu's, a sidebar's, a tree's; 36 a table's, a list's; 40 a palette's |
| marks | `mark_24` … `mark_40`, `mark_48`, `mark_56` | what is neither a control nor a row (an avatar, a day, a disc): the same under every density |

- Stroke: `glyph_stroke` 1.5pt at every glyph size in the open-source sets (a 24-grid stroke scaled down would draw a
  hairline at 14); Invar's own icons are 1.5pt at 16 and their pen grows with the root of the size.
- Target: `hit(p)` = 24pt on every system (WCAG 2.2 target size); `press_hit` never gives less. A control faded under
  `press_seen_least` 0.5 takes no press; a disabled one is drawn at `press_off_alpha` 0.5.
- Icons: Invar's own set (`IconStyle::Invar`, the default: `docs/invar-icons-spec.md`) and four open-source ones (`Lucide`,
  `Tabler`, `Phosphor`, `Remix`), 241 semantic names (`scripts/desktop_icon_map.txt`), one name in every set, Lucide
  where a set lacks it. `IconVariant` turns the corners, the stroke, the fill and the stance of Invar's, and
  `with_icon_manner(IconManner)` all of them with the feel in one word (`docs/invar-icons-spec.md`, Appearance).
- Optical centring & visual centre of gravity:
  1. **Single glyph, said once** (`Glyph(…, optical=)`, `Optical`): `Off` (default) centres by geometry; `Auto` moves
     the glyph's ink box `OpticalStrength::factor()` of the way from its holder's middle towards where its full
     correction puts it (`optical_auto_shift`: target `12 + k × (box_c − perceptual_c)` on the grid, so a vector drawn
     off its grid's middle is moved back by what it was drawn off, never pushed twice); `Measured(dx, dy)` takes shares
     of the size. Strength: `Off` 0, `Balanced` `optical_balanced` 0.5 (default), `Full` 1, said by the suite
     (`SuitePreset::optical_strength`, `optical_strength_ctx`, broadcast; switched with nothing laid out). The full
     corrections are shares of the glyph's size on the 24-unit grid: chevron 1/24 towards its point, arrow 0.5/24,
     play 1/24, a wide triangle 1.2/24 up, `delete-left` 1.25/24, `send` 0.75/24, `log-out` 1/24, per-set ones
     precomputed in `desktop_icon_pack`; never more than `optical_most` 2/24. `glyph_ink_box(style, name, size,
     optical=, strength=)` says where the ink is drawn and `glyph_ink_insets` the clear room round it, so a control at
     a block's edge stands by its ink, not its box. When to say which: the optical weight boundaries, at this section's end.
  2. **Asymmetric glyph+words visual centre of gravity**: equal ink distances (`left_ink == right_ink`) look visually
     heavy on the glyph end because a filled/stroked glyph carries more optical mass than open letterforms and sits
     inside a curved end arc. `capsule_sides(pad, lead_clear=, trail_clear=, lead_glyph=, trail_glyph=)` leaves
     pure-words ends at full `pad` (symmetric) and tightens any glyph end by `clear + pad * capsule_glyph_bias`
     (`capsule_glyph_bias = 0.25`, giving the `3:4` optical ratio via `capsule_glyph_ink(pad) = 0.75 * pad`), clamped
     to a minimum box inset of `pad * capsule_min_pad_share` (`pad / 3`). Concrete examples: a `24pt` compact chip
     (`pad = 12pt`) places glyph ink at `9pt` vs `12pt` words (and nests a `16pt` `×` hover disc `5pt` from the right
     edge, concentric with the `4pt` vertical inset); a `32pt` regular chip/button (`pad = 16pt`) pairs `12pt` glyph
     ink with `16pt` words; an `8pt` state tag pairs `6pt` glyph ink with `8pt` words. A compact capsule (`pad` at most
     `capsule_compact_pad` 6pt, or `compact=true`: a micro tag, a 16pt tag) takes no bias: its glyph's ink stands as far
     in as its words' (`capsule_glyph_ink(pad) = pad`), only its grid clear taken back.

### Optical weight boundaries: when the eye, not the geometry, centres a glyph

Optical centring is a judgement made per glyph, never a rule applied to every one. Ask in order: is the glyph
symmetric? Does it stand alone in a holder whose middle the eye reads (a disc, a square, a capsule's end)? Was its vector
already balanced by its maker (`glyph_ink_box` against its grid's middle)? Only a directional glyph alone in such a
holder, drawn on its grid as geometry, takes `Auto`.

| Situation | Say | Never |
|---|---|---|
| A symmetric glyph (`plus`, `close`, `search`, `check`, `minus`, `settings`, `more-horizontal`) in a disc or a square | `Optical::Off` (the default): its geometric middle is its visual one | `Auto` by reflex |
| A directional or asymmetric glyph (`play-filled`, `chevron-*`, `arrow-*`, `send`, `delete-left`) alone in a disc, a square or a capsule's end | `Optical::Auto`, moved the suite's `OpticalStrength` of the way to its perceptual centre (`Balanced`, `0.5`, by default) | a full push past where it reads centred (`Full` by hand), or a `dx` / `.margin` on top |
| A vector already balanced in its own grid (a brand's play mark, a design exported off its middle) | `Optical::Off`, or check it with `glyph_ink_box` and say `Optical::Measured` | `Auto` over it: pushed twice, it reads off to its tip |
| A 1:1 port whose reference was measured | `Optical::Measured(dx, dy)`, shares of the 24-unit grid, the measure noted beside it | `Auto` over the reference's own placement |
| A glyph inline with words (a row's leading mark, a menu row, a breadcrumb) or one that turns about its middle (a refresh, a disclosure) | `Off`: the row's line or the turn's middle places it | `Auto`: the turn wobbles, the row's marks stand apart |
| A compact capsule (a micro tag, a small chip, `pad` at most `capsule_compact_pad` 6pt) or words alone | symmetric ink: `capsule_sides(..., compact=true)` (automatic at `capsule_compact_pad`) | the 25% glyph bias: on so little room it crowds the glyph against its end |
| A roomy glyph+words capsule (a button, a chip, a segment: `pad` 8pt or more) | `capsule_sides(..., lead_glyph=true)`: the glyph's side tightened, 3:4 | equal geometric padding |
| A product look that wants no push, or the strongest | `SuitePreset::with_optical_strength(OpticalStrength::Off / Full)`, switched live, nothing laid out | a component's own strength or nudge |

## 9 Component measures

Buttons (`buttons.pion`; words are `w_medium`):

Every control stands on one table (`controls.pion`: `ControlStep`), read through `Theme::control(step)`; no component
keeps a table of its own, its public size only says a step:

| `ControlStep` | Height | Words | Glyph | Side padding | Gap | Corner role |
|---|---|---|---|---|---|---|
| `Xs` | 24 | Footnote | 14 | 8 | 6 | `r_s` 6 |
| `S` | 28 | Footnote | 14 | 10 | 6 | `r_m` 8 |
| `M` | 32 | Body | 16 | 12 | 6 | `r_m` 8 |
| `L` | 36 | Body | 16 | 14 | 6 | `r_m` 8 |
| `Xl` | 40 | Callout | 16 | 16 | 8 | `r_m` 8 |

The padding is one rule, `(height − 8) / 2`; a side a glyph ends is drawn in by its clear room (`capsule_sides`). The
suite's style moves the padding and the gap along the spacing ladder. Steps by name: `ButtonSize` and `FieldSize` `Xs`,
`S`, `M`, `L`; `IconButtonSize::Compact` `Xs`, `Small` `S`, `Regular` `M`, `Large` `L` (`Xl` and `Hero` are a media app's
round marks, 48 and 56); `SelectSize::S1` `Xs`, `Compact` `S`, `S2` `M`, `S3` `Xl`; `SegmentedSize::Xs` `Xs`, `Compact` `S`,
`Regular` `M`. `IconButtonShape::Round` is a capsule. Controls beside one another on a line are of one step.

A press is shown as a colour (not a scale, in every look at this revision), by one rule for the ink, the
accent, a state and a brand's colour alike (`Theme::pressed(base)`): the theme's `press` laid over the ground, or
where that wash would not be seen on it (a black wash on ink) the ground turned 18% towards the canvas
(`press_ink_to_canvas`); the pointer over it shows `hover_share` 0.6 of that (`Theme::hovered(base)`). A button by
role: `ButtonStyle` (§2.3); round ends whatever the style: `ControlShape::Capsule`, on one control (`shape=`) or
across the suite (the preset's `control_shape`).

A control inside a field stands `control_inset` 4 in from its edge on every side (`ControlMetrics::inner`: 24 in a 32
field). The clear button is a 16pt disc with a 12pt cross. An accent focus line is 1.5pt (`field_accent_focus_w`),
inside the box.

| Component | Measures |
|---|---|
| Menu | card 200–320 wide, corner 10, padding 4; rows 28 tall, words 8 in, lead column 16, glyph 14, shortcut in Footnote at least 24 after the words; group title 24 tall in Caption 500; `menu_gap` 4 off its control, `menu_edge` 8 inside the window; a submenu opens after 120 ms, closes after 150 ms |
| Dropdown (select, combobox, pickers) | card 180–320 wide, corner 10, padding 4; rows 28; 8 rows shown (`Select`: 10) |
| Select | `SelectSize::S1` / `S2` / `S3`: 24 / 32 / 40 tall, `Compact` 28; typeahead resets after 500 ms |
| Popover | 288 wide, padding 16, corner 10, 6 off its control; 8 inside the window at most, scrolling past that, as a hover card |
| Hover card | 320 wide, padding 16, 8 off; opens after 500 ms, closes after 200 ms |
| Tooltip | line 24 tall, Footnote 500, 8 side padding, corner 6, at most 240 wide, 6 off; delay 500 ms; `keys` as flat caps after its words |
| Dialog | at most 448 wide (alert 400, least 280), 32 off the window's sides, padding 20, corner 12; answers 32 tall, 8 apart; grows from 0.96 |
| Sheet | at most 400 wide from a side (`size=Wide`: 720), 8 off the window's edges, padding 24; from top or foot at most 60% of the window |
| Drawer | at most 640 wide, rests at 55% or full, 40 left above it, grabber 36 × 4 |
| Command palette | 560 wide, 18% down the window, corner 16, padding 8; search line 48 (the focus ring round its words cornered 6, `command_input_r`), rows 40 in Body, 8 rows shown, headings 24 (32 after another group) in Footnote 500 |
| A row too narrow for all it holds | its words at least `row_words_least` 120 (grown with the size of words) beside what ends them, else the end goes under them; a label at most `label_share` 40% beside its value |
| Sidebar | 244 wide, rail 48; rows 28 tall, 8 in, glyph 16, 2 between rows, nested rows 24 further in; group title 24 tall in Caption 500, 16 above a group; folds on `Motion::Medium`, key `B` with the command key; a rail by itself in a window under its width, a rule and `split_detail_least` (320, or the app's `page_least`), opened there in a `SideDrawer` |
| Tabs | 32 tall, 12 side padding, 4 between, Body 500; underline 2pt over a hairline that starts under the first tab's words; pill inset 2 |
| Segmented | `Regular` 32 / `Compact` 28, knob inset 2, corner 8, Body / Footnote 500 |
| Switch | 32 × 20, knob 16, travel 12, target 24 tall |
| Slider | track 4 tall, knob 16 round, row 24 tall; `SliderLook::Scrubber` the same track played in the accent's fill, knob 12 (`slider_scrubber_knob`) |
| A player's bar (`media.pion`) | `AudioPlayer` at most 744 wide, corner 12, its bar 44 tall, 12 in and 10 from top and foot; over a picture 40 tall, 8 from top and foot; 12 between controls; under 388 wide 10 in, 4 between and no speed; controls 24 square (speed 48 wide), corner 6, glyph 20 (the download's 18), off at 45%; tips after 300 ms; times Footnote in the monospaced face, 36 wide |
| A player's timeline, volume, speeds | track 6 in a line 24 tall, at least 64 long (24 under 324 wide), knob 3 × 22, 5 s an arrow; volume card 32 × 96, corner 8, 8 off its button, slider 80 long, track 4, knob 8; speeds 0.25 to 2 in a menu 128 wide; a download that came or began is shown 1590 ms |
| Check box, radio | 16 square (corner 4) / 16 round, 1pt rim, mark 12 / dot 6, 8 to the label |
| Table | head 32 in Footnote 500 tertiary, rows 36 in Body and a hairline under each past that, cells 12 in; `DataTable` body 10 rows tall, 4 rows overscan |
| List row (`Item`) | at least 36 tall, 8 in, glyph 16, hover actions 14; people rows 48 |
| Card, well | corner 12, padding 16, 12 between head, body and foot; well rows 12 in, 8 over and under, at least 40 |
| Toast | 360 wide, padding 12, corner 8, stays 4000 ms, 8000 with an action; stack 24 off the corner, 3 showing, 12 peeking, each 0.05 smaller |
| Form | label column 160 wide (`Horizontal`), 16 between fields, 32 between groups, 24 above the foot; label Footnote 500, 6 over the control; message 4 under it |
| Message | bubble corner 12, padding 16 × 8, at most 78% of the row and 560 wide, words Callout; 20 between messages, 4 within a group |
| Composer | corner 16, padding 8, 1 to 8 lines, buttons 28 |
| Charts | card padding 16, corner 12; chart 220 tall, polar 200, KPI 160, sparkline 96 × 32; bars corner 4, line stroke 2, area fill 22% |
| Key cap | 20 tall, Caption 500 in the monospaced face, corner 4, a 1pt lip under it |
| Tag | never a width: as wide as its parts (`TagPart`), `tag_part_gap` 4 apart, at least as wide as tall; `TagSize::Micro14` 14 tall, Micro 9, 4 in; `Small16` 16, Micro 10, 6 in (default); `Regular20` 20, Caption, 8 in; glyph 12, dot 6; corners `TagRadius` (2, 2.5, 4, pill); `TagFill` `Solid` / `Soft` / `Outline`; words at least `tag_pad_min` 3 from its ends |
| Avatar | `S` 24, `M` 32, `L` 48; badge dot 8 with a 2pt ring; `AvatarShape::Rounded` a corner of 4 / 8 / 12 (`avatar_rounded_r`), moved by the look's corners |
| Progress, spinner | bar 4 tall; ring 16 with a 2pt stroke; how far not known, a piece of 0.35 crosses the bar in 1400 ms, an arc of as much goes round; spinner 16, stroke 1.5, one turn in 800 ms |
| Skeleton | a bar 12 tall in the middle of its words' own line (Body's 18), corner 4; a face 32 across (`avatar_m`); breathing to 55% over 1600 ms |
| Scroll bar | thumb 6 wide, 2 in, at least 24 long; holds 900 ms, fades in 200 ms |
| Split view | sidebar 240 wide, 180 to 400, detail at least 320 |
| Video | its frame (`video_frame`) on a page at most 556 × 560, 9:16 to 21:9, corner 12, no edge; in a message at most 480 × 384, 3:4 to 21:9, corner 8, a 0.5 edge its picture and its bar stand in from; both at least 288 wide where there is the room, 16:9 till anyone knows, no ground of their own; its bar 12 in from the sides and the foot, 12 lower while out of sight. Over the whole window: at most 1120 wide, 48 clear all round, grown from 0.94 on `Motion::Large`; corner 12, black behind the picture; close button 32 round, 40 in from the top end; scrim 80%, blurred 8. Its small picture (`video_float_size`): at most 384 × 216, at least 288 wide, corner 12, black, a hair round it, `ShadowStep::Lg`; 16 in from the top end till it is carried, at least 8 from the sides and from what is kept clear; comes once its frame is 48 out of sight; its own bar 12 in, 4 round and between its buttons, corner 10 (`video.pion`) |

### 9.1 The suite's metrics (`SuiteMetrics`, `suite_metrics.pion`)

A toolbar's, a menu's rows', a tree's, a table's and a segmented control's measures are one closed choice of the preset
(`SuitePreset::metrics`, `MetricsProfile`), made into `Theme::metrics`; `Standard` is every measure above, value for
value. A component reads them through its theme, never as a number passed to it.

| Profile | Toolbar (`ToolbarMetrics`) | Menu rows (`MenuMetrics`) | Tree (`TreeMetrics`) | Table (`TableMetrics`) | Segmented | Layered lift |
|---|---|---|---|---|---|---|
| `Standard` | items `ControlStep::S` 28, `sp_4` in, `sp_2` apart, rules `Inset(g_16)`, raised | `menu_row_h` 28, `menu_pad` 4 in on every side | `Standard` 28 / 16 | `Standard` 36 / 32 | regular | no |
| `DesignTool` | floating, items `ControlStep::M` 32, `sp_8` in, `sp_4` apart, rules `Full`, groups on wells, a tool on in the accent | as `Standard` | `Spacious` 32 / 24, chosen row `Flush` | as `Standard` | compact | yes |
| `Workspace` | as `Standard` | `row_m` 32, `sp_6` in on every side, a lit row's words lifted (`lit_lifts_ink`) | as `Standard` | `Spacious` 50 / 32 | regular | yes |
| `Media` | as `Standard` | as `Standard` | as `Standard` | `Media` 56 / 32, head `Upper(table_upper_tracking)` | regular | no |
| `Dense` | as `Standard` | `row_xs` 24, `sp_4` in on every side | `Compact` 24 / 12 | `Compact` 32 / 28 | compact | no |

A menu keeps one measure round its rows (`MenuMetrics::pad`): over the first, beside each, under the last, and in the
corners of a lit row, concentric with the card's.

A toolbar's items' height, padding and gaps, a menu row's height and its card's padding, and the tone a tool that is on
takes follow a switch of the profile (laid out once, then at rest; a colour alone redrawn, `tree_laid == 0`). Whether a
toolbar floats, groups on wells and how its rules stand, and a tree's, a table's and a segmented control's density
(`TreeDensity::FromSuite`, `TableDensity::FromSuite`, `SegmentedSize::FromSuite`, their defaults) are read as each is
made. A density said by name stands as said whatever the suite: `TreeDensity::Spacious` (32 / 24), `TableDensity::Spacious`
(`table_spacious_row_h` 50), `TableDensity::Media` (`table_media_row_h` 56), `TableDensity::Snug` between Standard and
Compact (36 in Footnote under 32 in Caption, on a page and in a card too).

### 9.2 The suite's density (`Density`)

`SuitePreset::density` (`with_density`) moves every control and every row one step along the ladder, and nothing else (no
gap, corner, colour or mark), apart from the style's spacing and the metrics' kind of app:

| | `Compact` | `Standard` (default) | `Comfortable` |
|---|---|---|---|
| button, icon button, field, select, picker (`M`) | 28, words 12, glyph 14 | 32, 13, 16 | 36, 13, 16 |
| a toolbar's item (`S`) | 24 | 28 | 32 |
| a menu's, a sidebar's, a tree's row | 28 | 28 | 32 |
| a table's, a list's row | 32 | 36 | 40 |

A control stops at the table's ends (24, 40); a row never goes under 28 by it. A row between two steps moves with the
lower one and keeps its distance over it (38 → 42 under `Comfortable`); one at the ladder's end (40) or past it (a
table's 50 or 56) stands as said. A finger's reach (`provide_reach`) is not moved by it. Switched, the window lays out
once and rests; a part of it takes one of its own through `provide_look(v, fn(p) {
p.with_density(desktop_tokens::Density::Compact) })`. A component of your own reads a control's step through
`Theme::control` and a row through `Theme::row_h`, inside `view::Live::By`.

Other new measures: a split button's chevron part `split_chevron_w` (24), its chevron `split_chevron_glyph`
(`g_12`), its seam `split_divider_inset` (`sp_6`) in from its top and foot in `split_seam_share` (24%) of its own ink,
the round under an open chevron `split_open_d` (`g_20`) at `split_open_r`; a document tab `tabs_doc_step` (`M`, 32), its top
corners `tabs_doc_top_r` and feet `tabs_doc_inverted_r` (`r_m` both), its words the step's padding in past its feet, a
rule `tabs_doc_rule_h` between two not chosen; a chat bubble's words `bubble_pad_x` / `bubble_pad_y` in, its tail
`bubble_tail_w` out and `bubble_tail_h` up; a popover's caret `caret_w` × `caret_h`, its tip `caret_tip_r`; a
connector `connector_stroke_w` with `connector_handle_d` handles; a toolbar group's well `toolbar_group_pad` round its
items, the bar's corner concentric round the well's (`toolbar_corner`).

## 10 The suite preset

`SuitePreset` (`preset.pion`) is the one source of a look: a few closed choices and three seed colours (a brand's
colour, its own ink on it, a second one for the call to action), nothing continuous. Nothing else defines a preset, a code or a style table, and an
app never writes a `Theme`: `Theme::from_preset` is the one derivation. How to choose each field for a product:
`STYLES.md`.

```pion
///| The library's own look with every choice said: the same preset as `SuitePreset::default()`.

import "desktop_tokens"

///|
pub fn default_preset_said() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{
    style: desktop_tokens::DesktopStyle::Vega,
    base: desktop_tokens::BaseColor::Neutral,
    accent: desktop_tokens::AccentColor::Blue,
    chart: desktop_tokens::AccentColor::Blue,
    heading: desktop_tokens::HeadingFont::{ font: desktop_tokens::FontChoice::Inter },
    body: desktop_tokens::BodyFont::{ font: desktop_tokens::FontChoice::Inter },
    icons: desktop_tokens::IconStyle::Invar,
    icon_variant: desktop_tokens::IconVariant::default(),
    material: desktop_tokens::SurfaceMaterial::Solid,
    dark: false,
    neutral: desktop_tokens::NeutralChroma::Whisper,
    brand: None,
    cta: desktop_tokens::CtaSource::Ink,
    edge: desktop_tokens::EdgeStyle::Hairline,
    finish: desktop_tokens::Finish::Keycap,
    feel: desktop_tokens::MotionFeel::Restrained,
    contrast: desktop_tokens::Contrast::Standard,
    canvas_tone: desktop_tokens::CanvasTone::Standard,
    brand_on: None,
    radius_override: desktop_tokens::RadiusOverride::Auto,
    control_shape: desktop_tokens::ControlShape::Auto,
    menu_look: desktop_tokens::MenuLook::Default,
    menu_accent: desktop_tokens::MenuAccent::Subtle,
    display_weight: desktop_tokens::DisplayWeight::Semibold,
    field_style: desktop_tokens::FieldStyle::Outlined,
    focus_style: desktop_tokens::FocusRingStyle::Ink,
    cta_brand: None,
    leading: desktop_tokens::LineHeightScale::Standard,
    optical_strength: desktop_tokens::OpticalStrength::Balanced,
    metrics: desktop_tokens::MetricsProfile::Standard,
    scrim_tone: desktop_tokens::ScrimTone::Dim,
    density: desktop_tokens::Density::Standard,
    body_weight: desktop_tokens::BodyWeight::Regular,
  }
}
```

Its code is `d0s0tkr`.

### 10.1 Styles

| `DesktopStyle` | Corners (`radius_shift`) | Gaps (`density_shift`) | Controls |
|---|---|---|---|
| `Vega` (default) | as the ladder says (0) | 0 | at their role's corner |
| `Nova` | 0 | one step tighter (−1) | role corner |
| `Maia` | one step rounder (+1) | one step roomier (+1) | capsules |
| `Lyra` | every corner square | 0 | square |
| `Mira` | one step squarer (−1) | −1 | role corner |
| `Luma` | two steps rounder (+2) | +1 | capsules |
| `Sera` | −1 | 0 | role corner |
| `Rhea` | +1 | 0 | capsules |

### 10.2 Every place

| Place | Choices (default first) | What it turns |
|---|---|---|
| `style` | 8 (above) | every corner and gap along its ladder, whether controls are capsules |
| `base` | 7: `Neutral`, `Stone`, `Zinc`, `Mauve`, `Olive`, `Mist`, `Taupe` | the hue the greys lean to |
| `neutral` | 3: `NeutralChroma::Whisper`, `Soft`, `Paper` | how far they lean: at most 0.0105 of chroma at the middle greys; twice that; twice that and kept at the ends, the light canvas at lightness 0.979. OKLCH chroma at most 0.012 / 0.024 / 0.036 (`chroma_most`). `Soft` on the `Neutral` base changes nothing; `Paper` on it takes `Stone`'s warm lean |
| `accent`, `chart` | 18 each (§2.2) | what is chosen and focused; a chart's five inks |
| `brand` | `None`, or `Some(0xRRGGBBFFL)` through `with_brand(seed)` | a brand's seed said over `accent`: its light and dark accents made by `brand_pair`, its own colour kept as the accent's fill (§10.3) |
| `brand_on` | `None`, or `Some(0xRRGGBBFFL)` through `with_brand_on(ink)` | the brand's own ink on its fill (`Theme::on_accent_fill`), held to Lc 60 on it |
| `cta` | 2: `CtaSource::Ink`, `Accent` | where the main call to action takes its colour (`Theme::cta`, `Theme::on_cta`): the ink, or the accent's fill and what reads on it |
| `edge` | 4: `EdgeStyle::Hairline`, `None`, `Line`, `Bold` | `Theme::edge_w` 1 / 0 / 1 / 2 and the colour of every rim and hairline (§4) |
| `finish` | 5: `Finish::Keycap`, `Flat`, `Soft`, `Hard`, `Tactile` | the three lifts, the key cap's shadow and the top light (§3) |
| `feel` | 4: `MotionFeel::Restrained`, `Instant`, `Lively`, `Brisk` | how every way travels (`MOTION.md` §3) |
| `contrast` | 2: `Contrast::Standard`, `High` | the floors of §2.4 |
| `canvas_tone` | 7: `CanvasTone::Standard`, `OledBlack`, `ElevatedDark`, `RecessedLight`, `Branded`, `TintedLight`, `InsetLight` | how bright the canvas is and how the panels and floating steps stand over it (§10.3); a dark tone draws only a dark look, a light one only a light look, `Branded` is dark in both |
| `radius_override` | 5: `RadiusOverride::Auto`, `None`, `Small`, `Medium`, `Large` | the corners, apart from the style's density (§7) |
| `control_shape` | 2: `ControlShape::Auto`, `Capsule` | every button, icon button and toggle round-ended, whatever the corners |
| `menu_look` | 3: `MenuLook::Default`, `Inverted`, `Translucent` | a menu in the look of what opens it, in the other look, or of liquid glass (`SuitePreset::menu_preset`) |
| `menu_accent` | 2: `MenuAccent::Subtle`, `Bold` | a menu's lit row a quiet wash, or the accent's fill with what reads on it |
| `display_weight` | 5: `DisplayWeight::Semibold`, `Bold`, `Black`, `Regular`, `Light` | how heavy titles and a metric's figures are (§5) |
| `field_style` | 2: `FieldStyle::Outlined`, `Filled` | a text field at rest (§4) |
| `focus_style` | 2: `FocusRingStyle::Ink`, `Accent` | how a text field shows the keys are in it (§4) |
| `heading`, `body` | 4 each: `FontChoice::Inter`, `System`, `Mono`, `Brand` | the faces (§5) |
| `icons` | 5: `IconStyle::Invar`, `Lucide`, `Tabler`, `Phosphor`, `Remix` | the glyph set |
| `icon_variant` | 144: `IconVariant` of `corner` (`R0Sharp`, `R0Round`, `R1`, `R2`, `R3`, and cut off instead of round `C1`, `C2`, `C3`), `stroke` (`S1`, `S1_5`, `S2`), `fill` (`Outlined`, `Filled`, `Toned`: lines over a paler body) and `stance` (`Upright`, `Leaning`) | how Invar's own set is drawn (`R3`, `S1_5`, `Outlined`, `Upright` by default). Six that belong to a feel have a name: `with_icon_manner(IconManner::Plain)`, `Playful`, `Athletic`, `Technical`, `Soft`, `Editorial` |
| `material` | 2: `Solid`, `LiquidGlass` | floating chrome solid or glass (§11; `Frosted` is a subtree's alone, coded `Solid`) |
| `metrics` | 5: `MetricsProfile::Standard`, `DesignTool`, `Workspace`, `Media`, `Dense` | what its chrome is measured by (`Theme::metrics`, §9.1) |
| `scrim_tone` | 2: `ScrimTone::Dim`, `Soft` | the scrim under every modal surface: the theme's dimming, or a cool light grey (§3) |
| `density` | 3: `Density::Standard`, `Compact`, `Comfortable` | every control and row a step down or up the ladder (§9.2) |
| `body_weight` | 2: `BodyWeight::Regular`, `Book` | running words at 400 or 450 (`w_book`), a field's with them; 500 and heavier stay (§5) |
| `dark` | `false`, `true` | the look; the person's, said with `with_dark` |

Builders, each returning a new preset: `with_dark`, `inverted` (the other look), `with_brand`, `with_brand_on`,
`with_cta`, `with_cta_brand`, `with_edge`, `with_finish`, `with_feel`, `with_icon_manner(manner)` (the four icon choices
and the feel), `with_contrast`, `with_neutral`, `with_canvas_tone`, `with_radius`, `with_control_shape`,
`with_menus(menu_look, menu_accent)`, `with_display_weight`, `with_fields(field_style, focus_style)`,
`with_optical_strength`, `with_metrics`, `with_scrim_tone`, `with_density`, `with_body_weight`, `with_leading`;
`branded()` (a panel of it on its brand's deep colour) and `menu_preset()`
(what a menu of it is drawn in); any other field through `SuitePreset::{ ..p, style: … }`.

### 10.3 What is derived

- `Theme::from_preset(p)` reads `p.normalized()`, the one place a combination that cannot stand is corrected:
  `EdgeStyle::None` with `Finish::Flat` (a surface with neither an edge nor a lift would be lost) is lifted `Soft`; a
  brand colour and its ink are made opaque; a `Branded` canvas is drawn dark.
- `brand_pair(seed, light_canvas, dark_canvas)`: in light the seed, darkened only till it reads Lc 55 on the canvas; in
  dark the seed at 0.9 of its chroma (`brand_dark_chroma`), lightened till it reads Lc 45; the hue kept. Measured on
  the default canvases: `#5B5BD6` → `#5B5BD6` / `#838BFD`; `#0F766E` → `#0F766E` / `#56A39A`; `#F2545B` → `#F2545B` /
  `#F4676A`; a yellow `#FFD400` → `#B49500` / `#FBD53F`; a lime `#9FE870` → `#63A92D` / `#A4E67C`; a green `#1ED760` →
  `#00AE49` / `#42D46B`; a blue `#0D99FF` → `#0D99FF` / `#2F9AF5`.
- The accent's fill (`Theme::accent_fill`) is the brand's seed as it is wherever it stands 0.08 off the canvas in OKLab
  (`accent_fill_least`), else the accent. What reads on it (`accent_fill_ink`): the brand's ink where the preset says
  one, held to Lc 60 (`accent_fill_on_least`); where the fill is the accent itself, `on_accent`; else white where
  white reads Lc 60; else a deep ink of the fill's own hue (OKLCH lightness 0.28, chroma at most 0.09), held to
  Lc 60. Measured: the lime takes `#163100` (76), the green `#003310` (62), the yellow `#322800` (78); the blue `#0D99FF`
  (61) and the coral `#F2545B` (66) keep white in both looks. Under `CtaSource::Accent` these are the call
  to action's colours.
- A canvas tone stands the greys at its own levels (`preset_levels`), then the base, the neutral and the contrast
  tint them as any other. Measured on the default base and contrast:

| `CanvasTone` | `canvas` | `sidebar` | `sheet` | `floating` | `menu` | `well` | `pill` | `pill_on_well` | `rule` | `ink` / `ink2` / `ink3` on the canvas (`Lc`) |
|---|---|---|---|---|---|---|---|---|---|---|
| `OledBlack` (dark) | `#000000` | `#000000` | `#121212` | `#181818` | `#1C1C1C` | `#242424` | `#2C2C2C` | `#363636` | `#1E1E1E` | 103 / 63 / 40 |
| `ElevatedDark` (dark) | `#1E1E1E` | `#2C2C2C` | `#282828` | `#2C2C2C` | `#303030` | `#383838` | `#3E3E3E` | `#484848` | `#323232` | 101 / 63 / 38 |
| `RecessedLight` (light) | `#F0F0F0` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#E8E8E8` | `#E2E2E2` | `#D8D8D8` | `#DEDEDE` | 93 / 75 / 58 |
| `InsetLight` (light) | `#FCFCFC` | `#F2F2F2` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#F3F3F3` | `#EFEFEF` | `#E8E8E8` | `#E6E6E6` | 100 / 82 / 65 |
| `Branded`, seed `#4A154B` | `#38023A` | `#48134A` | `#521D52` | `#582359` | `#5C285C` | `#602D60` | `#673767` | `#724572` | `#5A265B` | 101 / 66 / 51 |

  `Standard` is §2.1's. In the look a tone does not draw (`preset_canvas_tone`) the theme is `Standard`'s. A
  `Branded` ground takes each grey into the brand's hue at its own OKLCH lightness, the brand's chroma (0.11 at the
  most, `branded_chroma_most`) whole at and under a lightness of 0.35 and less as it lightens, so its inks stay near
  white. On a tone of its own the accent is held to the same floor on that canvas too (the default blue is drawn
  `#0083FB` on the grey desk).
- The inks, the states and what reads on the accent are held to §2.4's floors on the preset's own canvas, well and
  pill. At standard contrast every default look already reads, so none of the default's colours moves.
- A theme keeps the preset it was made from (`Theme::preset`); `preset_at(v)` is the whole preset a node is drawn in.

### 10.4 The code

A preset is written as a code (`encode` / `decode`) and as the Pion that makes it (`to_pion`). The code says the
suite, not the look: light or dark is the person's.

- A preset the first code can say whole (every later choice at its default, no brand, no brand face) keeps its
  7-character `d` code: the tag `d`, five base-36 digits and one check digit. There are 1 632 960 of them
  (`preset_count()`).
- One the second code can say whole (every choice past the contrast at its default, no brand ink) keeps its `e` code:
  the tag `e`, six base-36 digits and a check digit, and where it has a brand colour `.` followed by 6 hex digits for
  an untagged sRGB colour (`e4ydctka.5b5bd6`) or 14 hex digits for a Display P3 tagged colour (the 8-hex high 32-bit P3
  payload followed by the 6-hex low 24-bit sRGB8 fallback), the check digit taken over every hex digit too.
  1 337 720 832 presets (`preset_count_e()`), times any seed.
- Any other is an `f` code: the tag `f`, nine base-36 digits and a check digit (11 characters), then `.rrggbb` (or
  14-hex P3 `.pppppppprrggbb`) for a brand colour and `-rrggbb` (or 14-hex P3) for its ink where it has them, in that
  order, each mark and all its hex digits taken into the check digit (`f000qyo0tks` the default on `OledBlack`;
  `f00fhxc0tkd.9fe870-163300` a lime, its ink and capsule controls; a mixed P3/sRGB example carries 14-hex after `.`
  and 6-hex after `-` or `+`). 4 815 794 995 200 presets (`preset_count_f()`), times any seed and ink.
- Past those, a `g` code (11 characters: a sixth canvas tone, a lighter display weight, a second brand colour after
  `+rrggbb` or 14-hex P3, a leading), and past the default optical strength or metrics an `h` code (12 characters: the `g` code's
  places, then the optical strength, then the metrics, the most significant, so an `h` code written before the metrics
  were counted, `h0khga680tk7`, reads as it did), and past the six canvas tones an `h` code counts
  (`canvas_tones_g`, frozen) or past the default scrim, density or body weight an `i` code (13 characters: the `h` code's places,
  the canvas tone counted over all seven, then the scrim tone, the density and the body weight, the most significant, so
  an `i` code written before those two were counted, `i04z8ofi80tke`, reads as it did; its colours as a `g` code's).
- Past the default `icon_variant`, a `j` code (14 characters: the `i` code's places, then the variant, the most
  significant, its colours as a `g` code's): `j1hxrz7l7k0tkc` is the default with Invar's icons cut square.
- A finish past the first four (`finishes_e`, frozen: `Tactile`) is said in a `k` code (15 characters: the `j` code's
  places, then the later finish, the most significant, its colours as a `g` code's).
- An icon variant past the first thirty (`preset_variants_j`, frozen: cut corners, two tones, a leaning stance) or a feel past
  the first three (`motion_feels_e`, frozen: `Brisk`) is said in an `l` code (17 characters: the `k` code's digits, then two
  of its own that say both, the feel over the variant, so a later feel may be added and every `l` code reads as it did,
  while a later variant asks for a code of its own; its colours as a `g` code's): `l02z1oidd7k0tk5uf` is the default with its icons in
  the `Athletic` manner.
- The icon set counts in every one of them: the four open-source sets in the place they always had, Invar's in a block
  above every other place, so a code written before it reads as the set it said (`d000tkb` is the default with `Lucide`).
- Every code ever written reads as it did: a `d` code reads every later choice at its default, an `e` code every
  choice past its own. `encode` writes the shortest that says the preset whole.
- The check digit (a Damm fold) catches every single-character error and every adjacent swap; `decode` gives `None`
  for a wrong tag, length, digit, mark, order or check.

### 10.5 The five product looks

Each is one preset and nothing more (`product_presets()`); `packages/desktop_shots` draws them
(`DESKTOP_SHOTS_ONLY=presets`).

| | Code | Says | Measured, light look |
|---|---|---|---|
| `SuitePreset::warm_paper()` | `e3zu9eax` | `Maia`, `Stone`, `Orange`, heading `Brand`, `Paper`, `Flat` | canvas `#FAF8F3`, accent `#DA5F00`, its solid `#DA5F00` under white; dark canvas `#14120E` |
| `SuitePreset::finance_high_contrast()` | `ebitcto7` | `Mira`, `Line`, `Flat`, `Instant`, `High` | every ink past the high floors of §2.4, edges 1pt |
| `SuitePreset::brand_saas()` | `e4ydctka.5b5bd6` | default, `CtaSource::Accent`, brand `#5B5BD6` (`brand_saas_seed`) | call to action `#5B5BD6`, white on it Lc 82, in dark too (its fill is the seed; the dark accent is `#838BFD`) |
| `SuitePreset::brutalist()` | `eeip5yjo` | `Lyra`, `Yellow`, heading `Mono`, `Bold`, `Hard`, `Instant`, `High` | edges 2pt of the ink, every corner 0, accent `#8D6800` light / `#FCE049` dark, its solid `#F5D31C` in both |
| `SuitePreset::consumer_soft()` | `e9djmtpu.f2545b` | `Luma`, faces `Brand`, `Soft`, `CtaSource::Accent`, `EdgeStyle::None`, finish `Soft`, `Lively`, brand `#F2545B` (`consumer_soft_seed`) | no edges, a field filled `#F6F6F6`, card corner 20, white on the coral Lc 66, in dark too |

### 10.6 Giving it, and taking it on

```pion
///| Giving a preset to a window, writing it as a code, and a part of the window taking it on in another look.

import "desktop_tokens"
import "signals"
import "view"

///| The codes of the default preset and of one led by a brand: `("d0s0tkr", "end1ctkf.5b5bd6")`.
pub fn preset_codes() -> (String, String) {
  let led = desktop_tokens::SuitePreset::default().with_brand(0x5B5BD6FFL).with_cta(desktop_tokens::CtaSource::Accent)
  (desktop_tokens::SuitePreset::default().encode(), led.encode())
}

///| `root` in the preset `code` says (the default where it is no code), dark as the system is, its side panel in the
///| other look.
#render_thread
pub fn PresetWindow(root : view::View, code~ : String) -> view::View {
  // (None: a wrong tag, length, digit or check digit)
  let said = match desktop_tokens::SuitePreset::decode(code) {
    Some(p) => p
    None => desktop_tokens::SuitePreset::default()
  }
  let preset = signals::signal(said)
  root.box(fn(win : view::View) -> Unit {
    // (look, material and the motion's feel; before `win` holds anything)
    desktop_tokens::provide_suite(win, fn() { preset.get() })
    let _ = win.fill().row(view::Live::Is(true)).ground(view::Live::By(fn() { desktop_tokens::theme(win).canvas }))
    let _ = win.box(fn(side : view::View) -> Unit {
      // (the holder's preset, changed: a dark panel on a light window and a light one on a dark window)
      desktop_tokens::provide_look(side, fn(held) { held.inverted() })
      let _ = side.ground(view::Live::By(fn() { desktop_tokens::theme(side).canvas }))
    })
  })
}
```

- `provide_theme_by(v, preset)` gives the look, the icon style, the faces and the motion's feel;
  `provide_material_by(v, preset)` the material; `provide_suite` both. `provide_theme(v, dark)` is the default suite
  in light or dark. With none above it a subtree is drawn in the system's light or dark.
- While the person has the system ask for more contrast (`ui::more_contrast()`) every look is made at `Contrast::High`,
  whatever its preset says. `provide_suite` with no look above it is the window's, and has the system's own bars drawn
  light or dark as it is. There `⌘` (elsewhere `Ctrl`) with `+`, `-` and `0` makes all of the window larger, smaller and
  as it was (`window_zooms`), where nothing in it took the key; `zoom_keys=false` leaves these keys alone.
- `provide_look(v, f)` gives `v`'s subtree its holder's preset as `f` turns it (`inverted()`, `with_contrast(…)`,
  `with_brand(seed)`, `with_edge(…)`, `branded()`, `with_canvas_tone(…)`): the preset is changed, never a colour, so
  the dark twin, the contrast and every press come with it; a dialog or a menu opened inside takes it on. Call it
  before `v` holds anything. The library does the same for its own: `Sidebar(look=Inverted | Branded)` gives itself
  `inverted()` or `branded()`, and every menu opens in `menu_preset()` of its holder.
- Read it back with `theme(v)`, `is_dark(v)`, `icon_style(v)`, `material(v)`, `preset_at(v)` (all tracked);
  `motion_feel(v)` is read untracked, once as a way sets out.
- Switching colours, corners, edges, finishes, the brand and its ink, the neutral, the contrast, icons, the material,
  the canvas tone, the corner override, the control shape, the menus, the fields or a wash lays nothing out
  (`tree_laid == 0`): every edge is drawn inside its box, and `shadow_float_room` is the largest lift of any finish. The
  motion's feel draws nothing at all. Density, fonts and the display weight lay out once, then the window rests
  (`idle == 0`). `desktop_ui/src/suite_switch_test.pion` holds them all.

## 11 Platform and material

- `DesktopPlatform`: `Mac`, `Windows`, `Linux`, `Web` (`detect_platform()`; `provide_platform(v, p)` to play another
  in a test; in a browser it is the system under it, `Web` only where the browser does not say). One visual language on every system: what differs is the keys and the haptics. `KeyMod::Command` is `⌘`
  on a Mac and `Ctrl` elsewhere; `Shortcut(mods, key)` writes a shortcut in the system's order.
- Haptics by meaning (`Haptic`: `Select`, `Tap`, `Rigid`, `Impact`, `Confirm`, `Reject`), played by `Pressable`; a
  trackpad's tick where the host has one, nothing elsewhere.
- Frosted glass: `SurfaceMaterial::Frosted`, a subtree's alone (`provide_material`; a preset drawing it `Solid`), draws a
  regular sheet (`LiquidLook::sheet()`) as frosted glass (`paint::Glass::frosted`): what is under it blurred by
  `frost_blur` (24), saturated `frost_saturation` (1.6) times, the floating fill over it at `frost_tint_share` (72%), its
  ground clear, its rim and solid shadow kept; no bend, no bevel, drawn once and at rest after (`a_liquid_glass.pion`).
- Progressive blur (opt-in): `ScrollEdgeEffect` (`None` by default, `ProgressiveBlur`, `PureProgressiveBlur`) is switched
  per subtree via `provide_scroll_edge` (outside `SuitePreset`'s frozen base-36 URL code) or per viewport on `ScrollArea`
  and `Page` (`scroll_edge=`, `edge_size=` default `scroll_edge_h` 40, `scroll_edge_easing=` default
  `paint::ProgressiveEasing::EaseOut`), or standalone via `ProgressiveBlur(easing=)`. Radius `progressive_blur` (32),
  veil `progressive_tint_light` (50%) / `progressive_tint_dark` (60%), saturation `progressive_saturation` (1.055);
  `PureProgressiveBlur` uses no veil and saturation `1.0`. Zero hidden glass at top rest.
- Material: `Solid` is the default. `SurfaceMaterial::LiquidGlass` turns a subtree's
  floating chrome (a menu, a popover, a sheet's head, a held knob) to liquid glass; every other surface stays solid,
  and where the system asks for less transparency glass is drawn as `Solid`. Glass is drawn by the one atom
  `a_liquid_glass.pion` from `liquid_glass.pion`'s numbers. Ask for it with `provide_material` or the preset, never by
  calling a glass primitive (`GLASS_OUTSIDE_ATOM`, `GLASS_PACKAGE`). No blur at rest, but
  where a video shows through what stands over it (its bar, its close button, its scrim: `media_glass`), and those are
  there only while they are used. Menus alone of glass, the rest
  of the suite solid: `MenuLook::Translucent`.
