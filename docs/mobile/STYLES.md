# invar-mobile: styles

How to turn what a person says about a product's style ("a banking app", "warm and editorial", "our brand is
this green", "like this screenshot", "match our app exactly") into the look a phone app is drawn in, with
the components of `mobile_ui`. Every `pion` block here type-checks and every test block runs green.

Two things are kept apart everywhere ("The two layers, whole", at the end):

- **Layer A** is what makes a screen native and fast. No style moves it.
- **Layer B** is the look. The library has one of its own (white paper, one blue accent, pure greys, soft solid
  shadows, Inter, critically damped springs) and it is a default, not a rule. When a person names a style, a brand
  or a kind of product, the look is theirs to choose, and handing back the default grey and white is a failed task.

## When this file applies

| The person said | Do |
|---|---|
| nothing about style, brand or product type | The default look. Do not invent a style nobody asked for |
| a style ("playful", "calm", "premium", "minimal", "dark") | The protocol below |
| a brand (a colour, a typeface, "like our website") | The protocol below, the brand's colour as the seed |
| a kind of product ("a wallet", "a kids' learning app", "a reading app") | The protocol below, from the nearest of the seven product presets |
| a reference to match (a screenshot, an existing app, "1:1") | "Matching a reference 1:1" below: measure it into the thirteen choices first, then the protocol |

## The thirteen choices

A phone's look is thirteen closed choices and two seed colours. Each is a field of `mobile_tokens::MobilePreset`
(`preset.pion`, `look.pion`), each a short list of values, and a theme is only ever worked out of them
(`Theme::from_preset`). Read a brief by writing down what it asks on each; a choice the brief does not mention keeps
the nearest preset's value.

**Six axes every look has.**

