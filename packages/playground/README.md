# Invar UI playground

The web and desktop playground of Invar's component libraries: every Desktop and Mobile component (from this
repository's `packages/desktop_*` and `packages/mobile_*`) on a card and a fully interactive detail, the
sidebar's sections with the continuous hover preview, six languages, light,
dark and liquid glass.

Live: <https://afk-surf.github.io/invar-ui/>

## Pins

- `AFK-surf/invar` `18083c1db2a2d6ad23ef9b3d48afce80cef3ad32`, in every `invar.git` line of `pion.toml`.
- `invar_icons`, `mobile_tokens`, `mobile_icon_pack`, `mobile_ui`, `mobile_audit` and `desktop_*` are local path
  dependencies within this repository.
- Pion `PION_SHA` in `pion-env.sh`: the compiler the pinned Invar revision's CI builds with.

## Home

- `src/home_page.pion`: `#/`, over the whole window: what the library is, its index by section, a few of the phone's
  components, how to add it, questions. Its words stand on one type scale (`HomeType`), its title in Inter Variable's
  display end (`fonts/InterVariableDisplay.ttf`, `scripts/subset_inter_variable.py --display`).
- The site is set in Inter, as its components are. The published site sets its own words in Suisse Int'l, a licensed
  typeface whose files are in no branch of this repository: `PG_SITE_FACE=<address> bash packages/playground/web.sh` has
  the page ask for them where they are served (`site_face_from` in `src/kit.pion`), Inter standing in until they come.
  The components it shows stay in the faces their looks say, Inter by default (`shown_words`).
- `src/home_wall.pion`: the live cards beside the title, turned by the look chosen (`home_looks`).
- `#/components` is the Mobile library, `#/desktop` the Desktop one.

## Colors

- `src/colors_page.pion`: `#/colors`, the palette whole: seventeen hues of twelve steps, opaque or translucent, the
  chosen colour's values to copy, and a few components drawn in its hue. Five panels, one a job, their cells edge to edge
  on whole device pixels (`ColorsGrid`), as tall as the window; the chosen colour beside them, or at a phone's foot.
- `src/colors_words.pion`: what is said of a colour, drawn from strips of glyphs laid out once, so another colour lays
  nothing out.

## Commands (from the repository root)

```sh
bash packages/playground/tool.sh check | checkw | test [filter] | fmt | fmtcheck
bash packages/playground/verify.sh [out_dir]   # macOS arm64: every gate below, the site left in <out_dir>/site
```

The native window, its pictures and its measurements are `packages/playground_window`, an entry with nothing of its own to show:

```sh
pionc run packages/playground_window                                        # the window
PG_SHOTS=<dir> PG_ONLY=icons_light pionc run packages/playground_window      # its pictures (src/shots.pion), or those so named
PG_SHOTS=<dir> PG_AT="#/desktop/card?pg=dark,de" pionc run packages/playground_window   # any address of the site
PG_BENCH=1 pionc run packages/playground_window                             # what it costs (src/bench.pion)
```

`PG_AT` takes several addresses, parted by spaces, each with the `?pg=` flags of a link (`dark`, `code`, a language, `1.3`
for the size of letters, …);
`#/desktop/*` and `#/components/*` are every page of a library (under a minute). A picture is taken of each once it is at rest,
after the steps of `PG_DO`, parted by `;` (`"tap =Manage;wait 300"`), in a window of `PG_SIZE` (`1280x900`; a phone's:
`390x844`), at two pixels a point. With `PG_FILM=1` it is every frame of those steps, as an `.mp4`. A step that finds nothing
to press says what is on the screen. It draws on Linux too.

`verify.sh` runs the format check, native and `wasm32` checks, every test of the playground's own (CI's macOS job runs
these too, on `main` and on a pull request that changes the playground), `storage_test.cjs`, `test_deploy.cjs`,
`test_deploy_webgpu.py`, the WebGPU build (`web.sh`), a release by `deploy.py`, then real Chrome on WebGPU against it:
`webgpu_smoke.mjs` (WebGPU backend, no console error, a picture that is not blank) and `r17_verify.mjs` (a reload's
first paint against the GPU's first frame, at most 1 of 255 apart). Node and Chrome for Testing are fetched into
`~/.cache/invar-ui-tools` when the machine has none.

## Publishing

`<out_dir>/site` is the whole of the `gh-pages` branch (`.nojekyll` included): content-hashed assets with their
`.gz` / `.gzb` / `.br` twins and the boot `index.html`, with the page of the icons (`npm run site` in `npm/icons`) in
`icons/`, served at <https://afk-surf.github.io/invar-ui/icons/>. The hashed assets of the two sites published last are in it
too (`deploy.py --keep-published`): a page that stands open while the next is published goes on with its own. Older than that,
it finds none of them and says to reload, so publish `site` as it is, and nothing of the branch besides. Its storage keys (`invar-ui-playground-*`,
`invar-ui-pg-*`) are this site's own, apart from other playgrounds served from the same origin.
If neither settings key exists, the playground copies settings from the previous site once, leaving its keys untouched.

## Desktop

- `src/desktop_registry.pion`: `desktop_catalog()` lists the Desktop components (`DesktopEntry`: id, names, section,
  how its stage is built), filed by `desktop_sections`.
- `src/desktop_route.pion`: `#/desktop` is the Desktop library, `#/desktop/<id>` one component's stage
  (`St::desktop_detail`); an unknown id opens the library.
- `src/affect_desktop.pion` shows Coming soon while the registry is empty and the registered components once it is
  not; the sidebar's Desktop row (`affect_sidebar.pion`, `side_desktop`) trades its Coming soon for their count.
