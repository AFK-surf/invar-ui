# invar.style (`website/`)

[invar.style](https://invar.style) is itself an Invar app: pure Pion compiled to wasm32 and drawn with WebGPU (WebGL2
where there is none), the same retained GPU pipeline as the native hosts. No DOM widgets: the HTML shows the first
screen until the app has drawn it, and loads the app. It lives here, beside Invar UI, because every control on it is one
of `packages/desktop_ui`.

## Layout
- `website/app/`: the site (`invar_site_app`). One white page, two columns: the mark, the ways on and each section's
  name in the first, its matter in the next. White space alone sets the sections apart. No glass and no shader, so that
  a slow machine draws it as easily as a fast one. Nothing comes in as it opens. What moves: a look chosen opens over
  the wall in a circle from the row pressed, with nothing laid out again; not under reduced motion. Its `ui::Tester`
  suite audits the page from 320 to 1920 wide in both languages, presses everything there is to press, and checks that
  the page rests.
  - `main.pion`: the entry; `site.pion`: the page's state and its parts in order; `places.pion`: the nodes by name, the
    glide of a link and `?at=`; `look.pion`: the five looks, each one `SuitePreset`, and the turn between them;
    `wall.pion`: the first screen's cards; `sections.pion`: what follows it; `media.pion`: pictures asked for only as they
    near the screen.
- `website/src/main.pion`: the bundler (`invar_site`). It content-names every file the page loads into `assets/`
  (FNV-1a, `name.<8 hex>.ext`), writes `_headers` (`/assets/*` immutable for a year, the page `no-cache`), fills the
  loader in and copies the Studio and the licences beside it.
- `website/web/index.html`: the loader. The app's `.wasm` is fetched by the head's first script and compiled as it
  streams; the host script is deferred, the page's face and the runtime modules preloaded. It holds the first screen in
  HTML (below). It answers the app's `hostapi::env("asset:<name>")` with each picture's hashed name and `site:pion` /
  `site:studio` with the links (never from the address).
- `website/web/assets/`: fonts, the favicon, the shipped apps' pictures (`app-*`, below); `first/`: the wall's.
- `website/pack.mjs`, `website/worker.mjs`, `website/wrangler.jsonc`: the app's `.wasm` packed once as small as Brotli
  goes, and the Worker that sends it so; every other file goes out without it.

## The first screen
The page shows its first screen before the app is there: the words in HTML, where the app sets them, and the wall as a
picture, at the drawn width nearest the window's. The app's first frame takes its place. What changes in the app's first
screen changes there too (`web/index.html`, `#first`): `check_page.mjs` holds the words to the app's, `check_site.mjs`
their places, in both languages. A wall that changed is drawn again from the built site, which is then built once more:
```sh
node website/e2e/draw_first.mjs target/website
```
`?wall=` opens without it. Its language and its way in answer before the app is there: the app starts from the address they
leave.

## The apps
"Made with Invar" shows the apps pion.run shows, in its order and words (`shipped()`, `sections.pion`). Their pictures are
drawn from that page: a wide one, a tall one drawn closer for a phone, one in Chinese where that page has one. After it changes:
```sh
node website/e2e/draw_apps.mjs
```

## The pointer
A finger drags the page. A mouse does not: its wheel scrolls, and its drag picks words (`build_site`), copied by the keys
or the menu of a right click. Words are picked where they are set in pieces
(`words`, `claim`, the code), never in a control nor on the wall, whose cards are shown and not read.

## Build
```sh
INVAR_ROOT=<a checkout of the pinned Invar> bash website/build.sh target/website
```
It builds the app with that checkout's web build and runtime, bundles the site and runs `check_page.mjs` on it.
`STUDIO_DIR=<a built packages/lg_web>` puts the Studio in it. `PION_WASM_OPT` and `INVAR_ESBUILD` say which wasm-opt and
esbuild to use; keep them, the compiler and the dependencies fixed when comparing bytes.

