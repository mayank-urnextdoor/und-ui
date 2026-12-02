---
title: Introduction
description: "UND UI is an open-source MIT design system: 118 web components, a CSS-only layer, framework wrappers and native previews, built from one set of tokens."
group: Get started
order: 1
updated: 2026-12-02
---

UND UI is an open-source design system for teams that ship one product on several stacks. It gives you 118 accessible web components, a CSS-only layer for pages without JavaScript, wrappers for five frameworks, and native packages for Flutter, SwiftUI, Jetpack Compose and React Native. Everything is built from one set of design tokens and one spec per component. It is MIT licensed and lives at [github.com/mayank-urnextdoor/und-ui](https://github.com/mayank-urnextdoor/und-ui).

> [!NOTE]
> **Status: v0.2.0, experimental.** It is an early 0.x release. APIs, class names and token names may still change between minor versions. Test it before you rely on it in production.

## What you get

| What | Count |
| --- | --- |
| Web components | 118 `und-*` custom elements, built with Lit 3 |
| npm packages | 12, under the [`@und-ui`](https://www.npmjs.com/org/und-ui) scope |
| Themes | 6, with light and dark modes (Raat is dark only) and a "more contrast" variant |
| Token output formats | 10 |
| Browser engines tested | 3: Chromium, Firefox and WebKit, plus server rendering |
| Native platforms | 4 previews: Flutter, SwiftUI, Jetpack Compose, React Native |

The CDN autoloader is under 2 kB gzip. It then loads only the elements a page uses. See [Performance](/docs/performance) for sizes.

## Why it exists

Most UI libraries pick one platform and one framework. UND UI starts from a shared contract (tokens plus a spec per component) and builds each platform from it.

- **One component set for every framework, and for none.** The components are standard web components. The React, Vue, Angular, Svelte and Solid packages are generated from one manifest, so they cannot drift apart.
- **A route with no JavaScript.** `@und-ui/css` gives PHP, Django, Rails and static sites the same look with plain HTML classes. See [CSS-only layer](/docs/css-only).
- **One token source for web and native.** The same tokens compile to CSS, Tailwind, Swift, Kotlin, Dart and React Native. See [Design tokens](/docs/design-tokens).
- **Native packages, not web views.** They are previews with 5 to 8 components each. See [Native](/docs/native).
- **Accessibility checked by tests.** axe and keyboard tests run in three engines, and colour contrast is checked in all 22 theme, mode and contrast combinations. There has been no manual screen reader pass yet. See [Accessibility](/docs/accessibility).
- **Indic scripts are first-class.** Self-hosted Noto fonts cover nine Indic scripts, and line height adapts to the `lang` attribute. See [Typography and Indic scripts](/docs/typography-and-indic-scripts).
- **Built for strict CSP.** The library's own code has no `eval` and no HTML-string sinks. See [Security and CSP](/docs/security-and-csp).

## How it compares

UND UI is new. The libraries below are mature and widely used, so read this as "what UND UI is designed to do differently", not "which one is better today". The comparison is our reading of each project's documentation in December 2026, not a benchmark.

| Capability | UND UI | Typical alternatives |
| --- | --- | --- |
| Framework-agnostic web components | Yes | Web Awesome, Ionic, Fluent UI Web Components and Spectrum Web Components also do this; React-first libraries do not |
| CSS-only layer for server-rendered pages | Partial: most components, but overlays, menus and the chat kit need JavaScript | Rare |
| One token source exported to Swift, Kotlin and Dart | Yes | Rare |
| Typography designed for Indic scripts | Yes | Rare |
| Screen reader testing | **No manual pass yet** | React Aria, Radix and MUI have one |
| Bundled translations for built-in strings | No | React Aria, MUI and Web Awesome have them |
| Production maturity | New (v0.2.0) | High to very high |

Where others are ahead today: maturity and adoption, depth in complex components (UND UI has no virtualised table or list, no charts and no rich text editor), screen reader testing, translated strings, depth on native platforms, and the size of their communities.

## Honest status

- The web packages are on npm and jsDelivr. The native packages are previews with far fewer components and less test coverage.
- There has been no independent accessibility audit.
- There are no visual regression tests yet.
- The Svelte and Solid packages are type declarations only, with no runtime tests in those frameworks.

## Where to go next

- [Getting started](/docs/getting-started): a working page in five minutes.
- [Installation](/docs/installation): every package manager, the CDN and release tarballs.
- [Components](/components): the full list with live examples.
- [Themes](/themes): switch themes, modes and contrast live.
- [Playground](/playground): edit HTML and see it render.
