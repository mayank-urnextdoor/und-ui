---
title: FAQ
description: "Short answers about UND UI: licence, status, frameworks, bundle size, no-JS pages, accessibility testing, native apps, Indic scripts, SSR and CSP."
group: Project
order: 1
updated: 2026-12-02
---

Short, direct answers to the questions people ask most about UND UI. Each answer links to the page with the details.

## What is UND UI?

UND UI is an open-source design system: 118 web components, a CSS-only layer, wrappers for React, Vue, Angular, Svelte and Solid, and native previews for Flutter, SwiftUI, Jetpack Compose and React Native, all built from one set of design tokens. See [Introduction](/docs/introduction).

## Is UND UI free to use in commercial projects?

Yes. UND UI is MIT licensed, so you can use it in commercial and closed-source products. Keep the copyright and licence notice. The bundled fonts keep their own SIL Open Font License. See [License](/docs/license).

## Is it ready for production?

Not yet without care. v0.2.0 is an early, experimental 0.x release, and APIs, class names and token names may still change between minor versions. Test it before you rely on it in production, and pin exact versions.

## Which frameworks does it work with?

Any framework, because the components are standard web components. React, Vue and Angular get generated wrapper components with runtime tests. Svelte and Solid get type declarations. Plain HTML, PHP, Django and Rails use the CDN autoloader or the CSS-only layer. See [Frameworks](/docs/frameworks).

## How big is it?

A page with one button loads about 12 kB minified and gzipped, including the shared runtime. The CDN autoloader is under 2 kB and loads only the elements a page uses. All 118 elements in one file stay within a 138 kB CI budget. See [Performance](/docs/performance).

## Does it work without JavaScript?

Yes, with the CSS-only layer: put `.und-*` classes on native HTML elements. The `<und-*>` elements stay readable before their scripts load, and nested native form controls still work, but overlays, menus and some inputs need JavaScript. See [CSS-only layer](/docs/css-only).

## Is UND UI accessible?

It targets WCAG 2.2 AA and is tested by machines: axe-core, keyboard tests, accessibility tree checks and contrast checks in Chromium, Firefox and WebKit. There has been no manual screen reader pass and no independent audit yet. See [Accessibility](/docs/accessibility).

## Can I use it in a mobile app?

Yes, as a preview. Flutter has 8 widgets, and SwiftUI, Jetpack Compose and React Native have 5 components each. They are real native widgets, not web views, and use the same themes. See [Native](/docs/native).

## Does it support Hindi and other Indian languages?

Yes. Set the `lang` attribute and UND UI uses taller line heights and zero letter spacing for Indic text. Self-hosted Noto fonts cover nine Indic scripts. See [Typography and Indic scripts](/docs/typography-and-indic-scripts).

## How do I change the theme or turn on dark mode?

Set attributes on `<html>` or any element: `data-und-theme` (Nabh, the default, or any other theme such as Ujala, Kesar or Stone), `data-und-mode` (light, dark or system) and `data-und-contrast`. Nothing needs a rebuild. See [Theming](/docs/theming) or try the [Themes](/themes) page.

## Does it work with a strict Content Security Policy?

Yes. Every component is tested under a CSP with no `'unsafe-inline'` or `'unsafe-eval'` and with Trusted Types. If your policy has a `trusted-types` directive, list `lit-html`. Server-rendered pages need an extra `style-src` allowance. See [Security and CSP](/docs/security-and-csp).

## Can I render it on the server?

Yes. The components render through Lit SSR to Declarative Shadow DOM, and SSR smoke tests run in Node. Lit SSR is still a Labs package. See [Server rendering](/docs/server-rendering).

## Which browsers are supported?

Every browser in Baseline widely available, tested in Chromium, Firefox and WebKit. Internet Explorer is not supported. Older browsers get readable text and working native form controls. See [Browser support](/docs/browser-support).

## Can AI coding agents use these docs?

Yes. This site serves `/llms.txt`, `/llms-full.txt`, `/llms-components.txt` and a Markdown twin of every page at its URL plus `.md`. See [UND UI for AI agents](/docs/ai-agents).

## How do I report a bug or a security problem?

Open a [GitHub issue](https://github.com/mayank-urnextdoor/und-ui/issues) for bugs, with a minimal reproduction. Report security problems privately through [GitHub Security Advisories](https://github.com/mayank-urnextdoor/und-ui/security/advisories/new), never in a public issue. See [Contributing](/docs/contributing).
