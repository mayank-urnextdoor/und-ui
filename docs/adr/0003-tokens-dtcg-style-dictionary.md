# 0003. Design tokens in DTCG format, built with Style Dictionary

- Status: Accepted
- Date: 2026-12-01

## Context

Web components, the CSS-only layer, the Tailwind preset and four native platforms must share one visual language. The Design Tokens Community Group format reached its first stable version (2025.10) with theming, aliases and modern color spaces. Style Dictionary v5 uses DTCG as its base format and has built-in outputs for CSS, SCSS, JS, Swift, Compose, Android XML and Dart. Terrazzo is DTCG-native but its native plugins are experimental or color-only.

## Decision

- Tokens are authored in **DTCG 2025.10 JSON** in `packages/tokens`, in three tiers: primitive, semantic, component.
- They are built with **Style Dictionary v5**, adding custom formats where built-ins are thin (themed Swift structs, Compose `CompositionLocal`, Flutter `ThemeExtension`, Tailwind `@theme`, React Native objects). Terrazzo may be used as a strict validator.
- Modes are orthogonal axes: color scheme, contrast, density, brand, motion. Brands override only the semantic tier.
- Colors are authored in OKLCH with generated sRGB hex fallbacks; native outputs are color-space correct.
- On the web, tokens are exposed as `--und-*` custom properties in `@layer und.tokens`. Until the tokens package is filled, components use placeholder `--und-*` properties with literal fallbacks.

## Consequences

- One source of truth for every platform; native packages record which tokens version they were generated from.
- Custom formats need unit tests (golden text output) and visual checks.
- A build-time contrast check can validate every foreground/background pair.

## Alternatives considered

- Terrazzo as the main builder: strong DTCG parsing, immature native outputs.
- Tokens Studio legacy format or custom JSON: non-standard, weaker tool support.
- Hand-maintained per-platform constants: guaranteed drift.

## References

- Architecture research: design tokens pipeline.
- DTCG format 2025.10: https://www.designtokens.org/tr/2025.10/format/
- Style Dictionary: https://styledictionary.com/
