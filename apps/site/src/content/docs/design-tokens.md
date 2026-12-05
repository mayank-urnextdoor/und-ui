---
title: Design tokens
description: "UND UI tokens are written once in DTCG 2025.10 JSON and compiled to 10 formats, from CSS, SCSS and Tailwind to Swift, Kotlin, Dart and Android XML."
group: Foundations
order: 2
updated: 2026-12-02
---

The tokens are the single source of truth. They are written in [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) JSON, resolved through a DTCG Resolver document, and compiled into ten formats. The web components, the CSS layer, the Tailwind preset, the email snippets and the native packages all read the same values.

## Output formats

| Format | Used for |
| --- | --- |
| CSS custom properties | Web, the components and your own CSS |
| SCSS | Sass projects (`@und-ui/tokens/scss`) |
| JS and TS | Typed values, `vars` for CSS-in-JS, `getTokens()` |
| JSON | Flat and nested files per theme and variant |
| Tailwind v4 | A CSS-first preset |
| Swift | SwiftUI |
| Kotlin | Jetpack Compose |
| Dart | Flutter, with no Material dependency |
| React Native | Platform-aware values |
| Android XML | Views interop, for the default theme only |

There are 754 resolved tokens per context, in 352 resolver contexts that are all validated, and 857 CSS custom properties.

## Three layers

| Layer | What it holds | Examples |
| --- | --- | --- |
| Primitive | Raw scales: 15 OKLCH colour scales with 12 steps each (plus alpha steps), spacing, radius, motion | `--und-color-indigo-9`, `--und-space-4`, `--und-radius-md` |
| Semantic | What a value is for: surfaces, text, borders, accent, focus, status, type and motion | `--und-bg-surface`, `--und-fg-muted`, `--und-accent-solid` |
| Component | Hooks a component exposes so you can restyle it without reaching into its shadow DOM | `--und-button-height`, `--und-button-tone`, `--und-button-padding-inline` |

Use semantic tokens in your own CSS. Colours are generated as 12-step OKLCH scales from a small seed per theme. By default the CSS uses sRGB hex values. On wide-gamut screens (`color-gamut: p3`), colours outside sRGB switch to `color(display-p3 ...)`.

## Naming

Every public custom property starts with `--und-`:

```text
--und-{category}-{role}-{variant?}-{state?}
```

- Primitives: `--und-{category}-{scale}-{step}`, for example `--und-color-neutral-12` or `--und-space-8`.
- Semantic: `--und-{category}-{role}-{state?}`, for example `--und-bg-muted-hover`, `--und-status-danger-fg` or `--und-text-body-md-size`.
- Component hooks: `--und-{component}-{part?}-{property}-{state?}`, for example `--und-button-tone-hover`.
- States always come last (`-hover`, `-active`, `-disabled`).
- Semantic and component names never name a hue. `--und-accent-solid` is fine; `--und-indigo-button` is not.
- Names are kebab-case and use logical directions (`inline`, `block`, `start`, `end`), never `left` or `right`.

Token names are part of the public API. Renaming one is a breaking change.

## Common semantic tokens

| Group | Tokens |
| --- | --- |
| Surface | `--und-bg-canvas`, `--und-bg-surface`, `--und-bg-raised`, `--und-bg-subtle`, `--und-bg-muted`, `--und-bg-overlay` |
| Text | `--und-fg-default`, `--und-fg-muted`, `--und-fg-subtle`, `--und-fg-disabled`, `--und-fg-on-accent` |
| Border | `--und-border-subtle`, `--und-border-default`, `--und-border-strong`, `--und-border-control` |
| Accent | `--und-accent-solid`, `--und-accent-solid-hover`, `--und-accent-bg`, `--und-accent-fg`, `--und-accent-border` |
| Status | `--und-status-{info,success,warning,danger}-{bg,fg,border,solid,on-solid}` |
| Focus | `--und-focus-ring`, `--und-focus-width`, `--und-focus-offset` |
| Shape | `--und-shape-control`, `--und-shape-card`, `--und-shape-dialog`, `--und-radius-*` |
| Depth | `--und-shadow-0` to `--und-shadow-5` |
| Type | `--und-font-sans`, `--und-font-mono`, `--und-text-body-md-font`, `--und-text-body-md-size`, `--und-text-body-md-lh` |
| Motion | `--und-motion-*` durations, `--und-ease-*`, `--und-spring-*` |

## How the CSS cascade works

- Every block uses a zero-specificity `:where()` selector. Blocks are emitted in resolver order (base, mode, theme, contrast, density, transparency, motion), so the result matches resolving the DTCG sources.
- Any element with `data-und-theme`, `data-und-mode` or `data-und-contrast` starts a scope. One level of nesting inherits the attributes the element does not set.
- Automatic modes follow `prefers-color-scheme`, `prefers-contrast: more`, `prefers-reduced-motion`, `prefers-reduced-transparency`, `pointer: coarse` (switches to touch density) and `forced-colors: active` (maps to system colours).

See [Theming](/docs/theming) for the attributes.

## Use the tokens from code

```ts
import { tokens, vars, getTokens } from '@und-ui/tokens';

tokens.bg.surface; // '#ffffff' (Ujala, light)
vars.bg.surface; // 'var(--und-bg-surface)' for CSS-in-JS that follows the theme
getTokens({ theme: 'kesar', mode: 'dark', contrast: 'more', density: 'compact', motion: 'reduced' });
```

`getTokens()` returns what the CSS computes for the same attributes, with radius factor and tempo applied. It is fully typed.

```scss
@use '@und-ui/tokens/scss/vars' as *; // $und-bg-surface: var(--und-bg-surface), theme-aware
```

```css
@import 'tailwindcss';
@import '@und-ui/tokens/css';
@import '@und-ui/tokens/tailwind';
```

Native code uses generated files with the same names mapped to each language: `UndColors` and `UndTypography` in Swift, `UndColors.of(...)` in Kotlin, `UndTheme.of(context)` in Dart, and `getTheme(...)` from `@und-ui/tokens/react-native`.

## Contrast is tested

The token tests check 104 to 108 documented text and UI colour pairs in each of the 22 colour contexts (theme, mode and contrast): 4.5:1 for normal text and 3:1 for large text and UI parts such as borders and focus rings. A single failing pair fails the test. APCA contrast is computed too, but only as an advisory warning. See [Dark mode and contrast](/docs/dark-mode-and-contrast).

## Reproducible

The colour palettes and spring curves come from a generator in the package source, so anyone can reproduce them. The generator is exported as `@und-ui/tokens/generator`.
