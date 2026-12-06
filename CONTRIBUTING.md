# Contributing to UND UI

Thanks for helping. UND UI is pre-alpha, so expect APIs and tooling to change.

## Setup

Requirements: Node 22.12 or newer, Git, and pnpm through Corepack. `package.json` pins the pnpm version, and `corepack enable` is what makes that pinned version run.

```sh
corepack enable
pnpm install
pnpm --filter @und-ui/core exec playwright install chromium firefox webkit
pnpm build
```

Times on a normal laptop: `pnpm install` takes about 3 to 10 minutes and a cold `pnpm build` about 4 minutes (the tokens package is the slowest part). `pnpm install` ends with "Packages awaiting approval: @solidjs/web, solid-js". This is expected. You do not need to approve them for building or testing, so do not run `pnpm approve`.

## Commands

| Command              | What it does                                                                          |
| -------------------- | ------------------------------------------------------------------------------------- |
| `pnpm build`         | Builds every package through Turborepo (core, then CEM, then generated wrappers, CSS) |
| `pnpm lint`          | ESLint (flat config, Lit and WC rules), Stylelint, spec validation                    |
| `pnpm typecheck`     | TypeScript strict across all packages                                                 |
| `pnpm test`          | Vitest browser mode on Chromium, Firefox and WebKit, plus Node SSR and codegen tests  |
| `pnpm test:chromium` | Browser tests on Chromium only (fast local loop)                                      |
| `pnpm size`          | size-limit budgets (core runtime 10 kB gz, button 4 kB gz)                            |
| `pnpm cem:check`     | Fails if `custom-elements.json` or generated wrappers differ from the committed files |
| `pnpm specs:check`   | Validates `specs/components/*.yaml` against the JSON Schema                           |
| `pnpm changeset`     | Adds a changeset describing your user-facing change                                   |
| `pnpm check`         | Runs all of the above; this is the local quality gate                                 |

## Repository layout

```
packages/core        Lit web components, controllers, utils, custom-elements.json
packages/css         CSS-only layer (@layer und.*, .und-* classes, :not(:defined) styles)
packages/tokens      Design tokens (placeholder; DTCG + Style Dictionary later)
packages/react|vue|angular|svelte|solid   Wrappers generated from the CEM
packages/tailwind    Tailwind v4 preset (placeholder)
native/*             Flutter, SwiftUI, Compose, React Native (placeholders)
packages/cli         The `und` CLI; packages/cli/templates holds the page templates
specs/               Per-component YAML specs + JSON Schema
tests/               Shared test utilities (@und-ui/test-utils)
tools/               Codegen and repository checks
docs/adr/            Architecture decision records
```

## Generated code

The Custom Elements Manifest (`packages/core/custom-elements.json`) is the public API contract. It is produced by `@custom-elements-manifest/analyzer` from JSDoc in `packages/core/src`. Wrappers for React, Vue, Angular, Svelte and Solid are generated from it by `tools/codegen` into each package's `src/generated` directory.

- Do not hand-edit `custom-elements.json` or anything under `src/generated`. Change the component source or the generator, then run `pnpm build` and commit the regenerated files.
- CI runs `pnpm cem:check` and fails when the committed CEM or wrappers drift from the source, or when the CEM changes without a changeset.

