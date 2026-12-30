# invar-mobile: tokens

Every value the library draws with, as `packages/mobile_tokens/src` says it. Sizes are points (iOS pt = Android dp) at 1x. Colours are `Int64`: low 32 bits are the `0xRRGGBBAA` sRGB8
fallback, and chromatic OKLCH colours also pack 10-10-10 Display P3 channels in the high 32 bits (bit 62 tag, rendered
in Display P3 whenever the host enables `hostapi::set_color_gamut(DisplayP3)`).

**The rule:** a size, colour, radius, gap, weight, shadow or spring is read from `mobile_tokens` by name. It is never
written as a number in a component or a page. A value the ladder lacks goes into `mobile_tokens` first. The numbers
below are for choosing a token and reviewing a picture, not for copying into code. Where an older prose document
disagrees with a number here, the token source is right.

Each section says which layer it is ([STYLES.md](STYLES.md#the-two-layers-whole)). **Layer A** values hold in every look:
spacing, the page's lines, the type ladder and its floor, a finger's reach, control sizes, the corner ladder's
shape (concentric, capsules, the sheet), haptics, the contrast floors. **Layer B** values are the default look's
(`MobilePreset::default()`) and are what a product's preset turns: the colours and the canvas's tone, the shadows
and a key's lip, how round the role corners are, a button's shape, a card's line, the tab bar, the faces and the
display weight. A Layer B value is never read as a number: it is read off the theme, by role.

```pion
///| Reading tokens: the theme inside a `view::Live::By` (followed as the look changes), sizes by name, a role corner
///| through the look (`surface_corner_by`: moved by a preset's roundness, nothing laid out again).
#render_thread
pub fn MyTokenSwatch(parent : view::View) -> view::View {
  parent.box(fn(v : view::View) -> Unit {
    let _ = v.fixed(mobile_tokens::btn_m, mobile_tokens::btn_m).ground(view::Live::By(fn() { mobile_tokens::theme(v).well }))
    mobile_ui::surface_corner_by(v, mobile_tokens::concentric(mobile_tokens::r_l, mobile_tokens::sp_8))
  })
}
```

(That is an atom's code. A page never styles a node: it passes arguments to components.)

## Colour: the default look (Layer B)

The library's own look, `MobilePreset::default()`, in light and dark, the same on iOS and Android: a white paper
canvas, solid floating surfaces lifted by soft shadows, ink in three greys, one blue accent.
`mobile_tokens::provide_theme(v, dark)` gives a subtree this look; `mobile_tokens::theme(v)` reads whichever look a
subtree is in. A product's look turns the values below through its preset (next section); the roles, and the rules
under the table, do not change.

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
dark on light); every contrast floor check and search uses the conservative dual-gamut floor `apca_min(words, ground)`
so both sRGB and Display P3 screens meet the guarantee: `lc_text` 60 words (running, a control's, on a solid ground: `on_fill_least`), `lc_solid` 50 the least
`on_color` keeps white at, `lc_large` 45 large words, a link or a chosen mark, `lc_mark` 30 what is not words, and a
placeholder.
`contrast(a, b)` is still WCAG 2's ratio, for an app that must report it; the library holds nothing by it, and a pair at a
floor above can read under WCAG's 4.5:1 (white on the blue solid is 3.6:1).

| `Theme` field | Light | Dark | What it is |
|---|---|---|---|
| `canvas` | `#FFFFFF` | `#0F0F0F` | the screen behind everything |
| `floating` | `#FFFFFF` | `#212121` | round buttons, the tab capsule, the composer, a toast |
| `menu` | `#F9F9F9` | `#262626` | an anchored menu's card, a popover |
| `sheet` | `#FFFFFF` | `#1A1A1A` | a sheet; a dialog (a dialog in dark takes `well`) |
| `well` | `#F2F2F2` | `#2C2C2E` | a grey group, a field, a search capsule |
| `pill` | `#F2F2F2` | `#363638` | a chosen segment or chip, a secondary button |
| `pill_on_well` | `#E7E7E7` | `#424245` | a pill standing on a well: a step darker, so it still shows |
| `knob` | `#FFFFFF` | `#FFFFFF` | a slider's or a switch's knob |
| `ink` | `#0D0D0D` | `#F5F5F5` | words, glyphs, the neutral commit (`ButtonKind::Ink`) |
| `ink2` | `#6B6B6B` | `#BABABA` | second lines, values, section heads |
| `ink3` | `#A3A3A3` | `#808080` | end marks, placeholders, what is off |
| `rule` | `#F2F2F2` | `#262626` | a 1pt rule between groups |
| `accent` | `#0E87FF` | `#4EA1FF` | the one accent as it reads on the canvas: a chosen tick, a link, a tint, a badge, words and glyphs in the accent |
| `on_accent` | `#FFFFFF` | `#FFFFFF` | words on the accent |
| `accent_fill` | `#0E87FF` | `#0E87FF` | the accent's solid ground: an accent disc (`IconButton(kind=Accent)`), an accent `FAB`, an accent swipe action, a card in `Solid(.Accent)`. Its hue's solid step (`S9`), one colour in both looks; the brand's own colour where the preset says `AccentFill::Vivid` |
| `on_accent_fill` | `#FFFFFF` | `#FFFFFF` | words on that ground (`Ink::OnAccentFill`) |
| `cta` | `#0E87FF` | `#0E87FF` | the ground of the one commit (`Button` `Primary`): the accent's fill, or the ink where the preset says `cta: Ink` |
| `on_cta` | `#FFFFFF` | `#FFFFFF` | words on the commit |
| `danger` | `#DF3639` | `#FF6361` | what destroys, an error |
| `chosen` / `on_chosen` | `#0E87FF` / `#FFFFFF` | the same | what is chosen by its ground alone (a ticked box, a chosen day, a badge): the accent's fill, or the accent where a brand's own colour is too faint to be seen (under `chosen_least` Lc 20 on the canvas or a well) |
| `positive` | `#33BB5B` | `#33BB5B` | a switch turned on, income, success |
| `warning` | `#FBAC16` | `#FFBB44` | a warning's mark (words in `warning_ink`: `#9E5D00` / `#FFBB44`) |
| `press` | `#000000` 6% | `#FFFFFF` 8% | laid over a pressed surface |
| `rim` | `#FFFFFF` | `#FFFFFF` 8% | a floating surface's edge (a lift in dark) |
| `scrim` | `#000000` 30% | `#000000` 50% | under a sheet or dialog |
| `toggle_off` | `#787880` 32% | `#787880` 36% | a switch's track turned off |
| `track` | `#787880` 20% | `#787880` 32% | what a progress bar, ring or slider fills |

A theme also carries where it came from and what its preset said besides colour: `preset` (the `MobilePreset` it
was worked out of: what `provide_look` turns), `radius_shift` (0, +4 or -4: `Theme::corner`), `heading_face` and
`body_face`. `danger`, `positive`, `warning`, `knob`, `scrim`, `press`, `rim`, `toggle_off` and `track` are the same
in every look.

- **Tints**: a tinted ground (`ButtonKind::Tinted`, `Destructive`, an active `MetaChip`) is its colour at 12% over
  what it stands on in light, 22% in dark (`tinted`, `tinted_light`, `tinted_dark`).
- **Nested fills never match their holder.** `fill_ladder(th)` orders the solid fills: light `canvas → menu → well →
  pill_on_well`; dark `canvas → sheet → floating → well → pill → pill_on_well`. A canvas tone has its own order: a
  tinted light page stands its white cards over it (`well → canvas → pill_on_well`), a true black one its cards
  directly above black, under its elevated sheet and floating surfaces (`canvas → well → sheet → floating → pill → pill_on_well`). A flat fill drawn on a
  surface of its own colour is drawn one step up (`fill_step`, `surface_fill_on`). You get this by using `Surface`
  / `SurfaceKind`; you lose it by writing a ground yourself.
- **Colours are mixed premultiplied** (`lerp_color`), so a clear wash turning into a solid never passes through a
  grey.
- **State is never colour alone**: a tone comes with a glyph or words (`Banner`, `Tag`, `Metric`'s arrow).
- **Dark** lifts floating surfaces two steps over the canvas and adds a rim, since a shadow does not show on black.
- **A pressed solid** is `Theme::pressed(ground)`: 12% of white over a dark ground (luminance under 0.18), of black
  over any other (`pressed_wash`); a hover is half of it (`Theme::hovered`, `hover_share`). One rule for an ink, an
  accent, a brand or a danger ground; no pressed colour is ever said by hand.

These rules are Layer A: they hold whatever the colours are.

## Looks: what a preset turns (Layer B)

`MobilePreset` (`preset.pion`) is the one input a theme is worked out of (`Theme::from_preset`, with `color.pion`'s
OKLCH and APCA arithmetic). `Theme::from_preset(MobilePreset::default())` is `Theme::light()` value for value, and
dark `Theme::dark()` (`preset_test`). How to choose one for a product is [STYLES.md](STYLES.md); this is what each
field is.

| Field | Type | Default | Choices |
|---|---|---|---|
| `accent` | `MobileAccent` | `Blue` | `Blue`, `Indigo`, `Purple`, `Pink`, `Red`, `Orange`, `Amber`, `Green`, `Teal`, `Graphite` |
| `brand` | `Option[Int64]` | `None` | any seed (`0xRRGGBBAA` sRGB or Display P3 tagged `Int64`), drawn as the accent in place of `accent` |
| `neutral` | `NeutralChroma` | `Whisper` | `Whisper`, `Soft`, `Paper`, `BrandTint` |
| `cta` | `MobileCta` | `Accent` | `Accent`, `Ink` |
| `roundness` | `Roundness` | `Native` | `Native`, `Soft`, `Crisp`, `Sharp` |
| `finish` | `MobileFinish` | `Soft` | `Flat`, `Soft`, `Lifted`, `Tactile3D` |
| `feel` | `MobileFeel` | `Native` | `Native`, `Snappy`, `Lively` ([MOTION.md](MOTION.md)) |
| `heading`, `body` | `MobileFace` | `Inter` | `Inter`, `System`, `Brand` |
| `material` | `SurfaceMaterial` | `Solid` | `Solid`, `LiquidGlass`, `Frosted` (frosted docked bars alone) |
| `dark` | `Bool` | `false` | |
| `fill` | `AccentFill` | `Readable` | `Readable`, `Vivid` |
| `brand_on` | `Option[Int64]` | `None` | the words on a vivid fill, `0xRRGGBBAA`, where the brand says them |
| `brand_ink` | `Option[(Int64, Int64)]` | `None` | the brand's own words/icon ink `(light, dark)` on canvas, apart from its fill |
| `tones` | `BrandTones` | `BrandTones::none()` | optional brand-tuned semantic tones (`positive`, `danger`, `warning`, `info`, `on_vivid`) |
| `switch_tint` | `SwitchTint` | `Positive` | `Positive`, `Accent`, `AccentFill` |
| `brand_lip` | `Option[Int64]` | `None` | optional lip colour under a `Tactile3D` accent key (`0xRRGGBBAA`) |
| `canvas` | `CanvasTone` | `Standard` | `Standard`, `OledBlack`, `Tinted`, `PureWhite` (bordered white-on-white cards) |
| `tab_bar` | `TabBarStyle` | `Floating` | `Floating`, `Docked` |
| `tab_labels` | `Bool` | `false` | each tab's name under its glyph, where they all stand whole |
| `docked_tab` | `DockedTabSelection` | `InkTint` | `InkTint`, `FramedBox` (42x36 framed chosen tab on docked bar) |
| `button_shape` | `MobileButtonShape` | `Capsule` | `Capsule`, `Rounded` |
| `edge` | `MobileEdge` | `None` | `None`, `Subtle` (1pt hairline), `Crisp` (2pt line) |
| `row_dividers` | `Bool` | `true` | whether grouped rows are ruled |
| `icons` | `MobileIcons` | `MobileIcons::invar()` | whose drawing the glyphs are: `Invar(IconVariant)` (Invar's own: `corner` `Sharp`, `Crisp`, `Small`, `Medium`, `Round`, or cut `CutSmall`, `CutMedium`, `CutLarge`; `stroke` `Fine`, `Regular`, `Bold`; `fill` `Outlined`, `Filled`, `Toned`; `stance` `Upright`, `Leaning`; all four and the feel in one word: `with_icon_manner`, [STYLES.md](STYLES.md)), `Pack` (Lucide), `Tabler`, `Phosphor`; a name a library lacks is Invar's |
| `display_weight` | `DisplayWeight` | `Semibold` | `Semibold`, `Bold`, `Black` |

Built with `MobilePreset::default()`, `warm_editorial()`, `brand_consumer(seed)`, `fintech_crisp()`, `minimal_flat()`,
`oled_banking()`, `vivid_money(seed, on?, ink?)`, `playful_tactile(seed, on~)`; turned with `with_accent`,
`with_brand`, `with_brand_ink(light, dark)`, `with_tones`, `with_switch_tint`, `with_brand_lip(lip)`, `with_neutral`,
`with_cta`, `with_roundness`, `with_finish`, `with_feel`, `with_faces(heading~, body~)`, `with_material`, `with_dark`,
`inverted()`, `with_fill(fill, on?)`, `with_canvas`, `with_tab_bar(style, labels~)`, `with_docked_tab`,
`with_button_shape`, `with_edge`, `with_row_dividers`, `with_icons`, `with_icon_manner(manner)` (the icons and the
feel), `with_display_weight`; printed back as its literal with `to_pion()`. Given to a subtree with `provide_preset(v,
fn() { preset })` (its theme, its feel, its material and its icons, followed as the preset changes); turned for a
subtree with `provide_look(v, fn(p) { ... })` (the look round `v`, read off what holds it); read with `preset_of(v)`.
Both are called before `v` holds anything.

**Accents.** Each is its hue's scale: `S9` in light (`S11` for `Amber`), `S10` in dark, its lightness alone moved where it
must be to read `Lc 55` on a light canvas and `45` on a dark one; its solid is `S9` in both looks:

| `MobileAccent` | Drawn light (on white) | Drawn dark | Solid, both looks | Words on the solid |
|---|---|---|---|---|
| `Blue` | `#0E87FF`, Lc 62 | `#4EA1FF`, Lc 50 | `#0E87FF` | white, Lc 68 |
| `Indigo` | `#6A77FF`, Lc 64 | `#8595FF`, Lc 49 | `#6A77FF` | white, Lc 70 |
| `Purple` | `#AB56F5`, Lc 66 | `#BF80FF`, Lc 49 | `#AB56F5` | white, Lc 71 |
| `Pink` | `#E43C92`, Lc 65 | `#FE63B0`, Lc 49 | `#E43C92` | white, Lc 71 |
| `Red` | `#EB4344`, Lc 65 | `#FF6E6A`, Lc 49 | `#EB4344` | white, Lc 70 |
| `Orange` | `#DA5F00`, Lc 64 | `#F6791A`, Lc 49 | `#DA5F00` | white, Lc 70 |
| `Amber` | `#9E5D00`, Lc 76 | `#FFBB44`, Lc 73 | `#FBAC16` | `#402800`, Lc 62 |
| `Green` | `#00A541`, Lc 59 | `#33BB5B`, Lc 53 | `#00A541` | white, Lc 64 |
| `Teal` | `#009F91`, Lc 60 | `#23B6A7`, Lc 52 | `#009F91` | white, Lc 65 |
| `Graphite` | `#6E6E73`, Lc 75 | `#9D9DA2`, Lc 49 | `#6E6E73` / `#97979C` | white, Lc 80 / 61 |

**A brand's seed** (`brand_pair`): in light, the seed darkened (hue and chroma kept) until it reads Lc 55 on the light
canvas; in dark, its chroma x0.9 and lightened until it reads Lc 45 on the dark canvas. The dark twin always comes of
the light one's seed, never a second literal. A seed that already reads is drawn as given (`#1A7F5A`, `#7C3AED`); a
light one is not (`#58CC02` is `#49AC00` in light, `#64CA33` in dark; `#FFD400` is `#B49500` and `#FBD53F`).
Words on the accent as words' colour (`on_accent`) are white where white reads at least Lc 50 on it, else `#0D0D0D`
(`on_color`).

**The accent's solid grounds** (`fill`, `look.pion`). `Readable`: `accent_fill` is the palette accent's solid step
(`MobileAccent::fill`), or a brand's: in light its `accent`, in dark its seed as given (its `accent` where the seed is
fainter than `chosen_least` Lc 20 on the canvas or the well), a middling one a little darker so that words read
(`solid_fill`). `Vivid`: `accent_fill` is the brand's seed as given, however light (without a brand the
palette's solid step, as in `Readable`), and `accent` is still worked out to read, so a lime button and a lime-green
link are two values of one seed. The words on either (`vivid_on`) read at least `on_fill_least` Lc 60: white where white
reads so, else a deep ink of the fill's own hue (OKLCH lightness `on_fill_deep_l` 0.30, chroma at most
`on_fill_deep_chroma` 0.11). Two exceptions, both a brand's own doing on a `Vivid` fill: its `brand_on` is kept as said from
`brand_declared_least` Lc 30, and a middling seed kept as said takes the one of the two that reads the more (the deep ink black
at the deepest), from Lc 54 up to 60: `#F97316` 58, `#FF7A00` 55, `#14B8A6` 55.

| Seed, `Vivid` | `accent_fill` | `on_accent_fill` | Reads (`Lc`) | `accent`, light / dark |
|---|---|---|---|---|
| `#9FE870` with `on=#163300` | `#9FE870` | `#163300` | 76 | `#63A92D` (`#599D1D` on a tinted page) / `#A4E67C` |
| `#9FE870` | `#9FE870` | `#193700` | 75 | the same |
| `#58CC02` | `#58CC02` | `#0B2800` | 60 | `#49AC00` / `#64CA33` |
| `#FFD400` | `#FFD400` | `#382D00` | 77 | `#B49500` / `#FBD53F` |

Only what is drawn in the fill follows it: `Theme::cta` (where `cta: Accent`), `tone_solid` and `tone_fill` of
`Tone::Accent`, `Ink::OnAccentFill`. A tint is still of the readable accent (`tone_color`).

**Neutrals.** `Whisper` is the table above. `Soft` and `Paper` cast every neutral toward hue 80 (OKLCH,
`neutral_hue`): `Soft` chroma 0.008 on surfaces (0.006 dark) and 0.010 on inks, the page still white; `Paper` 0.016
on surfaces with their lightness 0.025 down (0.010 dark, lightness kept) and 0.014 on inks. `BrandTint` casts them
toward the accent's own hue instead (`brand_tint_of`): chroma `brand_tint_surface` 0.018 on surfaces and
`brand_tint_ink` 0.012 on inks, all of it for an accent of chroma `brand_tint_full` 0.10 or more, less for a duller
one, none for a grey; white stays white. Under `#7B61FF`: well `#F0F1FE`, menu `#F8F8FF`, pill on a well `#E5E6F3`,
ink `#0C0C12`, ink2 `#6A6A72`; dark canvas `#0E0E17`, well `#2B2B35`, ink `#F4F4FD`.

| | `Soft` light | `Soft` dark | `Paper` light | `Paper` dark |
|---|---|---|---|---|
| `canvas` | `#FFFFFF` | `#100F0C` | `#FDF6EB` | `#110F0A` |
| `menu` | `#FCF9F3` | `#282623` | `#F7F0E5` | `#292621` |
| `sheet` | `#FFFFFF` | `#1C1A17` | `#FDF6EB` | `#1D1A15` |
| `well` | `#F5F2EC` | `#2E2C29` | `#F0E9DE` | `#2F2C27` |
| `pill` | `#F5F2EC` | `#383633` | `#F0E9DE` | `#393631` |
| `pill_on_well` | `#EAE7E1` | `#44423F` | `#E5DED3` | `#45423D` |
| `ink` | `#0F0D08` | `#F9F5EE` | `#100C07` | `#FAF4EB` |
| `ink2` | `#6E6B65` | `#BEBAB3` | `#6F6A62` | `#BFB9B0` |
| `ink3` | `#A6A39C` | `#83807A` | `#A8A29A` | `#857F77` |

**Canvas tones** (`canvas`, `canvas_toned`). Each turns only its own of light and dark; the other is `Standard`.

| | `Standard` light | `Tinted` light | `Standard` dark | `OledBlack` dark |
|---|---|---|---|---|
| `canvas` | `#FFFFFF` | `#F5F6F7` (`canvas_tinted`) | `#0F0F0F` | `#000000` (`canvas_oled`) |
| `sheet` | `#FFFFFF` | `#F5F6F7` | `#1A1A1A` | `#191A1C` |
| `well` | `#F2F2F2` | `#FFFFFF` | `#2C2C2E` | `#16181A` (`well_oled`) |
| `floating` | `#FFFFFF` | `#FFFFFF` | `#212121` | `#1D1F22` |
| `menu` | `#F9F9F9` | `#FFFFFF` | `#262626` | `#222427` |
| `pill` | `#F2F2F2` | `#EAEBED` | `#363638` | `#2A2C30` |
| `pill_on_well` | `#E7E7E7` | `#F2F2F2` | `#424245` | `#303237` |
| `rule` | `#F2F2F2` | `#E4E5E7` | `#262626` | `#1D1F22` |

The inks are the standard ones (`ink3` reads Lc 44 on the tinted page). The default blue reads Lc 57 on the
tinted page and Lc 50 on the black one.

**The commit.** `cta: Accent` draws `Button` `Primary` in the accent's fill with its words (`accent_fill` /
`on_accent_fill`: the accent's own in a readable look, the brand's own colour in a vivid one); `cta: Ink` in the ink
with the canvas as its words (Lc 100 or more in either look). Only `Theme::cta` / `on_cta` move:
links, ticks and tints stay in the accent, and the accent discs (`IconButton(kind=Accent)`, a sheet's ✓, `FAB`)
in the accent's fill.

**The contrast floors** (Layer A; `theme_contrast_test` holds every accent x neutral x commit x finish x light and
dark, and 24 brand seeds round the wheel x fill x canvas tone x `Whisper` and `BrandTint` x commit x light and dark,
to them):

| What | At least (`Lc`) | Token | The default look reads, light / dark |
|---|---|---|---|
| `ink`, `ink2` on the canvas, a well, a sheet, a floating surface | 60 | `ink_least` | ink 106 / 101; ink2 77 / 65 on the canvas, 69 / 61 on a well |
| `ink3` on the canvas (a placeholder, a hint: never the only carrier of anything) | 30 | `ink3_least` | 49 / 34 |
| the accent on its canvas (a link, a mark, large words) | 55 in light, 45 in dark | `accent_light_least`, `accent_least` | 62 / 50 |
| an accent's or a danger's words on a tinted or a quiet control | 45 | `accent_least` | lifted until they do (`tone_ink`) |
| words on a solid ground of their own (a capsule's on the accent, a card's or a key's in a state, a vivid fill's) | 60 | `on_fill_least` | 68 on the blue; red 70, green 64, amber 67 |
| `ink` and `ink2` on a wash's head (`SurfaceTone::Wash`) | 60 | `ink_least` | the wash is thinned until they do |
| positive and warning words on any ground they stand on | 60 | `tone_words_least` | made so by `tone_ink` |

**Roles a control is drawn by** (`control.pion`). A component takes a `ButtonStyle { tone, emphasis }`, never a
colour; `control_paint(th, style, under)` gives its ground, its words and its pressed ground.

| `Emphasis` | Ground | Words | Pressed |
|---|---|---|---|
| `Solid` | the tone's solid ground (`tone_fill`: a state's `S9`, red `#EB4344`, green `#00A541`, amber `#FBAC16` in both looks, or the brand's own; `Accent`: `Theme::cta`, so the accent's fill, vivid where the look is) | `on_cta` on the accent, the canvas on the ink, else white or near black, whichever reads (`solid_words`) | `Theme::pressed(ground)` |
| `Tinted` | the tone at 12% over what it stands on (22% in dark) | the tone as words (`tone_ink`) | `Theme::pressed(ground)` |
| `Quiet` | the pill's grey (a step up the ladder on a well or a pill) | the tone as words | the theme's `press` over it |
| `Plain` | none | the tone as words | the theme's `press` over what it stands on |

`Tone`: `Neutral` (the greys: `ink2` as a wash, `ink` as words), `Ink`, `Accent`, `Danger`, `Positive`, `Warning`.
`ButtonKind::style()` is each kind's own: `Primary` accent solid, `Ink` ink solid, `Secondary` neutral quiet,
`Tinted` accent tinted, `Text` accent plain, `Destructive` danger tinted, `DestructiveFilled` danger solid. There is
no `Outline`.

**A surface in a tone** (`SurfaceTone`, `Surface`'s `tone`): `Kind` its kind's own fill; `Tinted(tone)` the tone's
wash over it; `Solid(tone)` the tone's colour (`tone_fill`: for `Accent` the accent's fill), on which what it holds
is drawn by `ink_on`: `Ink::Primary` and `Ink::Accent` the tone's own words (`tone_on_color`: on the accent,
`on_accent_fill`), `Secondary` those at 72% over the ground and `Tertiary` at 52% (`surface_tone_secondary`,
`surface_tone_tertiary`), each raised as far as it must to read `Lc 50`. A control with a ground of its own inside
it reads on its own ground again (`surface_tone_reset`). `Wash(tone)` is the tone's tint at the surface's head going
down into the surface's own fill at its foot (`surface_wash(th, tone, base)`: the tint's share, 12% light and 22%
dark, or as much less as `ink` and `ink2` still read Lc 60 on its head), the one linear gradient a surface draws;
its words read as on its own fill. On a default well: head `#D6E5F4` light, `#2D3035` dark; on a true black look's
card `#203144`.

