# @und-ui/tailwind

## 0.5.1

### Patch Changes

- @und-ui/tokens@0.5.1

## 0.5.0

### Patch Changes

- Updated dependencies [116a93f]
  - @und-ui/tokens@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [6216287]
  - @und-ui/tokens@0.4.0

## 0.3.2

### Patch Changes

- @und-ui/tokens@0.3.2

## 0.3.1

### Patch Changes

- @und-ui/tokens@0.3.1

## 0.3.0

### Minor Changes

- 9eace7c: UND UI 0.3.0: a new look, 14 themes, charts, rich text and a CLI.
  
  - **Restyle.** Every component is restyled with visual design ported from Astryx (MIT, (c) Meta
    Platforms, Inc.): sizes, radii, type scale, state layers and focus rings, all through tokens and
    repaired to WCAG 2.2 AA in every theme, mode and contrast setting.
  - **Nabh is the default theme.** `base.css` and `tokens.css` now carry Nabh; the original Ujala look
    is still available as `data-und-theme="ujala"`.
  - **14 themes:** Nabh, Neutral, Stone, Butter, Chocolate, Gothic, Matcha, Y2K and the original
    Ujala, Raat, Kesar, Neem, Mitti and Sutra, each a lazy CSS file with optional OFL fonts.
  - **New components:** indicator, item, layout, nav icon, nav item, nav menu, toggle button, snap
    paging, swipe and power search, plus new button sizes and the `secondary` and `destructive`
    variants.
  - **New packages in the fixed version group:** `@und-ui/charts` (`und-chart`, SVG line, area, bar,
    pie, donut and sparkline charts), `@und-ui/richtext` (`und-rich-text-editor` with a sanitizer)
    and `@und-ui/cli` (the `und` command with 58 page templates, theme generation and offline docs
    for people and coding agents).
  - **Framework wrappers for charts and rich text** as optional subpaths: `@und-ui/react/charts`,
    `@und-ui/vue/richtext`, `@und-ui/angular/richtext/forms`, `@und-ui/svelte/charts` ... The two
    packages are optional peer dependencies; the main wrapper entries never load them.
  - **`@und-ui/tokens/generate`** now derives tone, data (categorical and sequential) and syntax
    colours from the seeds too, AA-checked like the other roles, instead of falling back to Nabh.
  
  **Breaking (pre-1.0):** the default `und-button` variant is now `secondary` (was `solid`). Set
  `variant="solid"` where you relied on the old default.
  The default theme is Nabh instead of Ujala: add `data-und-theme="ujala"` to keep the old look.

### Patch Changes

- Updated dependencies [9eace7c]
- Updated dependencies [a2bf279]
- Updated dependencies [fd510a3]
- Updated dependencies [87d056a]
  - @und-ui/tokens@0.3.0

## 0.2.0

### Patch Changes

- @und-ui/tokens@0.2.0

## 0.1.0

### Minor Changes

- f7f67c3: First release of the Tailwind CSS v4 preset. One `@import '@und-ui/tailwind'` loads the UND tokens, the `@theme` mapping (colours, spacing on the 4px base, radius, shadows, type and motion), variants that follow the `data-und-*` attributes and OS settings (`dark:`, `contrast-more:`, `motion-reduce:`, `und-touch:`, `und-indic:`, `und-rtl:`, `theme-<name>:` and more), and `und-*` utilities for focus rings, surfaces, glass materials, springs and press feedback.

### Patch Changes

- Updated dependencies [f7f67c3]
  - @und-ui/tokens@0.1.0
