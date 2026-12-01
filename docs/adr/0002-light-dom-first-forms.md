# 0002. Light-DOM-first form controls and same-tree accessibility

- Status: Accepted
- Date: 2026-12-01

## Context

ID references (`for`, `aria-labelledby`, `aria-describedby`, `aria-controls`, `aria-activedescendant`, `aria-errormessage`, `commandfor`) do not cross shadow boundaries. A consumer's `<label for>` cannot reach an input inside a shadow root, external descriptions do not reach the inner control, and autofill and password managers handle shadow inputs inconsistently. Reference Target (`shadowRoot.referenceTarget`) shipped in Chrome 152 but is behind flags in Firefox and Safari and is not part of Interop 2026, so it cannot be relied on.

## Decision

- **Form controls** (text field, textarea, native-mode select, checkbox, radio, switch, slider): the native `<input>`, `<label>`, hint and error elements live in **light DOM**, slotted or rendered there by the component. Shadow DOM holds only chrome (borders, icons, layout). Consumer `<label for>`, `aria-describedby`, autofill and browser translation keep working. `ElementInternals` form value and validity are used on the host only where there is no native inner control (custom select, combobox).
- **Light-DOM styling** is organised with CSS cascade layers `@layer und.*` (for example `und.tokens`, `und.base`, `und.components`) and every class carries the `und-` prefix, so consumer styles win without `!important` and nothing collides with application classes.
- **Composite widgets** (tabs, accordion, menu, radio group, breadcrumb, pagination): items are light-DOM child elements. The parent sets roles and states on each child host via `ElementInternals` (`internals.role`, `ariaSelected`), and relationships between light-DOM siblings via element reflection, which works because they share a tree.
- **Combobox and custom select**: input and options live in the same tree.
- **Overlays** (dialog, drawer, popover, menu surface): the surface lives in the component's shadow root, and its title and description wrappers are in the **same shadow root**, so labelling references stay in one tree.
- **`referenceTarget`** is applied as a **progressive enhancement** behind feature detection. It is harmless where unsupported and is never required for correctness.
- **`und-button` exception**: the button deliberately keeps a native `<button>` inside its shadow root. A button takes its name from its own content and has no external label relationship, so the cross-root problem does not apply. Icon-only buttons use a `label` attribute forwarded to the inner button. Submit and reset go through the host's `ElementInternals` form (`internals.form.requestSubmit()` / `reset()`), because a shadow `<button type=submit>` does not submit an outer form.

## Consequences

- Consumer CSS can reach light-DOM inputs, so component styles must be layered and prefixed to stay predictable.
- Components create light-DOM nodes, so IDs must be unique per instance; the id controller generates SSR-stable ids.
- A dedicated cross-root accessibility test suite asserts accessible names and descriptions in Chromium, Firefox and WebKit.

## Alternatives considered

- Everything in shadow DOM with `delegatesFocus` and ARIA copying through `ElementInternals`: rejected because external labelling, autofill, label translation and virtual-cursor behaviour degrade.
- Depending on `referenceTarget`: Chrome-only in 2026.
- Hidden native input proxies: only as a fallback for engine-specific label bugs.

## Note (2026-12-02): roles and ARIA states are host attributes

The decision above says composite parents set roles and states through `ElementInternals` (`internals.role`, `ariaSelected`). The implementation sets them as **attributes on the host element** instead, for example `role="tab"` with `aria-selected` on `und-tab`, `role` with `aria-checked` and `aria-expanded` on `und-menu-item`, and `role="radiogroup"` with `aria-required` on `und-radio-group`.

The reason is test tooling. axe-core and Playwright's accessibility snapshots cannot see a role or state that exists only in `ElementInternals`. With internals-only semantics, axe checks the wrong roles and the cross-root suite cannot assert them. Host attributes are read the same way by every engine, by assistive technology and by test tooling.

Consequences:

- Some components set a default role only when the author has not set one (`defaultRole()` in `packages/core/src/internal/overlay.ts`). Others, such as `und-tab`, always set it. ARIA state attributes belong to the component and are overwritten on update.
- The attributes show up in the DOM and in server-rendered HTML. That is accepted.
- `ElementInternals` is still used for form values and validity where there is no native inner control (custom select, combobox), for form submit and reset from `und-button`, and for custom states (`:state(...)`).
- The rest of this ADR stands. Moving roles back into `ElementInternals` once test tooling can read them would be a new decision with its own ADR.

## References

- Component and quality research: shadow DOM accessibility pitfalls and the UND UI architecture decision; web platform primitives.
- Architecture research: accessibility across shadow boundaries.
- Chrome guidance on accessible web components: https://developer.chrome.com/docs/modern-web-guidance/guides/html/accessible-web-components
- Reference Target explainer: https://blogs.igalia.com/alice/reference-target-having-your-encapsulation-and-eating-it-too/