| Axis | Field | Choices | What it turns | What it never turns |
|---|---|---|---|---|
| 1. Canvas and neutrals | `neutral : NeutralChroma`, `dark : Bool` | `Whisper` (pure greys), `Soft` (a warm breath, the page stays white), `Paper` (a warm paper page), `BrandTint` (a breath of the accent's own hue, white stays white) | the canvas, every fill of the ladder, the rule, the three inks | the ladder's order (a fill never matches its holder), ink contrast |
| 2. Brand accent and the commit | `accent : MobileAccent` or `brand : Option[Int64]`; `cta : MobileCta` | ten palette accents, or any seed `0xRRGGBBAA`; the commit in the `Accent` or the `Ink` | `Theme::accent` / `on_accent`, `Theme::cta` / `on_cta`, every tint | the danger, positive and warning colours; one solid commit a screen |
| 3. Depth | `finish : MobileFinish`, `material : SurfaceMaterial` | `Flat`, `Soft`, `Lifted`, `Tactile3D` (the soft shadows, and every button a key on a hard lip); `Solid`, `LiquidGlass`, `Frosted` (frosted docked tab bar alone) | the raised, float and overlay shadows; a button's lip; floating chrome's material | what pops over keeps a shadow; no blur at rest (frosted docked bar aside); glass only on floating chrome |
| 4. Roundness | `roundness : Roundness` | `Native`, `Soft` (+4pt), `Crisp` (-4pt), `Sharp` (2pt role corners) | the role corners `r_xs` … `r_l` and what is concentric with them | capsules, `r_sheet` 38, `r_sheet_foot` 47, `r_display` 55 |
| 5. Typeface | `heading : MobileFace`, `body : MobileFace` | `Inter`, `System`, `Brand` (the app's own, `provide_brand_face`) | the face titles (`LargeTitle` … `Title3`) and all other words are set in | sizes, line boxes, Dynamic Type, the 12pt floor |
| 6. Motion feel | `feel : MobileFeel` | `Native`, `Snappy` (response x0.85), `Lively` (a place or a size lands at damping 0.8) | springs, where a way sets out (`go_way`, `put_way_at`) | 1:1 drags, the speed handed on, colours never overshooting, Reduce Motion |

**Seven a product opts into** (`look.pion`). Each is the library's own unless said, and each is one closed choice,
never a colour, a width or a radius of the app's. They are what makes a look one product's and not a tinted default:

| Opt-in | Field | Choices | What it turns | What it never turns |
|---|---|---|---|---|
| 7. The accent's solid grounds | `fill : AccentFill`, `brand_on : Option[Int64]` | `Readable` (the accent as it reads on the canvas; in dark a brand's own colour where that is seen there), `Vivid` (the palette's or the brand's own colour as given, however light, its words `brand_on` or worked out) | `Theme::accent_fill` / `on_accent_fill`: the commit, a solid accent control, an accent disc (`IconButton(kind=Accent)`, a sheet's ✓), an accent `FAB`, an accent swipe action, a card in `Solid(.Accent)` | `Theme::accent`: words, glyphs, ticks, badges, tints and links in the accent still read on the canvas (`Lc 55` light, `45` dark); words on the fill read at least `Lc 60` |
| 8. Canvas tone | `canvas : CanvasTone` | `Standard`, `OledBlack` (dark: a true black page under cards a step over it), `Tinted` (light: a faint grey page under pure white cards), `PureWhite` (light: `#FFFFFF` page with bordered white-on-white cards) | the canvas, the fills over it and their order | the other of light and dark (`OledBlack` draws light as `Standard`, `Tinted`/`PureWhite` dark as `Standard`); ink contrast |
| 9. Tab bar | `tab_bar : TabBarStyle`, `tab_labels : Bool`, `docked_tab : DockedTabSelection` | `Floating` (the capsule over the foot), `Docked` (the system's bar across the foot, `InkTint` or optional `DockedTabSelection::FramedBox` 42x36 frame); glyphs alone, or each tab's name under its glyph (where they all stand whole) | what `MobileShell` draws at its foot and the room a page keeps under its last row | a tab 44pt / 48dp wide at least; two to five places and one action; read once as the shell is made |
| 10. Button shape | `button_shape : MobileButtonShape` | `Capsule`, `Rounded` (a rounded key: `r_m` from 44 tall, `r_s` under, moved by the roundness) | the corners of every `Button`'s ground | heights and targets; round buttons, chips, segments, the tab bar and toasts stay round |
| 11. Edge | `edge : MobileEdge` | `None`, `Subtle` (1pt hairline beside lifted shadow), `Crisp` (one 2pt line, the well's grey a step down) | a line round a card, a grey group and a field standing on the page | one inside another (told apart by its fill alone, never a box in a box); controls (no outlined button); its width and its colour |
| 12. Display weight | `display_weight : DisplayWeight` | `Semibold`, `Bold`, `Black` | the weight of the `Display` figure, `LargeTitle`, `Title1` and a button's words | every other style; every size |
| 13. Icons | `icons : MobileIcons`, or `with_icon_manner(IconManner)` | `Plain` (a round line of 1.5, `Native`), `Playful` (a heavy round line over a paler body, `Lively`), `Athletic` (heavy, solid, cut, leaning, `Snappy`), `Technical` (a fine line, cut corners, over a paler body, `Snappy`), `Soft` (a heavy round line, `Lively`), `Editorial` (a fine line, nearly square, `Native`); or each choice by itself in `Invar(IconVariant)`; or another library | how every glyph is drawn, and with a manner the feel of the look | what a glyph shows, its size and its target; a chosen tab is solid, and one that is not is in lines, over its paler body where the look has two tones |

One manner for one app; a part of a page has its own only where it is another product, a preview or a game in a chat
(`provide_look(v, fn(p) { p.with_icon_manner(…) })`). Which one, and how one choice of a manner is said otherwise:
`skills/invar-icons/STYLES.md`.

What each choice works out to (measured at this revision):

| Choice | Light | Dark |
|---|---|---|
| `Whisper` | canvas `#FFFFFF`, well `#F2F2F2`, ink `#0D0D0D` | canvas `#0F0F0F`, well `#2C2C2E`, ink `#F5F5F5` |
| `Soft` | canvas `#FFFFFF`, well `#F5F2EC`, ink `#0F0D08` | canvas `#100F0C`, well `#2E2C29`, ink `#F9F5EE` |
| `Paper` | canvas `#FDF6EB`, well `#F0E9DE`, ink `#100C07` | canvas `#110F0A`, well `#2F2C27`, ink `#FAF4EB` |
| `BrandTint` (seed `#7B61FF`) | canvas `#FFFFFF`, well `#F0F1FE`, ink `#0C0C12` | canvas `#0E0E17`, well `#2B2B35`, ink `#F4F4FD` |
| `Roundness::Soft` | `r_l` 28, `r_m` 20, `r_s` 16, `r_xs` 8 | the same |
| `Roundness::Crisp` | `r_l` 20, `r_m` 12, `r_s` 8, `r_xs` 4 | the same |
| `MobileFinish::Flat` | raised and float shadows none; a floating surface takes the well's grey so it still shows; overlay shadow kept | shadows none; surfaces as they are (dark already lifts by fill) |
| `MobileFinish::Lifted` | each shadow's blur, drop and ink x1.5 (float: sigma 24, down 6, black 12%) | the same factors (float: black 60%) |
| `MobileFinish::Tactile3D` | shadows as `Soft`; under every `Button` with a ground a hard lip 4pt deep (`lip_depth`) in the key's own colour a step darker (`lip_ink`: `#58CC02` on `#4AAE00`); pressed, the key goes 3pt down into it (`lip_press`) and does not shrink | the same |
| `MobileCta::Ink` | commit `#0D0D0D`, its words the canvas | commit `#F5F5F5`, its words the canvas |
| `AccentFill::Vivid` (seed `#9FE870`, `on=#163300`) | fill `#9FE870`, its words `#163300` (Lc 76); the accent as words `#63A92D` on a white page (`#599D1D` on a `Tinted` one) | fill and words the same; the accent as words `#A4E67C` |
| `AccentFill::Vivid` (seed `#58CC02`, no `on`) | fill `#58CC02`, its words `#0B2800` (Lc 60, worked out: a deep ink of its hue); the accent as words `#49AC00` | fill and words the same; the accent as words `#64CA33` |
| `CanvasTone::OledBlack` | as `Standard` | canvas `#000000`, sheet `#191A1C`, cards `#16181A`, floating `#1D1F22`, menu `#222427`, pill `#2A2C30` |
| `CanvasTone::Tinted` | canvas and sheet `#F5F6F7`, cards and menu `#FFFFFF`, pill `#EAEBED`, rule `#E4E5E7` | as `Standard` |
| `MobileButtonShape::Rounded` | a 50 or 44 button's corner 16, a 36 or 28 one's 12 (`Roundness::Soft`: 20 and 16, never past round ends) | the same |
| `MobileEdge::Crisp` | 2pt (`edge_crisp_w`) of `#DEDEDE` round a `#F2F2F2` card (`#EBEBEB` round a white one on a tinted page) | 2pt of `#3E3E40` round a `#2C2C2E` card |
| `TabBarStyle::Docked` | a bar 49pt tall (`tabbar_docked_h`, more where a framed tab and its name need it: `tabbar_docked_tall`) over the home indicator's room, on the canvas, a rule over it, what each tab shows `tabbar_docked_top` (6pt) clear under the rule; the chosen tab in the accent, the rest in `ink2` | the same |
| `DisplayWeight::Bold` | `Display`, `LargeTitle`, `Title1` and a button's words 700 | the same |
| `DisplayWeight::Black` | `Display`, `LargeTitle`, `Title1` 900 (`w_black`), a button's words 700 | the same |

**What mobile still does not open, on purpose.** There is no density axis: a phone's targets are 44pt / 48dp, its
rows 48 / 52 / 64, its body text 17pt. That is the Human Interface Guidelines' floor for a finger and an eye at
arm's length, not a style. There is no free edge style: `MobileEdge::Subtle` and `Crisp` are two fixed lines
round what stands on the page, and that is all of it; no `Outline` emphasis, no bordered button, no stroke in a
brand's colour, no offset shadow. There is no free chrome: the tab bar is the floating capsule or the system's
docked bar and nothing else; content still leaves on a soft edge; no header is a full-width colour bar. There is no
`Instant` motion. A brief that asks for any of these is answered by the conflict rules below, never by painting it
in a page.

## The seven product presets

Start from the nearest and turn it. Each is a literal of the one preset (`MobilePreset::to_pion()` prints any look
back as its literal).

| Preset | For | Accent | Neutral | Commit | Roundness | Finish | Feel | Faces |
|---|---|---|---|---|---|---|---|---|
| `MobilePreset::default()` | no style asked | `Blue` | `Whisper` | `Accent` | `Native` | `Soft` | `Native` | Inter / Inter |
| `MobilePreset::fintech_crisp()` | a bank, a wallet, a broker | `Indigo` | `Whisper` | `Ink` | `Crisp` | `Soft` | `Snappy` | System / System |
| `MobilePreset::brand_consumer(seed)` | a consumer product led by its colour: social, learning, shopping, fitness | the seed | `Soft` | `Accent` | `Soft` | `Lifted` | `Lively` | Brand / Inter |
| `MobilePreset::warm_editorial()` | a magazine, a journal, a reading list | `Orange` | `Paper` | `Ink` | `Native` | `Flat` | `Native` | Brand / Inter |
| `MobilePreset::minimal_flat()` | notes, a to-do list, settings, a utility | `Graphite` | `Whisper` | `Ink` | `Native` | `Flat` | `Native` | Inter / Inter |
| `MobilePreset::oled_banking()` | a card or a bank that lives in dark | `Blue` | `Whisper` | `Accent` | `Native` | `Soft` | `Snappy` | Inter / Inter |
| `MobilePreset::vivid_money(seed, on?, ink?)` | a money transfer led by a bright brand colour | the seed | `Whisper` | `Accent` | `Native` | `Soft` | `Native` | Inter / Inter |
| `MobilePreset::playful_tactile(seed, on~)` | a playful learning app, a game's menus | the seed | `Whisper` | `Accent` | `Native` | `Tactile3D` | `Lively` | Inter / Inter |

The first five leave every opt-in at the library's own. The last three are what the opt-ins are for:

| Preset | Fill | Canvas tone | Tab bar | Button shape | Edge | Display weight | Also |
|---|---|---|---|---|---|---|---|
| `oled_banking()` | `Readable` | `OledBlack` | `Floating` | `Capsule` | `None` | `Bold` | `dark: true` as it is made |
| `vivid_money(seed, on?, ink?)` | `Vivid`, words `on` | `Tinted` | `Floating` | `Capsule` | `Subtle` | `Black` | `ink` (light, dark): the accent as words; a switch in the fill (`SwitchTint::AccentFill`), no rules between rows |
| `playful_tactile(seed, on~)` | `Vivid`, words `on` (white unless said) | `Standard` | `Floating` | `Rounded` | `Crisp` | `Black` | the tones' keys with the same words, a switch in the fill (`SwitchTint::AccentFill`) |

No preset docks the tab bar: the floating capsule stays in every look. A product whose brief asks for the system's bar
across the foot adds `with_tab_bar(.Docked)`; one that wants its tabs' names drawn, `labels=true`.

Turn one with `with_accent`, `with_brand`, `with_neutral`, `with_cta`, `with_roundness`, `with_finish`, `with_feel`,
`with_faces(heading~, body~)`, `with_material`, `with_dark`, `inverted`, and `with_fill(fill, on?)`,
`with_canvas`, `with_tab_bar(style, labels~)`, `with_button_shape`, `with_edge`, `with_display_weight`, `with_icons`, and
`with_icon_manner(manner)` (the icons and the feel).
`with_fill` says the fill and its words together: `with_fill(.Vivid)` alone lets the words be worked out, and a
later `with_fill` without `on` forgets an earlier `on`.

## The protocol: five steps

1. **Read the brief into the thirteen choices.** One line a choice: what was asked, and the preset value that says
   it. Words map like this: "warm, paper, cosy" to `Paper` or `Soft`; "clean, clinical, technical" to `Whisper`;
   "our colour in everything, tinted greys" to `BrandTint`; "premium, serious, trustworthy" to `cta: Ink` and `Crisp`
   or `Native`; "friendly, playful, young" to `Soft` corners, `Lifted`, `Lively`; "chunky, toy-like, game-like
   buttons" to `Tactile3D` and `Rounded`; "minimal, quiet, flat" to `Flat` and `Graphite` or one muted accent; "fast,
   precise" to `Snappy`; "editorial, literary" to a serif `Brand` heading on `Paper`; "the button in our real brand
   colour, as on the website" to `Vivid` with the brand's own `on`; "true black, OLED" to `OledBlack`; "a grey page
   with white cards" to `Tinted`; "a normal tab bar with labels" to `Docked` with names; "bordered cards, quiz
   boxes" to `Crisp` edges; "big heavy numbers, loud headlines" to `Bold` or `Black`; icons "for a game" to `Playful`,
   "for a sports app" to `Athletic`, "like a drawing board" to `Technical`, "warm, round" to `Soft`, "fine, like print" to
   `Editorial` (`with_icon_manner`, said before `with_feel` where the two differ: a manner brings a feel).
2. **Say it once, as a preset, in one file.** The app has one look file. It holds the preset (the only place a colour
   literal may appear: the brand's seed and the ink on it), the brand face's bytes, and the few components that say
   a look for part of a screen. The app's root provides it (`provide_preset`); nothing else in the app names a
   colour, a corner or a spring.
3. **Say the rest by role.** Part of a screen in another look (a dark hero, a partner's card) turns the look round
   it: `provide_look(v, fn(p) { p.inverted() })`. A card in a tone is `Surface(tone=SurfaceTone::Tinted(tone))`,
   `Solid(tone)` or `Wash(tone)`, and every word in it turns to read on it. A control in a tone is
   `Button(style=ButtonStyle::new(tone, emphasis))`. If a preset and a role cannot say what the brief wants, that is
   a missing component or a missing choice in the library: propose it there. Never a colour, a radius, a shadow or a
   spring in a page.
4. **Run Layer A again, in the look.** Every screen, in the product's look: `assert_mobile_native` on iOS and Android,
   light and dark, at 320 / 393 / 430 wide and Dynamic Type 1.3; `assert_idle_quiet`; the look switched while up
   lays nothing out; the contrast floors hold on the theme the preset works out. A look that fails a gate is
   turned, not the gate.
5. **Show it and say what gave way.** 3x offscreen pictures of the same screen and data in the default look and the
   product's, light and dark. With them, the adaptation note: the preset literal, what each choice was turned to
   and why, and every request Layer A held back with what was done instead. Never a silent substitution.

## Matching a reference 1:1

When the brief is an existing product ("make it look like our app", a set of screenshots, a design file), the task
is fidelity, and fidelity has an order. Colours first, then the five things an eye recognises a product by before
it reads a word: the canvas under the cards, the shape and depth of its main button, the line or no line round its
cards, its tab bar, and how heavy its numbers stand. A default look with the brand's colour dropped in matches
none of those five, and reads as a different product.

**1. Measure the reference; do not describe it.** Take its light and its dark screenshots at full size and read
these off them, as values:

| Read off the reference | How | The choice it sets |
|---|---|---|
| the page's colour and a card's colour, light and dark | sample both; is the card darker than the page, or lighter? | a page of `#000000` in dark: `OledBlack`. A grey page under white cards in light: `Tinted`. Card darker than a white page: `Standard` |
| whether the greys carry a hue | sample a card and a secondary word; compare with a pure grey | none: `Whisper`. Warm: `Soft` or `Paper`. The brand's own hue: `BrandTint` |
| the main button's ground and the words on it | sample both, exactly | the seed is the ground. If it reads under Lc 55 on the page (a lime, a yellow, a bright green), or its words are a dark ink of its own hue, the reference is a vivid fill: `with_fill(.Vivid, on=<its words>)`. The words are the brand's `on`, not black |
| the same brand colour used as words or a glyph on the page | sample a link or a chosen tab | it will be darker than the button's ground in light: that is `Theme::accent`, worked out; never a second literal |
| the main button's corners and its foot | its corner against its height; is there a darker band under it? | half its height: `Capsule`. About 12 to 16: `Rounded`. A hard band of its own colour under it that it sinks into: `Tactile3D` |
| a card's corner | against `r_l` 24 | about 20: `Crisp`. About 28: `Soft`. Else `Native` |
| a card's and a field's outline | is there a line round it, where it stands on the page? | a line: `Crisp` edge. None: `None` |
| shadows under cards and floats | none, soft, deep | `Flat`, `Soft`, `Lifted` |
| the tab bar | a capsule floating over the content, or a bar across the foot? names under the glyphs? | `with_tab_bar(.Floating or .Docked, labels=…)` |
| the icons | the width of their line at 16pt, a corner of a square one, lines or solid or lines over a paler body, upright or leaning | the manner nearest to all of it, then what still differs in `IconVariant` |
| the largest figure and the largest title | their weight against a 600 | 600: `Semibold`. 700: `Bold`. 800 or 900: `Black` |
| the faces | the system's, a geometric sans close to Inter, or the brand's own | `System`, `Inter`, or `Brand` with the font's bytes |
| how a sheet lands and a toggle moves | dead straight and quick, or with a little give | `Snappy`, `Native`, `Lively` |

**2. Write the literal from the nearest of the seven presets, each measured value a `with_*`.** The preset is the
whole of the match: if a measured thing has no field, it is not a look's to say (step 4).

**3. Draw the same screen and compare side by side.** Rebuild one real screen of the reference with public
components and invented data of the same shape (the same number of rows, a figure as long, a button as wide), take
its 3x picture at the reference's size, light and dark, and lay the two side by side. Check in this order: page and
card colour; the commit's ground and words; its corners and lip; the card's line; the tab bar; the figure's and the
title's weight; then spacing. What differs after the first six is a choice misread: fix the preset, never the page.

**4. Say what stays the library's.** A 1:1 match is of the look, never of what the native floor fixes. These do not
move for any reference, and each one that differs goes into the adaptation note:

| The reference has | The library draws | Why |
|---|---|---|
| a card corner of 14, a button corner of 10 | the nearest step: cards 20 / 24 / 28, keys from 8 to 20 by fours | one corner ladder, concentric all the way in |
| a 1pt or a coloured card border | the one crisp line: 2pt, the well's grey | no free edge style |
| a 6pt lip, a lip in another colour, a lip under a card or a chip | 4pt, the key's own colour darker, under buttons only | one tactile key |
| 40pt rows, 11pt captions, a 15pt body | 48 / 52 / 64 rows, nothing under 12, a 17 body | a finger's reach and an eye's |
| its own red, green and amber for states | the library's `danger`, `positive`, `warning` | state colours are no part of a preset |
| its own figure face in the hero amount | the look's heading face, the numeral face where that is Inter, at the look's weight | large figures go with the titles |
| a tab bar of six places, or with a raised middle button | two to five places and one action (a circle beside the capsule, a slot at the docked bar's end) | a tab bar is for places |
| a coloured navigation bar | floating bar buttons over a soft edge; the colour on cards, the commit and a `Wash` | no full-width colour strip |
| the brand's mark, its pictures, its copy | invented data of the same shape | a style is matched; assets and words are the product's own |

**5. Prove it as any look** ("Prove a look" below): the gates in the look, and the one test that reads the
measured values back off the drawn screen (the commit's ground and words, the card's line, the canvas, the key's
corner and lip, the title's weight), so a later change of the preset cannot drift away from the reference unseen.

Recipes 5 to 7 are three references matched this way.

## When the brief and Layer A disagree

Layer A wins, the nearest thing inside it is done, and the note says so in plain words.

| The brief asks | What holds | Do instead | Say |
|---|---|---|---|
| a light brand colour (a yellow, a lime, a sky blue) as the accent on a white page | an accent reads at least Lc 55 on a light canvas, 45 on a dark one (`accent_light_least`, `accent_least`) | Give the seed as it is. As words and glyphs the library moves only its lightness, hue kept: `#FFD400` is drawn `#B49500` in light and `#FBD53F` in dark, `#58CC02` `#49AC00` and `#64CA33`. Where the brand's grounds must be the colour itself, add `with_fill(.Vivid)`: buttons and cards are then the seed, untouched | "Your yellow is itself on buttons and cards; as a link or a tick on white it is drawn darker so it can be seen" |
| white words on a light brand fill | a solid's words are worked out from its own ground (`solid_words`, `vivid_on`) and read at least `on_fill_least` Lc 60 on it | Nothing by hand. `Readable`: a deep ink of the fill's hue where white reads less (in dark `#58CC02` takes `#0B2800`). `Vivid`: the brand's own `on`, else a deep ink of the fill's hue (`#FFD400` takes `#382D00`); an `on` that reads under Lc 30 on it is worked out as if unsaid | "Words on the brand colour are the brand's dark green; white would not read" |
| a bright fill with dark words as the commit, in light (the brand button as on the website) | nothing: this is `AccentFill::Vivid` | `with_brand(seed).with_fill(.Vivid, on=<the brand's ink>)`, or `vivid_money(seed, on=…)` | which ink is on the fill and what it reads (`#163300` on `#9FE870`: Lc 76) |
| a commit whose words must meet WCAG 2's 4.5:1 | the library holds words by APCA: white on the default blue reads Lc 68, 3.6:1 by WCAG 2 | `cta: MobileCta::Ink` (17:1 or more in every look), or a deeper brand seed; check it with `contrast` | which floor the product asked for and how the commit meets it |
| smaller controls, denser rows, "fit more in" | 44pt / 48dp targets; row heights; no density axis | The compact visuals with a full reach: `Button(size=S)` 36, `Xs` 28, `IconButton(tier=Compact)` 32, `MetaChip` 32; a `WindowedList` for length | "Targets stay a finger wide; the visuals are the compact tier" |
| smaller text (10 or 11pt captions, a 13pt body) | nothing a person reads under 12pt; HIG text styles | `Footnote` 13, `Caption1` 12; `provide_type_scale(v, fn() { 0.88 })` for a denser subtree (never under 12) | the smallest size used |
| outlined inputs, bordered cards | a field is a filled well; no box in a box; no free edge | `with_edge(.Crisp)`: one 2pt line of the well's grey round each card, grey group and field that stands on the page. A field inside a card is told apart by its fill alone. `TextField(style=Filled)` or `InRow` as ever | "Cards and fields keep one clean line; a field inside a card has none, and no button is outlined" |
| a border in the brand's colour, a 1pt hairline box, a dashed box | the crisp line's width and colour are the look's, not the app's | `with_edge(.Crisp)`; the brand on the commit and a `Tinted` or `Wash` card | that the line is the library's one line |
| square corners everywhere, square buttons | sheets concentric with the display; chips and round buttons stay round | `with_button_shape(.Rounded)` (keys 16 and 12) and `Roundness::Crisp` (cards 20, control boxes 12, marks 4) | "Buttons are rounded keys, the squarest the library draws; sheets keep the screen's corner" |
| hard offset shadows, thick strokes (neo-brutal) | solid soft shadows; no stroke on a control; nothing offset sideways | `with_finish(.Tactile3D)`: a hard lip straight under each button, of its own colour. With `Crisp` edges, `Rounded` keys and `Black` titles it is the nearest look | that the hard edge is a key's lip and a card's line, not an offset shadow |
| no animation, instant cuts | things travel; interruptible springs | `MobileFeel::Snappy`; Reduce Motion is the person's own switch | "Snappy is the quickest; there is no instant" |
| everything bouncy | a finger is followed 1:1; a colour never passes its end | `MobileFeel::Lively` | what bounces (places and sizes) and what does not |
| the page itself in the brand colour | the canvas is a neutral | `BrandTint` for a breath of the hue in every grey; `Tinted` or `OledBlack` for the page's tone; a hero card in `SurfaceTone::Solid(.Accent)`; a head's glow in `Wash(.Accent)`; a dark section by `provide_look` | "The brand colour is on cards and controls and a breath of it in the greys; the page stays a neutral" |
| a gradient background | one gradient a surface draws: a tone's wash from its head into its own fill | `Surface(tone=SurfaceTone::Wash(tone))` on a hero card: as faint as its inks still read (`surface_wash`) | that the gradient is a card's wash, top to foot, in a tone |
| a full-width coloured header, a top rule | floating chrome over a soft edge | `NavBar`; the brand through the accent and a washed or solid hero card | that bars keep the native shape |
| a labelled tab bar across the foot | nothing: this is `TabBarStyle::Docked` | `with_tab_bar(.Docked, labels=true)`; names under a floating capsule's glyphs are `with_tab_bar(.Floating, labels=true)` | that the bar is the system's shape: solid, a rule over it, the chosen tab in the accent |
| glass everywhere | glass only on chrome floating over what scrolls | `with_material(SurfaceMaterial::LiquidGlass)`; a docked bar stays solid | where glass is and is not |
| its own red, green or amber for states | `danger`, `positive`, `warning` are the library's in every look | Roles: `Tone::Danger`, `Positive`, `Warning` | that state colours are not part of a preset |
| every title in the heaviest weight | only the display figure, the two largest titles and a button's words turn | `with_display_weight(.Black)`; other styles keep their weights, so the hierarchy still reads | which styles are heavy |
| equal left/right padding on an icon+text capsule, button or chip | optical alignment & visual centre of gravity (Layer A): single glyphs use `optical=true`; asymmetric glyph+words and words+glyph/close/chevron containers must tighten the glyph end (~25%, 3:4 optical ratio) after trimming icon grid clear room so the heavier glyph nests concentrically into the end arc and visual weight stays centred; pure-words ends stay symmetric | governed globally in tokens and components (`optical=true`, `words_trim(true)`, asymmetric optical side padding), never hand-nudged in a page | "Icon ends are tightened optically so the pill's visual centre of gravity sits in the middle, never pulled toward the icon" |

What a look does not reach at this revision, so a brief that needs it is a proposal to the library and a line in
the note, not a workaround:

- The accent discs (`IconButton(kind=Accent)`, a sheet's ✓, an accent `FAB`) are drawn in `Theme::accent_fill`, not
  `Theme::cta`: they stay in the accent when the commit is in ink.
- A component with a ground of its own inside a toned card (a `Tag`, a quiet button) keeps its own ground; only
  words and glyphs turn.
- Large figures (`AmountDisplay`, `NumberPad`) have no face of their own to set: the look's heading face, the library's
  numeral face where that is Inter; their weight is the look's.
- The lip is a `Button`'s. Round buttons, a `FAB`, chips, tiles and rows have none in a tactile look.
- A rounded key is a `Button`'s shape. Chips, segments, round buttons and the tab bar's pill stay round.
- The tab bar's style and its names are read once, as the shell is made. A look switched while a shell is up
  redraws its colours at once; a bar changes what it is only when the shell is built again.
- A heavier display weight in a `Brand` heading face needs that weight of the font given
  (`provide_brand_face(bytes, weight=mobile_tokens::w_bold)`). `provide_brand_face` is written for `w_regular` …
  `w_bold`: a `Black` look whose titles are in the brand's face is not covered at this revision, so keep the
  heading in `Inter` there, or the weight at `Bold`.

## The look file

One file an app. Everything a recipe below needs from it:

```pion
///| The app under `look`, light or dark as the system says: built once, at the root (a host's chrome: the one
///| place that sizes a node). `provide_preset` gives the subtree its theme, its motion's feel, its material and its icons.
#render_thread
pub fn MyLookRoot(parent : view::View, look~ : mobile_tokens::MobilePreset, app~ : (view::View) -> Unit) -> view::View {
  parent.box(fn(v : view::View) -> Unit {
    mobile_tokens::provide_preset(v, fn() { look.with_dark(ui::system_dark()) })
    let _ = v.fill()
    app(v)
  })
}

///| What `children` builds, in the look round it turned by `turn`: a dark hero on a light page
///| (`fn(p) { p.inverted() }`), a card in another brand (`fn(p) { p.with_brand(seed) }`). Its input is turned, never
///| a colour, so contrast, the dark twin and the pressed grounds are all worked out again.
#render_thread
pub fn MyLook(parent : view::View, turn~ : (mobile_tokens::MobilePreset) -> mobile_tokens::MobilePreset, children~ : (view::View) -> Unit) -> view::View {
  parent.box(fn(v : view::View) -> Unit {
    mobile_tokens::provide_look(v, turn)
    children(v)
  })
}

///| A card in a tone: `Kind` the grey group's own fill, `Tinted(tone)` a wash of the tone, `Solid(tone)` its ground,
///| on which every `Label` and `Glyph` it holds turns to read, `Wash(tone)` the tone's glow at its head going down
///| into its own fill. Its corner is the look's (`r_l` moved by roundness), and so is the line round it, if any.
#render_thread
pub fn MyToneCard(parent : view::View, tone~ : mobile_tokens::SurfaceTone = mobile_tokens::SurfaceTone::Kind, children~ : (view::View) -> Unit) -> view::View {
  mobile_ui::Surface(parent, kind=mobile_ui::SurfaceKind::Well, tone~, children=fn(card : view::View) -> Unit {
    let _ = mobile_ui::Padded(card, x=mobile_tokens::Spacing::X2l, y=mobile_tokens::Spacing::Xl, children~)
  })
}

///| A screen's one commit on its foot, as wide as the foot. `Button`'s default kind is the commit: it reads
///| `Theme::cta`, so the preset decides whether it is the accent or the ink, never the page.
fn my_commit(root : view::View, label : String, on_press : () -> Unit) -> Unit {
  let _ = mobile_ui::FootBar(root, children=fn(row : view::View) -> Unit {
    let _ = row.box(fn(b : view::View) -> Unit {
      let _ = mobile_ui::gives_way(b)
      let _ = mobile_ui::Button(b, label=fn() { label }, fill=true, on_press~)
    })
  })
}

///| The room a page keeps clear over its foot commit.
fn my_commit_room(v : view::View) -> Double {
  mobile_tokens::foot_of(v) + mobile_tokens::btn_l + mobile_tokens::sp_24
}
```

Rules of the file:

- A preset is built from `MobilePreset::default()` or a product preset and turned with `with_*`. A `Theme` is never
  written as a struct literal and never edited field by field.
- `provide_preset` and `provide_look` are called on a node before it holds anything.
- `provide_theme(v, dark)` gives the **default** look. Under a product look it would throw the look away: to turn a
  subtree light or dark there, `provide_look(v, fn(p) { p.with_dark(true) })`.
- Pages do not read the theme. An atom of your own reads it by role inside a `view::Live::By`
  (`mobile_tokens::theme(v).cta`, `.corner(mobile_tokens::r_m)`), never a default's value. A solid ground of its own
  in the accent is `theme(v).accent_fill` with `on_accent_fill` on it (`Ink::OnAccentFill`), never `accent` with
  `on_accent`: only the fill follows a vivid look.
- A look that is dark by design (`oled_banking()` is made `dark: true`) is provided as it is, not
  `with_dark(ui::system_dark())`. Its canvas tone only shows in dark; in light it is the standard page.

## Roles: what a page may say

| Say | With | Gives |
|---|---|---|
| the commit | `Button(...)` (kind `Primary`) | `Theme::cta` / `on_cta`: the accent's fill (the accent itself, or the brand's own colour where the preset says `Vivid`), or the ink where the preset says so; its shape, its lip and its words' weight the look's too |
| a neutral commit, whatever the preset | `Button(kind=Ink)` | the ink, its words the canvas |
| a control in a tone | `Button(style=mobile_tokens::ButtonStyle::new(tone, emphasis))` | `Tone`: `Neutral`, `Ink`, `Accent`, `Danger`, `Positive`, `Warning`. `Emphasis`: `Solid` (its ground), `Tinted` (a 12% wash, 22% in dark), `Quiet` (the pill's grey, words in the tone), `Plain` (no ground). The kind still says its size, weight and haptic |
| a card in a tone | `Surface(kind=Well, tone=SurfaceTone::Tinted(tone))` or `Solid(tone)` | the fill (`Solid(.Accent)`: `Theme::accent_fill`); on `Solid`, primary and accent inks become the tone's own words, secondary 72% and tertiary 52% of them, never under the floor |
| a hero card's glow | `Surface(kind=Well, tone=SurfaceTone::Wash(tone))` | the tone's tint at the card's head going down into the card's own fill at its foot, as faint as `ink` and `ink2` still read on it; the one gradient a surface draws |
| another look for a subtree | `provide_look(v, fn(p) { ... })` | a theme, a feel, a material and the icons, all from the turned preset |

Positive and warning words are darkened or lightened until they read Lc 60 as words (`tone_ink`); their bright
colours stay for marks, tracks and solid grounds. Three traps: in a `Solid(.Accent)` card the commit is
`Button(kind=Ink)` or a quiet one, never the accent on itself (in a vivid look both are the brand's own colour: the
same trap, brighter); under `cta: Ink` an `Ink` solid card would hide the commit the same way; and a docked tab
bar's action is an accent disc, so a shell that has one leaves its pages' commits to `Ink` or a quiet style.

## Recipe 1: a money app (`fintech_crisp`)

Brief: "a wallet; serious, precise, our green". Axes: neutrals `Whisper`; accent the bank's green `#1A7F5A` (Lc 74
on white, drawn as given; `#5DAC88` in dark), commit in `Ink`; depth `Soft`; corners `Crisp`; faces the system's;
feel `Snappy`. The balance stands in a card that is dark in both looks (`provide_look`), a notice in a positive tint,
a risky action as a quiet danger.

```pion
///| The wallet's look: the money preset with the bank's own green.
pub fn my_bank_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::fintech_crisp().with_brand(0x1A7F5AFFL)
}

///| A wallet's home: the balance in a card always dark, a positive notice, the day's ledger, one commit.
#render_thread
pub fn MyBankHome(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyLook(d, turn=fn(p) { p.with_dark(true) }, children=fn(hero : view::View) -> Unit {
          let _ = MyToneCard(hero, children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Footnote(c, text=fn() { "Total balance" }, ink=mobile_ui::Ink::Secondary)
            let _ = mobile_ui::Title(c, text=fn() { "$12,480.55" }, level=0, tabular=true)
            let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Lg)
            let _ = mobile_ui::Button(c, label=fn() { "Add money" }, icon=invar_icons::plus(), size=mobile_ui::ButtonSize::S, fill=true, on_press=fn() { () })
          })
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Tinted(.Positive), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Label(c, text=fn() { "Cash back" }, style=mobile_tokens::TextStyle::Headline)
          let _ = mobile_ui::Label(c, text=fn() { "You earned $4.20 this week" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Secondary)
        })
      })
      let _ = mobile_ui::TransactionGroup(col, title=fn() { "Today" }, children=fn(g : view::View) -> Unit {
        let _ = mobile_ui::TransactionRow(g, title=fn() { "Corner Bakery" }, subtitle=fn() { "Card" }, amount=fn() { "-$8.40" }, lead=mobile_ui::TxLead::glyph(invar_icons::credit_card()))
        let _ = mobile_ui::TransactionRow(g, title=fn() { "Salary" }, subtitle=fn() { "Transfer" }, amount=fn() { "+$3,200.00" }, lead=mobile_ui::TxLead::glyph(invar_icons::arrow_down()), kind=fn() { mobile_ui::TxKind::TxIncome })
      })
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Button(d, label=fn() { "Freeze card" }, kind=mobile_ui::ButtonKind::Secondary, style=mobile_tokens::ButtonStyle::new(.Danger, .Quiet), on_press=fn() { () })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, scroll=fn() { Some(sc) })
    my_commit(root, "Send", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Wallet" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
  })
}
```

What the preset did without the page saying it: `Send` is ink with white words (dark: near white with dark words),
the cards' corners are 20, `Add money` in the dark hero is the light commit, springs answer 15% quicker.

## Recipe 2: a consumer brand (`brand_consumer`)

Brief: "a language-learning app; friendly, playful, our green `#58CC02`". Axes: neutrals `Soft`; accent the seed,
commit in the accent; depth `Lifted`; corners `Soft`; heading the brand face; feel `Lively`. The conflict: `#58CC02`
reads Lc 40 on white, so it is drawn `#49AC00` in light (white words) and, as words, `#64CA33` in dark, where its grounds are the
green itself (dark words). That goes in the note. A paid plan's card stands in another brand's colour through `provide_look`. (Where the brief shows
the green itself on the buttons, the look is Recipe 7's.)

```pion
///| The learning app's look: the consumer preset seeded with the brand's green.
pub fn my_learn_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::brand_consumer(0x58CC02FFL)
}

///| The paid plan's card: the look round it, in the plan's violet and always dark.
pub fn my_learn_plus(p : mobile_tokens::MobilePreset) -> mobile_tokens::MobilePreset {
  p.with_brand(0x7C3AEDFFL).with_dark(true)
}

///| Today's page: a streak in the brand's solid ground, the unit's progress, a reward to claim, the plan's card.
#render_thread
pub fn MyLearnHome(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Solid(.Accent), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Title(c, text=fn() { "7 day streak" }, level=2)
          let _ = mobile_ui::Label(c, text=fn() { "Practise today to keep it" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Secondary)
          let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Lg)
          let _ = mobile_ui::Button(c, label=fn() { "Continue" }, kind=mobile_ui::ButtonKind::Ink, size=mobile_ui::ButtonSize::M, fill=true, on_press=fn() { () })
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyToneCard(d, children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Label(c, text=fn() { "Unit 3: Travel" }, style=mobile_tokens::TextStyle::Headline)
          let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Md)
          let _ = mobile_ui::ProgressBar(c, value=fn() { 0.6 }, label=fn() { "Unit progress" })
          let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Md)
          let _ = mobile_ui::Footnote(c, text=fn() { "6 of 10 lessons" }, ink=mobile_ui::Ink::Secondary)
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = mobile_ui::Button(d, label=fn() { "Claim 20 XP" }, kind=mobile_ui::ButtonKind::Secondary, style=mobile_tokens::ButtonStyle::new(.Positive, .Tinted), fill=true, on_press=fn() { () })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyLook(d, turn=my_learn_plus, children=fn(plus : view::View) -> Unit {
          let _ = MyToneCard(plus, tone=mobile_tokens::SurfaceTone::Solid(.Accent), children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Label(c, text=fn() { "Plus" }, style=mobile_tokens::TextStyle::Headline)
            let _ = mobile_ui::Label(c, text=fn() { "No ads, unlimited practice" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Secondary)
          })
        })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, scroll=fn() { Some(sc) })
    my_commit(root, "Start lesson", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Today" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
  })
}
```

In the streak card the button is `Ink`, not the commit: the accent on the accent would not show. `Claim 20 XP` is
`Secondary` in size and haptic and positive in paint.

## Recipe 3: a reader (`warm_editorial`)

Brief: "a reading app; warm, literary, like paper; our serif for titles". Axes: neutrals `Paper`; accent `Orange`,
commit in `Ink`; depth `Flat`; corners `Native`; heading the brand's serif, body Inter; feel `Native`. Titles are set
at weight 600, so that weight of the serif is the one to give. The bytes are the app's own font file (here
`fonts/MySerif-SemiBold.ttf` beside `src/`); where a host cannot take it, titles stay in the system's face.

```pion
///| The serif the reader's titles are set in (the app's own file).
let my_serif_semibold : ImmBytes = include_bytes("../fonts/MySerif-SemiBold.ttf")

///| The reader's look: paper, orange, the ink as its commit, nothing lifted, titles in the brand's face.
pub fn my_reader_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::warm_editorial()
}

///| The brand's face given to the host, once, before the first screen is built.
pub fn my_reader_faces() -> Unit {
  mobile_tokens::provide_brand_face(my_serif_semibold.to_bytes(), weight=mobile_tokens::w_semibold)
}

///| An article: a serif title, paragraphs on the text column, a pulled quote on an orange wash, a listen card in the
///| other of light and dark, one commit.
#render_thread
pub fn MyReaderArticle(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Title(d, text=fn() { "The Quiet Hours" }, level=0, lines=mobile_ui::Lines::Wrap)
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Xs)
        let _ = mobile_ui::Footnote(d, text=fn() { "Lin Park, 8 minutes" }, ink=mobile_ui::Ink::Secondary)
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Xl)
        let _ = mobile_ui::Body(d, text=fn() { "Before the city wakes there is an hour that belongs to no one, and it is the best hour to read." })
      })
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Tinted(.Accent), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Title(c, text=fn() { "A page a day is a book a season." }, level=3, lines=mobile_ui::Lines::Wrap)
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyLook(d, turn=fn(p) { p.inverted() }, children=fn(listen : view::View) -> Unit {
          let _ = MyToneCard(listen, children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Label(c, text=fn() { "Listen to this story" }, style=mobile_tokens::TextStyle::Headline)
            let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Lg)
            let _ = mobile_ui::Button(c, label=fn() { "Play" }, icon=invar_icons::play(), size=mobile_ui::ButtonSize::S, on_press=fn() { () })
          })
        })
      })
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Button(d, label=fn() { "Save for later" }, kind=mobile_ui::ButtonKind::Text, style=mobile_tokens::ButtonStyle::new(.Neutral, .Plain), on_press=fn() { () })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, scroll=fn() { Some(sc) })
    my_commit(root, "Continue reading", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Essay" }, scrolled=fn() { sc.drawn_now() })
  })
}
```

`Flat` on paper: nothing casts a lifting shadow, floating chrome takes the well's `#F0E9DE` so it still stands off
the `#FDF6EB` page, and a menu or a sheet keeps its shadow. `Save for later` is a text button in ink: a quiet link
on a page where the orange is kept for the quote.

## Recipe 4: a quiet tool (`minimal_flat`)

Brief: "a to-do list; minimal, calm, no decoration". Axes: neutrals `Whisper`; accent `Graphite`, commit in `Ink`;
depth `Flat`; corners `Native`; Inter; feel `Native`. Colour appears only where it carries meaning: an overdue
notice on a warning wash, and one focus card whose subtree turns its accent to orange.

```pion
///| The to-do list's look: graphite, the ink as its commit, nothing lifted.
pub fn my_tasks_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::minimal_flat()
}

///| Today's tasks: an overdue notice, the list, a focus card with an accent of its own, one commit.
#render_thread
pub fn MyTasksToday(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let done = signals::signal([true, false, false])
    let names = ["Reply to Lin", "Book the venue", "Send the invoice"]
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Tinted(.Warning), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Label(c, text=fn() { "2 tasks are overdue" }, style=mobile_tokens::TextStyle::Headline)
          let _ = mobile_ui::Footnote(c, text=fn() { "The oldest is from Monday" }, ink=mobile_ui::Ink::Secondary)
        })
      })
      for i = 0; i < 3; i = i + 1 {
        let n = i
        let _ = mobile_ui::CheckRow(col, title=fn() { names[n] }, checked=fn() { done.get()[n] }, on_press=fn() {
          let now = done.untracked().copy()
          now[n] = !now[n]
          done.set(now)
        })
      }
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyLook(d, turn=fn(p) { p.with_accent(.Orange) }, children=fn(focus : view::View) -> Unit {
          let _ = MyToneCard(focus, tone=mobile_tokens::SurfaceTone::Tinted(.Accent), children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Label(c, text=fn() { "Focus: 25 minutes" }, style=mobile_tokens::TextStyle::Headline)
            let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Md)
            let _ = mobile_ui::ProgressBar(c, value=fn() { 0.4 }, label=fn() { "Focus time" })
          })
        })
      })
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Button(d, label=fn() { "Clear completed" }, kind=mobile_ui::ButtonKind::Text, style=mobile_tokens::ButtonStyle::new(.Danger, .Plain), on_press=fn() { () })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, scroll=fn() { Some(sc) })
    my_commit(root, "New task", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Today" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
  })
}
```

## Recipe 5: a card that lives in dark (`oled_banking`)

Reference, as measured: a page of `#000000` in dark under cards of a near-black grey a step over it; a bar across
the foot with four named places, the chosen one in the brand's blue; the balance and the page's title bold; sheets
that land without give. Choices: canvas tone `OledBlack`; tab bar `Docked` with names; display weight `Bold`; feel
`Snappy`; every other the library's own. That is `oled_banking().with_tab_bar(.Docked, labels=true)`, and it is made `dark: true`: the
app's root provides it as it is.

```pion
///| The card app's look: a true black page under its cards, the system's tab bar with its tabs' names, bold figures.
pub fn my_card_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::oled_banking().with_tab_bar(.Docked, labels=true)
}

///| The home place: the balance, a goal on a card washed in the accent, the day's ledger, one commit.
fn my_card_home(col : view::View) -> Unit {
  let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
    let _ = mobile_ui::Footnote(d, text=fn() { "Total balance" }, ink=mobile_ui::Ink::Secondary)
    let _ = mobile_ui::AmountDisplay(d, text=fn() { "12480" }, prefix=fn() { "$" }, label=fn() { "Total balance" })
  })
  let _ = mobile_ui::Gap(col, step=mobile_tokens::Spacing::Xl)
  let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
    let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Wash(.Accent), children=fn(c : view::View) -> Unit {
      let _ = mobile_ui::Label(c, text=fn() { "Savings goal" }, style=mobile_tokens::TextStyle::Headline)
      let _ = mobile_ui::Label(c, text=fn() { "Trip to Lisbon, 72% there" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Secondary)
      let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Md)
      let _ = mobile_ui::ProgressBar(c, value=fn() { 0.72 }, label=fn() { "Savings goal" })
    })
  })
  let _ = mobile_ui::Gap(col, step=mobile_tokens::Spacing::Xl)
  let _ = mobile_ui::TransactionGroup(col, title=fn() { "Today" }, children=fn(g : view::View) -> Unit {
    let _ = mobile_ui::TransactionRow(g, title=fn() { "Corner Bakery" }, subtitle=fn() { "Card" }, amount=fn() { "-$8.40" }, lead=mobile_ui::TxLead::glyph(invar_icons::credit_card()))
    let _ = mobile_ui::TransactionRow(g, title=fn() { "Salary" }, subtitle=fn() { "Transfer" }, amount=fn() { "+$3,200.00" }, lead=mobile_ui::TxLead::glyph(invar_icons::arrow_down()), kind=fn() { mobile_ui::TxKind::TxIncome })
  })
  let _ = mobile_ui::Gap(col, step=mobile_tokens::Spacing::Xl)
  let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
    let _ = mobile_ui::Button(d, label=fn() { "Send money" }, fill=true, on_press=fn() { () })
  })
}

///| The card app: four places in the look's tab bar (docked, named: the look's doing, the page says only `icon`),
///| each a title on its own scroll, the first the home place.
#render_thread
pub fn MyCardApp(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let tab = signals::signal(0)
    let names = ["Home", "Cards", "Payments", "Profile"]
    let icons = [invar_icons::home(), invar_icons::credit_card(), invar_icons::send(), invar_icons::user()]
    let tabs : Array[mobile_ui::TabItem] = []
    for i = 0; i < 4; i = i + 1 {
      tabs.push(mobile_ui::TabItem::new(names[i], icon=icons[i]))
    }
    let _ = mobile_ui::MobileShell(root, tabs=fn() { tabs }, selected=fn() { tab.get() }, on_select=fn(i) { tab.set(i) }, presence=mobile_ui::SheetPresence::new(), root=fn(page : view::View, i : Int) -> Unit {
      let _ = mobile_ui::ScrollColumn(page, children=fn(col : view::View) -> Unit {
        let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
          let _ = mobile_ui::Title(d, text=fn() { names[i] }, level=0)
        })
        let _ = mobile_ui::Gap(col, step=mobile_tokens::Spacing::Xl)
        if i == 0 {
          my_card_home(col)
        }
      })
    })
  })
}
```

What the preset did without the page saying it: the page is `#000000` and the goal's card `#16181A` with a blue
glow at its head; the tab bar is the system's, 49pt over the home indicator, `Home` in the accent and the other
names grey; `Home` the title and the balance are 700; the last row clears the bar by itself.
The shell has no action here: a docked bar's action is an accent disc, and this page already has its commit.

## Recipe 6: a money transfer in its own lime (`vivid_money`)

Reference, as measured: the main button `#9FE870` with words `#163300`; in light a page of faint grey under pure
white cards, each card and field with a clean line round it; the amount in the heaviest weight. The lime reads
Lc 22 on white, so it cannot be an accent as words: the fill is `Vivid` and the brand's ink is its `on` (Lc 76).
Choices: brand `#9FE870`, fill `Vivid` with `on` `#163300`; canvas tone `Tinted`; edge `Subtle`; display weight
`Black`; tab bar `Docked` with names. That is
`vivid_money(seed, on=…).with_tab_bar(.Docked, labels=true)`.

```pion
///| The transfer app's look: the brand's lime as its commit's own ground, the brand's deep green on it.
pub fn my_send_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::vivid_money(0x9FE870FFL, on=0x163300FFL).with_tab_bar(.Docked, labels=true)
}

///| Sending money: the amount, what arrives on a card, the transfer's terms in a grey group, a note, one commit.
#render_thread
pub fn MySendMoney(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let note = ui::Field::new()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Footnote(d, text=fn() { "You send" }, ink=mobile_ui::Ink::Secondary)
        let _ = mobile_ui::AmountDisplay(d, text=fn() { "1000" }, prefix=fn() { "$" }, label=fn() { "You send" })
      })
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyToneCard(d, children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Footnote(c, text=fn() { "Lin gets" }, ink=mobile_ui::Ink::Secondary)
          let _ = mobile_ui::Title(c, text=fn() { "921.40 EUR" }, level=1, tabular=true)
          let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Xs)
          let _ = mobile_ui::Label(c, text=fn() { "Guaranteed rate for 24 hours" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Accent)
        })
      })
      let _ = mobile_ui::WellGroup(col, label=fn() { "Terms" }, children=fn(g : view::View) -> Unit {
        let _ = mobile_ui::ValueRow(g, title=fn() { "Fee" }, value=fn() { "$4.14" })
        let _ = mobile_ui::ValueRow(g, title=fn() { "Arrives" }, value=fn() { "Today" })
      })
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::TextField(d, field=note, placeholder=fn() { "Reference" }, label=fn() { "Reference" })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, scroll=fn() { Some(sc) })
    my_commit(root, "Continue", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Send" }, scrolled=fn() { sc.drawn_now() })
  })
}
```

What the preset did: `Continue` is the lime itself with the brand's dark green words, in light and in dark;
"Guaranteed rate" is the accent as words, `#599D1D` on the grey page's white card and `#A4E67C` in dark, never a
second literal; the card, the grey group and the field each keep one hairline, and the rows inside the group have
none; the amount and the card's figure are 900.

## Recipe 7: a playful learning app (`playful_tactile`)

Reference, as measured: buttons in the brand's bright green `#58CC02` as it is, each a rounded key about 16 round
standing on a darker band of its own colour that it sinks into when pressed; answer boxes with a clean line round
them; titles in the heaviest weight; things land with a little give. Choices: brand `#58CC02`, fill `Vivid` (its
words white, the preset's own `on`, as the reference's keys); finish `Tactile3D`; button shape
`Rounded`; edge `Crisp`; display weight `Black`; feel `Lively`. That is `playful_tactile(seed)`. (Recipe 2 is the
same green in the consumer preset, darkened to read as an accent: take that one where the brief is "friendly, our
green", and this one where the brief shows the green itself on the keys.)

```pion
///| The learning app's look, matched to its keys: the brand's green as it is, rounded keys on hard lips, crisp
///| boxes, black titles.
pub fn my_quiz_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::playful_tactile(0x58CC02FFL)
}

///| One question of a lesson: how far along, the question, its answers in a crisp group, a quiet key and the commit.
#render_thread
pub fn MyQuiz(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let chosen = signals::signal(1)
    let answers = ["the apple", "the bread", "the water"]
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::ProgressBar(d, value=fn() { 0.4 }, label=fn() { "Lesson progress" })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::X3l)
        let _ = mobile_ui::Title(d, text=fn() { "Which one is la manzana?" }, level=1, lines=mobile_ui::Lines::Wrap)
      })
      let _ = mobile_ui::WellGroup(col, label=fn() { "Answers" }, children=fn(g : view::View) -> Unit {
        for i = 0; i < 3; i = i + 1 {
          let n = i
          let _ = mobile_ui::RadioRow(g, title=fn() { answers[n] }, selected=fn() { chosen.get() == n }, on_select=fn() { chosen.set(n) })
        }
      })
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Button(d, label=fn() { "Skip" }, kind=mobile_ui::ButtonKind::Secondary, size=mobile_ui::ButtonSize::M, on_press=fn() { () })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, scroll=fn() { Some(sc) })
    my_commit(root, "Check", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Lesson 3" }, scrolled=fn() { sc.drawn_now() }, leading=fn(l : view::View) -> Unit {
      let _ = mobile_ui::IconButton(l, icon=invar_icons::close(), label=fn() { "Close" }, on_press=fn() { () })
    })
  })
}
```

What the preset did: `Check` is `#58CC02` with white words, its corners 16, a 4pt lip of `#4AAE00` under it;
pressed, it goes 3pt down into the lip and does not shrink. `Skip` is the same key in the pill's grey on a grey
lip. The answers' group keeps its line; the question is 900. The page said none of it, and in the default look
the same page is a blue capsule on a white page.

## Extending one look to unseen pages

When a brief supplies one or two seed screens (for example a home or lesson screen) and asks for unseen screens
(settings, detail, form sheet, empty state), keep **both** the single `MobilePreset` and the persistent app shell
(`MobileShell` with the chosen `TabBarStyle` and `DockedTabSelection`, or the screen's persistent header/footer chrome)
in the one look file. Every unseen screen mounts inside that shell so none of them drift back to default grey cards or
drop the app's navigation bar:

- **Brand ink vs vivid fill**: where the brand's fill is too light for words on white (a lime `#9FE870`), declare both
  `on=` for button text and `with_brand_ink(light, dark)` for canvas links, subtitles and active icons in the single
  preset, so unseen settings and empty screens keep the brand's own deep ink rather than shifting hue.
- **Bordered white cards on white**: where the seed draws pure white cards separated by 1pt or 2pt borders on a pure
  white page, pair `MobileEdge::Subtle` or `MobileEdge::Crisp` with the canvas tone (`CanvasTone::Tinted` when the page
  is light grey `#F5F6F7`, or `CanvasTone::PureWhite` when the page itself is `#FFFFFF`) instead of letting unseen
  settings cards fall back to grey wells.
- **Keep shell and vertical rhythm**: mount top-level unseen tabs inside the same `MobileShell` (floating capsule or
  docked bar with `DockedTabSelection::FramedBox` where the seed uses framed icons), and populate settings/detail views
  with realistic grouped sections so the lower half of the viewport does not turn into an empty stub.

## Prove a look

The tests of a product look are Layer A's, run in the look, plus what the brief promised. One helper mounts a screen
as the app's root does; the first test is the one every recipe above passes; the third is the one a matched
reference adds ("Matching a reference 1:1", step 5).

```pion test
///| `build` as a phone shows it in `look`: light or dark, a platform and an iPhone's safe area.
fn my_look_phone(build : (view::View) -> Unit, look~ : () -> mobile_tokens::MobilePreset, android~ : Bool = false, w~ : Double = 393.0) -> ui::Tester {
  ui::Tester::tree(fn(root : view::View) {
    let _ = root.box(fn(p : view::View) -> Unit {
      mobile_tokens::provide_preset(p, look)
      mobile_tokens::provide_platform(p, if android { mobile_tokens::MobilePlatform::Android } else { mobile_tokens::MobilePlatform::Ios })
      mobile_tokens::provide_safe_area(p, 59.0, 34.0)
      let _ = p.fill()
      build(p)
    })
  }, w~, h=852.0, platform=if android { 2 } else { 1 })
}

///| The drawn ground of the capsule or card the words `words` stand in (the smallest rounded ground round them).
fn my_look_holder(t : ui::Tester, words : String) -> view::Drawn {
  let mut at : Option[view::Drawn] = None
  for d in t.drawn() {
    if d.words == words {
      at = Some(d)
    }
  }
  let w = match at { Some(w) => w; None => abort("no words " + words) }
  let (cx, cy) = (w.x + w.w / 2.0, w.y + w.h / 2.0)
  let mut best : Option[view::Drawn] = None
  for d in t.drawn() {
    if d.radius > 0.0 && (d.ground & 0xFFL) == 0xFFL && d.x <= cx && cx <= d.x + d.w && d.y <= cy && cy <= d.y + d.h {
      match best {
        Some(b) => if d.w * d.h < b.w * b.h { best = Some(d) }
        None => best = Some(d)
      }
    }
  }
  match best { Some(b) => b; None => abort("no holder of " + words) }
}

///| The words `words` as drawn.
fn my_look_words(t : ui::Tester, words : String) -> view::Drawn {
  for d in t.drawn() {
    if d.words == words {
      return d
    }
  }
  abort("no words " + words)
}

test "the seven looks: every screen native and quiet in its look, light and dark, iOS and Android, 320 to 430 wide, Dynamic Type 1 and 1.3" {
  my_reader_faces()
  let screens : Array[(String, mobile_tokens::MobilePreset, (view::View) -> Unit)] = [
    ("bank", my_bank_look(), fn(p) { let _ = MyBankHome(p) }),
    ("learn", my_learn_look(), fn(p) { let _ = MyLearnHome(p) }),
    ("reader", my_reader_look(), fn(p) { let _ = MyReaderArticle(p) }),
    ("tasks", my_tasks_look(), fn(p) { let _ = MyTasksToday(p) }),
    ("card", my_card_look(), fn(p) { let _ = MyCardApp(p) }),
    ("send", my_send_look(), fn(p) { let _ = MySendMoney(p) }),
    ("quiz", my_quiz_look(), fn(p) { let _ = MyQuiz(p) }),
  ]
  for s in screens {
    let (name, look, build) = s
    for dark in [false, true] {
      for android in [false, true] {
        for w in [320.0, 393.0, 430.0] {
          let t = my_look_phone(build, look=fn() { look.with_dark(dark) }, android~, w~)
          let _ = t.frames(30, ms=16.0)
          let label = "\{name} dark \{dark} android \{android} at \{w}"
          mobile_audit::assert_mobile_native(t, label~, android~)
          mobile_audit::assert_idle_quiet(t, label~)
          // (and with the system's words at 1.3)
          t.set_font_scale(1.3)
          let _ = t.frames(30, ms=16.0)
          mobile_audit::assert_mobile_native(t, label="type 1.3 " + label, android~)
          mobile_audit::assert_idle_quiet(t, label="type 1.3 " + label)
          t.dispose()
        }
      }
    }
  }
}

test "the four looks: each preset drew what the brief asked, by role" {
  // (the money app: the commit in ink, crisp cards, a hero dark in both looks, the bank's green kept as given)
  for dark in [false, true] {
    let look = my_bank_look().with_dark(dark)
    let th = mobile_tokens::Theme::from_preset(look)
    let t = my_look_phone(fn(p) { let _ = MyBankHome(p) }, look=fn() { look })
    let _ = t.frames(30, ms=16.0)
    debug_assert(my_look_holder(t, "Send").ground == th.ink && my_look_words(t, "Send").ink == th.canvas, "the commit is the ink's")
    let hero = my_look_holder(t, "Total balance")
    debug_assert(hero.ground == mobile_tokens::Theme::from_preset(look.with_dark(true)).well, "the hero is dark in both looks")
    debug_assert(hero.radius == mobile_tokens::r_l - mobile_tokens::roundness_step, "a crisp card: \{hero.radius}")
    debug_assert(my_look_words(t, "Freeze card").ink == mobile_tokens::tone_ink(th, mobile_tokens::Tone::Danger), "a quiet danger's words")
    t.dispose()
  }
  debug_assert((mobile_tokens::Theme::from_preset(my_bank_look()).accent & 0xFFFFFFFFL) == 0x1A7F5AFFL, "a seed that reads is drawn as given")
  debug_assert((mobile_tokens::Theme::from_preset(my_bank_look().with_dark(true)).accent & 0xFFFFFFFFL) == 0x5DAC88FFL, "its dark twin worked out of it")
  // (the learning app: the seed made readable, soft corners, the streak card's own button not the accent's)
  for dark in [false, true] {
    let look = my_learn_look().with_dark(dark)
    let th = mobile_tokens::Theme::from_preset(look)
    debug_assert(mobile_tokens::apca(th.accent, th.canvas) >= mobile_tokens::accent_least, "the brand reads on its canvas")
    debug_assert(mobile_tokens::apca(th.on_accent, th.accent) >= mobile_tokens::on_color_least, "and its words on it")
    let t = my_look_phone(fn(p) { let _ = MyLearnHome(p) }, look=fn() { look })
    let _ = t.frames(30, ms=16.0)
    let streak = my_look_holder(t, "7 day streak")
    debug_assert(streak.ground == th.accent_fill && my_look_words(t, "7 day streak").ink == th.on_accent_fill, "the streak in the brand's ground")
    debug_assert(streak.radius == mobile_tokens::r_l + mobile_tokens::roundness_step, "a soft card: \{streak.radius}")
    debug_assert(my_look_holder(t, "Continue").ground == th.ink, "in it, an ink button")
    debug_assert(my_look_holder(t, "Start lesson").ground == th.cta && th.cta == th.accent_fill, "the commit in the brand")
    let plus = mobile_tokens::Theme::from_preset(my_learn_plus(look))
    debug_assert(my_look_holder(t, "Plus").ground == plus.accent_fill && plus.accent_fill != th.accent_fill, "the plan's card in its own brand")
    t.dispose()
  }
  let learn = mobile_tokens::Theme::from_preset(my_learn_look())
  debug_assert((learn.accent & 0xFFFFFFFFL) == 0x49AC00FFL && learn.on_accent == 0xFFFFFFFFL, "light: the green darkened to read")
  let learn_dark = mobile_tokens::Theme::from_preset(my_learn_look().with_dark(true))
  debug_assert((learn_dark.accent & 0xFFFFFFFFL) == 0x64CA33FFL && learn_dark.on_accent == 0x0D0D0DFFL, "dark: bright, its words dark")
  // (the reader: paper, the brand's face for titles, nothing lifted but what pops over; whether the host took the
  // font is a picture's check: a headless tester has no host to give it to)
  my_reader_faces()
  let paper = mobile_tokens::Theme::from_preset(my_reader_look())
  debug_assert((paper.canvas & 0xFFFFFFFFL) == 0xFDF6EBFFL && paper.heading_face == mobile_tokens::brand_face && paper.body_face == mobile_tokens::ui_face, "paper and its faces")
  debug_assert(paper.shadow_float.ink == 0L && paper.shadow_overlay.ink != 0L && paper.floating == paper.well, "flat")
  // (the tool: graphite, the ink's commit, the focus card's accent its own)
  let tasks = my_tasks_look()
  let t = my_look_phone(fn(p) { let _ = MyTasksToday(p) }, look=fn() { tasks })
  let _ = t.frames(30, ms=16.0)
  let th = mobile_tokens::Theme::from_preset(tasks)
  let orange = mobile_tokens::Theme::from_preset(tasks.with_accent(.Orange))
  debug_assert(my_look_holder(t, "New task").ground == th.ink, "the commit in ink")
  debug_assert(my_look_holder(t, "Focus: 25 minutes").ground == mobile_tokens::tinted(orange, orange.well, orange.accent), "the focus card's wash is the orange's")
  debug_assert(my_look_words(t, "Clear completed").ink == th.danger, "a plain danger's words")
  t.dispose()
  // (the app's root: the same look in the system's dark)
  let rooted = ui::Tester::tree(fn(root : view::View) {
    let _ = MyLookRoot(root, look=tasks, app=fn(v) { let _ = MyTasksToday(v) })
  }, w=393.0, h=852.0, platform=1, dark=true)
  let _ = rooted.frames(30, ms=16.0)
  debug_assert(my_look_holder(rooted, "New task").ground == mobile_tokens::Theme::from_preset(tasks.with_dark(true)).ink, "the root follows the system's dark")
  rooted.dispose()
}

test "the three matched looks: what was measured off each reference is read back off the drawn screen" {
  // (the dark card: a true black page, its cards a step over it, the system's bar naming its places, bold words)
  let card = my_card_look()
  let dk = mobile_tokens::Theme::from_preset(card)
  debug_assert(card.dark && dk.canvas == 0x000000FFL && (dk.well & 0xFFFFFFFFL) == 0x16181AFFL, "a black page, cards a step over it")
  let t = my_look_phone(fn(p) { let _ = MyCardApp(p) }, look=fn() { card })
  let _ = t.frames(30, ms=16.0)
  debug_assert(my_look_holder(t, "Savings goal").ground == dk.well, "the goal's card on the black page")
  let mut page = false
  let mut chosen = false
  let mut title = false
  for d in t.drawn() {
    if d.ground == dk.canvas && d.w >= 392.0 {
      page = true
    }
    if d.words == "Home" && d.ink == dk.accent {
      chosen = true
    }
    if d.words == "Home" && d.ink == dk.ink && d.words_look.weight == mobile_tokens::w_bold {
      title = true
    }
  }
  debug_assert(page && chosen && title, "black \{page}, the chosen tab's name in the accent \{chosen}, a bold title \{title}")
  debug_assert(my_look_words(t, "Payments").ink == dk.ink2, "the other tabs' names grey")
  t.dispose()
  // (the transfer: the lime itself under the brand's own ink, a grey page under white cards, one line round each)
  for dark in [false, true] {
    let look = my_send_look().with_dark(dark)
    let th = mobile_tokens::Theme::from_preset(look)
    let t = my_look_phone(fn(p) { let _ = MySendMoney(p) }, look=fn() { look })
    let _ = t.frames(30, ms=16.0)
    debug_assert(my_look_holder(t, "Continue").ground == 0x9FE870FFL && my_look_words(t, "Continue").ink == 0x163300FFL, "the commit as measured")
    debug_assert(mobile_tokens::apca(th.on_accent_fill, th.accent_fill) >= mobile_tokens::on_fill_least, "the brand's ink reads on its lime")
    debug_assert(my_look_words(t, "Guaranteed rate for 24 hours").ink == th.accent && th.accent != th.accent_fill, "as words, the accent worked out")
    debug_assert(mobile_tokens::apca(th.accent, th.canvas) >= mobile_tokens::accent_least - 0.005, "and it reads on the page")
    let (ew, ec) = mobile_tokens::edge_crisp(th)
    debug_assert(ew == mobile_tokens::edge_subtle_w, "a hairline look")
    for words in ["Lin gets", "Fee"] {
      let box = my_look_holder(t, words)
      debug_assert(box.ground == th.well && box.edge.0 == ew && box.edge.1 == ec, "one line round \{words}: \{box.edge.0}")
    }
    // (the field standing on the page keeps its line too; the rows inside the group have none)
    let mut lined = 0
    for d in t.drawn() {
      if d.edge.0 == ew && d.edge.1 == ec {
        lined = lined + 1
        debug_assert(d.h != mobile_tokens::field_h || d.radius == mobile_tokens::field_r, "the field's own corner")
      }
    }
    debug_assert(lined == 3, "the card, the group and the field, nothing inside them: \{lined}")
    debug_assert(my_look_words(t, "921.40 EUR").words_look.weight == mobile_tokens::w_black, "the figure black")
    t.dispose()
  }
  let day = mobile_tokens::Theme::from_preset(my_send_look())
  debug_assert(day.canvas == mobile_tokens::canvas_tinted && day.well == 0xFFFFFFFFL, "light: a faint grey page, white cards")
  // (the learning app: the green itself, a rounded key on its lip going down into it, black titles)
  let quiz = my_quiz_look()
  let th = mobile_tokens::Theme::from_preset(quiz)
  let t = my_look_phone(fn(p) { let _ = MyQuiz(p) }, look=fn() { quiz })
  let _ = t.frames(30, ms=16.0)
  let key = my_look_holder(t, "Check")
  debug_assert(key.ground == 0x58CC02FFL && my_look_words(t, "Check").ink == th.on_accent_fill, "the key in the green itself")
  debug_assert(th.on_accent_fill == 0xFFFFFFFFL && mobile_tokens::apca(th.on_accent_fill, 0x58CC02FFL) >= mobile_tokens::brand_declared_least, "its words white, as said")
  debug_assert(key.radius == mobile_tokens::r_m && key.h == mobile_tokens::btn_l, "a rounded key: \{key.radius}")
  let tree = match ui::view_tree() { Some(tr) => tr; None => abort("no tree") }
  let lips = tree.shadows_of(key.id)
  debug_assert(lips.length() == 1 && lips[0].blur == 0.0 && lips[0].dy == mobile_tokens::lip_depth && lips[0].color == mobile_tokens::lip_ink(0x58CC02FFL), "its lip")
  debug_assert(my_look_words(t, "Which one is la manzana?").words_look.weight == mobile_tokens::w_black, "the question black")
  debug_assert(my_look_words(t, "Check").words_look.weight == mobile_tokens::w_bold, "the key's words bold")
  debug_assert(my_look_holder(t, "the apple").edge.0 == mobile_tokens::edge_crisp_w, "the answers' line")
  // (pressed, it goes down into its lip and does not shrink; let go, the screen rests)
  let (kx, ky) = (key.x + key.w / 2.0, key.y + key.h / 2.0)
  t.touch(0, kx, ky)
  let _ = t.frames(40, ms=8.0)
  let down = my_look_holder(t, "Check")
  debug_assert((down.y - key.y - mobile_tokens::lip_press).abs() < 0.05 && (down.w - key.w).abs() < 0.05, "down \{down.y - key.y}, as wide")
  t.touch(2, kx, ky)
  let _ = t.frames(60, ms=8.0)
  mobile_audit::assert_idle_quiet(t, label="the key at rest")
  t.dispose()
}

test "a look switched while a screen is up lays nothing out and rests; a face or a display weight changed sets the words again once" {
  let look = signals::signal(my_bank_look())
  let t = my_look_phone(fn(p) { let _ = MyBankHome(p) }, look=fn() { look.get() })
  let _ = t.frames(30, ms=16.0)
  let turns : Array[(String, (mobile_tokens::MobilePreset) -> mobile_tokens::MobilePreset)] = [
    ("dark", fn(p) { p.with_dark(true) }),
    ("brand", fn(p) { p.with_brand(0x58CC02FFL) }),
    ("paper", fn(p) { p.with_neutral(.Paper) }),
    ("accent commit", fn(p) { p.with_cta(.Accent) }),
    ("soft corners", fn(p) { p.with_roundness(.Soft) }),
    ("lifted", fn(p) { p.with_finish(.Lifted) }),
    ("lively", fn(p) { p.with_feel(.Lively) }),
    ("vivid", fn(p) { p.with_brand(0x9FE870FFL).with_fill(.Vivid, on=0x163300FFL) }),
    ("accent's hue in the greys", fn(p) { p.with_neutral(.BrandTint) }),
    ("true black", fn(p) { p.with_canvas(.OledBlack) }),
    ("crisp edges", fn(p) { p.with_edge(.Crisp) }),
    ("rounded keys", fn(p) { p.with_button_shape(.Rounded) }),
    ("tactile", fn(p) { p.with_finish(.Tactile3D) }),
    ("light", fn(p) { p.with_dark(false) }),
    ("a grey page", fn(p) { p.with_canvas(.Tinted) }),
  ]
  for turn in turns {
    look.set((turn.1)(look.get()))
    let _ = t.frame(ms=16.0)
    let perf = t.frame_perf()
    debug_assert(perf.laid == 0 && perf.tree_laid == 0, "\{turn.0}: laid \{perf.laid}")
    let _ = t.frames(4, ms=16.0)
    mobile_audit::assert_idle_quiet(t, label=turn.0)
    mobile_audit::assert_mobile_native(t, label=turn.0)
  }
  // (the faces and the display weight: the two choices that set words again, once, then still)
  look.set(look.get().with_faces(heading=.Inter, body=.Inter))
  let _ = t.frames(8, ms=16.0)
  mobile_audit::assert_idle_quiet(t, label="faces")
  mobile_audit::assert_mobile_native(t, label="faces")
  look.set(look.get().with_display_weight(.Black))
  let _ = t.frames(8, ms=16.0)
  debug_assert(my_look_words(t, "$12,480.55").words_look.weight == mobile_tokens::w_black, "the balance black")
  mobile_audit::assert_idle_quiet(t, label="display weight")
  mobile_audit::assert_mobile_native(t, label="display weight")
  t.dispose()
}
```

Pictures of a look are taken as any other (Invar's `film::picture`), the frame providing the preset in place
of the default theme: `mobile_tokens::provide_preset(root, fn() { look.with_dark(dark) })`. Take the same screen and
data in `MobilePreset::default()` and in the product's look, light and dark; for a matched reference, at the
reference's size, to lay beside it. The library's own are `packages/mobile_shots` `looks-<preset>-<light|dark>`
(one settings screen in all eight looks) and `looks_shell-<preset>-<light|dark>` (an app's home in its shell, in
the default look and the three with opt-ins).

## The adaptation note

What goes with the pictures, every time a look was asked for. Short, and nothing left out: all thirteen choices, each
with what it was turned to and why, then what the floor held.

```text
Look: mobile_tokens::MobilePreset::vivid_money(0x9FE870FFL, on=0x163300FFL).with_tab_bar(.Docked, labels=true)
Brief: "match our app: the lime button, grey page, white bordered cards, heavy numbers"

Canvas and neutrals   Whisper         pure greys, as measured (no hue in the reference's greys)
Accent and commit     seed #9FE870    commit in the accent
Depth                 Soft            the reference's cards cast no more than a soft shadow
Roundness             Native          cards measured 24
Typeface              Inter / Inter   the reference's own face was not given
Motion feel           Native
Accent fill           Vivid           buttons and solid cards are #9FE870 itself, words #163300 (Lc 76)
Canvas tone           Tinted          light: page #F5F6F7 under #FFFFFF cards; dark: the standard page
Tab bar               Docked, names   the system's bar, as the reference
Button shape          Capsule         as measured
Edge                  Subtle          one hairline round cards, groups and fields on the page
Display weight        Black           the amount and the two largest titles 900, buttons 700
Icons                 Plain           a round line of 1.5, as measured

Held by the native floor, and what the library keeps its own:
- #9FE870 reads Lc 22 on white. As words and glyphs it is drawn #599D1D in light and #A4E67C in dark.
- The reference's card border is a grey of its own. Drawn in the library's hairline, worked out of the well.
- The reference's rows are 44pt. Drawn 48 / 52: a finger's reach.
- The reference's amount is in its own face. Drawn in the library's numeral face at 900.

Gates: assert_mobile_native and assert_idle_quiet, light and dark, iOS and Android, 320 / 393 / 430 wide, Dynamic
Type 1.3; look switch laid == 0; the measured values read back off the drawn screen. Not verified: a device's
frame pacing; the brand's face.
```

## Review of a styled screen

- Does every choice the brief named show in the picture, and is every unnamed one the nearest preset's?
- For a matched reference: beside it at the same size, do the page and card colours, the commit's ground and
  words, its corners and lip, the card's line, the tab bar and the figure's weight agree, in light and in dark?
- Is the look said in one file, as one preset? No colour literal, radius, shadow or spring anywhere else?
- No `Theme` struct literal, no `provide_theme` under the product's look, no component passed a raw colour?
- No border, lip, gradient or tab bar drawn by a page to get nearer the reference? Each is a choice of the preset
  or not drawn at all.
- One solid commit a screen, drawn by `Button`'s `Primary` (or `Ink`), its colour, shape and lip the preset's doing?
- Words on every toned card read, and no accent control stands on the accent (in a vivid look, on the fill)?
- Layer A green in the look: both platforms, light and dark, three widths, Dynamic Type 1.3, idle quiet, switch
  `laid == 0`?
- Is the adaptation note there, with all thirteen choices, each thing held back and what was done instead?

## The two layers, whole

**Layer A: the native floor. Hard in every look; no style, brand or brief moves it.**

| Invariant | The number or the rule | Held by |
|---|---|---|
| 240 Hz | a frame of motion, a gesture or a look switched lays nothing out (`laid == 0`; a face changed sets words again once); at rest nothing is drawn (`idle == 0`); work never grows with the data held; budget 4.167 ms | `assert_motion_composited`, `assert_idle_quiet`, `assert_node_budget` |
| A finger's reach | every target at least 44pt on iOS, 48dp on Android; a smaller visual extends it (`pressable_extend`) | `assert_mobile_native` |
| 1:1 gestures | a drag follows the finger and keeps its grab point; a release hands its speed to a spring; every animation is interruptible from where it is drawn; feedback on the down | `GESTURES.md`, the motion tests |
| Four layers | tokens, atoms (the only code that paints), molecules, organisms; pages call components and style nothing; zero bare values | `check_layers.py`, `check_arch.py` |
| Mobile and desktop apart | `mobile_*` and `desktop_*` never in one subtree, never one's tokens with the other's components | imports |
| Words that read | measured by APCA (`apca`, its `Lc`): `ink` and `ink2` at least 60 on the canvas and a well; positive and warning words 60; an accent at least 55 on a light canvas, 45 on a dark one; words on a solid ground, worked out from that ground, at least `on_fill_least` 60 (white on the default blue reads 68; a commit that must meet WCAG 2's 4.5:1 is said `cta: Ink`; a middling brand colour kept as said may fall short, 54 at the least), what is no word `lc_mark` 30; `ink3` is a hint's grey (30) and never the only carrier of anything; state never colour alone; nothing under 12pt; Dynamic Type 1.3 | `theme_contrast_test` (every preset choice and 24 brand seeds), `assert_mobile_native` |
| Optical centring | a glyph in a disc, square or capsule is `Glyph(optical=true)`; never a literal `dx` / `dy`; glyph+label capsules balance optical center of gravity via `capsule_sides` (`capsule_glyph_ink(pad) = 0.75 * pad`, `pad / 3` floor) | `check_arch.py`, `mobile_audit` |
| Concentric corners | inner = outer - inset; capsules for what is pressed or chosen (a look's rounded keys are its buttons' own shape, `key_corner`, never a roundness squaring a capsule); a sheet concentric with the display (`r_sheet` 38, `r_sheet_foot` 47) | `check_arch.py`, `Theme::corner` |
| Reduce Motion | travel becomes arriving at once or a 120ms fade; every gesture still works | the motion tests |
| Native structure | one vertical scroll; push for hierarchy, sheet for a task, dialog to confirm, menu to choose; filled fields and no box in a box (a crisp look's one line goes round a card or a field on the page, never round one inside another); no free edge style, no density shift, no `Instant` motion; floating chrome over a soft edge (a docked look's system tab bar aside); no blur at rest; glass drawn by one atom | `assert_mobile_native`, `check_arch.py` |

**Layer B: the look. A default, then a product's.**

| The person | The look | How |
|---|---|---|
| said nothing about style | the library's own: `MobilePreset::default()` (white paper, the palette's blue `#0E87FF` / `#4EA1FF`, pure greys, soft solid shadows, Inter, the native springs, capsule buttons, borderless fields, the floating tab capsule) | nothing to do; do not invent a style nobody asked for |
| named a UI style, a brand or a kind of product | theirs. **The five-step protocol above is mandatory**: read the brief into the thirteen choices, say it once as a `MobilePreset`, say the rest by role, run Layer A again in the look, show pictures with the adaptation note | handing back the default grey and white is a failed task |
| gave a product to match (screenshots, an existing app, "1:1") | that product's. **"Matching a reference 1:1" above**: measure the reference into the thirteen choices (its own brand fill and the ink on it, its canvas tone, its tab bar, its button shape and lip, its edges, its display weight), write the literal, compare pictures side by side, say what stays the library's | the brand's colour dropped into the default look is a failed match |