The bundler alone: `pionc run website -- <out> --app-dir <dir> --invar-root <dir>`. `--wasm <app.wasm>` takes the app's
`.wasm` from elsewhere; `--shell-only` writes the page and its media without the app (layout and copy checks). Deep links
open a part: `?at=apps|start` (scrolled to; `?at=handoff`, the old page's name for the way in, goes to `start`),
`?lang=zh`.

`?wall=<look>` (`default`, `warm-paper`, `trading-desk`, `midnight`, `consumer`) is the wall of components by itself, filling
its window: another page shows it in an `<iframe>`, as [pion.run](https://pion.run) does. The wheel, a finger's way up and
down, Tab and the page keys stay that page's. It is told `{ invar: "drawn" }` once there is something to see, and may say `{ invarLang: "en" | "zh" }`.

## Verify
`scripts/gates.sh` checks and tests both packages. Before a deploy the built page is held in a real browser:
```sh
node website/e2e/check_site.mjs target/website
```
`wrangler deploy` in `website/` then sends `target/website`.

## Faces
The components are in Invar UI's own Inter, which the app carries. The page's own words have two faces of their own, 7 (text)
and 11 (the title), given by the loader.

## Fonts
The site is built from this repository in Inter. invar.style itself is set in Suisse Int'l, a licensed typeface whose
files are not in this repository: when it is deployed they take the place of `inter.woff2` and `inter-display.woff2`.

`website/web/assets/inter.woff2` is a site-only subset of Inter 4.1 (`InterVariable.ttf`, `4.001;git-9221beed3`): Latin plus the `→` `↗` arrows the copy uses, only the OpenType features the page uses, weight axis limited to 400–700 (41 KB). To regenerate it with [fontTools](https://github.com/fonttools/fonttools):
```sh
pyftsubset InterVariable.ttf --output-file=inter-site.ttf --notdef-outline --name-IDs='*' \
  --unicodes='U+0020-007E,U+00A0-00AC,U+00AE-00FF,U+2013-2014,U+2018-201D,U+2022,U+2026,U+2039-203A,U+2192,U+2197' \
  --layout-features='calt,ccmp,kern,locl,mark,mkmk,tnum,case,cv02,cv03,cv04,cv11,ss03'
fonttools varLib.instancer inter-site.ttf wght=400:700 -o inter-site-400-700.ttf
fonttools ttLib.woff2 compress -o website/web/assets/inter.woff2 inter-site-400-700.ttf
```

The title uses `website/web/assets/inter-display.woff2` (face 11): the same Inter at its display end
(`opsz` 32), printable ASCII, weight axis 400–500, 15 KB. To regenerate it:
```sh
pyftsubset InterVariable.ttf --output-file=inter-32.ttf --notdef-outline --name-IDs='*' \
  --unicodes='U+0020-007E' --layout-features='calt,kern,tnum'
fonttools varLib.instancer inter-32.ttf opsz=32 wght=400:500 -o inter-32-400-500.ttf
fonttools ttLib.woff2 compress -o website/web/assets/inter-display.woff2 inter-32-400-500.ttf
```
A character outside that list falls back to the system font (as Chinese does), so extend `--unicodes` when the copy
needs a new symbol.

JetBrains Mono 2.211 at weight 400 is face 3. If a new
monospaced string needs more than printable ASCII, extend the range below. Keep a one-unit variable
weight range (400–401) and the glyph names. In Chrome on macOS, a static instance changes measured
advances and dropping glyph names changes rasterization at 12 and 13 px. Keep the layout features
for contextual ligatures.

To regenerate from the original variable WOFF2 in the history of [Invar](https://github.com/AFK-surf/invar), run there with
fonttools 4.60.2 and Brotli 1.2.1 installed.

```sh
tmpdir=$(mktemp -d)
git show b46d2ee04e637f91997ec8a86ac9ebeaab694860:website/web/assets/jetbrains-mono.woff2 > "$tmpdir/source.woff2"
python3 -m fontTools.varLib.instancer "$tmpdir/source.woff2" wght=400:401 --no-recalc-timestamp -o "$tmpdir/regular.woff2"
python3 -m fontTools.subset "$tmpdir/regular.woff2" --unicodes=U+0020-007E --layout-features='*' --name-IDs='*' --glyph-names --flavor=woff2 --output-file=website/web/assets/jetbrains-mono.woff2
rm "$tmpdir/source.woff2" "$tmpdir/regular.woff2"
rmdir "$tmpdir"
```
