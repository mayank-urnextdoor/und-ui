# @und-ui/tokens

**Status: placeholder.** No tokens are defined yet; the design-language work comes first.

## Plan (ADR 0003)

- Source of truth: [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) JSON in `src/`,
  three tiers: primitive, semantic, component.
- Build: Style Dictionary v5 (plus custom formats) to CSS custom properties (`--und-*`, in
  `@layer und.tokens`), SCSS, JS/TS, Tailwind v4 `@theme`, Swift, Kotlin/Compose, Android XML,
  Dart and React Native.
- Modes: color scheme (light, dark), contrast (standard, more), density, brand, motion.
- Colors in OKLCH with generated sRGB hex fallbacks; contrast pairs checked at build time.

## Until then

Every web component and every `@und-ui/css` rule reads a `--und-*` custom property with a literal
fallback, for example `var(--und-button-radius, var(--und-radius-control, 0.375rem))`. When this
package ships, it defines those properties and the fallbacks stop applying. The property names
used today are listed in each component's Custom Elements Manifest entry (`cssProperties`).

The package is `private` until it has content, so it is excluded from releases.
