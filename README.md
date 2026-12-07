# UND UI

**One design system for every stack.** 130 accessible web components, a CSS-only layer for plain HTML, wrappers for five frameworks, and native packages for Flutter, SwiftUI, Jetpack Compose and React Native. All of it is built from one set of design tokens and component specs. Open source, MIT.

[![CI](https://github.com/mayank-urnextdoor/und-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/mayank-urnextdoor/und-ui/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@und-ui/core?label=%40und-ui%2Fcore)](https://www.npmjs.com/package/@und-ui/core) [![pub.dev](https://img.shields.io/pub/v/und_ui?label=pub.dev%20und_ui)](https://pub.dev/packages/und_ui) [![Release](https://img.shields.io/github/v/release/mayank-urnextdoor/und-ui?filter=npm-v*&label=release)](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.3.1) [![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)

![Fourteen UND UI theme cards (Nabh, Neutral, Stone, Butter, Chocolate, Gothic, Matcha, Y2K, Ujala, Raat, Kesar, Neem, Mitti, Sutra), each with its page colour, accent and a Save button, above a panel of components in the default Nabh theme: text field, switch, checkbox, tabs, slider, progress bar, badges and buttons.](docs/assets/hero.svg)

UND UI is for teams that ship one product on several stacks: a React or Vue app, a PHP, Django or Rails site, an email, and a mobile app, all of which should look and behave alike. It is also built for Indian languages. Devanagari and the other Indic scripts get their own fonts and line heights.

> [!NOTE]
> **Status: v0.3.1, experimental** ([release notes](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.3.1)). v0.3 adds a new look (Nabh is the default theme, 14 themes in all), 130 elements, charts, a rich text editor, the `und` CLI with 58 page templates, and a Claude Code plugin. It is still an early 0.x release. APIs, class names and token names may still change between minor versions. Test it before you rely on it in production.

**Contents:** [Install](#install-in-30-seconds) · [Why UND UI](#why-und-ui) · [How it compares](#how-it-compares) · [What you get](#what-you-get-today) · [Platform support](#platform-support) · [Quick start](#quick-start-web) · [Components](#components) · [Theming](#theming) · [Accessibility](#accessibility) · [Browser support](#browser-support) · [Project status](#project-status) · [Development](#development) · [Contributing](#contributing)

## By the numbers

| What                        | Count                                                                                                 |
| --------------------------- | ----------------------------------------------------------------------------------------------------- |
| Web components              | 130 `und-*` custom elements (the public API is `packages/core/custom-elements.json`)                  |
| npm packages                | 15, under [`@und-ui`](https://www.npmjs.com/org/und-ui), including the `und` CLI                      |
| Native platforms            | 4: Flutter, SwiftUI, Jetpack Compose and React Native (previews)                                      |
| Themes                      | 14, with light and dark modes (Raat and Gothic are dark only) and a "more contrast" variant           |
| Colour contexts tested      | 22 theme, mode and contrast combinations; every documented colour pair is checked against WCAG 2.2 AA |
| Tokens per context          | 754 resolved tokens, validated in all 352 resolver contexts                                           |
| Token output formats        | 10: CSS, SCSS, JS/TS, JSON, Tailwind v4, Swift, Kotlin, Dart, React Native and Android XML            |
| Browser engines tested      | 3: Chromium, Firefox and WebKit, plus server rendering                                                |
| Shared runtime (min + gzip) | 10.44 kB (budget 10.76 kB), loaded once however many elements a page uses                             |
| CDN autoloader (min + gzip) | Under 2 kB (CI budget 1.9 kB); it then loads only the elements on the page                            |
| Every element at once       | Within a 178.75 kB CI budget for `all.js`, the CDN bundle with all 130 elements                       |

## Install in 30 seconds

**Let the CLI do it.** In your project folder, `npx @und-ui/cli init` detects the stack (plain HTML,
PHP, Vite, React, Next, Vue, Angular, Svelte or Solid), writes the setup for it, loading only
what you use, and prints the install command. Then `und add <component>` prints the imports,
`und docs <component>` shows the API offline and `und template add <slug>` copies a page
template. See [docs/cli.md](docs/cli.md).

**Coding agents.** [AGENTS.md](AGENTS.md) tells agents how to build with UND UI. In Claude Code:
`/plugin marketplace add mayank-urnextdoor/und-ui`, then `/plugin install und-ui@und-ui`.

**npm, pnpm, yarn or bun** (Deno: `deno add npm:@und-ui/core npm:@und-ui/css npm:@und-ui/tokens`):

```sh
npm install @und-ui/core @und-ui/css @und-ui/tokens
pnpm add @und-ui/core @und-ui/css @und-ui/tokens
yarn add @und-ui/core @und-ui/css @und-ui/tokens
bun add @und-ui/core @und-ui/css @und-ui/tokens
```

**CDN, no build step** (one HTML file). The autoloader (under 2 kB) finds the `<und-*>` tags on the page, including ones added later, and loads only those elements:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.3.1/dist/css/base.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.3.1/dist/undefined.css" />
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.3.1/dist/cdn/autoloader.js"
></script>

<und-button variant="solid" tone="primary">Hello</und-button>
```

Everything in one file instead: `dist/cdn/all.js` (core), `dist/und.css` (CSS) and
`dist/css/tokens.css` (all themes).

**Frameworks and other web stacks.** Each wrapper brings `@und-ui/core` with it.

| Stack              | Install                                         | Use                                                                |
| ------------------ | ----------------------------------------------- | ------------------------------------------------------------------ |
| React 19           | `npm install @und-ui/react`                     | `import { UndButton } from '@und-ui/react'`                        |
| Vue 3              | `npm install @und-ui/vue`                       | `import { UndButton } from '@und-ui/vue'`                          |
| Angular 21+        | `npm install @und-ui/angular`                   | `import { UndButton } from '@und-ui/angular'`, add it to `imports` |
| Svelte 5, Solid 2  | `npm install @und-ui/svelte` or `@und-ui/solid` | Typings only: write `<und-button>` directly                        |
| Tailwind CSS v4    | `npm install @und-ui/tailwind`                  | `@import '@und-ui/tailwind';` in your CSS                          |
| PHP, Django, Rails | `npm install @und-ui/css` or the CDN link above | `<button class="und-button und-button--solid">Save</button>`       |
| React Native       | `npm install @und-ui/react-native`              | Needs Reanimated 4 and react-native-worklets                       |

**SwiftUI** (Swift 6; iOS 17, macOS 14, visionOS 1). In Xcode, use **Add Package Dependencies** with the repository URL, or in `Package.swift`:

```swift
.package(url: "https://github.com/mayank-urnextdoor/und-ui", from: "0.3.1"),
// in your target's dependencies:
.product(name: "UndUI", package: "und-ui")
```

**Jetpack Compose** (minSdk 24, compileSdk 37.1, Kotlin 2.3+, Compose BOM 2026.11.01 or later) from JitPack:

```kotlin
// settings.gradle.kts, in dependencyResolutionManagement { repositories { ... } }
exclusiveContent {
    forRepository { maven("https://jitpack.io") }
    filter { includeGroup("com.github.mayank-urnextdoor.und-ui") }
}

// app/build.gradle.kts
implementation("com.github.mayank-urnextdoor.und-ui:und-ui-compose:android-v0.3.1")
```

**Flutter** (Flutter 3.47+, Dart 3.9+), from [pub.dev](https://pub.dev/packages/und_ui):

```sh
flutter pub add und_ui
```

**Load only what you use.** Every stack can load just the components a page uses: element
entries (`@und-ui/core/button.js`) and per-component wrapper subpaths (`@und-ui/react/button`)
for bundlers, the autoloader for CDN and server-rendered pages, one CSS file per component
(`@und-ui/css/button.css`) and one tokens file per theme. CI fails if importing one component
starts to pull in others. See [docs/performance.md](docs/performance.md).

More options (release tarballs with `SHA256SUMS`, version catalogs, `tag_pattern` for Flutter): [docs/install.md](docs/install.md) for JavaScript and [docs/install-native.md](docs/install-native.md) for native.

## Why UND UI

Most UI libraries pick one platform and one framework. UND UI starts from a shared contract (tokens plus a spec per component) and builds each platform from it.

- **One component set for every framework, and for none.** The components are standard web components. The React, Vue, Angular, Svelte and Solid wrappers are generated from one manifest, so they cannot drift apart.
- **A route with no JavaScript.** `@und-ui/css` gives PHP, Django, Rails and static sites the same look with plain HTML classes. The `<und-*>` elements themselves need JavaScript; see [Without JavaScript](docs/no-js.md).
- **One token source for web and native.** The same DTCG tokens compile to CSS, Tailwind, Swift, Kotlin, Dart and React Native.
- **Native packages, not web views.** Flutter, SwiftUI, Jetpack Compose and React Native get real native components. They are previews today, with 5 to 8 components each.
- **Accessibility checked by tests.** axe and keyboard tests run in three browser engines. Every documented text and UI colour pair, in all 22 theme, mode and contrast combinations, is checked against WCAG 2.2 AA in CI. There has been no manual screen reader pass yet.
- **Indic scripts are first-class.** Self-hosted Noto fonts cover nine Indic scripts. Taller line heights and zero letter spacing apply automatically from the `lang` attribute.
- **Built for strict CSP.** UND UI's own code has no `eval` and no HTML-string sinks (ESLint bans them). Styles use constructable stylesheets, and URLs pass a scheme allowlist before they reach `href` or `src`. A browser suite loads every component, then renders and opens most of them, under a strict CSP with Trusted Types enforced, in Chromium, Firefox and WebKit. See [SECURITY.md](SECURITY.md).
- **Size budgets.** The shared runtime (Lit, the base class and controllers) stays under a 10.76 kB gzip budget, and each component has its own budget. `pnpm size` fails CI when one is exceeded.

## How it compares

UND UI is new (v0.3.1). The libraries below are mature and widely used, so read this table as "what UND UI is designed to do differently", not "which one is better today". Y = yes, P = partial, N = no. UND UI cells describe the repository today.

| Capability                                                            | UND UI           | shadcn/ui | Radix / Base UI | React Aria | MUI       | Web Awesome | Ionic     | Fluent UI WC | Spectrum WC | Flutter   | Tamagui     |
| --------------------------------------------------------------------- | ---------------- | --------- | --------------- | ---------- | --------- | ----------- | --------- | ------------ | ----------- | --------- | ----------- |
| Framework-agnostic web components                                     | Y                | N         | N               | N          | N         | Y           | Y         | Y            | Y           | N         | N           |
| Wrappers for React, Vue, Angular, Svelte and Solid                    | P [1]            | N         | N               | N          | N         | P           | P         | P            | P           | N         | N           |
| CSS-only layer for server-rendered pages without JavaScript           | P [2]            | N         | N               | N          | N         | P           | N         | N            | P           | N         | N           |
| Tailwind preset or integration                                        | Y (v4)           | Y         | P               | Y          | P         | N           | N         | N            | N           | N         | P           |
| Native mobile and desktop UI (not a web view)                         | P [3]            | N         | N               | N          | N         | N           | N         | N            | N           | Y         | Y           |
| One token source exported to Swift, Kotlin and Dart                   | Y                | N         | N               | P          | N         | N           | N         | P            | P           | N         | P           |
| Themes and dark mode                                                  | Y (14)           | Y         | P (unstyled)    | Y          | Y         | Y           | Y         | Y            | Y           | Y         | Y           |
| High contrast, forced colours, density and reduced motion as settings | Y                | P         | P               | Y          | P         | P           | P         | Y            | Y           | P         | P           |
| Typography designed for Indic scripts                                 | Y                | N         | N               | P          | N         | N           | N         | N            | N           | P         | N           |
| Accessibility claims backed by screen reader testing                  | **N** [4]        | P         | Y               | Y          | Y         | Y           | P         | Y            | Y           | P         | P           |
| Bundled translations for built-in strings                             | N                | N         | N               | Y          | Y         | Y           | P         | P            | P           | Y         | N           |
| Server rendering tested                                               | Y                | Y         | Y               | Y          | Y         | P           | P         | P            | P           | n/a       | Y           |
| Docs site with live examples                                          | **N**            | Y         | Y               | Y          | Y         | Y           | Y         | Y            | Y           | Y         | Y           |
| Production maturity                                                   | **New (v0.3.1)** | High      | High            | High       | Very high | High        | Very high | High         | High        | Very high | Medium-high |

1. All five are generated from one manifest. React, Vue and Angular have runtime tests; Svelte and Solid are type-checked.
2. Covers most components. Overlays and menus, the chat kit, the tokenizer and the typeahead need JavaScript.
3. Previews: 8 Flutter widgets and 5 components each for SwiftUI, Jetpack Compose and React Native. SwiftUI and Compose are built and tested in CI only.
4. Automated checks only (axe, keyboard, accessibility tree, contrast). No manual screen reader pass or independent audit yet.

**Where others are ahead today:** maturity and adoption, depth in complex components (UND UI now has a calendar, date and time inputs, a tree list and table selection, sorting and tree rows, but no virtualised table or list, and only first versions of charts and the rich text editor, and MUI X and Ant Design go much further with data grids and pickers), screen reader testing (React Aria leads here), translated strings and locale formatting, depth on native platforms (Flutter's own widgets, Tamagui on React Native), and docs sites. Chakra UI, Mantine, Ant Design and Headless UI were also reviewed. They are React-first (Headless UI also supports Vue) and have no native packages or CSS-only layer.

Competitor cells are our reading of each project's documentation in December 2026, not a benchmark. If a cell is wrong, please open an issue.

## What you get today

- **130 web components** (`und-*` custom elements) built with Lit 3. They work in any framework or with none, and render on the server through Lit SSR. They cover layout, content, form inputs, overlays and menus, date and time, navigation, data tables and an AI chat kit ([list](#components)).
- **Loading only what a page uses.** One import per element, per-component wrapper subpaths, a CDN autoloader under 2 kB, one CSS file per component and one tokens file per theme. CI checks that importing one component does not pull in the others ([docs/performance.md](docs/performance.md)).
- **Form controls that behave like native ones.** The real `<input>`, `<label>`, hint and error live in the light DOM, so autofill, password managers, form reset, constraint validation and IME input work as usual ([ADR 0002](docs/adr/0002-light-dom-first-forms.md)).
- **A CSS-only layer** (`@und-ui/css`) with `.und-*` classes for pages without JavaScript, plus styles that keep the layout and text of the web components readable before they load. Fields with a nested native `<input>` stay usable; most other elements are text only until they upgrade ([per-component table](docs/no-js.md)).
- **Generated framework wrappers** for React 19, Vue 3, Angular 21+, Svelte 5 and Solid 2, built from the Custom Elements Manifest. Nobody edits them by hand. The React, Vue and Angular wrappers are runtime-tested; Svelte and Solid are type-checked.
- **Design tokens** in DTCG 2025.10 format: 14 themes, light and dark modes, a "more contrast" variant, three densities, and reduced motion and transparency. They compile to CSS, SCSS, JS/TS, JSON, Tailwind v4, Swift, Kotlin, Dart, React Native and Android XML.
- **Self-hosted OFL fonts**: Inter, Noto Sans for nine Indic scripts plus Arabic and Hebrew, Anek and Geist Mono. Pages never call a font CDN at runtime.
- **Email-safe snippets**: a table-based button and card with inline hex and px values that Outlook understands.
- **Native previews** for Flutter, SwiftUI, Jetpack Compose and React Native. These are real native widgets, not web views ([ADR 0004](docs/adr/0004-native-packages-not-webviews.md)).

## Platform support

| Stack                           | Package                             | Status                                                                                                       |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Web components (any framework)  | `@und-ui/core`                      | Experimental. 130 elements, tested in Chromium, Firefox and WebKit, plus SSR. CDN autoloader                 |
| React 19                        | `@und-ui/react`                     | Experimental. Generated components and per-component subpaths, with runtime and type tests                   |
| Vue 3                           | `@und-ui/vue`                       | Experimental. Generated, with `v-model`. Runtime and strict template type tests                              |
| Angular 21+                     | `@und-ui/angular`                   | Experimental. Standalone directives, `ControlValueAccessor` forms and `undControlError`. Runtime tests       |
| Svelte 5                        | `@und-ui/svelte`                    | Experimental. Element type declarations only (use the elements directly)                                     |
| Solid 2                         | `@und-ui/solid`                     | Experimental. JSX type declarations only (use the elements directly)                                         |
| Plain HTML, PHP, Django, Rails  | `@und-ui/css`                       | Experimental. CSS twins for most components, one file each; overlays, menus and the chat kit need JavaScript |
| Tailwind CSS v4                 | `@und-ui/tailwind`                  | Experimental. CSS-first preset: token `@theme`, variants and `und-*` utilities                               |
| Email                           | `@und-ui/email`                     | Experimental. Button and card only                                                                           |
| Charts                          | `@und-ui/charts`                    | Experimental. `und-chart`: line, area, bar, pie, donut and sparkline in plain SVG                            |
| Rich text                       | `@und-ui/richtext`                  | Experimental. `und-rich-text-editor`: toolbar, Markdown shortcuts, sanitized HTML and Markdown values        |
| Design tokens (every platform)  | `@und-ui/tokens`                    | Experimental. 14 themes, a theme generator and all the outputs listed above                                  |
| Fonts                           | `@und-ui/fonts`                     | Experimental. 24 WOFF2 files, one subset per script                                                          |
| Flutter                         | `und_ui` (`native/flutter`)         | Preview. 8 widgets: Text, Button, IconButton, Badge, Card, Switch, Checkbox, TextField                       |
| SwiftUI (iOS, macOS, visionOS)  | `UndUI` (`native/swift`)            | Preview. 5 components: Text, Button, Badge, Card, Switch. Built and tested in CI only                        |
| Jetpack Compose (Android)       | `und-ui-compose` (`native/compose`) | Preview. 5 components: Text, Button, Badge, Card, Switch. Built and tested in CI only                        |
| React Native (New Architecture) | `@und-ui/react-native`              | Preview. 5 components: Text, Button, Badge, Card, Switch                                                     |

"Experimental" means the code is tested but the API may still change. "Preview" means a small first set of components.

## Quick start (web)

After [installing](#install-in-30-seconds) `@und-ui/core`, `@und-ui/css` and `@und-ui/tokens`:

**1. Load the styles** in your main stylesheet (Vite and most bundlers resolve these imports):

```css
@import '@und-ui/tokens/css'; /* --und-* custom properties for every theme */
@import '@und-ui/css'; /* .und-* classes and styles for elements that have not loaded yet */
```

**2. Register the elements** you use:

```js
import '@und-ui/core/button.js';
import '@und-ui/core/text-field.js';
import '@und-ui/core/dialog.js';
// or every element at once: import '@und-ui/core/all.js';
```

**3. Write HTML:**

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
<button class="und-button und-button--solid">Save</button>
<a class="und-button und-button--outline und-button--neutral" href="/start">Get started</a>
```

## Components

Each component has a YAML spec in [`specs/components`](specs/components) that defines its props, keyboard behaviour, ARIA contract and the mapping to every platform. The links below go to those specs. Child elements, such as `und-tab` inside `und-tabs`, are listed with their parent.

**Layout**: [stack](specs/components/stack.yaml), [grid](specs/components/grid.yaml) (with [grid item](specs/components/grid-item.yaml)), [center](specs/components/center.yaml), [aspect ratio](specs/components/aspect-ratio.yaml), [section](specs/components/section.yaml), [scroll area](specs/components/scroll-area.yaml), [app shell](specs/components/app-shell.yaml), [form layout](specs/components/form-layout.yaml), [resize handle](specs/components/resize-handle.yaml).

**Basics**: [button](specs/components/button.yaml), [icon button](specs/components/icon-button.yaml), [link](specs/components/link.yaml), [divider](specs/components/divider.yaml), [badge](specs/components/badge.yaml), [spinner](specs/components/spinner.yaml), [progress](specs/components/progress.yaml), [skeleton](specs/components/skeleton.yaml), [avatar](specs/components/avatar.yaml), [avatar group](specs/components/avatar-group.yaml), [card](specs/components/card.yaml), [visually hidden](specs/components/visually-hidden.yaml).

**Content and feedback**: [heading](specs/components/heading.yaml), [text](specs/components/text.yaml), [kbd](specs/components/kbd.yaml), [code](specs/components/code.yaml), [code block](specs/components/code-block.yaml), [blockquote](specs/components/blockquote.yaml), [list](specs/components/list.yaml) (with [list item](specs/components/list-item.yaml)), [metadata list](specs/components/metadata-list.yaml) (with [metadata item](specs/components/metadata-item.yaml)), [empty state](specs/components/empty-state.yaml), [status dot](specs/components/status-dot.yaml), [timestamp](specs/components/timestamp.yaml), [thumbnail](specs/components/thumbnail.yaml), [icon](specs/components/icon.yaml), [alert](specs/components/alert.yaml), [banner](specs/components/banner.yaml), [info tip](specs/components/info-tip.yaml).

**Forms**: [form field](specs/components/form-field.yaml) (with error summary helpers; see [form validation](docs/patterns/form-validation.md)), [text field](specs/components/text-field.yaml), [textarea](specs/components/textarea.yaml), [checkbox](specs/components/checkbox.yaml), [checkbox list](specs/components/checkbox-list.yaml), [radio group](specs/components/radio-group.yaml) (with [radio](specs/components/radio.yaml)), [radio list](specs/components/radio-list.yaml), [switch](specs/components/switch.yaml), [slider](specs/components/slider.yaml), [select](specs/components/select.yaml), [combobox](specs/components/combobox.yaml), [number input](specs/components/number-input.yaml), [file input](specs/components/file-input.yaml), [input group](specs/components/input-group.yaml), [indicator](specs/components/indicator.yaml).

**Astryx parity (wave 3)**: [item](specs/components/item.yaml), [layout](specs/components/layout.yaml), [nav icon](specs/components/nav-icon.yaml), [nav item](specs/components/nav-item.yaml), [nav menu](specs/components/nav-menu.yaml) (with `und-nav-menu-item`), [toggle button](specs/components/toggle-button.yaml), [snap paging](specs/components/snap-paging.yaml), [swipe](specs/components/swipe.yaml) (with `und-swipe-action`).

**Buttons, choices and steps**: [button group](specs/components/button-group.yaml), [toggle button group](specs/components/toggle-button-group.yaml), [segmented control](specs/components/segmented-control.yaml) (with `und-segmented-control-item`), [toolbar](specs/components/toolbar.yaml), [clickable card](specs/components/clickable-card.yaml), [selectable card](specs/components/selectable-card.yaml), [stepper](specs/components/stepper.yaml) (with `und-step`).

**Overlays and menus**: [dialog](specs/components/dialog.yaml), [drawer](specs/components/drawer.yaml), [popover](specs/components/popover.yaml), [tooltip](specs/components/tooltip.yaml), [menu](specs/components/menu.yaml) (with [menu item](specs/components/menu-item.yaml), `und-menu-group`, `und-menu-separator` and submenus), [context menu](specs/components/context-menu.yaml), [more menu](specs/components/more-menu.yaml), [hover card](specs/components/hover-card.yaml), [command palette](specs/components/command-palette.yaml), [bottom sheet](specs/components/bottom-sheet.yaml), [lightbox](specs/components/lightbox.yaml), [toast](specs/components/toast.yaml), [toaster](specs/components/toaster.yaml), plus the `undConfirm()` and `undAlert()` helpers (`@und-ui/core/alert-dialog.js`), which wrap an alert dialog in a promise.

**Date and time**: [calendar](specs/components/calendar.yaml), [date input](specs/components/date-input.yaml), [date range input](specs/components/date-range-input.yaml), [time input](specs/components/time-input.yaml), [date-time input](specs/components/date-time-input.yaml).

**Navigation**: [side nav](specs/components/side-nav.yaml) (with section, heading and item), [top nav](specs/components/top-nav.yaml) (with item and menu, including a mega menu), [mobile nav](specs/components/mobile-nav.yaml), [tabs](specs/components/tabs.yaml) (with `und-tab` and `und-tab-panel`), [tab menu](specs/components/tab-menu.yaml), [breadcrumb](specs/components/breadcrumb.yaml) (with `und-breadcrumb-item`), [pagination](specs/components/pagination.yaml), [outline](specs/components/outline.yaml), [overflow list](specs/components/overflow-list.yaml), [tree list](specs/components/tree-list.yaml) (with `und-tree-item`), [accordion](specs/components/accordion.yaml), [collapsible](specs/components/collapsible.yaml).

**Data**: [table](specs/components/table.yaml) (row selection, sorting, column resize, sticky header and first column, expandable and tree rows), [tokenizer](specs/components/tokenizer.yaml) (with [token](specs/components/token.yaml)), [multi-select](specs/components/multi-select.yaml), [typeahead](specs/components/typeahead.yaml), [power search](specs/components/power-search.yaml) (structured filters with operators and a query syntax).

**Charts** (`@und-ui/charts`): [chart](specs/components/chart.yaml) (line, area, bar grouped or stacked, pie, donut, sparkline; keyboard point focus and a data-table fallback).

**Rich text** (`@und-ui/richtext`): [rich text editor](specs/components/rich-text-editor.yaml) (toolbar, Markdown shortcuts, autolinks, allowlist paste sanitizer, form value as sanitized HTML and Markdown).

**AI chat**: [chat layout](specs/components/chat-layout.yaml), [chat message](specs/components/chat-message.yaml), [chat composer](specs/components/chat-composer.yaml), [markdown](specs/components/markdown.yaml) (a safe subset, built with DOM APIs, never HTML strings), [citation](specs/components/citation.yaml), [carousel](specs/components/carousel.yaml), [timer](specs/components/timer.yaml).

Not built yet: voice dictation and table virtualization.

## Theming

The design language is "quiet precision, warm motion, every script": neutral surfaces, one accent colour, motion from springs, and real support for Indic scripts. Colours are generated as 12-step OKLCH scales.

There are 14 themes. **Neutral** (the default: the Astryx docs look, with near-black accents, a 14/20 px body and Figtree, whose `@font-face` rules ship in the base tokens) plus **Nabh** (clear blue, optional), **Stone**, **Butter**, **Chocolate**, **Gothic** (dark only), **Matcha** and **Y2K**, whose visual design is ported from Astryx (MIT, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)), and the original six: **Ujala** (indigo), **Kesar** (saffron), **Neem** (green), **Mitti** (terracotta, serif headings), **Raat** (dark only) and **Sutra** (monochrome and compact). Each extra theme is one small CSS file that loads only when used, and `@und-ui/tokens/generate` builds your own from a few seed colours. Pick one with attributes on `<html>` or on any element:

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

The target is WCAG 2.2 AA. Every web component has axe-core tests, and every interactive one has keyboard tests, in three browser engines. A cross-root suite reads each control's role and accessible name from the browser's own accessibility tree. Every documented text and UI colour pair, in all 22 theme, mode and contrast combinations, is checked against WCAG 2.2 AA in CI. Forced colours and reduced motion have their own tests.

There has been no manual screen reader pass and no independent review yet. [docs/accessibility.md](docs/accessibility.md) lists what is tested and the known gaps.

## Browser support

- The floor is **Baseline widely available** (the browserslist query `baseline widely available with downstream`), so the support window moves forward on its own ([ADR 0005](docs/adr/0005-browser-support-policy.md)).
- Newer features (Popover API, CSS anchor positioning, invoker commands, `referenceTarget`) are progressive enhancements with a working fallback.
- **Internet Explorer is not supported.**
- Older browsers ignore the module scripts. The `<und-*>` elements stay as text, and nested native controls still work and post ([details](docs/no-js.md)).

## Project status

**v0.3.1** shipped on 6 December 2026 (v0.3.0 came earlier the same week):

- A new look: every component is restyled with visual design ported from Astryx (MIT, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)), and **Nabh** is now the default theme. There are 14 themes. See [Theming](#theming).
- 130 `und-*` elements, up from 118 in v0.2.0.
- New packages: `@und-ui/charts` (SVG charts), `@und-ui/richtext` (a rich text editor with a sanitizer) and `@und-ui/cli` (the `und` command with 58 page templates, theme generation and offline docs), plus a Claude Code plugin.
- The web packages are on npm and jsDelivr, with tarballs and a `SHA256SUMS` file on the [GitHub Release](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.3.1). Native packages: Flutter `und_ui` 0.3.1 on pub.dev, Jetpack Compose 0.3.1 on JitPack (tag `android-v0.3.1`, see the [changelog](native/compose/CHANGELOG.md)), SwiftUI through Swift Package Manager (tag `0.3.1`) and React Native on npm.

v0.2.0 (2 December 2026) grew the library from 41 to 118 elements and added the load-only-what-you-use tooling ([release notes](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.2.0)).

v0.1.0, the first public release, shipped earlier the same day with 41 elements ([release notes](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.1.0)).

Next:

- A docs and playground site with live examples at ui.urnextdoor.com
- Visual regression tests
- A manual screen reader pass (NVDA, JAWS, VoiceOver, TalkBack)
- A rich text editor
- Virtualization for large tables
- More native components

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
packages/cli                               the und command: setup, offline docs, templates, themes, doctor
plugins/und-ui                             agent plugin (skills) for Claude Code and Codex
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

A first `pnpm install` takes about 3 to 10 minutes, and a cold `pnpm build` about 4 minutes. At the end of `pnpm install`, pnpm lists packages "awaiting approval" (`@solidjs/web` and `solid-js`). Building and testing work without approving them, so leave them alone and do not run `pnpm approve` for this.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Also see the [code of conduct](CODE_OF_CONDUCT.md), [governance](GOVERNANCE.md), [support](SUPPORT.md) and the [architecture decisions](docs/adr/README.md). Report security problems as described in [SECURITY.md](SECURITY.md), not in public issues.

## Licence

[MIT](LICENSE). The bundled fonts keep their own SIL Open Font License; see [`packages/fonts`](packages/fonts).
