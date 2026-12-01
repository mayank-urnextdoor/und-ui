# UND UI

UND UI is an open-source (MIT) UI library that gives web, mobile and desktop apps the same components, themes and accessibility rules, from one set of design tokens and component specs.

It is for teams that ship on more than one stack: a React or Vue app, a server-rendered PHP, Django or Rails site, an email, and a Flutter, SwiftUI, Jetpack Compose or React Native app, all of which should look and behave alike. It is built with Indian languages in mind: Devanagari and the other Indic scripts get their own fonts and line heights.

[![CI](https://github.com/mayank-urnextdoor/und-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/mayank-urnextdoor/und-ui/actions/workflows/ci.yml)

![Six UND UI theme cards (Ujala, Kesar, Neem, Mitti, Raat, Sutra) above a panel of components: text field, switch, checkbox, slider, tabs, badges, progress bar and buttons.](docs/assets/hero.svg)

> **Status: pre-alpha, working towards v0.1.0.** Nothing is released yet. APIs, class names and token names will change. Do not use it in production.

## What you get today

- **41 web components** (`und-*` custom elements) built with Lit 3. They work in any framework or with none, and render on the server through Lit SSR.
- **Form controls that behave like native ones.** The real `<input>`, `<label>`, hint and error live in the light DOM, so autofill, password managers, form reset, constraint validation and IME input work as usual ([ADR 0002](docs/adr/0002-light-dom-first-forms.md)).
- **A CSS-only layer** (`@und-ui/css`) with `.und-*` classes for pages without JavaScript, plus styles that keep the web components readable before they load.
- **Generated framework wrappers** for React 19, Vue 3, Angular, Svelte 5 and Solid, built from the Custom Elements Manifest. Nobody edits them by hand.
- **Design tokens** in DTCG 2025.10 format with six themes, light and dark modes, a "more contrast" variant, three densities, and reduced motion and transparency. They compile to CSS, SCSS, JS/TS, JSON, Tailwind v4, Swift, Kotlin, Dart, React Native and Android XML.
- **Every documented text and UI colour pair passes WCAG 2.2 AA** in all 22 theme, mode and contrast combinations. A test fails if one does not.
- **Self-hosted OFL fonts**: Inter, Noto Sans for nine Indic scripts plus Arabic and Hebrew, Anek and Geist Mono. Pages never call a font CDN at runtime.
- **Email-safe snippets**: a table-based button and card with inline hex and px values that Outlook understands.
- **Native previews** for Flutter, SwiftUI, Jetpack Compose and React Native. These are real native widgets, not web views ([ADR 0004](docs/adr/0004-native-packages-not-webviews.md)).

## Platform support

| Stack                           | Package                             | Status                                                                                     |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------ |
| Web components (any framework)  | `@und-ui/core`                      | Experimental. 41 elements, tested in Chromium, Firefox and WebKit, plus SSR                |
| React 19                        | `@und-ui/react`                     | Experimental. Generated components, with runtime and type tests                            |
| Vue 3                           | `@und-ui/vue`                       | Experimental. Generated, with `v-model`. Type tests only, no runtime tests yet             |
| Angular                         | `@und-ui/angular`                   | Experimental. Standalone directives and `ControlValueAccessor` forms. No runtime tests yet |
| Svelte 5                        | `@und-ui/svelte`                    | Experimental. Element type declarations only (use the elements directly)                   |
| Solid                           | `@und-ui/solid`                     | Experimental. JSX type declarations only (use the elements directly)                       |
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

Nothing is on npm yet. Until the first npm publish, each package ships as a `.tgz` tarball attached to a GitHub Release, and you install it by URL. [docs/install.md](docs/install.md) has the exact commands for npm, pnpm, yarn and bun, and the CDN URL once there is one. For Flutter, SwiftUI, Android and React Native, see [docs/install-native.md](docs/install-native.md).

**1. Install** the tokens, the CSS layer and the web components:

```sh
# Today: one tarball URL per package, from the GitHub Release page.
npm install <tarball URL for @und-ui/tokens> <tarball URL for @und-ui/css> <tarball URL for @und-ui/core>

# After the npm publish:
npm install @und-ui/tokens @und-ui/css @und-ui/core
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

**Without JavaScript** (PHP, Django, Rails, static HTML), use the classes from `@und-ui/css`:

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

The target is WCAG 2.2 AA. Every web component has axe-core tests, and every interactive one has keyboard tests, in three browser engines. A test fails if any documented colour pair drops below AA in any theme. Forced colours and reduced motion have their own tests. There has been no manual screen reader pass yet. [docs/accessibility.md](docs/accessibility.md) lists what is tested and the known gaps.

## Browser support

- The floor is **Baseline widely available** (the browserslist query `baseline widely available with downstream`), so the support window moves forward on its own ([ADR 0005](docs/adr/0005-browser-support-policy.md)).
- Newer features (Popover API, CSS anchor positioning, invoker commands, `referenceTarget`) are progressive enhancements with a working fallback.
- **Internet Explorer is not supported.**
- Older browsers ignore the module scripts and get readable, unstyled HTML. Native form posts still work.

## Project status

UND UI is **pre-alpha, working towards v0.1.0**. The web components, CSS layer, wrappers, tokens, fonts and email packages are built and tested. Still to do before v0.1.0: the release pipeline (GitHub Release tarballs first, then npm, pub.dev and Maven Central), an accessibility review and a docs pass. After v0.1.0: a docs and playground website, visual regression tests and more native components.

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

Requires Node 22.12 or newer and pnpm (through `corepack enable`).

```sh
pnpm install
pnpm --filter @und-ui/core exec playwright install chromium firefox webkit
pnpm build       # tokens, core, the manifest, wrappers, css
pnpm test        # Vitest browser mode on Chromium, Firefox and WebKit, plus SSR
pnpm check       # format, lint, typecheck, build, manifest drift, tests and size budgets
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Also see the [code of conduct](CODE_OF_CONDUCT.md), [governance](GOVERNANCE.md), [support](SUPPORT.md) and the [architecture decisions](docs/adr/README.md). Report security problems as described in [SECURITY.md](SECURITY.md), not in public issues.

## Licence

[MIT](LICENSE). The bundled fonts keep their own SIL Open Font License; see [`packages/fonts`](packages/fonts).
