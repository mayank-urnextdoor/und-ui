# UND UI

UND UI is an open-source (MIT) UI library that gives web, mobile and desktop apps the same components, themes and accessibility rules, from one set of design tokens and component specs.

It is for teams that ship on more than one stack: a React or Vue app, a server-rendered PHP, Django or Rails site, an email, and a Flutter, SwiftUI, Jetpack Compose or React Native app, all of which should look and behave alike. It is built with Indian languages in mind: Devanagari and the other Indic scripts get their own fonts and line heights.

[![CI](https://github.com/mayank-urnextdoor/und-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/mayank-urnextdoor/und-ui/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@und-ui/core?label=%40und-ui%2Fcore)](https://www.npmjs.com/package/@und-ui/core) [![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)

![Six UND UI theme cards (Ujala, Kesar, Neem, Mitti, Raat, Sutra) above a panel of components: text field, switch, checkbox, slider, tabs, badges, progress bar and buttons.](docs/assets/hero.svg)

> **Status: v0.1.0, the first public release** ([release notes](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.1.0)). It is an early 0.x release: APIs, class names and token names may still change between minor versions. Test it before you rely on it in production.

## Why UND UI

Most UI libraries pick one platform and one framework. UND UI starts from a shared contract (tokens plus a spec per component) and builds each platform from it.

- **One component set for every framework, and for no framework.** The components are standard web components. React, Vue, Angular, Svelte and Solid wrappers are generated from the same manifest, so they cannot drift apart.
- **A JavaScript-free route.** `@und-ui/css` gives PHP, Django, Rails and static sites the same look with plain HTML classes. The `<und-*>` elements themselves need JavaScript; see [Without JavaScript](docs/no-js.md).
- **One token source for web and native.** The same DTCG tokens compile to CSS, Tailwind, Swift, Kotlin, Dart and React Native.
- **Native packages, not web views.** Flutter, SwiftUI, Jetpack Compose and React Native get real native components (previews today, with 5 to 8 components each).
- **Accessibility checked by tests.** axe and keyboard tests run in three browser engines. Every documented text and UI colour pair, in all 22 theme, mode and contrast combinations, is checked against WCAG 2.2 AA in CI. There has been no manual screen reader pass yet.
- **Indic scripts are first-class.** Self-hosted Noto fonts for nine Indic scripts, and taller line heights and zero letter spacing applied automatically from the `lang` attribute.
- **Built for strict CSP.** UND UI's own code has no `eval` and no HTML-string sinks (ESLint bans them), and styles use constructable stylesheets. A browser test suite loads every component, then renders and opens most of them, under a strict CSP with Trusted Types enforced, in Chromium, Firefox and WebKit. Invoker commands use a small built-in fallback with no `eval` and no prototype patches, loaded only in browsers that need it. See [SECURITY.md](SECURITY.md).
- **Size budgets.** The shared runtime (Lit, the base class and controllers) stays under a 10.65 kB gzip budget, and each component has its own budget. `pnpm size` fails in CI when one is exceeded.

## How it compares

UND UI is new (v0.1.0). The libraries below are mature and widely used, so read this table as "what UND UI is designed to do differently", not "which one is better today". Y = yes, P = partial, N = no. UND UI cells describe the repository today.

| Capability                                                            | UND UI           | shadcn/ui | Radix / Base UI | React Aria | MUI       | Web Awesome | Ionic     | Fluent UI WC | Spectrum WC | Flutter   | Tamagui     |
| --------------------------------------------------------------------- | ---------------- | --------- | --------------- | ---------- | --------- | ----------- | --------- | ------------ | ----------- | --------- | ----------- |
| Framework-agnostic web components                                     | Y                | N         | N               | N          | N         | Y           | Y         | Y            | Y           | N         | N           |
| Wrappers for React, Vue, Angular, Svelte and Solid                    | P [1]            | N         | N               | N          | N         | P           | P         | P            | P           | N         | N           |
| CSS-only layer for server-rendered pages without JavaScript           | P [2]            | N         | N               | N          | N         | P           | N         | N            | P           | N         | N           |
| Tailwind preset or integration                                        | Y (v4)           | Y         | P               | Y          | P         | N           | N         | N            | N           | N         | P           |
| Native mobile and desktop UI (not a web view)                         | P [3]            | N         | N               | N          | N         | N           | N         | N            | N           | Y         | Y           |
| One token source exported to Swift, Kotlin and Dart                   | Y                | N         | N               | P          | N         | N           | N         | P            | P           | N         | P           |
| Themes and dark mode                                                  | Y (6)            | Y         | P (unstyled)    | Y          | Y         | Y           | Y         | Y            | Y           | Y         | Y           |
| High contrast, forced colours, density and reduced motion as settings | Y                | P         | P               | Y          | P         | P           | P         | Y            | Y           | P         | P           |
| Typography designed for Indic scripts                                 | Y                | N         | N               | P          | N         | N           | N         | N            | N           | P         | N           |
| Accessibility claims backed by screen reader testing                  | **N** [4]        | P         | Y               | Y          | Y         | Y           | P         | Y            | Y           | P         | P           |
| Bundled translations for built-in strings                             | N                | N         | N               | Y          | Y         | Y           | P         | P            | P           | Y         | N           |
| Server rendering tested                                               | Y                | Y         | Y               | Y          | Y         | P           | P         | P            | P           | n/a       | Y           |
| Docs site with live examples                                          | **N**            | Y         | Y               | Y          | Y         | Y           | Y         | Y            | Y           | Y         | Y           |
| Production maturity                                                   | **New (v0.1.0)** | High      | High            | High       | Very high | High        | Very high | High         | High        | Very high | Medium-high |

1. All five are generated from one manifest. Only the React wrappers have runtime tests; Vue, Angular, Svelte and Solid are type-checked.
2. Covers most components. Menu, drawer and toast need JavaScript.
3. Previews: 8 Flutter widgets and 5 components each for SwiftUI, Jetpack Compose and React Native. SwiftUI and Compose are built and tested in CI only.
4. Automated checks only (axe, keyboard, accessibility tree, contrast). No manual screen reader pass or independent audit yet.

**Where others are ahead today:** maturity and adoption, component breadth (date pickers, data grids, trees and virtualised lists, which UND UI does not have), screen reader testing (React Aria leads here), translated strings and locale formatting, depth on native platforms (Flutter's own widgets, Tamagui on React Native), and docs sites. Chakra UI, Mantine, Ant Design and Headless UI were also reviewed. They are React-first (Headless UI also supports Vue) and have no native packages or CSS-only layer.

Competitor cells are our reading of each project's documentation in December 2026, not a benchmark. If a cell is wrong, please open an issue.

## What you get today

- **41 web components** (`und-*` custom elements) built with Lit 3. They work in any framework or with none, and render on the server through Lit SSR.
- **Form controls that behave like native ones.** The real `<input>`, `<label>`, hint and error live in the light DOM, so autofill, password managers, form reset, constraint validation and IME input work as usual ([ADR 0002](docs/adr/0002-light-dom-first-forms.md)).
- **A CSS-only layer** (`@und-ui/css`) with `.und-*` classes for pages without JavaScript, plus styles that keep the layout and the text of the web components readable before they load. Fields with a nested native `<input>` stay usable; most other elements are text only until they upgrade ([per-component table](docs/no-js.md)).
- **Generated framework wrappers** for React 19, Vue 3, Angular 21+, Svelte 5 and Solid 2, built from the Custom Elements Manifest. Nobody edits them by hand. The React wrappers are runtime-tested; the others are type-checked.
- **Design tokens** in DTCG 2025.10 format with six themes, light and dark modes, a "more contrast" variant, three densities, and reduced motion and transparency. They compile to CSS, SCSS, JS/TS, JSON, Tailwind v4, Swift, Kotlin, Dart, React Native and Android XML.
- **Every documented text and UI colour pair, in all 22 theme, mode and contrast combinations, is checked against WCAG 2.2 AA in CI.**
- **Self-hosted OFL fonts**: Inter, Noto Sans for nine Indic scripts plus Arabic and Hebrew, Anek and Geist Mono. Pages never call a font CDN at runtime.
- **Email-safe snippets**: a table-based button and card with inline hex and px values that Outlook understands.
- **Native previews** for Flutter, SwiftUI, Jetpack Compose and React Native. These are real native widgets, not web views ([ADR 0004](docs/adr/0004-native-packages-not-webviews.md)).

## Platform support

| Stack                           | Package                             | Status                                                                                     |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------ |
| Web components (any framework)  | `@und-ui/core`                      | Experimental. 41 elements, tested in Chromium, Firefox and WebKit, plus SSR                |
| React 19                        | `@und-ui/react`                     | Experimental. Generated components, with runtime and type tests                            |
| Vue 3                           | `@und-ui/vue`                       | Experimental. Generated, with `v-model`. Type tests only, no runtime tests yet             |
| Angular 21+                     | `@und-ui/angular`                   | Experimental. Standalone directives and `ControlValueAccessor` forms. No runtime tests yet |
| Svelte 5                        | `@und-ui/svelte`                    | Experimental. Element type declarations only (use the elements directly)                   |
| Solid 2                         | `@und-ui/solid`                     | Experimental. JSX type declarations only (use the elements directly)                       |
| Plain HTML, PHP, Django, Rails  | `@und-ui/css`                       | Experimental. CSS twins for most components; menu, drawer and toast need JavaScript        |
| Tailwind CSS v4                 | `@und-ui/tailwind`                  | Experimental. CSS-first preset: token `@theme`, variants and `und-*` utilities             |
| Email                           | `@und-ui/email`                     | Experimental. Button and card only                                                         |
| Design tokens (every platform)  | `@und-ui/tokens`                    | Experimental. Six themes and all the outputs listed above                                  |
| Fonts                           | `@und-ui/fonts`                     | Experimental. 24 WOFF2 files, one subset per script                                        |
| Flutter                         | `und_ui` (`native/flutter`)         | Preview. 8 widgets: Text, Button, IconButton, Badge, Card, Switch, Checkbox, TextField     |
| SwiftUI (iOS, macOS, visionOS)  | `UndUI` (`native/swift`)            | Preview. 5 components: Text, Button, Badge, Card, Switch. Built and tested in CI only      |
| Jetpack Compose (Android)       | `und-ui-compose` (`native/compose`) | Preview. 5 components: Text, Button, Badge, Card, Switch. Built and tested in CI only      |
| React Native (New Architecture) | `@und-ui/react-native`              | Preview. 5 components: Text, Button, Badge, Card, Switch                                   |

"Experimental" means the code is tested but the API may still change. "Preview" means a small first set of components.

## Quick start (web)

All packages are on npm under [`@und-ui`](https://www.npmjs.com/org/und-ui) and work with npm, pnpm, yarn, bun and Deno. [docs/install.md](docs/install.md) has the commands for each. For Flutter, SwiftUI, Android and React Native, see [docs/install-native.md](docs/install-native.md).

**Try it without installing** (CDN, one HTML file):

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.1.0/dist/css/tokens.css"
/>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.1.0/dist/und.css" />
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.1.0/dist/all.js/+esm"
></script>

<und-button variant="solid" tone="primary">Hello</und-button>
```

**1. Install** the tokens, the CSS layer and the web components:

```sh
npm install @und-ui/tokens @und-ui/css @und-ui/core
# or: pnpm add / yarn add / bun add
```

**2. Load the styles** in your main stylesheet (Vite and most bundlers resolve these imports):

```css
@import '@und-ui/tokens/css'; /* --und-* custom properties for every theme */
@import '@und-ui/css'; /* .und-* classes and styles for elements that have not loaded yet */
```

**3. Register the elements** you use:

```js
import '@und-ui/core/button.js';
import '@und-ui/core/text-field.js';
import '@und-ui/core/dialog.js';
// or every element at once: import '@und-ui/core/all.js';
```

**4. Write HTML:**

```html
<html lang="en" data-und-theme="ujala" data-und-mode="system">
  <body>
    <und-text-field label="Full name" name="name" required></und-text-field>

    <button type="button" commandfor="profile" command="--und-open">Edit profile</button>
    <und-dialog id="profile" label="Edit profile">
      <p>Your changes are saved when you press Save.</p>
      <und-button variant="solid" tone="primary">Save</und-button>
    </und-dialog>
  </body>
</html>
```

The dialog opens from a plain `<button>` through invoker commands (`commandfor` and `command`). Browsers without invoker commands get a small fallback that loads only when needed.

**React** uses the same elements through generated components:

```tsx
import { UndButton } from '@und-ui/react';

export function Save() {
  return (
    <UndButton variant="solid" tone="primary">
      Save
    </UndButton>
  );
}
```

**Without JavaScript** (PHP, Django, Rails, static HTML), use the classes from `@und-ui/css` on native elements. `<und-*>` elements do not work without scripts ([what does and does not](docs/no-js.md)):

```html
<button class="und-button">Save</button>
<a class="und-button und-button--outline und-button--neutral" href="/start">Get started</a>
```

## Components

Each component has a YAML spec in [`specs/components`](specs/components) that defines its props, keyboard behaviour, ARIA contract and the mapping to every platform. The links below go to those specs.

**Basics**: [button](specs/components/button.yaml), [icon button](specs/components/icon-button.yaml), [link](specs/components/link.yaml), [divider](specs/components/divider.yaml), [badge](specs/components/badge.yaml), [spinner](specs/components/spinner.yaml), [progress](specs/components/progress.yaml), [skeleton](specs/components/skeleton.yaml), [avatar](specs/components/avatar.yaml), [avatar group](specs/components/avatar-group.yaml), [card](specs/components/card.yaml), [visually hidden](specs/components/visually-hidden.yaml)

**Forms**: [form field](specs/components/form-field.yaml) (with error summary helpers; see [form validation](docs/patterns/form-validation.md)), [text field](specs/components/text-field.yaml), [textarea](specs/components/textarea.yaml), [checkbox](specs/components/checkbox.yaml), [radio group](specs/components/radio-group.yaml), [radio](specs/components/radio.yaml), [switch](specs/components/switch.yaml), [slider](specs/components/slider.yaml), [select](specs/components/select.yaml), [combobox](specs/components/combobox.yaml)

**Overlays**: [dialog](specs/components/dialog.yaml), [drawer](specs/components/drawer.yaml), [popover](specs/components/popover.yaml), [tooltip](specs/components/tooltip.yaml), [menu](specs/components/menu.yaml) (with `und-menu-group` and `und-menu-separator`), [menu item](specs/components/menu-item.yaml), [toast](specs/components/toast.yaml), [toaster](specs/components/toaster.yaml)

**Navigation and data**: [alert](specs/components/alert.yaml), [accordion](specs/components/accordion.yaml), [tabs](specs/components/tabs.yaml) (with `und-tab` and `und-tab-panel`), [breadcrumb](specs/components/breadcrumb.yaml) (with `und-breadcrumb-item`), [pagination](specs/components/pagination.yaml), [table](specs/components/table.yaml)

## Theming

The design language is "quiet precision, warm motion, every script": neutral surfaces, one accent colour, motion from springs, and real support for Indic scripts. Colours are generated as 12-step OKLCH scales.

There are six themes: **Ujala** (indigo, the default), **Kesar** (saffron), **Neem** (green), **Mitti** (terracotta, serif headings), **Raat** (dark only) and **Sutra** (monochrome and compact). Pick one with attributes on `<html>` or on any element:

```html
<html
  data-und-theme="kesar"
  data-und-mode="dark"
  data-und-contrast="more"
  data-und-density="compact"
></html>
```

Without these attributes, mode, contrast, density, motion and transparency follow the operating system settings. Every value is a `--und-*` CSS custom property, such as `--und-bg-surface` or `--und-accent-solid`. [docs/theming.md](docs/theming.md) lists every attribute, explains the naming scheme and shows how to switch themes at runtime.

## Accessibility

The target is WCAG 2.2 AA. Every web component has axe-core tests, and every interactive one has keyboard tests, in three browser engines. Every documented text and UI colour pair, in all 22 theme, mode and contrast combinations, is checked against WCAG 2.2 AA in CI. Forced colours and reduced motion have their own tests. There has been no manual screen reader pass yet. [docs/accessibility.md](docs/accessibility.md) lists what is tested and the known gaps.

## Browser support

- The floor is **Baseline widely available** (the browserslist query `baseline widely available with downstream`), so the support window moves forward on its own ([ADR 0005](docs/adr/0005-browser-support-policy.md)).
- Newer features (Popover API, CSS anchor positioning, invoker commands, `referenceTarget`) are progressive enhancements with a working fallback.
- **Internet Explorer is not supported.**
- Older browsers ignore the module scripts. The `<und-*>` elements stay as text, and nested native controls still work and post ([details](docs/no-js.md)).

## Project status

UND UI **v0.1.0** is the first public release. The web components, CSS layer, wrappers, tokens, fonts and email packages are on npm; SwiftUI and Android install from this repository's tags; Flutter installs as a git dependency until its pub.dev release. Next: a docs and playground website, visual regression tests, a manual screen reader pass and more native components.

Changes are tracked with [Changesets](.changeset/README.md). The web packages (tokens, core, css, tailwind and the five wrappers) share one version number.

## Repository layout

```
specs/components/*.yaml                    component contracts (props, keyboard, ARIA, platforms)
packages/tokens                            DTCG token sources and the generator for every platform
packages/core                              Lit web components; custom-elements.json is the public API
packages/css                               CSS-only layer, @layer und.*, .und-* classes
packages/react|vue|angular|svelte|solid    wrappers generated from custom-elements.json
packages/tailwind                          Tailwind v4 preset
packages/fonts                             self-hosted OFL fonts
packages/email                             email-safe button and card
native/flutter|swift|compose|react-native  native implementations
docs/adr                                   architecture decisions
```

## Development

Requires Node 22.12 or newer and pnpm 12 (pinned in `package.json`). Run `corepack enable` once so the pinned pnpm is used.

```sh
corepack enable
pnpm install
pnpm --filter @und-ui/core exec playwright install chromium firefox webkit
pnpm build       # tokens, core, the manifest, wrappers, css
pnpm test        # Vitest browser mode on Chromium, Firefox and WebKit, plus SSR
pnpm check       # format, lint, typecheck, build, manifest drift, tests and size budgets
```

Expect a first `pnpm install` of about 3 to 10 minutes and a cold `pnpm build` of about 4 minutes. At the end of `pnpm install`, pnpm lists packages "awaiting approval" (`@solidjs/web` and `solid-js`). You do not need to approve them; building and testing work without it. Leave them alone, and do not run `pnpm approve` for this.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Also see the [code of conduct](CODE_OF_CONDUCT.md), [governance](GOVERNANCE.md), [support](SUPPORT.md) and the [architecture decisions](docs/adr/README.md). Report security problems as described in [SECURITY.md](SECURITY.md), not in public issues.

## Licence

[MIT](LICENSE). The bundled fonts keep their own SIL Open Font License; see [`packages/fonts`](packages/fonts).
