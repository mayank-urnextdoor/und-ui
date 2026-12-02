# @und-ui/angular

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
