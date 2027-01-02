# Invar icons in colour

A style of its own beside the outline set: small real things, with volume, material and light. `packages/invar_icons_color` holds it, one function an icon,
so an app carries the icons it calls and no others. The outline set ([invar-icons-spec.md](invar-icons-spec.md)) stays what toolbars, menus and lists are drawn in.

```pion
import "invar_icons_color"
import "view"

fn mail_badge(parent : view::View, dark : Bool) -> Unit {
  let _ = parent.box(fn(v : view::View) -> Unit {
    let _ = v.fixed(32.0, 32.0)
    let _ = v.shapes(view::Live::Is(invar_icons_color::color_shapes(invar_icons_color::mail(), 32.0, dark~)))
  })
}
```

`color_shapes(icon, size, dark~)` gives the shapes from the back to the front. Under 24 points what is finer than a pixel is left out, and an icon that has
a simpler sign for small sizes takes it. `dark` turns paints alone, never a shape. `color_icons()` lists them all, for a page that shows them.
Where an icon is shown larger than it will stand, `color_shapes(icon, size, enlarged=4.0)` keeps the parts it has at `size`.

`color_svg(icon, size=32.0, dark~)` writes the same drawing as a file, for a web page, a mail or a document. The Playground's `#/icons` shows the set
under Style, Full color, and copies or downloads each one there. On npm they are `@invar-ui/icons/color` ([README](../npm/icons/README.md#icons-in-colour)).

### A device in another colour

`color_shapes(icon, size, tone=ColorTone::Tomato)` and `color_svg(icon, tone=...)` draw a computer or a phone in a colour: its metal and the picture on its
screen turn together, its shape, glass and light stay. Several of one kind in a list are told apart by it. The tones are `Graphite`, `Cobalt`, `Tomato`,
`Butter`, `Sage`, `Lilac` and `Rose`; `Own`, the default, is the icon as it is drawn, and `color_tone_all` lists them for a menu. `color_takes_tone(icon)` says
whether an icon has them: `mini-pc`, `mini-pc-studio`, `laptop-pro`, `monitor-windows`, `smartphone-island`, `smartphone-android` and the folding phones.
Any other icon is drawn as it is. The colours are `TONES` in `scripts/color_icons/paints.py`.

## Where it belongs

| Use it for | Not for |
|---|---|
| an empty page, a card, a list of apps or files, a setting's section, a first look | a toolbar, a menu, a row of actions: colour takes the eye from what is written |
| 20 points and more | a dense list at 16: take the outline |
| a thing with a body: an envelope, a lock, a camera | an arrow, a check, a plus, a way of aligning: they are lines and have no body |
| a few featured icons on a screen | a scrolling grid or picker mounting dozens at once: each icon draws dozens of live gradient shapes; pre-render to raster textures or window the grid |

## How one is drawn

The unit is a sixteenth of the square, as in the outline set, and the outline of the same name is where a drawing begins.

1. **Few parts, each large.** One to four, and each can be named in a word. Where it looks empty, work on the volume and the light, never add a part. No
   stitches, vents, small print or hair lines; what is printed on a thing is a unit thick.
2. **One colour, and one plain material beside it.** The large surface has the colour; metal, paper or graphite is what it is held by.
3. **Size by weight.** The longest side is usually 14. A full square stops at 13, a wide card is 14 by 10 or 11, a round thing is 14. It stands in the middle of its square.
   The two desktops keep their relative sizes even at 16 points. Including the top and foot, `mini-pc` is 12 by 5 and `mini-pc-studio` is 14 by 7.5.
4. **Light comes from above.** A fill is lighter at the top. Its shade is a deeper colour of its own, never black over it.

| Part of the light | Measure |
|---|---|
| Light and shade that bend round a body (`swell`) | from the edge inwards, as deep as 1.5 or 22% of the lesser side; paper and small parts have none |
| Edge (`Rim`) | six bands within .42; deeper on light ground, lighter on dark |
| Shadow of what lies on a thing (`cast`) | falls .22, spreads .27 at most, never leaves the thing it falls on; there is none on the ground |
| Light on an edge that looks up (`lit`, `crown`) | .13 |

One thing is drawn one way in all of them: a star, a screen, a knob, a cloud and a check are words of `scripts/color_icons/kit.py` or of its group's file.

## Adding one

1. Draw it in its group in `scripts/color_icons` (`talk`, `papers`, `hours`, `make`, `money`, `devices`, `foldable`, `tools`, `travel`, `nature`, `signs`, `logos`).
   Start with the name of the outline, as for `mini-pc` and `smartphone-island`. The drawings with names of their own are `music-album`, `mini-pc-studio`,
   `monitor-windows`, `smartphone-android` and `laptop-pro` (`OWN` in the script), the ways a folding phone is held and the marks of `logos`.
   A mark keeps its owner's outline (`icon_trace` reads the path) and takes the light of the set, nothing else.
2. `python3 scripts/gen_color_icons.py` writes the package's data; `--check` is what the gates ask.
3. `pionc test -p invar_icons_color` holds every icon to its square: its margin, its size, its middle. Its last test tells the digest of all the files;
   `npm test` in `npm/icons` tells the same one. Put it in both (`svg_test.pion`, `parity.mjs`).
4. Look at it: `DESKTOP_SHOTS_ONLY=icons-color INVAR_COLOR_ICONS=mail,lock` with `packages/desktop_shots` draws it large and at 32, 24, 20 and 16, on light and on dark.
   Lay it beside three neighbours: a square one, a round one and a wide one.
