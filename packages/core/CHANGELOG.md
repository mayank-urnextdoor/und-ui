# @und-ui/core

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
