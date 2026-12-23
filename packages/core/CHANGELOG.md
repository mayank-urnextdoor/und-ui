# @und-ui/core

## 0.5.1

### Patch Changes

- 2bd12c3: Menus can open as a bottom sheet, and a few overlay layouts are tighter.
  
  - `und-menu`, `und-more-menu` and `und-context-menu` take `presentation="popover | bottom-sheet | adaptive"`.
    `bottom-sheet` opens the menu in a modal bottom sheet titled with the menu's name, with spacious
    rows (12px all round, a 24px label line); `adaptive` does so only on a narrow screen with a coarse
    pointer. The keyboard model is unchanged (arrow keys, typeahead, Enter), Escape or the backdrop
    closes the sheet and focus returns to the trigger. Submenus still open beside their item. New parts
    `sheet` and `sheet-title`. The sheet element loads only when a sheet first opens.
  - `und-combobox` and `und-typeahead` have `popup-header` and `popup-footer` slots: muted notes above
    and below the list in the popup (a heading such as "Filter by", a key hint).
  - `und-multi-select`: the list now scrolls in its own box (new part `list`) under the search row, and
    the listbox inside keeps its full height.
  - `und-command-palette`: the last group keeps a 4px inset under its rows, and `search-end` content
    is laid out as a flex box, so a shortcut no longer makes the search row taller.
- 1af83e1: Data, layout and content parity fixes.
  
  - `und-table`: new `selection-bar-hidden` attribute for tables whose bulk actions live in your own toolbar (rows still get `data-selected` and the count is still announced). Body numbers use the font's default figures.
  - `und-pagination`: `justify-content` on the element (for example `center`) now places the controls.
  - `und-layout`: inside a card it bleeds over the card border, so a full-bleed region meets the edge; with `content-width` the middle row sizes from its container (CSS twin: `und-layout--content-width`).
  - `und-markdown`: new `heading-scale="tag"` sizes headings by the rendered tag; heading weights and line heights follow the theme's type tokens; `###` gets the section spacing; bullets are drawn dots, rings and squares; table columns get readable `ch` floors and column rules; block quotes have the 2px rule; `sources` entries accept `iconName` for an `und-icon` in the pill.
  - `und-code-block`: a titled header is divided from the code only with line numbers; otherwise the code rises into it (CSS twin too).
  - `und-code-diff`: the first hunk row keeps its top rule.
  - `und-breadcrumb`: links are 28px tall (the 24px target floor now includes the padding).
  - `und-accordion`: spacious open panels get 12px below the content (CSS twin too).
  - `und-chat-composer-drawer`: the drawer uses the subtle background, opaque in dark mode.
