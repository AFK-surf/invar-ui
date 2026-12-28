---
name: invar-ui
description: >-
  Build, change, look at or mend a user interface written in Pion with Invar and the invar-ui components (desktop_ui, mobile_ui):
  web apps, macOS, Windows and Linux apps, iPhone and Android apps. Use it for any screen, page, component, layout, form, list,
  chart, theme or picture in a project that has .pion files or a pion.toml and shows something on a screen, and for starting a new
  app in Pion or Invar. One command makes a small whole app that runs, one prints how each component is called, one compiles the
  app, checks it and draws its pictures. Not for Pion programs without an interface, and not for React, SwiftUI or Compose.
---

# Interfaces in Pion

Pion is a new language, Invar its interface framework, invar-ui the components: `desktop_ui` for windows and browsers, `mobile_ui`
for phones; an app uses one of them. It reads like React, SwiftUI or Compose, and what you know of those often compiles and does
something else. Do not guess a name or argument: `look` prints it.

## Five commands

```sh
python3 ui.py new my-app --desktop      # a small whole app that runs, and its pictures; or --phone
python3 ui.py look Button Dialog        # how each is called: types, defaults, what it is for and not for
python3 ui.py look --for "pick a date"  # which component does that;   look --icon save   an icon's call
python3 ui.py see                       # compiles, checks and draws the app: wide and narrow, light and dark
python3 ui.py see "tap New; type Ada; tap Add" "resize 700 700"   # and one picture more after each quoted run
python3 ui.py web                       # the browser's build, in dist/
python3 ui.py guide forms               # more on one subject: listed at the end here
```

`ui.py` lies beside this page; `new` puts a copy in the app. Run that one from then on, in the app's folder: it fits the version the
app is pinned to. An app without it: `new` there, no name. **The first run compiles everything**: allow it ten
minutes; cut off, `see` in the app's folder goes on. Later ones take ten seconds.

## The order of work

1. `new`. Open its pictures; read `src/app.pion`, the store, and the page nearest to yours. Pages are written like that here.
2. Write your pages down: the one main act of each, and what it shows in every state.
3. `guide components` says what each is for. Then `look` at those you will use, a dozen in a call.
4. The state first, with every act that changes it, made once in `app_root`. Then a file for each page. Delete what is left of the sample; with no
   server to ask, only `server` changes: it answers at once.
5. `see`, **open the pictures**, mend what it says and what you see. Then again with a person's steps, till it says `no faults` and you'd show it.

## How it runs

A component is a function that is given the box to draw in. It runs **once**. What follows the state is a closure, `fn() { … }`: called again
when a signal it read changes.

```pion
import "signals"
import "view"

#derive(Eq) // a signal compares what it holds
pub struct Seat {
  id : Int
  name : String
}

pub fn seat_page(page : view::View, seats : signals::Signal[Array[Seat]]) -> Unit {
  page.box(fn(head) { head.words(fn() { "\{seats.get().length()} taken" }) }) // words that follow the state
  page.show(fn() { seats.get().is_empty() }, fn(v) { v.words("Nobody yet") }) // there while it is so
  page.each(fn() { seats.get() }, fn(seat) { seat.id }, fn(row, seat) { // a row made once for each id …
    row.words(fn() { seat.get().name }) // … and `seat.get()`, that one as it is now
  })
  page.box(fn(b) {
    b.words("Take a seat").says(Some(view::said(.Button, label="Take a seat"))).on_press(fn() {
      let now = seats.get().copy() // in an act, read and write freely; a signal changes by a NEW value
      now.push(Seat::{ id: now.length() + 1, name: "Ada" })
      seats.set(now)
    })
  })
}
```

This is Invar alone; apps use the library's.

## What compiles and is wrong

The compiler is silent, `see` finds the first six.

| You write | What happens | Write |
|---|---|---|
| `let n = seats.get()` and `n` in a closure; `if open.get() { … }`, `for s in seats.get() { … }` round boxes | read once, never again | read in the closure; `v.show`, `v.each`, `v.switch_by`. Meant once: `.untracked()` |
| `let all = seats.get()`, `all.push(x)`, `set(all)`; `update(fn(was) { was.sort(); was })` | the same array: nothing is told | `copy()` first, then `set` |
| `on_press=fn() { save }` | nothing | `save`, or `fn() { save() }` |
| `if let x = found { … }`; `match day { today => … }` | always runs; matches every day | `if found is Some(x)`; `if day == today` |
| `"${n}"` | shown as it stands | `"\{n}"` |
| a line that begins with `- b` | a statement of its own | the `-` at the end of the line before |
| `let mut n = 0`, changed by a press | nothing on the page follows | a signal |
| two rows with one key | one is lost | the thing's own id |
| `v.switch_by(fn() { seats.get() }, …)` | all is made anew at each change: what was typed and scrolled is gone | switch on few values: `is_empty()`, a page's name |
| a signal made in a page | gone when the page is left | in the store |
| a press made in `while` or `for i = 0; …` | sees `i` as the loop left it | `for i in 0..<n`, `for x in xs` |
| `arr_sort_by` by the day alone | two of one day trade places at a later change | by day, then `id` |
| `30 * 24 * 60 * 60 * 1000`; `done / all * 100` | an `Int` runs over: -1702967296; whole division: 0 | `30.0 * 86400000.0`; `done * 100 / all` |