## Commits and pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat(button): ...`, `fix(core): ...`, `docs: ...`).
- Sign off your commits (`git commit -s`) to certify the [Developer Certificate of Origin](https://developercertificate.org/). DCO is recommended now and may become required.
- Add a changeset (`pnpm changeset`) for any user-facing change.
- New components, breaking changes and new platform targets need an RFC first. Until an `rfcs/` folder exists, open a "New component proposal" issue.

## Per-component quality gate

A component must pass this gate before it is marked stable. Every box needs evidence: a link to a test, report or screenshot.

**API and engineering**

- [ ] RFC approved (new components) and API reviewed against Open UI / APG / Base UI / React Aria naming
- [ ] Custom Elements Manifest entry complete (attributes, properties, events, slots, parts, CSS properties, custom states) with JSDoc descriptions
- [ ] Controlled and uncontrolled modes. Events are `composed`/`bubbles` and typed. Cancellable where appropriate
- [ ] Form-associated (if an input): value in `FormData`, `required`/validity/`reportValidity`, `formResetCallback`, `formStateRestoreCallback`, disabled via fieldset
- [ ] Wrappers generated and smoke-tested in React 19, Vue 3, Angular (current LTS), Svelte 5. Angular `ControlValueAccessor` for inputs
- [ ] SSR: renders via Lit SSR / DSD without errors. No hydration mismatch in Next.js/Nuxt/Angular SSR/SvelteKit fixtures. No `window` access at module scope
- [ ] Bundle size within budget (size-limit passes); tree-shakeable entry point
- [ ] No `innerHTML`/`unsafeHTML` of external content, no `style` attribute bindings (dynamic styles go through the CSSOM), no `eval`/`new Function`. Rendered and exercised in the strict CSP + Trusted Types suite (`tests/csp`, `trusted-types lit-html`; see SECURITY.md)
- [ ] Zero console errors and warnings in all engines; dev-mode warnings for misuse (missing label, etc.)

**Accessibility (automated)**

- [ ] Correct role/name/state per APG pattern, asserted via accessibility-tree snapshot in Chromium, Firefox, WebKit
- [ ] Every row of the APG keyboard table has an interaction test using real key events (including RTL arrow mirroring)
- [ ] Focus management tests: initial focus, return focus, no trap (except modal), focus visible
- [ ] axe-core: 0 violations (WCAG 2.2 A/AA + best-practice) across all documented states and variants, light and dark
- [ ] Labelling works with: `label` prop, consumer `<label for>` (or documented alternative), `aria-label`, `aria-labelledby`; description and error are announced (cross-root test)
- [ ] Contrast checks on tokens pass (4.5:1 text, 3:1 UI and focus) for every theme

**Accessibility (manual, recorded in the a11y report)**

- [ ] Screen readers: NVDA+Firefox, NVDA+Chrome, JAWS+Chrome, VoiceOver macOS+Safari, VoiceOver iOS+Safari, TalkBack+Chrome. Narrator+Edge for overlays and forms
- [ ] Windows forced colors (at least 2 contrast themes): all states distinguishable, focus visible
- [ ] 400% zoom / 320px reflow: no loss of content or function. Popovers fit. 200% text and text-spacing override do not clip
- [ ] `prefers-reduced-motion` and `prefers-reduced-transparency` honoured
- [ ] Touch: 24px minimum target (44px on coarse pointer); no drag-only interaction (2.5.7); works with mobile SR gestures
- [ ] Hover and focus content meets 1.4.13 (dismissible, hoverable, persistent), where applicable
- [ ] Focus not obscured by sticky or overlay UI (2.4.11)

**Internationalisation**

- [ ] RTL (Arabic/Urdu): layout mirrored, logical properties only, directional icons flipped
- [ ] Indic scripts (at least Devanagari, Tamil, Bengali): no clipping of matras or conjuncts; grapheme-safe truncation
- [ ] All internal strings localisable; numbers and dates via Intl; IME composition handled (text inputs, combobox)

**Visual and cross-platform**

- [ ] Visual regression baselines approved: 3 engines x light/dark x LTR/RTL x forced-colors (Chromium) x sizes/variants/states
- [ ] Native counterparts (where in scope) with snapshot tests: swift-snapshot-testing (incl. AX5 Dynamic Type), Roborazzi/Paparazzi (font scale 2.0, RTL), Flutter goldens + `meetsGuideline` checks
- [ ] CLS = 0 on load and hydration; `:not(:defined)` fallback styles

**Documentation**

- [ ] Docs page complete: when to use / not, live examples in all framework tabs, anatomy, keyboard table, SR notes, do/don't, API table from CEM, tokens, platform notes
- [ ] Changeset added with a user-facing description; migration notes if behaviour changed
- [ ] Status badge set; known issues (including AT bugs) listed and linked

## Code of conduct

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues privately as described in [SECURITY.md](SECURITY.md).