### Surfaces

`Surface(kind=)` / `surface(v, kind)` is the one place a ground, its corners, its shadow, its rim and its line are
said (Layer A: which surface takes which fill, lift and corner role; the fills and shadows themselves are the
look's).

| `SurfaceKind` | Fill | Shadow | Rim | Corners (`Auto`) |
|---|---|---|---|---|
| `Canvas` | `canvas` | none | none | square |
| `Floating` | `floating` | float | in dark | capsule |
| `Menu` | `menu` | overlay | 1pt, always (`#000` 8% / `#FFF` 12%) | `r_l` 24 (the look's) |
| `Sheet` | `sheet` | none | in dark | 38 at its head, 47 at its foot |
| `Well` | `well` | none | none | `r_l` 24 (the look's) |
| `Pill` | `pill` | none | none | capsule |
| `Raised` | `floating` | raised | in dark | capsule |
| `Dialog` | `sheet` (`well` in dark) | none | in dark | `r_sheet` 38 |
| `Knob` | `knob` | knob | none | capsule |

**A crisp edge** (`edge`, `edge_crisp(th)`): in a look of `MobileEdge::Crisp`, a `Well` standing on what is not a
well itself (a card, a grey group, a field on the page or on a sheet) keeps a line `edge_crisp_w` 2 wide, drawn on
its own edge, in the well's grey a step down in light (OKLCH lightness -0.06, `crisp_shade_light`) and up in dark
(+0.07): `#DEDEDE` round `#F2F2F2`, `#EBEBEB` round a white card on a tinted page, `#3E3E40` round `#2C2C2E`. None
round a well inside a well, a card in a tone's solid ground (its own colour is its edge), a part of a larger
surface, or glass. `edge_crisp` is `(0, 0)` in every other look. There is no other edge.

### Shadows (solid only; the default look's, `MobileFinish::Soft`)

Shadows are one seven-step multi-layer ladder (`ShadowStep`, `shadow.pion`), expressed as CSS `box-shadow` layers
(`DropShadowLayer { dx, dy, blur, spread, ink }`, `blur` a CSS blur radius, drawn via `View::shadows`; light uses cool
slate `shadow_ink_light`, dark uses `#000000`):

| Step | The theme's name | Layers (CSS `x y blur spread`, light / dark alpha) | Under |
|---|---|---|---|
| `Xs` | `shadow_layers(Xs)` | `0 1 2 0` (5% / 32%) | subtle card or control elevation |
| `Sm` | `shadow_raised` | `0 1 2 0` (6% / 36%), `0 1 3 0` (10% / 48%) | a raised tile, a banner over grey, a slide action |
| `Md` | `shadow_knob` | `0 2 4 -2` (6% / 36%), `0 4 8 -2` (10% / 48%) | a slider's knob (never changes with finish; held: 14 / 6, black 20% / 25%) |
| `Lg` | `shadow_float` | `0 4 6 -2` (3% / 24%), `0 12 16 -4` (8% / 40%) | round buttons, the tab capsule, the composer, a chosen chip, a lifted thumbnail |
| `Xl` | `shadow_overlay` | `0 8 8 -4` (3% / 24%), `0 20 24 -4` (8% / 40%) | a menu, a toast, a tooltip, a lifted row, pull-to-refresh |
| `X2l` | `shadow_layers(X2l)` | `0 24 48 -12` (18% / 56%) | a modal card (`SurfaceLift::Step(ShadowStep::X2l)`) |
| `X3l` | `shadow_layers(X3l)` | `0 32 64 -12` (14% / 52%) | a hero overlay (`SurfaceLift::Step(ShadowStep::X3l)`) |

A switch's knob keeps its own single-layer token off the ladder (`shadow_switch`: blur 3, dy 1.5, black 16%).

A raised thing in a row that scrolls across needs room above and below for its shadow. A row of chips keeps the
deepest finish's room in every look (`chip_row_shade_up` 18, `chip_row_shade_down` 30: the soft shadow's 12 and 20
times `lifted_reach`), so a look switched lays nothing out and never cuts it.

| `MobileFinish` | `Xs` / `Sm` (`shadow_raised`) | `Lg` (`shadow_float`) | `Xl`..`X3l` (`shadow_overlay`+) | Floating surfaces |
|---|---|---|---|---|
| `Flat` | none | none | as `Soft` (what pops over still stands apart) | in light, the well's grey, so they still show; in dark as they are |
| `Soft` | table above | table above | table above | the table above |
| `Lifted` | blur, dy, spread x1.5, ink x1.5 | blur, dy, spread x1.5, ink x1.5 | blur, dy, spread x1.5, ink x1.5 | the table above |
| `Tactile3D` | as `Soft` | as `Soft` | as `Soft` | the table above; and every `Button` with a ground stands on a lip |

`Lifted` scales each layer's blur, drop and spread by `lifted_reach` (1.5) and its ink by `lifted_ink` (1.5).
`shadow_knob` / `shadow_knob_layers()` and `shadow_switch` never change.

**A tactile key's lip** (`Tactile3D`; `tactile(th)`, `lip_ink`, `lip_at`): a hard shadow with no blur straight under
a button, `lip_depth` 4 deep at rest, in the key's own ground a step darker (OKLCH lightness -0.084 `lip_darker`,
chroma 0.92 of it `lip_chroma`): `#58CC02` on `#4AAE00`, `#9FE870` on `#89CB5F`, the default blue on `#006ED5`, a light
pill's grey on `#D6D6D6`. Pressed, the key goes `lip_press` 3 down and the lip is that much shallower
(`lip_at(k)` = 4 - 3k), so its foot stays where it stood; the key does not shrink. Drawn as a shadow and an
offset: nothing is laid out for it. Plain buttons (`Emphasis::Plain`), round buttons, a `FAB`, chips and rows have none.

**A product's own key face** (`provide_key_face`, `KeyFace`, `KeyAsk`): a product whose tactile keys are cast
otherwise than on that lip (a gel key lit from above, say) says so once for a subtree, and every key the library draws
there stands as the product's own beside it, none told one by one: `mobile_tokens::provide_key_face(v, fn(th, ask) { … })`
is asked for each key (`ask.ground` its own ground, `ask.tall` its height, `ask.down` how far it is pressed) and
answers the shades inside it (`inner`), those round it in the lip's place (`outer`) and how far it goes down (`sink`),
or `None` to leave that key on its lip. A face tells the key that closes from every other by `ask.role`
(`KeyRole::Close`: the × of a `SheetHead`, of a `FloatingCardHead`, of a whole `TrayPane`, of a dialog; an app's own
through `provide_key_role`), and may cast that one in a solid tone (`tone`: its ground `tone_fill`, its glyph
`tone_on_color`, going on with the tone as it comes and goes); a `Neutral` key keeps its ground whatever tone is said
of it, with the shades said for it. One answer casts all of a key: the face is asked of the ground the key has of its
own (never of a tone it gave itself) and of the press as it stands, and the key's ground, shades, sink and glyph are
all of that answer; `None` gives them all back together. A key goes by the face of where it hangs: what opens over a
page and is hung on another place goes on with that one's face, none rebuilt. The chosen tab's capsule of a
`SwipeTabs` keeps `swipe_tabs_shade_up` 4 over it and `swipe_tabs_shade_down` 8 under it for the shades round it,
drawn into and never laid out; a face reaching farther is cut there (`mobile_audit`: `shadow:`). Paint and a place
alone, nothing laid out; nothing of it in a look that is not `Tactile3D`, nor on glass. With none said every key is to
the pixel what it was.

**A product's own field well** (`provide_field_well`, `FieldWell`): the same for the filled ground of a `TextField`,
a `TextArea`, a `PasswordField`, a `TokenField` and a `SearchField` in a page:
`mobile_tokens::provide_field_well(v, fn(th) { … })` answers its `fill`, the `line` inside its outline and the shades
inside it (`inner`), or `None` for the look's own. It is asked in every look, the library's own too: a well meant for
one look answers `None` in the others. The line is drawn where a field may have one, round a field on a page or a
sheet; a field standing in a card keeps the fill and the shades and takes no line (no box in a box, in any look). Its
corners, its size and the inks of what is written stay the look's; a floating search capsule is no well and stays as
it is. A field goes by the well of where it hangs, as a key by its face.

**A product's own panel face** (`provide_panel_face`, `PanelFace`): the same for the plate of what opens over a page,
a `Sheet`, a `DockWindow`'s card, a `MorphTray`, a `Dialog`, an alert and the floating cards (`ColorPicker`,
`InspectorCard`, `OptionFormCard`, `ReactionPicker`): `mobile_tokens::provide_panel_face(v, fn(th, ask) { … })`
answers its `fill` from head to foot, the `line` inside its outline and the shades inside it (`inner`), or `None` for
the look's own flat ground. `ask.kind` tells the plate that rises from the foot (`PanelKind::Sheet`) from the one that
floats off every side (`Floating`), `ask.ground` is the fill the look gives it. Its corners, its size, its shadow and
all it holds stay the look's; nothing of it on glass. A plate goes by the face of where it hangs, as a key and a field do.
Only those plates are asked (the surfaces of kind `Sheet` and `Dialog`): a control that floats (a round button, a
capsule, the tab bar, a toast), a menu, a well and a pill keep the look's, a face said or not.

