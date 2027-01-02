# Working in invar-ui

Rules for anyone (person or agent) changing this repository. Keep them true in what you change. Writing an app with it? That
is [`skills/invar-ui`](skills/invar-ui/SKILL.md).

`invar-ui` is the unified component monorepo for [Invar](https://github.com/AFK-surf/invar), written in pure Pion.
It houses two strictly isolated UI paradigms and a shared interactive playground:

- **Desktop** (`packages/desktop_{tokens,icon_pack,ui,audit,shots,bench}`): detailed design, token, motion, optical
  alignment, and interaction rules live in [`packages/desktop_ui/AGENTS.md`](packages/desktop_ui/AGENTS.md); every measure,
  look and motion in [`docs/desktop/`](docs/desktop/TOKENS.md).
- **Mobile** (`packages/mobile_{tokens,icon_pack,ui,audit,pages,shots,films,bench}`): detailed iOS/Android HIG, gesture,
  motion, preset, and audit rules live in [`packages/mobile_ui/AGENTS.md`](packages/mobile_ui/AGENTS.md) and
  [`docs/mobile/`](docs/mobile/CATALOG.md).
- **Shared** (`packages/invar_{icons,logos,avatars,long,audit}`, `packages/invar_icons_color`). `packages/invar_icons`: Invar's own icons, drawn by the rules of
  [`docs/invar-icons-spec.md`](docs/invar-icons-spec.md). Both paradigms draw from it; it imports neither. How one is added,
  moved, styled and reviewed: [`skills/invar-icons`](skills/invar-icons/SKILL.md). `packages/invar_icons_color`: a style
  beside it, in colour, drawn by the rules of [`docs/invar-icons-color.md`](docs/invar-icons-color.md). `packages/invar_logos`: the
  marks of companies in their own colours, an SVG each, by the names they have there in one colour. `packages/invar_avatars`: portraits of people and agents, each a line of letters
  that says which parts it is made of. An app keeps that line, so a row of its tables is never moved nor taken out: new ones go at the end. `packages/invar_long`: how what is
  long costs what is seen of it (`rows_near`) and a text that grows what came (`LinesRead`, `markdown_reader`: one reading of
  Markdown for both), with no look of its own; neither paradigm writes one. `packages/invar_audit`: what a drawn
  page of either side is held to alike, and what of it is seen; it imports neither, and each side's own audit adds what is
  its own (its words, its rules). A rule of both sides goes there, never into the two audits one by one.
- **The guide** (`packages/invar_guide`, and `guide/` and `start/` in `packages/desktop_ui` and `packages/mobile_ui`): what those who write apps
  read, run and copy ([below](#the-guide-for-those-who-write-apps)).
- **Playground** (`packages/playground`): the sole package allowed to depend on both `desktop_*` and `mobile_*`.
  `packages/playground_window` is its native entry and nothing else: `main`, the system's window and the offscreen
  renderer. No component, page or other code of what is shown goes there, so the Playground's tests need not link them.
- **Website** (`website`): [invar.style](https://invar.style), an app of `packages/desktop_ui`. Every control on it is a
  component of the library, never one drawn there; how it is built and checked: [`website/README.md`](website/README.md).

Going on with how it looks and moves, from the first picture to the commit, with what is open and what stays as it is on
purpose: [`docs/polish.md`](docs/polish.md).

## Paradigm isolation (zero waivers)

- Desktop and Mobile never import or depend on each other (`scripts/check_cross_paradigm.py`, `[DEP_CROSS_PARADIGM]`).
- No `packages/desktop_*` manifest or `.pion` file (production or `*_test.pion`) may reference any `mobile_*` package.
- No `packages/mobile_*` manifest or `.pion` file (production or `*_test.pion`) may reference any `desktop_*` package.
- Only `packages/playground` may depend on both paradigms. `packages/playground_window` reaches them through it alone, and
  the gate lets that one package through by its name.

## Single Invar pin

- Every `pion.toml` and `pion.lock` in this repository (root workspace + tool packages + playground) pins the exact same
  40-hex `AFK-surf/invar` commit (`scripts/check_invar_rev.py`), with zero external `AFK-surf/invar-mobile.git` entries.

## Before a commit

- `bash scripts/gates.sh` passes: format, native and `wasm32` checks, single Invar rev, cross-paradigm isolation,
  four-layer direction and atom-only painting (`scripts/check_layers.py`), architecture and design-language gates
  (`scripts/check_arch.py`), one OKLCH palette (`scripts/check_color.py`), every colour and `Lc` the docs quote worked out from
  the code (`scripts/check_doc_colors.py`; after a colour changes, `--write` puts the new figures in), every
  public name and argument the docs say, or a library or an audit tells whoever uses it, held to the declarations
  (`scripts/check_doc_names.py`; after a signature or an enum changes, `--write` puts it right in the catalogs, and a new
  component takes its row there; a public name gone or turned takes its row at the end of
  [`docs/upgrade.md`](docs/upgrade.md)), the code beside every demo of the Playground and every `pion` block of the docs
  compiled as it stands, with the imports it says (`scripts/check_snippets.py`; what is no code by itself is fenced
  `pion frag`), the guide for those who write apps (`scripts/check_guide.py`), an app
  that holds the icons it calls and no others (`scripts/check_icon_treeshake.py`), no control drawn by hand in the playground (`scripts/check_real_components.py`, whose list `scripts/playground_hand_drawn.txt` only shrinks),
  no playground test that waits by drawing every frame (`scripts/check_playground_waits.py`),
  showcase reach (`scripts/check_showcase.py`), hygiene (`scripts/check_hygiene.py`),
  red/green gate selftests (`scripts/selftest_gates.py`), every workspace test, Playground checks and,
  on macOS, whatever the scope, the Playground's own tests.
- During iteration you may scope gates with `--scope desktop|mobile|playground` (or `--changed-from origin/main`);
  run full `bash scripts/gates.sh --commits origin/main` before pushing, on macOS where a component changed: a pull
  request that leaves the Playground alone does not run its tests (see CI).
- The tests' Tester builds each frame a motion paints alone again whole, to hold the two alike; the gates have it do so on
  the first, every fourth and the last of a motion (`INVAR_LOOKS_EVERY`, said in `scripts/gates.sh` alone). For every
  frame: `INVAR_LOOKS_EVERY=1 bash scripts/gates.sh`, or a plain `pionc test`; do so where a kept drawing is in doubt,
  and always before a pull request that raises the Invar pin is pushed: the kept drawings are Invar's, so a fault in
  them comes in with a pin alone.
- One component per file, its tests beside it in `<file>_test.pion`, in the same commit as the component.
- A visible change comes with same-size, same-data before and after pictures from Invar's offscreen renderer (a page of the
  site by `packages/playground_window`, a scene by `packages/desktop_shots` or `packages/mobile_shots`), never a browser or
  simulator screenshot.

## The guide for those who write apps

It comes with either half as a dependency, so an app reads the guide of the commit it is pinned to. Agents write whole apps from it and from
nothing else: what is wrong there is wrong in all of them.

| What | Where |
|---|---|
| The one page, and the topics of the language and of Invar. They serve both halves, so no component of either is named in them | `packages/invar_guide/SKILL.md`, `packages/invar_guide/guide/` |
| The commands `new`, `look`, `see`, `web`, `guide` | `packages/invar_guide/ui.py`, `packages/invar_guide/tool/` |
| A half's topics, and its components by need | `packages/desktop_ui/guide/`, `packages/mobile_ui/guide/` |
| A half's starter: a small whole app, which `new` copies | `packages/desktop_ui/start/`, `packages/mobile_ui/start/` |
| The page and `ui.py` once more, for those who install a skill. The gate holds them alike: change `packages/invar_guide`, and copy | `skills/invar-ui/` |

- **A new component takes its row in its half's `guide/components.md`**: its name, what it is for, what it is not for. Not how it is called:
  `ui.py look` prints that, and its doc comment, from the source. (A mobile one has a row in [`docs/mobile/CATALOG.md`](docs/mobile/CATALOG.md) too: its sizes and states, for who changes the library.)
- **A component and its guide change in one commit**: its row, every topic that speaks of it, and the starter where it is used. The starters have no
  keeper of their own; who changes what one uses keeps it. Look at its pictures again, in light and dark, wide and narrow: from the starter's folder
  `python3 ../../invar_guide/ui.py see`.
- **Mend the library first.** The guide says only what the library cannot do by itself; a sentence that warns of a component is a fault of that component.
- A topic holds 5 KB at most and the page 9 KB, every sentence of them run before it was written, every block whole: it compiles as it stands in the gate and in an app.

## Before a pin change or release

Run `bash scripts/release_tests.sh` on macOS with the proposed Invar and Pion pins before merging either change
and before publishing a release. It runs the workspace and Playground in release mode. A temporary copy keeps
`debug_assert` checks and their arguments in test files, which a plain `pionc test --release` would erase.
This extra run stays out of routine PR checks and CI.

## Code

- Pion-JSX components: first parameter `parent : view::View`, return `view::View`, `#render_thread`, `///|` doc comments.
- Read signals while building only through `untracked`; reactive reads live in `view::Live::By(...)` or `v.reacts(...)`.
- In those, never `laid_size()`, `rect()` or another reading of how a thing is laid out now: nobody is told as it changes
  (`scripts/check_followed_size.py`: `SIZE_NOT_FOLLOWED`). What the layout can work out is said to it (`grow`,
  `min_height_share`), what is made by its room is made in it (`by_room`), what is left reads `laid_size_told()`. The gate
  sees what is written straight in the followed function, not in a closure it calls: that one is yours to mind.
- In `on_layout`, never `laid_window_now()` or `laid_place_now()` (`SIZE_LAID_AGAIN`): each lays the tree out again to
  answer, so a page of a hundred that ask is laid out a hundred times. Nor any of the four numbers it tells
  (`SIZE_AS_DRAWN`): those are as drawn, smaller in what is drawn smaller (a card on a wall). How big a thing was just
  placed is `laid_size()` there (in a library `base_sized(v, fn(w, h) { ... })` tells each new one), where it stands
  `placed_window_now()`, where a finger meets it `rect()`.
- In what `reacts` does, never `laid_window_now()` or `laid_place_now()` (`SIZE_LAID_LATE`), nor `laid_size()`: it lays the window
  out in the middle of the change, and a row the same change takes away is asked for once more. Take `cause_at()` and where
  things stood there, and measure in `base_after_change(v, fn() { ... })`; how long a way is, `base_placed_size(v)` says.
- A node takes one `drawn_off` and one `ground_drawn`, the last bound: one a component binds itself says so with
  `motion_owns(v)` (its ground alone: `placed=false`), or what moves round a card takes its place
  (`scripts/check_motion_owned.py`: `MOTION_NOT_OWNED`). A shift that only adds to where a node is drawn is `moved_by`.
- What makes things in a loop writes `for i in 0..<n`: in `for i = 0; …; …` every function made reads the last `i`
  (`LOOP_COUNTER`).
- What stands in a page as tall as its data makes it (lines, rows) is laid by `invar_long::rows_near`, which makes the
  rows near what shows alone; what is itself the scroller is a windowed list of Invar's (`scrolls_window`). Never an
  `each` of rows that nobody counted.
- Markdown and code that may still be written are read by their lines through one `invar_long::LinesRead` kept beside what is made of them:
  lines that stand stay the very ones they were, and so does what was made of each. Never all of it again at every letter.
- Anything pressable has a name (`headless::button`, or `.says(...)`).
- Non-public top-level names carry their file's prefix, so files in one package never clash.

## Publishing hygiene

Public repository: no private paths, machine names, personal e-mail addresses, internal product names or tokens in
files or commit messages (`scripts/check_hygiene.py`). Example data uses invented names and `example.com`. Commits carry
no generated-by or co-author trailers, and a person as their author: a squash names every other author in a trailer. Only open-source icon sets are committed (never commit licensed Central Icons
path data; they reach local builds only via `INVAR_DESKTOP_ICONS=central bash scripts/deps_desktop_icons.sh` or
`INVAR_MOBILE_ICONS=central bash scripts/deps_mobile_icons.sh`).

## CI

One Linux job (`Linux arm64`, `ci.yml`) runs every static gate and the affected workspace tests. Pull requests
first narrow the scope by changed paths. Pion compares the tests in scope with a verified snapshot saved only on
`main`. A missing or invalid snapshot, a new pin or a new toolchain runs every test in scope. The log reports
selected and skipped counts separately. `main` runs every static gate and saves compiled objects before the tests,
beside which it runs the guide where a commit changed it (`task_guide`). A clean pull
request run of this repository keeps its snapshot, for two weeks, under its commit and Pion. `main` looks at
those of the pull requests merged since its own snapshot, the last ten commits at most (`scripts/ci_reach.py --tested`),
and runs the tests that passed in none of them by the fingerprint they have now: what two changes reach together, and not
what a pull request already ran on the same code, though `main` moved on in between. A run keeps a
snapshot only once every test in it has passed, so one that was cut off after its tests and is green when run again
still counts. A fork, a run with any attempt that kept none (a test may have failed in it) or
an error there adds nothing, which leaves `main` more to run and never less. It publishes a new snapshot only after a
clean run. Local gates still run every test in scope.
One macOS job (`macOS arm64`, `macos.yml`)
runs full `--native-only`: the native checks and the Playground's own tests side by side (Linux skips those tests and
says so). It compares the Playground tests against a verified `reach-snap-v2` snapshot saved on `main`
only (missing or invalid snapshot, a new pin or toolchain runs all tests in a pull request; unchanged runs such as `scripts/`, `.github/`
or `docs/` skip them all). On `main` it goes the Linux job's way: it builds the tests, links the Playground's app
(`packages/playground_window`, which a pull request only checks) and has it draw one picture, saves the
compiled objects, looks at what passed in this job of the pull requests merged since, and runs the rest, so a pin a pull request brought in is
tested once. On pull requests, it runs where changes touch `packages/playground/`, `packages/playground_window/`, `scripts/`, `.github/`, or
a `pion.toml` or `pion.lock`, and skips the planner (`macos-gate`). On pushes to `main`,
`macos-gate` (`Plan macOS run`, Ubuntu, `timeout-minutes: 2`, fail-closed via
`scripts/ci_macos_reuse.py`) skips `macOS arm64` only when a real green `main` run finished within 4 hours, no cache or
workflow input changed (`pion.toml`/`pion.lock`, `.github/workflows/macos.yml`, `scripts/ci_macos_reuse.py`,
`scripts/gates.sh`, `scripts/ci_reach.py`, `scripts/ci-fetch-pion-prebuilt.sh`), and every changed file is
strictly non-native (`*.md`, `docs/**`, `skills/**`, `packages/npm-icons/**`, `THIRD_PARTY_NOTICES.md`, `LICENSE`,
`LICENSE-*`, `.gitignore`, `.github/workflows/npm-icons-ci.yml`). A pull request green on the same tree is no reason to
skip: only `main` links the app and draws with it. A pull request that changes
components and not the Playground gets no macOS run: run `scripts/gates.sh` on macOS before you push it, or its fault
in the Playground is first seen on `main`. A component's test goes beside it in its package, never in the Playground;
a test of what the Playground itself shows, or of components of both paradigms side by side, goes in
`packages/playground`; a package's test asks the system for nothing (a Tester plays its host), so it is the same on
both. All jobs have `timeout-minutes <= 3` (`macos-gate`: 2; `linux` and `macos`: 3), a warning past 60 seconds, caches
saved on `main` only, enforced by the org CI policy gate. Never raise the timeout and never split the job: keep the
whole run fast. `scripts/gates.sh` prints
where the tests' time goes (each package's, and the twenty slowest tests). A test waits for something to be over with
`walk_on(t, n)` (`desktop_audit` / `mobile_audit`), which draws only the frames a host would, not `Tester::frames`,
which draws every one; many cases of one component share one scene.