Write it so: `label=fn() { "Save" }` (words and states are closures; icons, ids, sizes are not),
`icon=invar_icons::save()` (`import "invar_icons"`; never a name in quotes), `gap(8.0)`,
`if a { b } else { c }`, `Seat::{ ..seat, name: "Bo" }`, `let f = fn(x : Int) { … }`, `let xs : Array[Seat] = []`,
an `Option` as `icon?=icon` (`look` marks it).
No name can be `move`, `val`, `type`, `scope`, `spawn`.
`look` knows others' words: `look filter take`, `look --for "money format"`.

## Layout

A box is a column. What it holds is as wide as the column and as tall as itself, and does not shrink; only a line of words does.

| You want | You write |
|---|---|
| things side by side | `v.box(fn(r) { r.row(true).gap(8.0); r.box(…); r.box(…) })`; `v.row(true).box(…)` turns `v` itself |
| one that takes the room left, and gives way | `it.fill()`: words beside a button always, or they push it out |
| words cut short with "…" | `it.fill().words(text, one_line=true)` |
| equal parts; the ends of a row | `fill()` on each; `r.justify(.Between).align_items(.Middle)` |
| a row that breaks | `r.wrap_on(line_gap=8.0)` |
| cards, as many as fit | `v.grid(fn() { count }, min_col_w=200.0, gap=12.0, fn(card, i) { … })` |
| room inside, a size | `pad(16.0)`, `pad_xy(24.0, 16.0)`; `w`, `h`, `max_w`, `aspect(1.5)` |
| a part that scrolls | `v.fill().scroll_y(fn(body) { … })`, and `fill()` on every box from the window down to it |
| a corner over the rest (left, top, right, bottom) | `it.over(true, edges=(None, None, Some(16.0), Some(16.0)))` |
| another layout when narrow | `v.row(fn() { v.window_w() >= 700.0 })`; more: `guide layout` |

## What makes it good

What you were asked for goes before all of this.

- **One main act** in a view, strong and named by what it does. The others are quiet.
- **The looks are the library's.** What holds rows gives them their room and lines: put them into its groups and lists, never pad or rule them.
  Colours, type and corners come from the theme.
- **A setting holds as it is changed**; there is no Save. What must be checked is a form: sent once, it stays open and keeps what was typed until it is right.
- **Press the thing itself**: the row, the picture, the name. No "Change" beside it.
- **What one came for is read whole, at once**: no name is cut while there is room, and a wide window shows together what belongs together. Make up
  data as uneven as life.
- **Every state**: nothing yet (and the act that begins it), nothing found, loading, failed (why, and Try again).
- **Say it once.** No heading that repeats the title, no line that explains what is plain. Words a person would use: "3 days late".
- **Nothing dead, nothing untrue.** "Saved" only where it is; what was typed is there on coming back.
- **What can be taken back is done at once and offers Undo; what cannot is asked first,** then done and not offered back.

## Before you call it finished

Each with `see "…"`: a quoted run opens the app anew, light and dark by turns; `resize 1024 1600` shows a long page whole.

- [ ] each page empty, loading, failed, full (begin: `appsaid my_app.server empty`, `never`, `fails`, `many`), a very long name
- [ ] the narrowest and the widest window (`resize 700 700`; a phone: `320 640`, `1024 768`), in light and in dark
- [ ] each form sent empty, sent wrong, sent right; each delete, and its undo
- [ ] by keyboard, in a window: `key tab` everywhere, `key enter`, `key esc`; on a phone: `back`
- [ ] leave a page half typed and come back; press every button, row and link once
- [ ] in a browser: a reload on each page, Back (what one sees changes), Forward

## More

`python3 ui.py guide SUBJECT`, or a part of it: `guide state time`. The same for both halves:

- `layout` boxes that share, scroll and turn; `state` the store, a server, what outlives it, time; `pictures` in the app, fetched, chosen, dropped
- `web` the address, Back, what is kept; `test` a test that walks the app, and every step; `native` macOS, Windows, Linux, iPhone, Android

Of the half your app uses (its code leaves out the imports):

- `components` which one is for what; `pages` whole pages; `forms` checks and errors; `lists` long, chosen in, searched
- `overlays` what opens over a page; `theme` brand, dark, density; `chat` a conversation with an agent
