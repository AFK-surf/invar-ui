# Pictures: the app's own, from an address, the person's

A picture is shown by its **name**: an address, or `mem:…` for bytes the app itself holds. The library's components that show one take the same names
(`look --for picture`).

**The app's own.** The file goes into the program as it is built, so it is there at once, without a network, and in `see`:

```pion
import "ui"
import "view"

let harbour_jpg : ImmBytes = include_bytes("../assets/harbour.jpg") // (only here, outside a function)

///| First in `app_root`, before anything shows one.
pub fn load_pictures() -> Unit {
  ui::add_image("mem:harbour", harbour_jpg.to_bytes())
}

///| The picture named by `source` ("" while there is none), cut to a box that keeps its shape: nothing jumps when it comes.
pub fn picture(v : view::View, source : () -> String, says : () -> String, shape~ : Double = 1.5) -> Unit {
  v.box(fn(p) {
    p.aspect(shape).image_covers(true).says(fn() { Some(view::said(.Image, label=says())) })
    p.image(fn() {
      let name = source()
      if name == "" { None } else { Some((name, "", 0)) }
    })
    p.show(fn() { ui::image_state(source()) < 0 }, fn(v) { v.words("This picture cannot be shown") })
  })
}
```

**Words on it** stand on a shade that comes in from nothing, or a bright picture swallows them. `paint` stands in `pion.toml` beside `view`.

```pion
import "paint"
import "view"

///| In a box that holds a picture: its foot darkened, and on it the white words that `words` puts there.
pub fn on_picture(p : view::View, words : (view::View) -> Unit) -> Unit {
  p.box(fn(shade) {
    shade.over(true, edges=(Some(0.0), None, Some(0.0), Some(0.0))).height_share(0.6)
    shade.gradient(Some(paint::linear_gradient(from=0x00000000L, to=0x000000B3L))) // (red, green, blue, how much; from top to foot)
    shade.justify(.End).pad(20.0)
    words(shade)
  })
}
```

The library's words are white with `ink=.OnMedia`.

**The logo of a company** is an icon like any other in one colour (`invar_icons::google_logo()`), and in its owner's colours a picture. `invar_logos` stands in
`pion.toml` as `invar_icons` does, `ui_svg` as `view`:

```pion
import "invar_logos"
import "ui_svg"
import "view"

///| `dark`: whether the ground is. A logo that is black, as Apple's, is white there.
pub fn apple_mark(v : view::View, dark : () -> Bool) -> Unit {
  let _ = ui_svg::Svg(v, xml_by=fn() { invar_logos::apple_logo().svg(dark=dark()) }, size=20.0)
}
```

**No picture of a person?** `invar_avatars` (in `pion.toml` as `invar_icons`) gives `Avatar` `.Shaped(portrait_for(name).image())`, one a name, or
one of `person(n)`, `agent(n)`: keep its `code()`. Grouped: `.Image(….image(cut=.Full))`.

**From an address**: `picture(v, fn() { "https://example.com/harbour.jpg" }, …)`. `ui::image_state(name)` is 0 till it is there, then 1; -1 where none comes. In a
browser another server's picture comes only if that server lets your page read it (`Access-Control-Allow-Origin`).

**The person's.** `ui::pick` opens the device's own chooser, `ui::files_onto` takes what is let go on a box:

```pion
import "signals"
import "ui"
import "view"

///| Asks for a photo and hands it to `source` as `name`; the next one takes its place under the same name.
pub fn choose_photo(name : String, source : signals::Signal[String], sorry : signals::Signal[String]) -> Unit {
  sorry.set("")
  let asked = ui::pick(.Photos, on_got=fn(files) {
    guard !files.is_empty() else { return } // (called off: all stays as it was)
    ui::add_image(name, files[0].bytes)
    source.set(name) // (after its bytes: a picture that is on screen before them does not come)
  })
  if asked is None { sorry.set("Photos cannot be chosen on this device.") }
}

///| `take` is told each file let go on `v`; `over` is true while files are held over it: show that it takes them.
pub fn takes_files(v : view::View, over : signals::Signal[Bool], take : (String, Bytes) -> Unit) -> Unit {
  ui::files_onto(v, held=fn(at) { over.set(at is Some(_)) }, take=fn(_x, _y) {
    Some(fn(reading) {
      v.reacts(fn() { reading.files() }, fn(files) {
        if files is Some(all) {
          for file in all { take(file.name, file.bytes) }
        }
      })
    })
  })
}
```

`.Files` asks for any file. What is no picture has the state -1, and `picture` says so. What was chosen is gone when the program ends, unless you send it on or keep it
(`guide state`).

**How large, and what kind.** The app's own pictures are in the download, byte for byte: make the file twice as wide as it is shown, no more, a photo as a JPEG. Whatever
its size, a picture is decoded as large as it is drawn (the 0 above). JPEG, PNG, SVG and a GIF that moves are read everywhere we tried; WebP not on every Linux.

**A file for the person**: `ui::keep("halls.csv", "text/csv", text.to_bytes())` puts it with the downloads; `None` where a device keeps no files.

**In a test**: `t.picks([("dawn.jpg", bytes)])` is what the next chooser gives (as a step: `picks dawn.png:640x400`), `t.drop_files(x, y, [("dawn.jpg", bytes)])` lets files
go, `t.kept()` lists what was put with the downloads.
