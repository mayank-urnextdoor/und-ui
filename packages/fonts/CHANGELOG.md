# @und-ui/fonts

## 0.3.0

### Minor Changes

- 6216287: **Neutral is the default theme** (it was Nabh). Un-themed pages now get the look of the Astryx docs: black and `#474747` text, a near-black `#1b1b1b` accent, 6, 10 and 12 px radii, the Astryx status colours and shadows, a 3 px focus offset, a 125 ms fast duration and Figtree. `@und-ui/tokens/css/base.css` and `css/tokens.css` carry Figtree's `@font-face` rules (`font-display: swap`); the font files ship in `@und-ui/tokens/fonts/`. Nabh stays available: load `css/themes/nabh.css` and set `data-und-theme="nabh"`. SwiftUI, Compose, Flutter and React Native default to Neutral too.
  
  In the palette themes the component-facing text roles read the element type scale: `--und-text-body-md-*` and `body-sm` 14/20, `label-md` 14/20, `caption` 12/20, `heading-sm` 17/24, `heading-md` 20/28, `heading-lg` 24/32. Component hosts (and the `@und-ui/css` component roots) now set the body face, size, line height and text colour themselves instead of inheriting the page's; inline text elements and layout primitives still inherit.

## 0.2.0

### Minor Changes

- a2bf279: New default theme Nabh and seven palette themes (Neutral, Stone, Butter, Chocolate, Gothic, Matcha, Y2K) with visual design ported from Astryx (MIT), all repaired to WCAG 2.2 AA in every mode and contrast setting. Ujala and the other original themes keep working; old token names are unchanged and new roles (bg-card, icon-*, tone-*, data-*, syntax-*, type-*, radius-element ...) are added. New `@und-ui/tokens/generate` builds a complete theme from a few seeds. `@und-ui/fonts` adds the OFL fonts these themes use, loadable per theme from `@und-ui/fonts/themes/<name>.css`.

## 0.1.0

### Minor Changes

- f7f67c3: First release of the self-hosted fonts: Inter, Noto Sans for nine Indic scripts plus Arabic and Hebrew, Anek Latin and Anek Devanagari, and Geist Mono, all under the SIL Open Font License. Each file is a variable WOFF2 subset to one script with its OpenType layout features kept, loaded on demand through `unicode-range`, with metric-matched local fallback faces to reduce layout shift.
