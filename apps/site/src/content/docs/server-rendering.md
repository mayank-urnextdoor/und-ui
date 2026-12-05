---
title: Server rendering
description: "UND UI components render on the server through Lit SSR to Declarative Shadow DOM. What is tested, what your CSP needs, and options for PHP or Django."
group: Guides
order: 8
updated: 2026-12-02
---

UND UI components can render on the server through Lit SSR (`@lit-labs/ssr`) to Declarative Shadow DOM, and SSR smoke tests in Node check that they do. For server-rendered stacks without a Node renderer, such as PHP, Django or Rails, use the CDN autoloader or the CSS-only layer instead.

## What is tested?

The SSR tests in [`packages/core/test/ssr`](https://github.com/mayank-urnextdoor/und-ui/blob/main/packages/core/test/ssr) render components with `@lit-labs/ssr` in plain Node and check two things:

- the component renders to Declarative Shadow DOM without errors;
- no UND UI code touches browser globals (`window`, `document`, `navigator`, `localStorage`, `requestAnimationFrame`) at import or render time.

`pnpm test` runs these SSR tests before the browser tests. The accessibility suite also checks that components render readable HTML before JavaScript runs.

## What should I know before using it?

- **Lit SSR is still a Labs package.** UND UI's SSR path depends on `@lit-labs/ssr`. Components render meaningful light-DOM content before upgrade so SSR stays optional ([ADR 0001](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/adr/0001-lit-web-components-core.md)).
- **Stable ids.** Form controls create light-DOM nodes, and the id controller generates SSR-stable ids so `aria-describedby` references match after hydration ([ADR 0002](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/adr/0002-light-dom-first-forms.md)).
- **Styles and CSP.** Lit SSR emits each component's styles as `<style>` elements inside the declarative shadow DOM. A strict `style-src` blocks them until the components hydrate, so SSR pages need `style-src 'unsafe-inline'` or the hashes of those `<style>` blocks. Client-rendered pages do not need this. See [Security and CSP](/docs/security-and-csp).
- **Icons** draw on the client after registration, so server-rendered pages show an empty, fixed-size box until the script runs ([Icons](/docs/icons)).
- **Framework SSR.** For React, Vue and Angular, the per-component wrapper subpaths help server rendering without a bundler load only the components you use ([Performance](/docs/performance)).

## What about PHP, Django, Rails and Laravel?

You do not need a Node renderer. Output the `<und-*>` tags in your templates and load the CDN autoloader, which loads only the elements on the page. Before the scripts run, `undefined.css` keeps the layout and text readable. When a page must work with no JavaScript at all, use the `.und-*` classes on native elements. See [Frameworks](/docs/frameworks) and [CSS-only layer](/docs/css-only).
