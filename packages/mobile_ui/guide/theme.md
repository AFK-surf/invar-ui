# The look: a brand, the dark, larger words, a part of your own

The look is one value, given once in `app_root`, and every component follows it: colours, corners, type, motion. So a page writes no colour, no size of type and no corner of its own.
Nothing was said about style? Keep `default()`: it is meant to be shown as it is. A brand or a style was named? Turn it here, and nowhere else:

```pion
///| The app's look, for `mobile_tokens::provide_preset` in `app_root`. What that reads is followed: a dark evening, a setting of yours.
pub fn app_look(dark : Bool) -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::default().with_brand(0x0F766EFFL).with_neutral(.Paper).with_dark(dark)
}
```

| They say | You turn |
|---|---|
| "our colour is …" | `with_brand(0xRRGGBBFFL)`, the one colour an app writes: its dark and its washes are worked out of it |
| warm; a breath of our colour | `with_neutral(.Paper)`; `.BrandTint` |
| plain, black and white | `with_cta(.Ink)` for the main button, `with_accent(.Graphite)` for the rest |
| square; rounder | `with_roundness(.Crisp)`; `.Soft`. Buttons that are no capsules: `with_button_shape(.Rounded)` |
| flat; playful | `with_finish(.Flat)`; `.Tactile3D`, and `with_feel(.Lively)` |
| black as the screen at night | `with_canvas(.OledBlack)` |
| our own typeface | `with_faces(heading=.Brand, body=.Inter)`, its file given once: `mobile_tokens::provide_brand_face(bytes, weight=600)` |
| like a magazine, a bank, a game | begin with a ready one: `warm_editorial()`, `fintech_crisp()`, `playful_tactile(0x…L)` |

`look MobilePreset` lists the rest. Then `see` every page again, light and dark.

- **Light and dark** are the person's to choose, with "System" first, as on the starter's Settings page.
- **One part in another look**, a dark card on a light page: `mobile_tokens::provide_look(v, fn(look) { look.inverted() })`, before `v` holds anything.
- **Another language**: `mobile_ui::provide_words(root, fn() { mobile_ui::Words::zh() })` for what the library says by itself; it starts with English. It is laid out from left to right only.
- **Larger words.** Three tiers: `Content` (uncapped to AX5 `3.12×`), `Overlay` (popovers, menus, alerts, inputs: `1.6×`), and `Chrome` (bars, buttons, chips, badges, tags, steppers, sheet heads: `1.25×`). At `1.6×+` on touch, holding `Button`, `IconButton`, or `TabBar` opens the Large Content Viewer HUD (`mobile_ui::attach_large_content_viewer` for custom controls). Preview with `ui::set_font_scale(Some(3.12))`.
- **On its side.** A phone's app stays upright; `hostapi::set_turnable(true)` lets it turn as it is held, for a film or a plan. A tablet turns by itself.
- **iPhone and Android** have one look and one code. What has to differ does so by itself: Back, the bars, the keyboard, the least a finger needs. Neither is named in the app's words, and what
  only one of them has is asked for: `mobile_tokens::platform(v) == .Android`.

## A part of your own

First ask `look --for "what it does"`; then see whether a `Row`, a `WellGroup` or a `Sheet` holds what you need. What is left is made of boxes, words by their role and the theme's colours:

```pion
///| The times of a day: the chosen one filled, those taken faint. As many in a row as leave each the room of two fingers.
pub fn TimeSlots(parent : view::View, times~ : Array[String], taken~ : (String) -> Bool, chosen~ : signals::Signal[String]) -> Unit {
  mobile_ui::PageInset(parent, side=.WellInset, children=fn(v) {
    v.grid(fn() { times.length() }, min_col_w=2.0 * mobile_ui::hit_of(v), gap=mobile_tokens::sp_8, fn(cell, i) {
      let is_chosen = fn() { chosen.get() == times[i] }
      let is_taken = fn() { taken(times[i]) }
      // (`Pressable` brings what a button has: room for a finger, the press seen and felt, a name read out)
      mobile_ui::Pressable(cell, label=fn() { if is_taken() { "\{times[i]}, taken" } else { times[i] } }, selected=is_chosen, disabled=is_taken, haptic=.Select, on_press=fn() { chosen.set(times[i]) }, children=fn(face) {
        face.min_h(mobile_ui::hit_of(face)).justify(.Middle).align_items(.Middle).radius(mobile_tokens::r_s)
        // (a colour is asked for inside a function: so it turns with the dark, and with the brand)
        face.ground(fn() {
          let look = mobile_tokens::theme(face)
          if is_chosen() { look.chosen } else if is_taken() { 0L } else { look.well } // (`0L`: none)
        })
        mobile_ui::Label(face, text=fn() { times[i] }, tabular=true, ink_by=fn() {
          let look = mobile_tokens::theme(face)
          if is_chosen() { look.on_chosen } else if is_taken() { look.ink3 } else { look.ink }
        })
      })
    })
  })
}
```

- Colours go by what they mean: `ink`, `ink2`, `ink3` for words; `well` a grey ground; `rule` a line; `chosen` and `on_chosen`; `danger`, `positive`, `warning` for marks (words: `ink=.PositiveText`). Never by colour alone:
  what is late says "3 days late".
- Room comes from the ladder, `mobile_tokens::sp_8`, and corners too, `mobile_tokens::r_s`; words are `Label`, `Body`, `Footnote`.