- bf9226d: Parity polish for the basics, forms, nav and dates groups.
  
  - `und-text[block]` no longer leaves a strut of the surrounding font behind its inner text, so a small label in a block host sits on the same baseline as plain text.
  - Inline `und-code` uses the 6px (`--und-radius-md`) corner radius.
  - `und-step` in an on-track stepper puts 2px between label and description, content slots get 8px above them (and no extra padding below), and the description line height is exactly 16px.
  - `und-metadata-list[columns=multi]` keeps one full column of width when its parent shrink-wraps it.
  - `und-tree-list` chevron cell is 16px wide, so labels and guide lines sit 4px closer to the chevron.
  - `und-date-range-input` collapsed summary is as wide as its text (`field-sizing: content`), not a 20 character input.
  - `und-card` variants without a border (`muted`, `filled`, `transparent`) no longer reserve a 1px edge, so bleeding content reaches the card edge; forced-colors mode keeps a hairline.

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
  - `und-dialog` and its subclasses gain `label-hidden`: the title stays the accessible name but is hidden (CSS twin `.und-dialog--label-hidden`). The bottom-sheet grab zone stays 24px with several snap points; select, multi-select and complex-select popups and sheets get tighter geometry; power-search field suggestions show an icon by value type (or the field's `icon`).

## 0.4.0

### Minor Changes

- 46812a8: **Buttons, basics, overlays and navigation are restyled.**
  
  - `und-button` has no border; the destructive variant is soft, ghost buttons use the text ink, a pressed toggle is a soft fill and grouped buttons are split by 1 px dividers. `und-toggle-button-group` now defaults to `variant="separated"` (4 px apart). Small buttons (`size="sm"`, `.und-button--sm`) use 14 px text and 12 px side padding.
  - `und-badge` (`.und-badge`): `variant` is now unset by default, so status tones render solid; set `variant="soft"` or `variant="outline"` for the previous looks. Badges are 20 px high with no border.
  - `und-heading` levels 1 to 6 map to `--und-type-heading-1` .. `--und-type-heading-6` (h4 is 14 px semibold). `und-divider` has no outer margin; space it with the layout around it.
  - `und-token` is 24 px with the inner radius; `und-nav-icon` is 32 px; `und-spinner` sizes are 14/20/24/36; the circle `und-skeleton` fits its host; `und-citation` numbers have no brackets; `und-code` has no chrome; `und-link` inherits its weight; `und-blockquote` has a 2 px rule.
  - `und-dialog` shows no focus ring when opened by pointer or script and has a 12 px header inset. `und-toaster` picks up toasts added before `und-toast` was defined. A ghost or link `und-button` slotted into a toast takes the toast's ink (white on the default inverted card).
  - Tabs, tab menu, nav items, pagination and menus use 32 px rows with a 20 px line and medium labels; `und-stepper` fits five steps in one row.
- 65c54f7: **Forms A are restyled.** `checkbox` and `checkbox-list`: 6 px box radius, a 14 px check (1.5 stroke on a 10 grid), no mark drawn while unchecked; list rows are square with a hairline divider and an 8 px gutter, and a description now centres the control across both lines. `radio`, `radio-group` and `radio-list`: 4 px gap under the label, 8 px between options, no gap between a label and its description, and `radio-list` rows are bare (padding, radius and hover are opt-in through `--und-radio-list-padding`, `--und-radio-list-radius`, `--und-radio-list-hover`). `segmented-control`: a 4 px track inset with 2 px between segments. `file-input` is one 32 px row with an upload icon and "Drag files here or click to browse" (the native input covers it invisibly, so keyboard, forms and drops are unchanged). `number-input` steppers use a 1.5 stroke in the muted icon colour. `selectable-card` padding is 12 px. `form-field` styles a bare native `input`, `select` or `textarea` placed straight inside it. `indicator` uses the inner radius.
- 5177823: **Select, combobox, multi-select, typeahead, tokenizer, date and time fields, calendar and power search are restyled.** Field boxes are 32px high with a 20px line, a 16px chevron (a clip-path glyph, no image) and the shared hover and focus ring. The listbox, calendar popover and power-search tokens use 12px corners, the low shadow and no border; options are 32px rows with 10px corners, a `--und-bg-hover` active fill and a trailing check, and `und-multi-select` options lead with a 24px checkbox. The single select opens with its chosen row over the trigger when the list fits. The calendar button of `und-date-input` and `und-date-range-input` leads the field, `und-time-input` shows a clock, and `und-date-time-input` keeps one label for both parts. An empty `und-date-range-input` reads "Select date range" until focused (new `placeholder` property, default from the `selectRange` date string). An `<option hidden>` in `und-select` is a placeholder row that is not listed, and `<option selected>` children of `und-tokenizer` are its first tokens. `und-typeahead` drops the chevron.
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
- 6216287: **Neutral is the default theme** (it was Nabh). Un-themed pages now get black and `#474747` text, a near-black `#1b1b1b` accent, 6, 10 and 12 px radii, new status colours and shadows, a 3 px focus offset, a 125 ms fast duration and Figtree. `@und-ui/tokens/css/base.css` and `css/tokens.css` carry Figtree's `@font-face` rules (`font-display: swap`); the font files ship in `@und-ui/tokens/fonts/`. Nabh stays available: load `css/themes/nabh.css` and set `data-und-theme="nabh"`. SwiftUI, Compose, Flutter and React Native default to Neutral too.
  
  In the palette themes the component-facing text roles read the element type scale: `--und-text-body-md-*` and `body-sm` 14/20, `label-md` 14/20, `caption` 12/20, `heading-sm` 17/24, `heading-md` 20/28, `heading-lg` 24/32. Component hosts (and the `@und-ui/css` component roots) now set the body face, size, line height and text colour themselves instead of inheriting the page's; inline text elements and layout primitives still inherit.
- 988d810: **Parity round 2: app shell, navigation, tabs and pagination are restyled.**
  
  - `und-app-shell` takes `variant="elevated"` (`.und-app-shell--elevated`): the panel sits on the page wash at a side nav's width and the main area is a raised surface, rounded at its leading corner under a header. The wide layout's panel and main row now fills the shell height.
  - `und-side-nav-heading` takes `variant="title"` (`.und-side-nav__heading--title`) and an `icon` slot for an app heading. Side nav icons are 16 px.
  - `und-top-nav` has `start` and `end` slots (parts `start`, `end`; `.und-top-nav__start`, `.und-top-nav__end`) for the product name and trailing actions.
  - `und-tabs` and `und-tab-menu`: the rail under a horizontal list is opt-in with the new `divider` attribute (`.und-tabs--divider`, `.und-tab-menu--divider`); the geometry is unchanged.
  - `und-resize-handle` shows its grab pill at rest; `hover-pill` restores the hover, focus and drag only pill.
  - `und-citation` has an `icon` slot for the label variant.
  - `und-pagination`: 20 px chevrons in square previous and next buttons, 8 px dots in the accent color, unpadded status text and an en dash in the default count label.
  - `und-nav-icon` glyphs are 16 px; the dialog close icon is 16 px; a table in a card bleeds under the card border; a bare table has no border width.

## 0.3.2

### Patch Changes

- e4edcdf: Fix `und-toast` so the `info`, `success` and `warning` tones render their status colours (background, border, icon and text), not only `danger`. Fix `und-switch` and `und-checkbox` (and `und-selectable-card`) so the `default-checked` attribute sets the initial checked state, and a form reset restores it.

## 0.3.1

### Patch Changes

- und-carousel (`layout="scroll"`): paging state (current slide, previous/next availability) updates right after render and on every next/previous call, without waiting for a rendered frame, so it is correct even when a cold WebKit delays its first frame. Native: the Swift package now reports its real version (`UndUI.version`).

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
- 3452e97: New components ported from Astryx (visual design MIT, (c) Meta Platforms, Inc.):
  
  - `und-indicator` (`.und-indicator`): the decorative checkbox box, radio circle or check mark, for building custom selectable rows with the same visuals as the built-in controls. Always `aria-hidden`; the owning control keeps role, name and state.
  - `und-item` (`.und-item`): the universal row of marker, start content, label, description and end content; static, a button or a link, with selected, highlighted and disabled looks, densities, truncation and first-line alignment.
  - `und-layout` (`.und-layout`): header, start panel, content, end panel and footer regions with scroll containment, `content-width` alignment and dividers.
  - `und-nav-icon` (`.und-nav-icon`): the circular accent badge around a navigation logo icon.
  - `und-nav-item` (`.und-nav-item`): a navigation link or button row with the current-page state.
  - `und-nav-menu` and `und-nav-menu-item`: the menu inside a navigation heading popover, with roving focus, typeahead and `und-close`.
  - `und-toggle-button` (`.und-toggle-button` modifier of `.und-button`): a ghost button with a pressed state; `und-toggle-button-group` now accepts it as an item.
  - `und-snap-paging` (`.und-snap-paging`): a scrolling row that moves one view or one item per flick.
  - `und-swipe` and `und-swipe-action`: a row that uncovers actions on a touch or trackpad swipe.
- 0a064e0: Add `und-power-search`: structured search with free text and filter tokens (field, operator, value),
  step-by-step suggestions, a `status:open priority>=2` query syntax (`parsePowerSearchQuery` and
  `formatPowerSearchQuery` are exported), editable and removable tokens, read-only filters, a clear
  button and form association (the form value is the query text).
- 9330d99: `und-icon` gets a `filled` attribute (`.und-icon--filled` in `@und-ui/css`) that fills the shapes with the icon color, for solid glyphs such as rating stars. The course-detail template draws its stars with it, and the editor and file-explorer templates disable their history buttons with plain `disabled` now that `und-button` re-enables correctly.
- fd510a3: Lighter. `@und-ui/css` now ships minified (all layers about 35 kB gzip, was 61 kB) and core's style templates drop their line breaks and last semicolons. Nabh's modal scrim is neutral black (50% light, 80% dark). `und-top-nav` paints a translucent surface bar with a backdrop blur (`--und-top-nav-bg`). `und-mobile-nav` opens a 320px panel with a 48px divided header and an 8px inset. `undConfirm()`/`undAlert()` keep the message right under the title. The lightbox caption band is two lines tall whatever the caption. The listbox and native select picker paint the popover surface instead of the scrim, the button press layer reads a declared motion token, and the `.und-metadata-list` twin matches the element's 400 label weight (`--und-metadata-list-label-weight`).
- 059ae23: Button: the default variant is now `secondary` (neutral fill, default text colour). `und-button` and `und-icon-button` with no `variant` attribute, and a bare `.und-button`, no longer render the filled accent. Set `variant="solid"` (or `primary`) / `.und-button--solid` to keep the old look. `tone` now only affects the `solid`, `soft`, `outline`, `ghost` and `link` variants. The button sizes and radius read the real `--und-size-element-sm/md/lg` and `--und-radius-element` tokens instead of the never-defined `--und-button-element-*` hooks, and calendar, segmented-control and token read the existing `--und-text-label-*` tokens.
- 5bdd764: Overlays, navigation and data components gain options. New: `und-resize-handle` grab pill and `reverse`; `und-layout` `start-resizable` and `end-resizable` panels; `und-hover-card` dashed `indication`; `und-nav-menu` `heading`; `und-breadcrumb` slash `separator`; `und-pagination` `variant` (`dots`, `compact`, `count`); `und-chat-layout` `density`; headless column visibility on `und-table` (`hidden-columns`, `columns`, `setColumnHidden()`); `und-scroll-area` scroll-state container. Hover, pressed, radius and element-size values now come from the `--und-bg-hover`, `--und-bg-pressed`, `--und-radius-element`, `--und-radius-container` and `--und-size-element-*` tokens.
  
  Also: `und-table` renders in a rounded card (`bare` attribute and `.und-table-scroll--bare` opt out); stepper and tab indicators are neutral by default; `und-select` custom mode fires `input` and `change` on the inner select so both modes bubble identically; CSS twins gain the pagination dots/status markup; command palette, menu, side-nav, top-nav, markdown, tree-list and metadata-list match the new geometry and type.

## 0.2.0

### Minor Changes

- 65ac9f4: Add the chat kit and companions: `und-chat-layout` (a `role="log"` frame with stick-to-bottom, a jump button and a streaming-aware live region), `und-chat-message` (author, time, status, tool calls, sources, `appendText()` streaming), `und-chat-composer` (IME-safe, auto-growing, send and stop), `und-citation`, `und-markdown` (a safe Markdown subset built with DOM APIs, never HTML strings), `und-collapsible` (shares the accordion styles, with a `.und-collapsible` CSS twin), `und-carousel` (APG carousel, rotation off by default) and `und-timer`.
- 4ba1275: Add the content and typography components: `und-heading`, `und-text`, `und-kbd`, `und-code`, `und-blockquote`, `und-code-block` (copy button, wrap toggle, line numbers, highlight hook), `und-list` and `und-list-item`, `und-metadata-list` and `und-metadata-item`, `und-empty-state`, `und-status-dot`, `und-timestamp`, `und-thumbnail`, `und-icon` (with `registerIcons`), `und-banner` and `und-info-tip`. All but `und-timestamp` and `und-info-tip` have a CSS-only twin in `@und-ui/css`.
- b70cc92: Add data entry and data display components. New `und-token`, `und-tokenizer` (tag input with suggestions and one form entry per token), `und-multi-select` (multiple-choice select with tokens or a count) and `und-typeahead` (async search suggestions over `und-combobox`, with an abortable `und-search`). `und-table` gains row selection (select-all with indeterminate state and a `selection` slot), column resize with separator handles, a sticky first column, expandable and tree rows, and an exported `sortData` helper. `@und-ui/css` adds `.und-token`, `.und-multi-select` and the matching `.und-table` modifiers.
- 33235fe: Add the date and time components: `und-calendar` (month grid with roving focus, min/max, disabled dates, single and range selection, several months, RTL and `Intl` names), `und-date-input` (locale-aware text field with a calendar popover and an ISO `YYYY-MM-DD` value), `und-date-range-input`, `und-time-input` (12 or 24 hour from the locale, `HH:MM` value) and `und-date-time-input` (local `YYYY-MM-DDTHH:MM` value, no time zone conversion). `@und-ui/css` gains `date-field.css` for the calendar button, popover and range and date-time layout.
- 208793f: Add the wave 2 input components: `und-button-group`, `und-toggle-button-group`, `und-toolbar`, `und-segmented-control` (with `und-segmented-control-item`), `und-checkbox-list`, `und-radio-list`, `und-number-input`, `und-file-input`, `und-input-group`, `und-clickable-card`, `und-selectable-card` and `und-stepper` (with `und-step`). The form-associated ones keep a real native control in the light DOM and work with the same `label`, `description`, `error` and `required` attributes as `und-text-field`. Each has a CSS twin in `@und-ui/css` where it can work without JavaScript, and replaceable built-in strings (`setNumberInputStrings`, `setFileInputStrings`, `setStepperStrings`, `setToggleButtonGroupStrings`, `setCheckboxListStrings`).
  
  `und-radio-group` and `und-radio` gain `itemSelector`, `lightStyles` and `block` statics so that `und-radio-list` and `und-segmented-control` extend them instead of duplicating them, and `und-card` gains two protected hooks (`isInteractive`, `renderControl`) for `und-clickable-card`'s button mode. Existing behaviour does not change.
- 10c6fca: Add the layout primitives: `und-stack` (row or column with token gaps), `und-grid` and `und-grid-item` (responsive columns and spans), `und-center`, `und-aspect-ratio`, `und-section` (a named region landmark when labelled), `und-scroll-area` (focusable only when it overflows, with edge fades), `und-app-shell` (banner, side panel, main and footer landmarks with a skip link and a collapsible panel), `und-form-layout` (label and field columns that stack on narrow containers) and `und-resize-handle` (a keyboard and pointer window splitter). Every one except the resize handle has a CSS-only twin in `@und-ui/css`.
- 84e6cba: Load only what you use. `@und-ui/core/autoloader.js` loads only the `<und-*>` elements a page uses,
  from a map generated from the Custom Elements Manifest, and `dist/cdn/` is a self-contained build
  for `<script>` tags and static hosting (one shared runtime, no bare imports). `@und-ui/css` has one
  standalone file per component (`@und-ui/css/button.css`) and `base.css` now declares the layer
  order. The React, Vue and Angular wrappers have per-component subpaths (`@und-ui/react/button`).
  See docs/performance.md.
- 7020662: Add the navigation components: `und-side-nav` (with section, heading and item, collapsible rail), `und-top-nav` (with item and menu, disclosure dropdowns and mega menu), `und-mobile-nav`, `und-outline`, `und-overflow-list`, `und-tree-list` (with `und-tree-item`) and `und-tab-menu`. CSS twins ship for side-nav, top-nav, outline and tab-menu.
- 9a11158: Add overlays and menus: `und-more-menu`, `und-context-menu` (right-click, long press, Shift+F10 and the Menu key), `und-hover-card`, `und-command-palette` (filtered command list with an opt-in Ctrl or Cmd+K), `und-bottom-sheet` (snap points, swipe to dismiss, modal or non-modal), `und-lightbox`, and the promise helpers `undConfirm()` and `undAlert()` (`@und-ui/core/alert-dialog.js`). `und-menu` gains hover intent for submenus (a safe triangle toward an open submenu), and `und-dialog` gains overridable `renderContent()` and `requestOpen()` hooks for subclasses.

### Patch Changes

- 5ff3b4c: Pagination: the ellipsis list item is now `aria-hidden` (the `<li>`, not only its text), so assistive technology no longer announces an empty list item between page runs. The `.und-pagination` markup in the CSS docs uses the same pattern.

## 0.1.0

### Minor Changes

- `und-combobox` and `und-select` now expose their description, error and invalid state: aria-labelledby and aria-describedby from the host (as set by `und-form-field`) are mirrored onto the inner control, and both gain `description` and `error` properties. The `label` property now renders a visible label, as on `und-text-field`. `und-select` keeps a `value` set before its `<select>` child exists, and its custom listbox never grows taller than the viewport.
- c6f8109: Add the Phase C form controls: `und-form-field` (with `validateForm()` error summary helpers), `und-text-field`, `und-textarea` (auto-resize), `und-checkbox` (tri-state), `und-radio-group` + `und-radio`, `und-switch` and `und-slider` (single and range). Native inputs, labels, descriptions and errors live in the light DOM, so autofill, password managers, constraint validation, form reset and IME input work natively. Matching `.und-*` classes ship in `@und-ui/css`. The Vue wrappers support `v-model`, and `@und-ui/angular/forms` adds `ControlValueAccessor` directives.
- f7f67c3: First release of the web foundation.
  
  - `@und-ui/core`: the `UndElement` base class on Lit 3, shared controllers (ids, roving tabindex, typeahead, focus scope, dismissable layers, positioning, live announcements, locale direction), `und-button` and `und-visually-hidden`, and the Custom Elements Manifest (`custom-elements.json`) as the public API contract. Each element has its own entry point (`@und-ui/core/button.js`), and `@und-ui/core/all.js` registers every element. Components render on the server through Lit SSR.
  - `@und-ui/css`: the JavaScript-free layer in `@layer und.*` cascade layers, with `.und-*` classes for server-rendered HTML and `:not(:defined)` styles that keep the web components readable before they load.
  - `@und-ui/react`, `@und-ui/vue`, `@und-ui/angular`, `@und-ui/svelte` and `@und-ui/solid`: wrappers and type declarations generated from the Custom Elements Manifest.
- 76ce4b4: Phase B primitives.
  
  - `und-button`: link mode (`href`, `target`, `rel`, `download`; unsafe URLs rejected), toggle buttons (`toggle`, `pressed`, cancelable `und-pressed-change`), invoker commands (`command`, `commandfor`) across the shadow boundary, and `disabled-focusable`. Colors now read the semantic tokens (`accent.*`, `status.*`, `bg.*`, `fg.*`, `focus.*`), so tones look as designed in every theme. The button hook properties changed: `--und-button-tone`, `--und-button-tone-hover`, `--und-button-on-tone`, `--und-button-tone-text`, `--und-button-tone-subtle`, `--und-button-tone-subtle-hover` and `--und-button-tone-border`.
  - New elements: `und-icon-button`, `und-link`, `und-divider`, `und-badge`, `und-spinner`, `und-progress` (linear and circular, indeterminate), `und-skeleton`, `und-avatar`, `und-avatar-group` and `und-card`, each with a CSS-only twin in `@und-ui/css` and generated framework wrappers.
- 15404ad: Phase D overlays.
  
  - `und-dialog` (modal and non-modal, alert variant) and `und-drawer` on the native `<dialog>`, with `--und-open`/`--und-close`/`--und-toggle` invoker commands.
  - `und-popover` on the Popover API (native `popovertarget` and `commandfor` invokers), with CSS anchor positioning and a lazy Floating UI fallback.
  - `und-tooltip` on hover and keyboard focus (WCAG 1.4.13), added to the trigger's description.
  - `und-menu` with `und-menu-item`, `und-menu-group` and `und-menu-separator`: APG menu button with checkbox and radio items and submenus.
  - `und-toast` and `und-toaster` with the `toast()` helper, an F8 hotkey and live-region announcements.
  - CSS-only `.und-dialog`, `.und-popover` and `.und-tooltip`.
  - Fixes: Escape in a nested layer no longer closes the layer below; positioning follows RTL and recovers from engine placement bugs.
- 6b8af4b: Add und-select, und-combobox, und-alert, und-accordion, und-tabs (with und-tab and und-tab-panel), und-breadcrumb (with und-breadcrumb-item), und-pagination and und-table, with their `@und-ui/css` twins and generated framework wrappers.

### Patch Changes

- bd36d9b: Smaller bundles, same behaviour. The build minifies the CSS inside `css` templates, and `und-select`, `und-combobox`, `und-form-field` and `und-radio-group` no longer bundle the `UndFieldElement` base class they never extend (the shared field helpers moved to their own module). `und-select` and `und-combobox` adopt the field-part styles without the error-summary styles; `showErrorSummary()` now adopts the error-summary styles itself, so a summary is styled in any form. The manifest lists `setFieldStrings()` and `getFieldStrings()` under the new helpers module; the package exports are unchanged.
- 4681920: Toasts reserve scroll space so focused elements are not hidden under them, anchored overlays hand over to Floating UI (size and flip) when CSS anchoring would leave them outside the viewport, and modal dialogs wrap Tab explicitly so Firefox reaches the close button and WebKit skips the dialog element.
- fc18e73: Security hardening. Invoker commands (`command`/`commandfor`) now fall back to a small built-in implementation instead of `invokers-polyfill` (no `oncommand`, no `new Function`, no prototype patches). `und-progress` sets its fill through the CSSOM, so it works under a strict `style-src`. URLs on `href` and `src` go through a scheme allowlist (opt in to more with `setAllowedUrlSchemes()`), and `rel="noopener noreferrer"` is added for any target other than `_self`, `_parent` or `_top`. The toaster stays hidden while a modal dialog is open. `setFieldStrings()` reads only its known keys, and `@und-ui/email` looks themes up by own key only.
