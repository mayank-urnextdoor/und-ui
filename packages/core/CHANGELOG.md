# @und-ui/core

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
