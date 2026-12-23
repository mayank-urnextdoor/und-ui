# @und-ui/tokens

## 0.5.0

### Minor Changes

- 116a93f: **Wave 5: full Astryx parity across every docs example, light and dark; new components `und-code-diff`, `und-comment-pin`, `und-avatar-group-overflow`, `und-overlay`, `und-selectable-card-group`, `und-list-input`, `und-complex-select`, `und-transfer-list` and the chat parts (`und-chat-message-bubble`, `und-chat-message-list`, `und-chat-message-metadata`, `und-chat-system-message`, `und-chat-tool-calls`, `und-chat-tokenized-text`, `und-chat-send-button`, `und-chat-dictation-button`, `und-chat-composer-drawer`, `und-chat-layout-scroll-button`, `und-chat-suggestions`), `und-top-nav-heading`, `und-top-nav-menu-item` and `und-top-nav-featured-card`.**
  
  - Every existing component gains the Astryx options its docs examples use (density, clearable, status, formats, padding, framing and more); see each spec for the new attributes.
  - `label-hidden` now also hides the label of `und-checkbox`, `und-radio` and `und-switch`.
  - `und-text` and `und-heading` `display-1..3` use the fixed `--und-type-display-{1,2,3}-size` tokens (42/35/29px).
  - Svelte and Solid element types merge a property and an attribute that share a name (such as `value`) into one union-typed prop.
  - `und-tabs` follows Astryx's TabList model: a strip without panels is a `<nav aria-label="Tabs">` of buttons marked `aria-current`, and activation is manual by default (arrows move focus; Enter, Space or a click selects). Strips with `und-tab-panel` children keep the WAI-ARIA tabs pattern; force either with `pattern="nav|tabs"`, and set `activation="automatic"` to keep the previous select-on-focus behaviour.
  - `und-app-shell` below 768px shows Astryx's mobile bar (side nav title + hamburger) and opens the panel in an end-edge drawer; `mobile-nav="inline"` keeps the previous inline toggle. `und-mobile-nav` now opens from the end edge by default (`placement="start"` for the old side).
  - Table header controls: unsorted arrows and small header icon buttons without `data-active` show at 35% until the header is hovered or focused (as Astryx). `und-spinner` keeps turning slowly under reduced motion instead of pulsing.

## 0.4.0

### Minor Changes

- 6216287: **Neutral is the default theme** (it was Nabh). Un-themed pages now get the look of the Astryx docs: black and `#474747` text, a near-black `#1b1b1b` accent, 6, 10 and 12 px radii, the Astryx status colours and shadows, a 3 px focus offset, a 125 ms fast duration and Figtree. `@und-ui/tokens/css/base.css` and `css/tokens.css` carry Figtree's `@font-face` rules (`font-display: swap`); the font files ship in `@und-ui/tokens/fonts/`. Nabh stays available: load `css/themes/nabh.css` and set `data-und-theme="nabh"`. SwiftUI, Compose, Flutter and React Native default to Neutral too.
  
  In the palette themes the component-facing text roles read the element type scale: `--und-text-body-md-*` and `body-sm` 14/20, `label-md` 14/20, `caption` 12/20, `heading-sm` 17/24, `heading-md` 20/28, `heading-lg` 24/32. Component hosts (and the `@und-ui/css` component roots) now set the body face, size, line height and text colour themselves instead of inheriting the page's; inline text elements and layout primitives still inherit.

## 0.3.2

No changes in this release.

## 0.3.1

No changes in this release.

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
- a2bf279: New default theme Nabh and seven palette themes (Neutral, Stone, Butter, Chocolate, Gothic, Matcha, Y2K) with visual design ported from Astryx (MIT), all repaired to WCAG 2.2 AA in every mode and contrast setting. Ujala and the other original themes keep working; old token names are unchanged and new roles (bg-card, icon-*, tone-*, data-*, syntax-*, type-*, radius-element ...) are added. New `@und-ui/tokens/generate` builds a complete theme from a few seeds. `@und-ui/fonts` adds the OFL fonts these themes use, loadable per theme from `@und-ui/fonts/themes/<name>.css`.
- fd510a3: Lighter and closer to Astryx. `@und-ui/css` now ships minified (all layers about 35 kB gzip, was 61 kB) and core's style templates drop their line breaks and last semicolons. Nabh's modal scrim is neutral black (50% light, 80% dark). `und-top-nav` paints a translucent surface bar with a backdrop blur (`--und-top-nav-bg`). `und-mobile-nav` opens a 320px panel with a 48px divided header and an 8px inset. `undConfirm()`/`undAlert()` keep the message right under the title. The lightbox caption band is two lines tall whatever the caption. The listbox and native select picker paint the popover surface instead of the scrim, the button press layer reads a declared motion token, and the `.und-metadata-list` twin matches the element's 400 label weight (`--und-metadata-list-label-weight`).

### Patch Changes

- 87d056a: Dart output: shadow sets with named keys (`inset-hover`, ...) now emit valid identifiers, and `UndRadii.inner(outer, padding)` is renamed `concentricInner` so it no longer collides with the `inner` radius.

## 0.2.0

No changes in this release.

## 0.1.0

### Minor Changes

- f7f67c3: First release of the design tokens.
  
  - DTCG 2025.10 sources resolved through a DTCG Resolver document: 15 OKLCH colour scales with 12 steps each (plus alpha steps), spacing, sizes, radius, shadows, z-index, type, durations, easings and six springs.
  - Six themes: Ujala (default), Kesar, Neem, Mitti, Raat (dark only) and Sutra. Each has light and dark modes and a "more contrast" variant, plus reduced motion, reduced transparency, three densities (comfortable, compact, touch) and forced-colours handling.
  - Outputs: CSS custom properties (`--und-*`, switched with `data-und-*` attributes or OS settings), SCSS, JS/TS with `getTokens()`, JSON, a Tailwind v4 `@theme` mapping, Swift, Kotlin, Dart, React Native and Android XML.
  - Every documented text and UI colour pair passes WCAG 2.2 AA in all 22 theme, mode and contrast combinations, enforced by tests.
