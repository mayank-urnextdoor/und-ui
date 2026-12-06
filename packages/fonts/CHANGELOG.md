# @und-ui/fonts

## 0.2.0

### Minor Changes

- a2bf279: New default theme Nabh and seven palette themes (Neutral, Stone, Butter, Chocolate, Gothic, Matcha, Y2K) with visual design ported from Astryx (MIT), all repaired to WCAG 2.2 AA in every mode and contrast setting. Ujala and the other original themes keep working; old token names are unchanged and new roles (bg-card, icon-*, tone-*, data-*, syntax-*, type-*, radius-element ...) are added. New `@und-ui/tokens/generate` builds a complete theme from a few seeds. `@und-ui/fonts` adds the OFL fonts these themes use, loadable per theme from `@und-ui/fonts/themes/<name>.css`.

## 0.1.0

### Minor Changes

- f7f67c3: First release of the self-hosted fonts: Inter, Noto Sans for nine Indic scripts plus Arabic and Hebrew, Anek Latin and Anek Devanagari, and Geist Mono, all under the SIL Open Font License. Each file is a variable WOFF2 subset to one script with its OpenType layout features kept, loaded on demand through `unicode-range`, with metric-matched local fallback faces to reduce layout shift.
