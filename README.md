# UND UI

An open-source (MIT) UI library for every platform: standards-based web components for any framework or server-rendered stack, a CSS-only layer for pages without JavaScript, and native implementations for Flutter, SwiftUI, Jetpack Compose and React Native that share one set of tokens and component specs.

**Status: pre-alpha.** The design tokens (six themes, light and dark, contrast "more") are in place. The web packages ship 12 experimental components: `und-button`, `und-icon-button`, `und-link`, `und-divider`, `und-badge`, `und-spinner`, `und-progress`, `und-skeleton`, `und-avatar`, `und-avatar-group`, `und-card` and `und-visually-hidden`. The native packages are previews: Flutter has 8 widgets, while SwiftUI, Jetpack Compose and React Native have 5 components each. APIs will change. Do not use in production.

## Architecture

```
specs/*.yaml (component contract)      packages/tokens (DTCG 2025.10 source)
        |                                        |
        v                                        v
packages/core  --  Lit 3 web components, ElementInternals, @layer und.*
        |
        | custom-elements.json (Custom Elements Manifest = public API contract)
        v
tools/codegen  --> @und-ui/react  @und-ui/vue  @und-ui/angular  @und-ui/svelte  @und-ui/solid

packages/css   --  JS-free .und-* classes + :not(:defined) styles, same --und-* custom properties
native/*       --  real native implementations (no WebViews), sharing tokens and specs
```

- Web components are authored with Lit 3 behind a thin `UndElement` base class.
- Form controls are light-DOM-first: native input, label, hint and error live in light DOM; shadow DOM holds only chrome.
- Framework wrappers are generated from the Custom Elements Manifest and never hand-written.
- Every component works as usable, unstyled-but-readable HTML before JavaScript upgrades it.

## Packages

| Package              | Path                  | Status                                                   |
| -------------------- | --------------------- | -------------------------------------------------------- |
| `@und-ui/tokens`     | `packages/tokens`     | DTCG 2025.10 tokens, 6 themes; CSS, JS, Tailwind, native |
| `@und-ui/core`       | `packages/core`       | Lit web components, controllers, `custom-elements.json`  |
| `@und-ui/css`        | `packages/css`        | CSS-only layer (`@layer und.*`, `.und-*` classes)        |
| `@und-ui/react`      | `packages/react`      | Generated from CEM (React 19)                            |
| `@und-ui/vue`        | `packages/vue`        | Generated from CEM (Vue 3)                               |
| `@und-ui/angular`    | `packages/angular`    | Generated from CEM (standalone directives)               |
| `@und-ui/svelte`     | `packages/svelte`     | Generated from CEM (Svelte 5 types)                      |
| `@und-ui/solid`      | `packages/solid`      | Generated from CEM (Solid JSX types)                     |
| `@und-ui/tailwind`   | `packages/tailwind`   | Tailwind v4 preset: token `@theme`, variants, `und-*`    |
| `@und-ui/fonts`      | `packages/fonts`      | Self-hosted OFL fonts (Inter, Noto Indic, Anek, Geist)   |
| `@und-ui/email`      | `packages/email`      | Email-safe table button and card (hex, px, inline)       |
| `@und-ui/test-utils` | `tests/`              | Private shared test utilities                            |
| Flutter              | `native/flutter`      | Preview: 8 widgets, tokens, `UndTheme` (no Material)     |
| SwiftUI              | `native/swift`        | Preview: 5 components, `UndUITokens` (CI-only build)     |
| Jetpack Compose      | `native/compose`      | Preview: 5 components, `und-ui-tokens` (CI-only build)   |
| React Native         | `native/react-native` | Preview: 5 components (`@und-ui/react-native`)           |
| Docs site            | `apps/docs`           | Placeholder                                              |
| Component specs      | `specs/`              | YAML specs + JSON Schema                                 |
| Tooling              | `tools/`              | Codegen and checks                                       |

## Commands

Requires Node 22.12 or newer and pnpm (via `corepack enable`).

```sh
pnpm install
pnpm --filter @und-ui/core exec playwright install chromium firefox webkit
pnpm build       # turbo: core -> CEM -> wrappers, css
pnpm lint        # ESLint, Stylelint, spec validation
pnpm typecheck
pnpm test        # Vitest browser mode on Chromium, Firefox and WebKit, plus SSR
pnpm size        # size-limit budgets
pnpm check       # everything above
```

## Browser support

Baseline widely available, with downstream browsers (`baseline widely available with downstream` in browserslist). Newer features are progressive enhancements behind `@supports` or feature detection. Internet Explorer is not supported.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), [GOVERNANCE.md](GOVERNANCE.md) and the architecture decisions in [docs/adr](docs/adr/README.md).

## License

[MIT](LICENSE)
