# @und-ui/tokens

## 0.2.0

No changes in this release.

## 0.1.0

### Minor Changes

- f7f67c3: First release of the design tokens.
  
  - DTCG 2025.10 sources resolved through a DTCG Resolver document: 15 OKLCH colour scales with 12 steps each (plus alpha steps), spacing, sizes, radius, shadows, z-index, type, durations, easings and six springs.
  - Six themes: Ujala (default), Kesar, Neem, Mitti, Raat (dark only) and Sutra. Each has light and dark modes and a "more contrast" variant, plus reduced motion, reduced transparency, three densities (comfortable, compact, touch) and forced-colours handling.
  - Outputs: CSS custom properties (`--und-*`, switched with `data-und-*` attributes or OS settings), SCSS, JS/TS with `getTokens()`, JSON, a Tailwind v4 `@theme` mapping, Swift, Kotlin, Dart, React Native and Android XML.
  - Every documented text and UI colour pair passes WCAG 2.2 AA in all 22 theme, mode and contrast combinations, enforced by tests.
