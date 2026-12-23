# @und-ui/angular

## 0.5.1

### Patch Changes

- Updated dependencies [2bd12c3]
- Updated dependencies [1af83e1]
- Updated dependencies [bf9226d]
  - @und-ui/core@0.5.1
  - @und-ui/charts@0.5.1
  - @und-ui/richtext@0.5.1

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

### Patch Changes

- Updated dependencies [116a93f]
  - @und-ui/core@0.5.0
  - @und-ui/richtext@0.5.0
  - @und-ui/charts@0.5.0

## 0.4.0

### Minor Changes

- 988d810: **Parity round 2: app shell, navigation, tabs and pagination are restyled.**
  
  - `und-app-shell` takes `variant="elevated"` (`.und-app-shell--elevated`): the panel sits on the page wash at a side nav's width and the main area is a raised surface, rounded at its leading corner under a header. The wide layout's panel and main row now fills the shell height.
  - `und-side-nav-heading` takes `variant="title"` (`.und-side-nav__heading--title`) and an `icon` slot for an app heading. Side nav icons are 16 px.
  - `und-top-nav` has `start` and `end` slots (parts `start`, `end`; `.und-top-nav__start`, `.und-top-nav__end`) for the product name and trailing actions.
  - `und-tabs` and `und-tab-menu`: the rail under a horizontal list is opt-in with the new `divider` attribute (`.und-tabs--divider`, `.und-tab-menu--divider`); the geometry is unchanged.
  - `und-resize-handle` shows its grab pill at rest; `hover-pill` restores the hover, focus and drag only pill.
  - `und-citation` has an `icon` slot for the label variant.
  - `und-pagination`: 20 px chevrons in square previous and next buttons, 8 px dots in the accent color, unpadded status text and an en dash in the default count label.
  - `und-nav-icon` glyphs are 16 px; the dialog close icon is 16 px; a table in a card bleeds under the card border; a bare table has no border width.

### Patch Changes

- Updated dependencies [46812a8]
- Updated dependencies [65c54f7]
- Updated dependencies [5177823]
- Updated dependencies [9fc6cde]
- Updated dependencies [6216287]
- Updated dependencies [988d810]
  - @und-ui/core@0.4.0
  - @und-ui/richtext@0.4.0
  - @und-ui/charts@0.4.0

## 0.3.2

### Patch Changes

- Updated dependencies [e4edcdf]
  - @und-ui/core@0.3.2
  - @und-ui/charts@0.3.2
  - @und-ui/richtext@0.3.2

## 0.3.1

### Patch Changes

- Updated dependencies
  - @und-ui/core@0.3.1
  - @und-ui/charts@0.3.1
  - @und-ui/richtext@0.3.1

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
- 9330d99: `und-icon` gets a `filled` attribute (`.und-icon--filled` in `@und-ui/css`) that fills the shapes with the icon color, for solid glyphs such as rating stars. The course-detail template draws its stars with it, and the editor and file-explorer templates disable their history buttons with plain `disabled` now that `und-button` re-enables correctly.

### Patch Changes

- Updated dependencies [9eace7c]
- Updated dependencies [3452e97]
- Updated dependencies [2b6f90a]
- Updated dependencies [0a064e0]
- Updated dependencies [4b260ff]
- Updated dependencies [9330d99]
- Updated dependencies [fd510a3]
- Updated dependencies [059ae23]
- Updated dependencies [5bdd764]
  - @und-ui/core@0.3.0
  - @und-ui/charts@0.3.0
  - @und-ui/richtext@0.3.0

## 0.2.0

### Minor Changes

- 84e6cba: Load only what you use. `@und-ui/core/autoloader.js` loads only the `<und-*>` elements a page uses,
  from a map generated from the Custom Elements Manifest, and `dist/cdn/` is a self-contained build
  for `<script>` tags and static hosting (one shared runtime, no bare imports). `@und-ui/css` has one
  standalone file per component (`@und-ui/css/button.css`) and `base.css` now declares the layer
  order. The React, Vue and Angular wrappers have per-component subpaths (`@und-ui/react/button`).
  See docs/performance.md.

### Patch Changes

- Updated dependencies [5ff3b4c]
- Updated dependencies [65ac9f4]
- Updated dependencies [4ba1275]
- Updated dependencies [b70cc92]
- Updated dependencies [33235fe]
- Updated dependencies [208793f]
- Updated dependencies [10c6fca]
- Updated dependencies [84e6cba]
- Updated dependencies [7020662]
- Updated dependencies [9a11158]
  - @und-ui/core@0.2.0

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
- 657bdaf: Fix framework wrapper events, controlled state and validation display.
  
  - **Angular (breaking):** wrappers no longer declare `@Output()`s named after native DOM events (`input`, `change`). Angular bound `(input)` both to the output and to the native event, so every handler ran twice. Template bindings such as `(input)="..."` and `(change)="..."` keep working and now run once. Code that subscribed to the outputs in TypeScript (`textField.input.subscribe(...)`, `switch.change.subscribe(...)`) must listen to the element's native event instead, for example `fromEvent(elementRef.nativeElement, 'input')`. Custom events (`undOpenChange`, `undPressedChange`, ...) are still outputs.
  - **Angular:** new opt-in `UndControlError` directive in `@und-ui/angular/forms` (also in `UND_UI_FORMS`). `<und-text-field formControlName="name" [undControlError]="{ required: 'Enter your name' }">` sets the element's `error` while the control is invalid and touched (or its form was submitted), so the field shows the message and gets `aria-invalid`.
  - **React:** form control wrappers (`UndSwitch`, `UndCheckbox`, `UndTextField`, `UndSelect`, ...) are now truly controlled. When `checked` or `value` is set, a change the handler rejects (does not put into state) is undone, as on a React `<input>`.
  - **React:** event handlers receive `UndEvent<E, Element>`, so `event.currentTarget.value` needs no cast. Handlers typed with the plain DOM event still compile. The raw `<und-*>` tags are now typed in TSX (`UndIntrinsicElements`, merged into `React.JSX.IntrinsicElements`).
  - **Vue:** native listeners (`@click`, `@focus`, `@blur`, `@keydown`, ...) are declared as typed optional props on every wrapper, so they compile with `vueCompilerOptions.strictTemplates` even on wrappers with their own `emits`.

### Patch Changes

- Updated dependencies
- Updated dependencies [bd36d9b]
- Updated dependencies [c6f8109]
- Updated dependencies [f7f67c3]
- Updated dependencies [4681920]
- Updated dependencies [76ce4b4]
- Updated dependencies [15404ad]
- Updated dependencies [6b8af4b]
- Updated dependencies [fc18e73]
  - @und-ui/core@0.1.0
