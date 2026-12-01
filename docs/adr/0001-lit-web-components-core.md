# 0001. Lit web components as the web core

- Status: Accepted
- Date: 2026-12-01

## Context

UND UI must serve React, Vue, Angular, Svelte, Solid, Astro and plain server-rendered HTML (PHP, Django, Rails) with one implementation. Framework-specific cores (React Aria, Radix) serve one framework only. Large design systems have moved to standards-based custom elements: Shopify Polaris, Microsoft Fluent UI Web Components 3, IBM Carbon Web Components, Web Awesome and Ionic. React 19 passes the Custom Elements Everywhere tests.

Among authoring options, Lit 3 is stable on the 3.x line and widely adopted; Stencil 5 is mid-transition, FAST is Microsoft-centric, and vanilla custom elements would mean rebuilding reactivity, templating and SSR.

## Decision

- The web core is Custom Elements v1 with Shadow DOM, authored in **Lit 3** (`lit@^3`).
- Lit usage sits behind a thin **`UndElement`** base class (`packages/core/src/base/UndElement.ts`) that owns definition guards, event helpers, custom states, `ElementInternals` access and the `referenceTarget` enhancement. A future Lit major or a different base is then a contained migration.
- Reusable behaviour lives in Lit reactive controllers (roving tabindex, typeahead, dismissable layer, focus scope, positioner, live announcer, id, locale and direction).
- The **Custom Elements Manifest** (`custom-elements.json`, produced by `@custom-elements-manifest/analyzer` from JSDoc) is the public API contract. CI fails when it drifts from source or changes without a changeset.
- Framework adapters are **generated from the CEM**, never hand-written: React 19 wrappers, Vue 3 components and types, Angular standalone directives, Svelte 5 element types and Solid JSX types.
- Public properties are declared on the class so React 19 sets them as properties; custom events use lowercase `und-` names and are `bubbles` and `composed`.

## Consequences

- One implementation covers every framework and server-rendered stack.
- SSR depends on `@lit-labs/ssr` (still Labs). Components must render meaningful light-DOM content before upgrade so SSR stays optional.
- Generated wrappers require a codegen step in the build and a drift check in CI.
- Shadow DOM accessibility limits apply; see ADR 0002.

## Alternatives considered

- Framework-specific core (React Aria, Radix): best-in-class for one framework, no coverage for the rest.
- Stencil 5: compiler with output targets, but the major version is in release-candidate flux.
- FAST Element: powers Fluent, smaller ecosystem.
- Vanilla custom elements: no dependencies, but reactivity, templating and SSR would be rebuilt by hand.
- Hand-written wrappers: drift from the component API over time.

## References

- Architecture research: web core technology, authoring options (2026 status), wrappers from the Custom Elements Manifest.
- Lit: https://lit.dev/
- Custom Elements Manifest analyzer: https://custom-elements-manifest.open-wc.org/
- React custom element support: https://react.dev/reference/react-dom/components#custom-html-elements
