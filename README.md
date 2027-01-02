# invar-ui

Desktop and mobile components for [Invar](https://github.com/AFK-surf/invar), written in pure Pion.

## Start an app

With [Pion](https://github.com/AFK-surf/pion) (`pionc` on the `PATH`) and Python 3 on the machine, give your coding agent the skill, then ask it for an app:

```sh
npx skills add AFK-surf/invar-ui --skill invar-ui             # any agent that reads skills
claude plugin marketplace add AFK-surf/invar-ui && claude plugin install invar-ui@invar-ui      # or Claude Code's own way
```

Or begin by hand:

```sh
git clone --depth 1 https://github.com/AFK-surf/invar-ui
python3 invar-ui/skills/invar-ui/ui.py new my-app --desktop      # or --phone
```

That makes an app that runs, checks it, and draws its first pictures. It is pinned to the newest commit; from then on `python3 ui.py guide` in the app is the
guide that fits the commit it is pinned to, `ui.py look Button` says how a component is called, and `ui.py see` checks and draws the app.

## What is in it

- **Desktop**: a calm, neutral desktop language (solid surfaces with hairline edges, or liquid glass where a subtree
  asks for it), Inter at a dense desktop type ladder, crisp springs within a 240 Hz frame budget, and one
  `SuitePreset` that turns the whole library to another style, base colour, accent, font, icon set or material without
  laying anything out again.
- **Mobile**: one native-feeling visual language across iOS and Android (solid floating surfaces, or liquid/frosted
  glass where opted in), Inter at HIG text styles, critically damped springs, 1:1 gestures, and `MobilePreset` for
  product looks. Platform only changes hit size (44pt / 48dp), back behaviour and haptics.

Desktop and Mobile live in the same workspace pinned to a single Invar revision, while remaining strictly isolated from
each other (`scripts/check_cross_paradigm.py`, zero waivers). Only `packages/playground` depends on both,
and `packages/playground_window`, its native entry, through it.

## Packages

### Shared (7 packages)

| Package | What it holds |
|---|---|
| `packages/invar_guide` | [What those who write apps read](packages/invar_guide/SKILL.md), and the commands they run (`ui.py`). It comes with either half as a dependency; what is a half's own lies in that half: `guide/` and `start/`, the app that `new` copies |
| `packages/invar_icons` | [Invar's own icons](docs/invar-icons-spec.md), the default of Desktop and of Mobile: the drawings and what draws them at any size and in any style, from a work tool's to a game's ([styles](skills/invar-icons/STYLES.md)). It imports neither paradigm |
| `packages/invar_icons_color` | [The same things in colour](docs/invar-icons-color.md), a style of its own for an empty page, a card or a list of apps: small real things with volume, material and light. It imports neither paradigm |
| `packages/invar_avatars` | Drawn portraits for whoever has no picture: 48 people and 48 agents to choose from, and as many more as there are names (`portrait_for`), each one a picture either half's `Avatar` shows. It imports neither paradigm |
| `packages/invar_logos` | The marks of companies and products in their own colours ([where each is from](packages/invar_logos/SOURCES.md)), one SVG each, for `ui_svg` of Invar; in one colour they are among `packages/invar_icons`. It imports nothing |
| `packages/invar_long` | What is long at the cost of what is seen of it: `rows_near`, a column as tall as all its rows that makes those in sight alone, in a page or in what scrolls it. No look of its own; it imports neither paradigm |
| `packages/invar_audit` | What a drawn page of either side is held to alike (`page_faults`), and how what is seen of it is told; `desktop_audit` and `mobile_audit` each add their own. It imports neither paradigm |

### Desktop (6 packages)

| Package | What it holds |
|---|---|
| `packages/desktop_tokens` | Every desktop value: theme, `SuitePreset`, type, spacing, corner, glyph and control ladders, shadows, four motion tempos, liquid glass, optical shifts |
| `packages/desktop_icon_pack` | The semantic names of `packages/invar_icons`, alongside Lucide (`lucide-static@1.94.0`, ISC), Tabler (`@tabler/icons@3.60.0`, MIT), Phosphor (`@phosphor-icons/core@2.1.1`, MIT), and Remix Icon (`remixicon@4.8.0`, Apache-2.0) across 241 semantic glyphs (964 total) with precomputed mathematical optical offsets |
| `packages/desktop_ui` | Desktop components in layers: atoms (`a_*.pion`, `text.pion`, `base.pion`) are the only files that paint; molecules (`m_*.pion`) and organisms lay them out |
| `packages/desktop_audit` | Desktop test assertions and visual/motion/optical/contrast audits |
| `packages/desktop_shots` | Off-screen pictures of desktop components (native renderer; tool package outside workspace members) |
| `packages/desktop_bench` | Desktop motion and frame-budget benchmarks (tool package outside workspace members) |

### Mobile (8 packages)

| Package | What it holds |
|---|---|
| `packages/mobile_tokens` | Mobile theme (light / dark), `MobilePreset`, HIG text styles, radii, shadows, spacing, hit sizes, safe area, springs, haptics, `moved_by_way` / `go_way` |
| `packages/mobile_icon_pack` | The imported icons a look may take in place of Invar's (`MobileIcons`): open-source Lucide (`lucide-static@1.94.0`, ISC) as committed; optional local Central Icons build hook (`INVAR_MOBILE_ICONS=central bash scripts/deps_mobile_icons.sh`) |
| `packages/mobile_ui` | Mobile components in layers (atoms, molecules, screen layout, organisms). See [docs/mobile/CATALOG.md](docs/mobile/CATALOG.md), [docs/mobile/GESTURES.md](docs/mobile/GESTURES.md), [docs/mobile/RECIPES.md](docs/mobile/RECIPES.md), [docs/mobile/MIGRATION.md](docs/mobile/MIGRATION.md) |
| `packages/mobile_audit` | Mobile test assertions: `assert_mobile_native`, `assert_idle_quiet`, `assert_host_driven_motion`, optical alignment and frame budgets |
| `packages/mobile_pages` | Complete example mobile screens built only from public components (`ShowcaseApp` reaching every component, enforced by `scripts/check_showcase.py`) |
| `packages/mobile_shots` | Off-screen 3x pictures of mobile components and pages (native renderer; tool package) |
| `packages/mobile_films` | Mobile motion films: gesture scripts played at 120 Hz and recorded to MP4 (tool package) |
| `packages/mobile_bench` | Mobile frame-budget and end-to-end consumer benchmarks (tool package) |

### Playground (1 package)

| Package | What it holds |
|---|---|
| `packages/playground` | Interactive web and desktop showcase of both Desktop and Mobile components, Product Styles, and Preset Builder ([packages/playground/README.md](packages/playground/README.md)) |
| `packages/playground_window` | The Playground's native entry: its window on macOS and its pictures drawn offscreen |
| `website` | [invar.style](https://invar.style), itself an Invar app built from the desktop components |

Every component follows the Pion-JSX protocol: first argument `parent : view::View`, returns `view::View`. Rules for
changing the library: [AGENTS.md](AGENTS.md) ([Desktop rules](packages/desktop_ui/AGENTS.md),
[Mobile rules](packages/mobile_ui/AGENTS.md)).

Writing apps with them (for people and agents): [skills/invar-ui](skills/invar-ui/SKILL.md). Every measure, look and motion:
[docs/desktop](docs/desktop) and [docs/mobile](docs/mobile). Drawing, moving and styling icons:
[skills/invar-icons](skills/invar-icons/SKILL.md).

## Use

An app made by `new` has what follows already. Raising a pin: [docs/upgrade.md](docs/upgrade.md) says what to change, the old way
beside the new.

### Desktop

```toml
[dependencies]
desktop_tokens = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/desktop_tokens" }
desktop_ui = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/desktop_ui" }

[native]
allow_deps = ["halt", "host", "hostapi"]
```

```pion
let preset = signals::signal(desktop_tokens::SuitePreset::default())
desktop_tokens::provide_suite(root, fn() { preset.get() })
// …or from a code: desktop_tokens::SuitePreset::decode("d…")
```

### Mobile

```toml
[dependencies]
mobile_tokens = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/mobile_tokens" }
mobile_ui = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/mobile_ui" }

[native]
allow_deps = ["halt", "host", "hostapi"]
```

```pion
let preset = signals::signal(mobile_tokens::MobilePreset::default())
mobile_tokens::provide_preset(root, fn() { preset.get() })
```

## Icons

Only Invar's own icons (the default of Desktop and of Mobile) and open-source ones are committed to this repository
(`lucide` in each pack's own slot, `IconStyle::Lucide` and `MobileIcons::Pack`, plus Tabler, Phosphor and Remix Icon). Licensed icon sets (Central Icons
by Iconists) are never committed; internal builds swap them in locally via
`INVAR_DESKTOP_ICONS=central bash scripts/deps_desktop_icons.sh` or
`INVAR_MOBILE_ICONS=central bash scripts/deps_mobile_icons.sh` and restore with `=lucide`. `scripts/check_hygiene.py`
enforces this across staged changes and commit history.

## Gates

```sh
bash scripts/gates.sh                          # full gate (Desktop + Mobile + Playground; its own tests on macOS)
bash scripts/gates.sh --scope desktop          # all static gates + desktop tests + desktop/playground checks
bash scripts/gates.sh --scope mobile           # all static gates + mobile tests + mobile/playground checks
bash scripts/gates.sh --scope playground       # all static gates + playground checks and tests
bash scripts/gates.sh --changed-from origin/main
bash scripts/release_tests.sh                  # macOS, only before raising Invar or Pion and before a release
```

## License

MIT, see [LICENSE](LICENSE). Bundled fonts and icons keep their own licenses, see
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md):
Inter (SIL Open Font License 1.1, `packages/desktop_tokens/fonts/OFL-Inter.txt`,
`packages/mobile_tokens/fonts/OFL-Inter.txt`), Lucide (ISC / Feather MIT), Tabler Icons (MIT), Phosphor Icons (MIT),
and Remix Icon 4.8.0 (Apache-2.0).
