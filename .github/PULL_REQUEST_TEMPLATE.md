## Summary

<!-- What does this change and why? Link related issues and RFCs. -->

## Checklist

- [ ] Changeset added (`pnpm changeset`) for user-facing changes
- [ ] `custom-elements.json` and generated wrappers regenerated with `pnpm build` and committed (`pnpm cem:check` passes)
- [ ] `pnpm check` passes locally

## Quality gate

Required for any component marked stable. An evidence link (test, report or screenshot) is required for each box when a component is marked stable. For experimental or infrastructure changes, tick what applies and mark the rest N/A.

**API and engineering**

- [ ] RFC approved (new components) and API reviewed against Open UI / APG / Base UI / React Aria naming
- [ ] Custom Elements Manifest entry complete (attributes, properties, events, slots, parts, CSS properties, custom states) with JSDoc descriptions
- [ ] Controlled and uncontrolled modes. Events are `composed`/`bubbles` and typed. Cancellable where appropriate
- [ ] Form-associated (if an input): value in `FormData`, `required`/validity/`reportValidity`, `formResetCallback`, `formStateRestoreCallback`, disabled via fieldset
- [ ] Wrappers generated and smoke-tested in React 19, Vue 3, Angular (current LTS), Svelte 5. Angular `ControlValueAccessor` for inputs
- [ ] SSR: renders via Lit SSR / DSD without errors. No hydration mismatch. No `window` access at module scope
- [ ] Bundle size within budget (size-limit passes); tree-shakeable entry point
- [ ] No `innerHTML`/`unsafeHTML` of external content, no `style` attribute bindings (dynamic styles go through the CSSOM), no `eval`/`new Function`. Rendered and exercised in the strict CSP + Trusted Types suite (`tests/csp`, `trusted-types lit-html`; see SECURITY.md)
- [ ] Zero console errors and warnings in all engines; dev-mode warnings for misuse

**Accessibility (automated)**

- [ ] Correct role/name/state per APG pattern, asserted via accessibility-tree snapshot in Chromium, Firefox, WebKit
- [ ] Every row of the APG keyboard table has an interaction test using real key events (including RTL arrow mirroring)
- [ ] Focus management tests: initial focus, return focus, no trap (except modal), focus visible
- [ ] axe-core: 0 violations (WCAG 2.2 A/AA + best-practice) across all documented states and variants, light and dark
- [ ] Labelling works with `label` prop, consumer `<label for>` (or documented alternative), `aria-label`, `aria-labelledby`; description and error announced (cross-root test)
- [ ] Contrast checks on tokens pass (4.5:1 text, 3:1 UI and focus) for every theme

**Accessibility (manual, recorded in the a11y report)**

- [ ] Screen readers: NVDA+Firefox, NVDA+Chrome, JAWS+Chrome, VoiceOver macOS+Safari, VoiceOver iOS+Safari, TalkBack+Chrome; Narrator+Edge for overlays and forms
- [ ] Windows forced colors (at least 2 contrast themes): all states distinguishable, focus visible
- [ ] 400% zoom / 320px reflow, 200% text and text-spacing override: no loss or clipping
- [ ] `prefers-reduced-motion` and `prefers-reduced-transparency` honoured
- [ ] Touch: 24px minimum target (44px on coarse pointer); no drag-only interaction; works with mobile SR gestures
- [ ] Hover and focus content meets 1.4.13, where applicable
- [ ] Focus not obscured by sticky or overlay UI (2.4.11)

**Internationalisation**

- [ ] RTL: layout mirrored, logical properties only, directional icons flipped
- [ ] Indic scripts (at least Devanagari, Tamil, Bengali): no clipping; grapheme-safe truncation
- [ ] Internal strings localisable; numbers and dates via Intl; IME composition handled

**Visual and cross-platform**

- [ ] Visual regression baselines approved (3 engines x light/dark x LTR/RTL x forced-colors x variants/states)
- [ ] Native counterparts (where in scope) with snapshot tests
- [ ] CLS = 0 on load and hydration; `:not(:defined)` fallback styles

**Documentation**

- [ ] Docs page complete (when to use, examples, anatomy, keyboard table, SR notes, do/don't, API from CEM, tokens, platform notes)
- [ ] Migration notes if behaviour changed
- [ ] Status badge set; known issues (including AT bugs) listed and linked