## Type

Apple's HIG text styles, the titles a step quieter than Apple's. Dynamic Type scales the size and the line box
alike. The styles, sizes, weights and the 12pt floor are Layer A. The face is the look's (Layer B): the default sets
everything in Inter (the library's own face on every host; Chinese and Japanese in the system's).

| `TextStyle` | Size / line | Tracking (em) | Weight | Used for |
|---|---|---|---|---|
| `Display` | 68 / 76 | −0.030 | 700 | a hero figure standing alone (`AmountDisplay`), never words to read |
| `LargeTitle` | 30 / 36 | −0.026 | 600 | `Title(level=0)`: the largest words on a screen |
| `Title1` | 24 / 30 | −0.025 | 600 | a page's large title (`TitleMode::Large`) |
| `Title2` | 21 / 27 | −0.022 | 600 | a metric's number |
| `Title3` | 19 / 24 | −0.018 | 600 | a dialog's, an alert's and an empty state's title |
| `Headline` | 17 / 22 | 0 | 600 | a bar's and a sheet's title, a large button |
| `Body` | 17 / 22 | 0 | 400 | input, a list row's title (`row_title_style`), a menu item, a message |
| `Callout` | 16 / 21 | 0 | 400 | a card's body, a banner's title and text |
| `Subheadline` | 15 / 20 | 0 | 400 | a chip, a toast, a small button |
| `Footnote` | 13 / 18 | 0 | 400 | a section's head, a second line (`row_sub_style`) |
| `Caption1` | 12 / 16 | 0 | 400 | a bar's subtitle, a tag |

