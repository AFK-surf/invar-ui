# @invar-ui/icons

3,976 [Invar icons](https://afk-surf.github.io/invar-ui/#/icons) as tree-shakable ESM with TypeScript declarations.
89 of them come [in colour](#icons-in-colour) too, small real things with volume and light.
Those named `-logo` are the marks of companies, in one colour and [in their own](#logos-in-colour): they belong to their owners, see [NOTICE.md](NOTICE.md).
The package draws each icon synchronously at the requested size. React and Vue are optional peers.

```sh
npm install @invar-ui/icons
```

This package is ESM-only. Use TypeScript moduleResolution "Bundler" or
"NodeNext". The parametric engine costs about 19 KB gzipped for a small
selection with React external. Unused icons contribute zero bytes with
tree shaking. In Node without a bundler, import directly from
`@invar-ui/icons/icons/arrow-right` to skip the barrel. Alias exports that
shadow globals such as Map, Image, Function or Infinity, for example
import { Map as MapIcon } from "@invar-ui/icons".

## React 18+ and Next.js

```tsx
import { ArrowRight, Heart } from "@invar-ui/icons";

export function Next() {
  return <a href="/favorites"><Heart fill="filled" /> Favorites <ArrowRight size={16} /></a>;
}
```

The root and `@invar-ui/icons/react` support Server Components and SSR.
To load just one module without a bundler, import `{ ArrowRight, icon }` from
`@invar-ui/icons/icons/arrow-right`. Each component exposes its original name as
`ArrowRight.iconName`. Names use PascalCase with an `Icon` prefix for a leading digit.
Generation rejects duplicate identifiers.

SVG props and refs pass through. Set `title` for a visible tooltip and accessible name,
or use `aria-label` or `aria-labelledby`. Unlabelled icons are decorative by default.

| Option | Values | Default |
| --- | --- | --- |
| corner | r0-sharp, r0-round, r1, r2, r3, c1, c2, c3 | r3 |
| stroke | 1, 1.5, 2 as numbers or strings | 1.5 |
| fill | outlined, filled, toned | outlined |
| stance | upright, leaning | upright |
| manner | plain, playful, athletic, technical, soft, editorial | plain |
| size | positive number in pixels | 24 |
| color | CSS color | currentColor |

Each explicit axis overrides its manner preset. The c corners are bevels.
Stroke is a weight at 16 pixels. The optical pen keeps small counters open and
grows more slowly than the icon. For example, the default stroke is 1.5 at 16
and 1.84 at 24. Pass the intended size when rendering.

## Project defaults

A small wrapper works in server and client components. Explicit props win.

```tsx
import { Bell, type IconComponent, type IconProps } from "@invar-ui/icons";
function AppIcon({ icon: Icon, ...props }: IconProps & { icon: IconComponent }) {
  return <Icon size={20} manner="soft" {...props} />;
}
const alertIcon = <AppIcon icon={Bell} title="Notifications" />;
```

## Vue 3.3+

Vue >= 3.3 is an optional peer. A Vue 2 project using only `/svg` or
`/web-component` may still see npm ERESOLVE. Override the peer rule or
install with `--legacy-peer-deps` after reviewing the dependency tree.

```vue
<script setup lang="ts">
import { Bell } from "@invar-ui/icons/vue";
import { ArrowRight } from "@invar-ui/icons/vue/arrow-right";
</script>

<template>
  <Bell :size="20" title="Alerts" manner="soft" />
  <ArrowRight aria-label="Next" />
</template>
```

Bind numeric sizes with `:size`. Attributes and events pass through to the
SVG. The default slot follows the paths. Use `createVueIcon(icon)` from
`@invar-ui/icons/vue` to turn an individual data import into a component.

## Web Components

Register only the icons you use. This works with native HTML, Svelte,
Solid, Angular and Astro without a React or Vue runtime.

```js
import { defineInvarIcon, renderIconElement } from "@invar-ui/icons/web-component";
import { icon as arrow } from "@invar-ui/icons/data/arrow-right";
import { icon as bell } from "@invar-ui/icons/data/bell";

defineInvarIcon([arrow]);
defineInvarIcon({ alarm: bell });
const next = renderIconElement(document, arrow, { title: "Next" });
if (next) document.body.appendChild(next);
```

```html
<invar-icon name="arrow-right" size="20" color="navy"></invar-icon>
<invar-icon name="alarm" title="Notifications"></invar-icon>
```

Array entries use their original names. Object keys supply aliases.
Registration merges entries for the same tag and updates connected icons.
The first registration chooses the tag and DOM mode. Pass
`{ tagName: "app-icon", shadow: false }` as the second argument for light DOM.
An open shadow root is the default. Later calls that omit `shadow` keep
the original mode, even across bundles. An explicit conflicting mode throws.

Use HTML attributes or DOM properties for `name`, `size`, `corner`, `stroke`,
`fill`, `stance`, `manner` and `color`. Solid's `name={n()}` and Angular's
`[name]="n"` both update the icon. Assign an element's `.icon` property to
override its name with icon data. Set it to `null` to resume name lookup.
Unknown names render nothing. On the server registration returns
`undefined`. The DOM helper builds SVG nodes directly and returns `null`
when there are no paths.

React, Vue, the custom element and the DOM helper fall back to size 24 for
invalid sizes. The string renderers return an empty string for an explicitly
invalid size. All use 24 when size is omitted.

## Standalone SVG

```ts
import { icon } from "@invar-ui/icons/data/arrow-right";
import { renderIconSvg, renderIconData } from "@invar-ui/icons/svg";

const svg = renderIconSvg(icon, { manner: "technical", size: 20 });
const { strokeWidth, paths } = renderIconData(icon, { fill: "toned" });
```

Use the string in a web, Vue or Svelte application, or draw the paths yourself.
`resolveVariant(options)` returns the four resolved axes. `invarPen(width, size)`
takes a design width on the 24-unit grid. The engine caches 256 geometry results.
For search, import `iconNames`, `iconWords`, `iconGroupOf`, `iconGroups` and
`iconCovers` from `@invar-ui/icons/catalog`. For icon index i, its group name is
`iconGroups[iconGroupOf[i]]`.

## Icons in colour

A style of its own, for an empty page, a card or a list of devices, from 20 pixels up. Each icon has its own paints, so `corner`, `stroke`, `fill`,
`stance`, `manner` and `color` do not apply to it.

```tsx
import { LaptopPro, Mail, MiniPc } from "@invar-ui/icons/color";

const devices = <><LaptopPro size={32} title="Laptop" /> <MiniPc size={32} tone="tomato" /> <Mail size={32} dark /></>;
```

`dark` is for a dark ground. `tone` draws a computer or a phone in another colour, to tell several of one kind apart: `graphite`, `cobalt`, `tomato`,
`butter`, `sage`, `lilac` or `rose`. It goes for `mini-pc`, `mini-pc-studio`, `laptop-pro`, `monitor-windows`, `smartphone-island`, `smartphone-android` and
the folding phones; any other icon stays as it is drawn. `@invar-ui/icons/color/laptop-pro` holds one alone, and `colorIconNames` of
`@invar-ui/icons/catalog` names them all. Without React:

```ts
import { icon } from "@invar-ui/icons/color-data/laptop-pro";
import { colorTones, renderColorIconSvg, takesTone } from "@invar-ui/icons/color-svg";

const svg = renderColorIconSvg(icon, { size: 32, tone: "sage", dark: false, title: "Laptop" });
const each = takesTone(icon) ? colorTones.map((tone) => renderColorIconSvg(icon, { size: 32, tone, prefix: tone + "-" })) : [svg];
```

Where a page holds one icon twice, give each a `prefix` of its own, as the ids of its gradients begin with it.
(The React components do so by themselves.)

## Logos in colour

Every icon named `-logo` comes in its owner's colours too, as large as the icons beside it. The options of an icon do not apply to it.

```tsx
import { GithubLogo, GoogleLogo } from "@invar-ui/icons/logos";

const signIn = <><GoogleLogo size={20} /> <GithubLogo size={20} dark title="GitHub" /></>;
```

`dark` is for a dark ground: a logo that is black, as GitHub's, is white there, and the others stay as they are.
`@invar-ui/icons/logos/google-logo` holds one alone. Without React:

```ts
import { logo } from "@invar-ui/icons/logo-data/google-logo";
import { renderLogoSvg } from "@invar-ui/icons/logo";

const svg = renderLogoSvg(logo, { size: 20, dark: false, title: "Google" });
```

Where a page holds the same logo twice and hides one, give each a `prefix` of its own: the ids of its gradients begin with it.
(The React components do so by themselves.)

## SVG sprite

```ts
import { icon as arrow } from "@invar-ui/icons/data/arrow-right";
import { icon as bell } from "@invar-ui/icons/data/bell";
import { renderIconSprite } from "@invar-ui/icons/svg";

const sheet = renderIconSprite([arrow, bell], { prefix: "nav-", size: 20 });
```

Include the sheet once in the page markup, then reference each symbol by ID.
The default prefix is `invar-icon-`. Duplicate IDs appear once. Set the
color on the host SVG.

```html
<svg width="20" height="20" color="navy" aria-label="Next" role="img">
  <use href="#nav-arrow-right" />
</svg>
```

These renderers produce static paths. For animated SMIL SVG, export the
animation from the [Playground](https://afk-surf.github.io/invar-ui/#/icons).
For a hover interaction in React, use `onMouseEnter` on a client component
and provide a matching keyboard focus handler.

## Development

From this directory in the repository, use Node 24 and Python 3.9+.
Run `npm ci`, then `npm test` to pack and install a temporary consumer.
`npm run build` regenerates the rails and catalog from Pion before compiling.
Run `python3 ../../scripts/gen_npm_icons.py --check` to verify generated files.
Dedicated filled partners live with their base icons. Generated modules and
compiled files stay out of version control.

The test suite runs offline after installation. It includes the same SVG
digest as the native suite. To compare each file with a native dump, run
`node test/parity.mjs --pion-dump expected.svg`. Concatenate SVG files in
catalog order (24 default, 16 filled, 20 c2 thin toned leaning, optionally
all six manners at 24 per icon), then the ten variant matrices in test order.
For a full dump include all six manners and append matrices for
`status-updating`, `status-busy`, `status-waiting` and `progress-ring`.
These four icons remain upright even when the selected style leans.

## The page of the set

`npm run site` builds the [page that shows the set](https://afk-surf.github.io/invar-ui/icons/) into `site/dist`, to be served from anywhere, a folder on disk
included. `index.html` is the first screen, whole in itself; the script, the drawings (`set.js`) and the engine
(`acts.js`) come after it, each as it is wanted. All but `index.html` and the picture that links show are named by what is in them (`set.0123456789ab.js`), so that a
page asks for its own version of each and never gets another's; `manifest.json` lists them. Each part of the page is one file in `site/parts`, drawn at build and
brought to life as it comes near; `site/ui.js` holds its controls, after those of `desktop_ui`. `site/words` holds what the page says in each other language:
the build stops where one lacks a sentence. Still icons are drawn by
this package. The page is set in Suisse Intl, which is licensed and not ours to hand on: no file of it is in this repository
or in what is built. The page reads it from invar.style (`site/suisse.mjs`), which allows it to, and stands in Arial scaled to
the same widths where it can not.

Icons move by the engine itself: `site/motion.wasm.gz` is `animated_glyph_svg` of `desktop_ui`, with what it calls and
nothing else. After an icon is added or taken away (the build stops until then), or a gesture or the code of a motion
changes, run from the repository root:

```sh
. packages/playground/pion-env.sh && python3 npm/icons/site/motion.py
```

## First release with npm OIDC

1. Create the free public npm organization invar-ui. Protect the icons-v*
   tags with a GitHub ruleset and require a reviewer for the npm-release
   environment before pushing the first icons-v* tag. Set up both protections
   first because GitHub can automatically create a missing environment
   without reviewer approval on the first run.
2. Bootstrap the package once with an authenticated maintainer account.
   In a clean temporary directory create a minimal package.json with name
   @invar-ui/icons and version 0.0.0-bootstrap.0. Publish that placeholder
   with `npm publish --access public --tag bootstrap`. Leave latest and
   version 0.1.0 available for the first release.
3. In the package settings on npmjs.com, configure a GitHub Actions
   [trusted publisher](https://docs.npmjs.com/trusted-publishers/) for
   AFK-surf/invar-ui, workflow npm-icons.yml, environment npm-release.
   Enable direct npm publish so the trusted workflow can publish via OIDC
   without an npm token.
4. Within two days of configuration, tag the reviewed main commit with
   `git tag icons-v0.1.0` and push with `git push origin icons-v0.1.0`.
   Approve the release job and verify that the first OIDC publish succeeds
   within the window. A dry run does not validate the publisher.

MIT
