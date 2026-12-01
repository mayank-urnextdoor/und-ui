# 0005. Browser support policy

- Status: Accepted
- Date: 2026-12-01

## Context

A fixed browser version list goes stale. Browserslist supports Baseline queries natively, including downstream Chromium browsers such as Samsung Internet. The features UND UI depends on (custom elements, constructable stylesheets, form-associated custom elements, `<dialog>`, container queries, OKLCH, `color-mix()`, Declarative Shadow DOM) are Baseline widely available. Newer features (Popover API, invoker commands in older Safari, CSS anchor positioning, `referenceTarget`, View Transitions) are not.

## Decision

- The hard floor is **Baseline widely available**, expressed as the browserslist query `baseline widely available with downstream`.
- **Internet Explorer is not supported**, and no IE-specific work is done.
- Features newer than the floor are progressive enhancements behind `@supports` or JavaScript feature detection, always with a working fallback.
- Invoker commands (`command` / `commandfor`) fall back to a small built-in implementation (`utils/invoker-commands-fallback.ts`), **imported lazily only when the feature is unsupported**, so supporting browsers never download it, and only by the elements that use invokers (button, dialog, drawer, popover). It has no `oncommand` attribute support, no `eval` and patches no built-in prototypes or globals.
- Positioning uses **CSS anchor positioning** when `CSS.supports('anchor-name: --a')` (and the needed sub-features) are available, with a lazily loaded **`@floating-ui/dom`** fallback.
- **Graceful baseline** for older browsers: components load via `<script type="module">`, which very old browsers ignore without errors. Content stays in light DOM, and the CSS-only layer styles `:not(:defined)` tags and native elements, so pages remain unstyled-but-usable (readable, native form posts work) with no JavaScript errors.

## Consequences

- The support window updates itself as Baseline moves.
- Every enhancement needs a fallback path and a test in at least one engine without it.
- Feature data can conflict between sources (anchor positioning is one example); anything not widely available stays an enhancement, and status is re-checked each release.

## Alternatives considered

- "Last 2 versions" lists: easy to state, quickly outdated, inconsistent across tools.
- Global polyfill bundles: extra bytes for every user.
- Supporting IE or pre-module browsers with transpiled bundles: high cost, negligible audience.

## References

- Architecture research: browser support policy.
- Component and quality research: web platform primitives (status as of Dec 2026).
- Baseline in browserslist: https://web.dev/articles/use-baseline-with-browserslist
- web-features explorer: https://web-platform-dx.github.io/web-features-explorer/