- **Weights by name only**: `w_regular` 400, `w_medium` 500, `w_semibold` 600, `w_bold` 700; by role `w_commit` 600
  (what a control that commits says), `w_choice` 500 (a chip, a segment, a tab), `w_section` 500. `w_black` 900 is
  for a heavy look's figure and two largest titles alone and is never said in a component.
- **Display weight** (`DisplayWeight`, a preset's `display_weight`; `display_weight_of(th, style, own)`,
  `display_commit_weight(th, own)`): `Semibold` every style its own weight; `Bold` `Display`, `LargeTitle` and
  `Title1` 700; `Black` those three 900. A button's words are 700 in both heavier looks. It turns only a `Label`
  whose weight is not said (`weight`, `weight_by`), `AmountDisplay`'s figures and `Button`'s words; `Title2` and
  under keep theirs. Words are set again once as it turns, then still.
- **Tracking** is Inter's own (`TextStyle::tracking`), a share of the size: a title's letters stand closer the larger they
  are, everything from `Headline` down as the face sets them. In a look's own face, the numeral face and the code face
  there is none. `AmountDisplay` sets its figures apart by itself (`amount_tracking_em`).
- **Lines that wrap**: a title's, a `Headline`'s and centred words' come out as long as one another (`balances`; CSS's
  `text-wrap: balance`), so a large title or an empty state never leaves one word alone on its last line. Running words
  fill each line in turn, but never end on one short word alone: one or two of the line above come down to it (CSS's
  `text-wrap: pretty`), on no more lines. `Label(balance=, pretty=)` say otherwise; words still being written take
  `pretty=false`, or a word goes to and fro. `MarkdownView` does all of it by itself, its headings balanced, and leaves
  what is written into it while it is shown as it came.
