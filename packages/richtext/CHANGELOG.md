# @und-ui/richtext

## 0.5.1

### Patch Changes

- Updated dependencies [2bd12c3]
- Updated dependencies [1af83e1]
- Updated dependencies [bf9226d]
  - @und-ui/core@0.5.1

## 0.5.0

### Minor Changes

- 116a93f: **Wave 5: every docs example covered, light and dark; new components `und-code-diff`, `und-comment-pin`, `und-avatar-group-overflow`, `und-overlay`, `und-selectable-card-group`, `und-list-input`, `und-complex-select`, `und-transfer-list` and the chat parts (`und-chat-message-bubble`, `und-chat-message-list`, `und-chat-message-metadata`, `und-chat-system-message`, `und-chat-tool-calls`, `und-chat-tokenized-text`, `und-chat-send-button`, `und-chat-dictation-button`, `und-chat-composer-drawer`, `und-chat-layout-scroll-button`, `und-chat-suggestions`), `und-top-nav-heading`, `und-top-nav-menu-item` and `und-top-nav-featured-card`.**
  
  - Every existing component gains the options its docs examples use (density, clearable, status, formats, padding, framing and more); see each spec for the new attributes.
  - `label-hidden` now also hides the label of `und-checkbox`, `und-radio` and `und-switch`.
  - `und-text` and `und-heading` `display-1..3` use the fixed `--und-type-display-{1,2,3}-size` tokens (42/35/29px).
  - Svelte and Solid element types merge a property and an attribute that share a name (such as `value`) into one union-typed prop.
  - `und-tabs` follows a tab list model: a strip without panels is a `<nav aria-label="Tabs">` of buttons marked `aria-current`, and activation is manual by default (arrows move focus; Enter, Space or a click selects). Strips with `und-tab-panel` children keep the WAI-ARIA tabs pattern; force either with `pattern="nav|tabs"`, and set `activation="automatic"` to keep the previous select-on-focus behaviour.
  - `und-app-shell` below 768px shows a mobile bar (side nav title + hamburger) and opens the panel in an end-edge drawer; `mobile-nav="inline"` keeps the previous inline toggle. `und-mobile-nav` now opens from the end edge by default (`placement="start"` for the old side).
  - Table header controls: unsorted arrows and small header icon buttons without `data-active` show at 35% until the header is hovered or focused. `und-spinner` keeps turning slowly under reduced motion instead of pulsing.

### Patch Changes

- Updated dependencies [116a93f]
  - @und-ui/core@0.5.0

## 0.4.0

### Patch Changes

- 9fc6cde: **Data, content, chat and layout components are restyled.**
  
  - Cards (`und-card`, `und-clickable-card`, `.und-card`) have 12 px of padding (it was 16), border included, and a 17/24 bold heading. The `muted` variant fills with `--und-bg-subtle`. A table placed in a card runs to the card's edges.
  - `und-accordion` and `und-collapsible` headers use the large type (17/24, semibold) trimmed to a 17 px chevron in the muted icon colour. Divided rows have 8 px of padding and hairlines between items only. New `variant="card"` on `und-accordion` (`.und-accordion--card`) draws every item as its own card, 8 px apart. New `--und-accordion-line-height`. `--und-accordion-trigger-height` no longer defaults to 48 px.
  - `und-code-block` no longer repeats the language when the heading already ends with it (`heading="app.ts — ts"`), and shows no label for `plaintext`. It reads the `--und-syntax-*` colours (background, header title, code, line numbers and token colours) and has a 10 px radius.
  - `und-chat-message` shows the author in the metadata row after the time, at regular weight (it was a semibold line above the bubble). The `header` part stays, empty.
  - `und-chat-composer` uses `--und-radius-chat` and a 22 px text line.
  - `und-list-item` and `und-item` descriptions use the supporting type (12/20); list-item descriptions stay on one line. List rows are square inside `dividers` lists.
  - `und-metadata-list` labels are medium weight (500).
  - `und-alert` and `und-banner` text uses the strong status inks (`--und-status-*-fg-strong`); alerts have a 12 px row gap.
  - `und-table` header cells are semibold and the table itself paints no background.
  - `und-layout` side panels hug their content with 16 px of padding (set `--und-layout-start-width` / `--und-layout-end-width` for a fixed width). `und-section` has 20 px of padding by default and its `muted` variant fills with `--und-bg-subtle`. `und-toolbar` is square by default.
  - `und-tree-list` chevrons are 16 px with a 2 px stroke.
  - `und-rich-text-editor` labels are semibold and toolbar icons are 16 px.
- Updated dependencies [46812a8]
- Updated dependencies [65c54f7]
- Updated dependencies [5177823]
- Updated dependencies [9fc6cde]
- Updated dependencies [6216287]
- Updated dependencies [988d810]
  - @und-ui/core@0.4.0

## 0.3.2

### Patch Changes

- Updated dependencies [e4edcdf]
  - @und-ui/core@0.3.2

## 0.3.1

### Patch Changes

- Updated dependencies
  - @und-ui/core@0.3.1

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
- 4b260ff: New package `@und-ui/richtext` with `und-rich-text-editor`: a small rich text editor with a toolbar
  (bold, italic, underline, strikethrough, code, link, headings, quote, lists), Markdown shortcuts,
  autolinks and native undo. Security first: pasted, dropped and assigned HTML goes through an
  allowlist sanitizer that rebuilds clean nodes (no HTML-string sinks, safe link URLs only, Trusted
  Types friendly). Form-associated; submits sanitized HTML and, with `markdown-name`, Markdown.

### Patch Changes

- Updated dependencies [9eace7c]
- Updated dependencies [3452e97]
- Updated dependencies [0a064e0]
- Updated dependencies [9330d99]
- Updated dependencies [fd510a3]
- Updated dependencies [059ae23]
- Updated dependencies [5bdd764]
  - @und-ui/core@0.3.0