- **A document's rhythm** (`MarkdownView`): 24 over a heading (`md_block_gap` + `md_head_gap`), 8 under it
  (`md_head_below`), running lines `md_line_gap` 2 taller than a row's (Body 17 on 24). Lay out a page of your own the same
  way: about three times as much over a heading as under it, and one thing turned for a level (size, weight or ink), not all three.
- **Nothing a person reads is under 12pt** (`t_min`; `mobile_audit` holds every drawn word to it).
- **Numbers in a column are tabular**: `Label(tabular=true)` (amounts, counters, timers, a chart's rules). A count in
  a badge is not (it stands in no column). Large figures alone (`AmountDisplay`, `NumberPad`) go with the titles, are
  proportional, and stand in the numeral face beside Inter (Inter Variable's display end), else in the look's own
  heading face (`Theme::figure_face`).
- **Text forms**: `Title(level=0..3)`, `Body` (`compact=true` for Callout), `Caption`, `Footnote`, or
  `Label(style=)`. `Lines`: `One` (ellipsis, gives way first), `Clip` (keeps its width), `Max(n)`, `Wrap`.
- **A denser subtree**: `provide_type_scale(v, fn() { 0.88 })` sets its words smaller on top of Dynamic Type (Body
  14.96, Title1 21.12; Footnote and Caption1 held at 12). Test every screen at Dynamic Type 1.3 and 320pt wide.
- **Faces** (`MobileFace`, a preset's `heading` and `body`): `Inter` (`ui_face`, carried in the library in its five
  weights, 400 to 700 and 900), `System` (the host's own), `Brand`
  (the app's, face slot `brand_face` 13). Titles (`LargeTitle`, `Title1`, `Title2`, `Title3`:
  `TextStyle::is_heading`) are set in `heading`, every other style in `body`. The brand's font is given once, a call
  a weight, before the first screen: `provide_brand_face(bytes, weight=mobile_tokens::w_semibold)`. Give the weights the face is drawn in: titles are
  600, body styles 400 with 500 and 600 where a control says so. Where the host cannot take the font, words stay
  in the system's face. Changing a face or the display weight sets words again (once, then still); every other
  choice lays nothing out (the tab bar's style is read once, as a shell is made). Large figures (`AmountDisplay`,
  `NumberPad`) are set in `heading`, in the numeral face where that is Inter.

## Spacing

Layer A, as are the page's lines, a finger's reach and the control sizes below: no look changes them. A 4pt grid with two micro steps. Use `Gap(step=Spacing::…)`, `Padded(x=, y=)`, or the `sp_*` value in a component.

| `Spacing` | pt | `sp_*` | | `Spacing` | pt | `sp_*` |
|---|---|---|---|---|---|---|
| `None` | 0 | | | `X2l` | 20 | `sp_20` |
| `Xxs` | 2 | `sp_2` | | `X3l` | 24 | `sp_24` |
| `Xs` | 4 | `sp_4` | | `X4l` | 32 | `sp_32` |
| `Sm` | 6 | `sp_6` | | `X5l` | 40 | `sp_40` |
| `Md` | 8 | `sp_8` | | `X6l` … `X11l` | 48, 64, 80, 96, 128, 160 | |
| `Lg` | 12 | `sp_12` | | | | |
| `Xl` | 16 | `sp_16` | | (also `sp_28`: the foot's side) | 28 | `sp_28` |

`sp_2` only between two stacked lines of one block; `sp_6` only between a glyph and its words in a compact control.
No 10, 14 or 18.

### The page's lines

| Line | Value | Token | What stands on it |
|---|---|---|---|
| Text column | 20 from the sides | `page_x` | words, flat rows, chips, `PageInset(side=TextColumn)` |
| Chrome | 16 | `chrome_x` | the top bar's round buttons, a foot bar, a toolbar |
| Grey groups | 16, or 20 from 414pt wide | `group_x(width)` | `WellGroup`, a field, a sheet's side line (`sheet_x`) |
| Foot floats | 28, less on a narrow screen or where a tab's name asks for it (6 off its tab's sides, more on the first and last tabs to clear the capsule's round ends); in a wide window a phone's width (414), centred | `foot_x`, `tabbar_fit`, `tabbar_name_side`, `tabbar_name_end_side` | the tab capsule, the action circle (a docked tab bar spans the foot) |
| Foot height | `max(safe_bottom − 6, 16)` | `foot_of(v)` | every bottom float (Android with a button bar: the whole safe area; over the app's bar handed to the system: 16 over it) |
| Page foot | as `foot_of`, without those 16 | `page_foot_of(v)` | a page's last row where nothing stands on its foot |
| Sheet inset | 8 | `sheet_inset` | a sheet's card from the sides and foot; the least any float keeps |
| Dialog side | 16 | `dialog_side` | a dialog, an alert, a tray from the sides |

A component that lays itself in from the sides takes only what is left (`edge_x`, `edge_taken`), so nesting never
adds two insets. Everything a page draws stands on one of `0 / 8 / 16 / group_x / 20`; `assert_mobile_native` checks
it.

## Corners

One ladder by role, nothing between, and everything inside a corner is concentric with it:
`inner = outer − inset` (`concentric(outer, inset)`, `Radius::inner`, `SurfaceRadius::Concentric` / `StepIn`). The
roles, the concentric rule, capsules and the screen's own corners are Layer A. How round the four role corners are
is the look's (Layer B): `Native` is the default, a preset's `Roundness` moves them by `roundness_step` 4.

| Role | `Native` | `Soft` | `Crisp` | `Radius` step | What |
|---|---|---|---|---|---|
| `r_display` | 55 | 55 | 55 | | an iPhone's display corner |
| `r_sheet_foot` | 47 | 47 | 47 | | a sheet's foot on a round display (55 − 8) |
| `r_sheet` | 38 | 38 | 38 | | what floats off the screen's edges: a sheet's head, a dialog, an alert, a tray |
| `r_l` | 24 | 28 | 20 | `X4l` | cards and what pops over: wells, a menu, a popover, a banner, a carousel card |
| `r_m` | 16 | 20 | 12 | `X2l` | a control's box: fields, choice tiles, media and action tiles, a menu row's wash (24 − 8) |
| `r_s` | 12 | 16 | 8 | `Xl` | compact: thumbnails, a lifted row, a tooltip (24 − 12) |
| `r_xs` | 6 | 8 | 4 | `Sm` | small marks: a checkbox, a skeleton line |
| capsule | `h / 2` | `h / 2` | `h / 2` | `Full` | what is pressed or chosen: buttons, chips, tags, segments, the tab bar, toasts, switches |
| a rounded key (`MobileButtonShape::Rounded`) | 16 from 44 tall, 12 under | 20, 16 (never past `h / 2`: a 28 button 14) | 12, 8 | | a `Button`'s, an `IconButton`'s, a chip's, a chosen segment's, a stepper's and a slid knob's ground where the look says keys, in place of its capsule (`key_corner(th, h)`) |

`Theme::corner(r)` is a corner as the look draws it: from `r_s` to `r_l` moved by the whole step, so what stands an
inset in from a moved corner stays concentric with it (`corner(concentric(r_l, 8)) == concentric(corner(r_l), 8)`);
from `r_xs` up to `r_s` by half; under `r_xs` and from `r_sheet` on, never. In a component a role corner is always
said through the look: a `SurfaceRadius` (`Auto`, `R(r)`, `Step`, `StepIn`, `Concentric`) or
`surface_corner_by(v, r)`, never `.radius(view::Live::Is(r_m))` (the library's `RADIUS_STATIC` gate). Round ends said
by a height are `SurfaceRadius::Half(h)` or `Capsule`, never `R(h / 2.0)` (`RADIUS_CAPSULE_AS_R`), so a crisper look
never squares a capsule. A button's ground is `SurfaceRadius::Key(h)`: round ends in the library's own look, the
look's rounded key where it says `MobileButtonShape::Rounded`. It is a button's shape alone, never a way for a
roundness to square what is chosen or floats. A roundness or a button shape switched redraws corners and lays
nothing out.

The whole `Radius` ladder: `None` 0, `Xxs` 2, `Xs` 4, `Sm` 6, `Md` 8, `Lg` 10, `Xl` 12, `X2l` 16, `X3l` 20, `X4l` 24,
`Full`. Worked examples from the library: an attachment 72 in a composer's 24 card, 12 in: `concentric(24, 12)` = 12;
an attached photograph 6 in: 18; a sketch pad 16 in a 38 drawer: 22; a slide action's knob 12 in a 38 capsule: 26. A
sheet's foot is 38, not 47, where it meets no round display (a browser, a desktop window, a wide window's centred
card).

## Glyphs

One ladder: `g_12` a badge's mark, `g_14` beside Footnote and Caption words, `g_16` the compact round button's and
beside Subheadline, `g_20` beside Body and Callout and a row's lead, `g_22` the regular round button's, `g_24` a
tab's, a FAB's and a main action disc's, `g_28` a tile's and an empty state's. A glyph beside words is one step over
them. An icon is called by its name in `invar_icons` (`invar_icons::chevron_left()`, `invar_icons::home()`); a chosen
tab or toggle draws the filled counterpart (`Glyph(filled=)`). Inside a disc, square or capsule: `Glyph(optical=true)`,
never a literal `dx` / `dy`.

| Optical shift (share of the glyph's size) | Value | For |
|---|---|---|
| `optical_chevron_shift` | 1/24 | an open chevron, toward its point |
| `optical_arrow_shift` | 0.5/24 | a shaft-and-head arrow |
| `optical_play_shift` | 1/24 | a play triangle |
| `optical_triangle_y` | 1.2/24 | a wide-base triangle, lifted |
| `optical_delete_shift` | 1.25/24 | the backspace tag |
| `optical_send_shift` | 0.75/24 | the paper plane |
| `optical_logout_shift` | 1/24 | the door and arrow |

**Optical alignment & visual centre of gravity (Layer A):**
1. **Single-glyph centroid**: every glyph inside a disc, square or capsule passes `optical=true` (table above), never a local `dx` / `dy`.
2. **Asymmetric glyph+words visual centre of gravity**: a capsule, pill button, chip, tag or segmented item with a glyph, `×` or chevron at one end and words at the other must never use equal geometric left/right padding. Trim the glyph's grid clear room and tighten the glyph end by ~25% (`3:4` optical ratio, floored so compact `×` discs stay concentric with the end arc) while keeping pure-words ends symmetric—visual weight sits dead centre instead of pulling toward the icon.
3. **Vertical optical alignment**: single-line words inside a pill or control trim cap/baseline (`words_trim(true)`); a leading icon beside multi-line wrapped copy aligns with the first line's optical middle (never the full block's vertical middle); mixed-size inline figures and units share one baseline.
4. **Global governance**: never hand-tune offsets inside a screen or page; express optical ratios in shared tokens and enforce them in audit gates.

## The reach of a finger

| | iOS | Android | Token |
|---|---|---|---|
| Least target | 44pt | 48dp | `hit(platform)`, `hit_of(v)`, `press_hit` |
| Slop before a press is a scroll's | 6pt | 8dp | `press_slop()` |
| Touch and hold | 400ms | 400ms | `ui::long_press_ms` |
| Back | left-edge swipe (28pt zone) and `‹` | the system's Back | `edge_swipe_back` |

A visual smaller than the reach extends its target transparently and pushes nothing beside it:
`pressable_extend(v, visual=d)` (`wide=true` for a capsule of words: it reaches above and below only). A disabled
control is drawn at 0.4 (`press_off_alpha`) and takes no press, no focus and no haptic. `MobilePlatform` changes only
the hit size, how a person goes back and the haptics (in a browser it is the system under it: a page on an Android
phone is `Android`). Never the look: Android is not drawn as Material.

## Control sizes

| Control | Height | Details |
|---|---|---|
| `Button` `L` | 50 | Headline, 24 sides, glyph 20, gap 8 |
| `Button` `M` | 44 | Body 600, 20 sides, glyph 20, gap 6 |
| `Button` `S` | 36 (reach 44 / 48) | Subheadline 600, 16 sides, glyph 16, gap 6 |
| `Button` `Xs` | 28 (reach 44 / 48) | Footnote 600, 12 sides, glyph 14, gap 4 |
| `IconButton` `Regular` | 44 disc, glyph 22 | a page's, a sheet's or a whole screen's head and bar |
| `IconButton` `Compact` | 32 disc, glyph 16 (reach 44 / 48) | the head of what floats: a dialog, a tray step, a card |
| Compact capsule (`MetaChip`) | 32 | 12 in, a 16 glyph 6 before Subheadline 500 |
| Bar row | 44 | `bar_h` |
| Tab capsule | 56, pill 48 inset 4, glyph 24 (20 flush above label with 1.5 bottom bias where a name is drawn under it, Caption1 500) | `tab_h`, `tabbar_pill_h`, `tabbar_labeled_glyph`, `tabbar_labeled_bias`, `tabbar_label_gap` |
| Tab capsule on a narrow screen | every tab at least 44 / 48 wide: first its sides come in from 28 (to 8 at least), then the action circle is 44 / 48 and 4 from it | `tabbar_fit(w, n, action, hit)`, `tabbar_side_least` |
| Docked tab bar | 49 over the home indicator's room, tabs sharing its width, glyph 24, a name Caption1 500, 4 off its tab's sides | `tabbar_docked_h`, `tabbar_docked_name_side` |
| Chip | 36 | Subheadline 500, 16 sides, 8 apart |
| Segmented | 44 `Regular` (Body 500) / 36 `Compact` (Footnote 500) | `segment_h`, `segment_compact_h` |
| Row | 48; two lines 64; in a well 52 | `row_h`, `row2_h`, `well_row_h` |
| Row lead | 20 glyph + 12 on the canvas; 24 glyph at 16 in a well (words 56 in) | `row_lead`, `row_well_lead` |
| Menu | 248 wide (300 at most), rows 44, 8 pad | `menu_w`, `menu_max_w`, `menu_row_h` |
| Field / search | 44, `r_m`, words 16 in, glyph 20 | `field_h`, `search_h` |
| Composer | 48 on one line, send disc 32, 8 over the keyboard | `composer_h`, `send_d` |
| Switch | 51 × 31, knob 27 (31 wide held), 2 in | `switch_w`, `switch_h` |
| Stepper | 32 capsule, halves 48 wide | `stepper_h`, `stepper_half_w` |
| Slider | track 6, knob 38 × 24 (1.32× held), a stop's dot 3 | `slider_track_h`, `slider_knob_w/h`, `slider_mark` |
| FAB | 56 disc, glyph 24, 16 from the edge | `fab_d` |
| Toolbar | buttons 44, main disc 52, 12 apart, at most 3 a side | `toolbar_primary_d` |
| Toast | at least 48, at most 360 wide; stays 2400 ms, 5000 with an action, at most 4000 once another waits (10000 with a screen reader); 3 wait | `toast_min_h`, `toast_max_w`; `toast_ms`, `toast_act_ms`, `toast_waited_ms`, `toast_waited_read_ms`, `toast_waits` |
| Dialog / alert | at most 360 wide, 24 in, answers `Button` `L` | `dialog_most_w`, `dialog_pad` |
| Sheet | at most 414 wide; grabber 36 × 5, 6 under its top | `sheet_most_w`, `grabber_w/h` |
| Popover / tooltip | 300 wide, arrow 24 × 11 / 240 wide, line 32 | `popover_w`, `tooltip_max_w` |
| Avatar | S 24, M 40, L 64 | `avatar_s/m/l` |
| Badge | inline 20, corner 16, dot 8, ring 2 | `badge_*` |
| Tag | 24, Caption1 500, 8 in | `tag_h` |
| Status mark / spinner / progress | 18 / 20 / bar 4, ring 24 | `status_d`, `spinner_d`, `progress_*` |
| Empty state | disc 56 (glyph 28), words at most 280 wide | `empty_*` |

Round buttons come in two sizes and only two. Capsules in 50 / 44 / 36 / 28 and the compact 32. One solid commit a
screen (`Primary`, in the look's `cta`; or `Ink`); the rest `Secondary`, `Tinted` or `Text`, or a
`style=ButtonStyle::new(tone, emphasis)` where the tone carries meaning. None of these sizes is a look's to change:
there is no density on a phone. A look changes a button's corners (`MobileButtonShape`), what it stands on
(`Tactile3D`) and how heavy its words are (`DisplayWeight`), never its height or its target.

## Material

`SurfaceMaterial::Solid` is the default and what everything above describes: solid floating surfaces, solid shadows,
no blur at rest. `LiquidGlass` is a material a subtree switches its floating chrome to
(`mobile_tokens::provide_material(v, fn() { … })`, or a preset's `material`, which `provide_preset` provides). Which
of the two is the look's choice (Layer B); the rules under the table are Layer A. Only chrome that floats over what scrolls under it turns to
glass: the tab bar, a page's round buttons and their capsules, a sheet's head, a menu, a popover, and the knob a
finger lifts. Content stays solid. Glass the system draws solid (less transparency asked for, a device slowed by
heat) is drawn as `Solid`, so the two never mix on one screen.

| Liquid glass | Value | Token |
|---|---|---|
| Regular glass's veil, light / dark | `#FDFCFD` 40% / `#121212` 52% | `liquid_veil_light/dark` |
| A panel's and a words-holding card's veil | 50% / 65% | `liquid_veil_panel_*`, `liquid_veil_words_*` |
| Band that bends along the outline | `min(side / 4, 20)` | `liquid_bezel_share`, `liquid_bezel_most` |
| How far it bends | `min(side / 2, 60)` | `liquid_bend_share`, `liquid_bend_most` |
| A control (sharp) becomes a panel (blurred) | from 64 to 160 across | `liquid_panel_from`, `liquid_panel_span` |
| Blur under a control / a panel / a card of words | sigma 4.5 / 6.8 / 16 | `liquid_control_blur`, `liquid_panel_blur`, `liquid_overlay_blur` |
| Rim light | 0.6 | `liquid_rim` |
| Its own shadow | sigma `4 + 20·panel`, down 8 | `liquid_shadow_*` |
| Pressed: lit white | 0.75 light, 0.16 dark | `liquid_press_veil_*` |
| A commit's glass (a sheet's ✓) | the accent at 0.85 | `liquid_prominent_alpha` |
| The tab bar's selection in the glass | black 8% light, 30% dark | `liquid_selection_*` |
| Lifted lens: slider / switch / tab | bezel 11, 9, 14; bend 12, 9, 13.5 | `liquid_lens_slider/switch/tab` |
| The tab lens lifted | 20 wider and taller, dispersion 0.16, zoom 1.08 | `liquid_tab_lift_w/h`, `liquid_lens_tab` |
| Lens stretched along its way | at most 15%, at 800 pt/s | `liquid_lens_stretch_*` |

Rules: never draw glass yourself (one atom does, `a_liquid_glass.pion`; no `View::glass`, no `paint`'s glass, no
other glass package); never a glass bar across the screen; never glass over a plain ground with nothing passing under
it; in a test of a glass screen say `assert_mobile_native(t, allow_glass=true)`.

## Haptics

Every press is felt, as strongly as what it does weighs: six strengths, each the system's own feedback on both
platforms, never a pattern of your own. A component picks its strength by its role; say `haptic=` only where the
role is not the one it guesses. A disabled control plays nothing; a press called off plays nothing; a press plays
once, on the up; a hold as what it opens opens; a drag as it passes a step.

| `Haptic` | Token | iOS | Android | Played by |
|---|---|---|---|---|
| `Select` | `haptic_select` | selection changed | `TEXT_HANDLE_MOVE` | a tab, segment, switch, chip, radio or check row, a wheel's notch, a slider's step, a reorder slot crossed, a pull past its threshold |
| `Tap` | `haptic_tap` | light impact | `KEYBOARD_TAP` | `Secondary` / `Tinted` / `Text` buttons, round icon buttons, a number pad's keys, a disclosure, a banner's action |
| `Rigid` | `haptic_menu` | rigid impact | `CONTEXT_CLICK` | `Primary` / `Ink` buttons, send, a sheet's ✓, a FAB, a menu opened by a hold, a swipe row pulled to its whole tray |
| `Impact` | `haptic_impact` | medium impact | `LONG_PRESS` | destructive buttons and swipe actions, a row or tile lifted to be carried |
| `Confirm` | `haptic_confirm` | success | `CONFIRM` | a success toast, a copy made, a slide confirmed |
| `Reject` | `haptic_reject` | error | `REJECT` | a key refused, a wrong code, a field's error again, a failure toast |
| `None` | | | | a plain `Pressable`, a navigation row, menu rows, words and containers |

## Soft edges

What scrolls under a bar is never cut on a line. The canvas eases in over it on `t³(4 − 3t)` (flat at both ends):
as long as the gap to the nearest thing at rest (24 under a bar's row, `navbar_edge_below`; 24 over a tab bar,
`shell_fade`) and growing to `edge_soft` 40 once content goes under (`edge_soft_reach(rest, past)`). It goes with the
finger one to one; where content comes or goes by itself, it glides with the rows (`m_move`). No bar colour,
no rule, no blur. It is right only over a plain canvas ground.
