---
title: Why UND UI is built on web components
description: The trade-offs behind building UND UI as web components with a CSS layer, instead of a React-only library.
date: 2026-12-04
author: Ur Next Door
---

Most component libraries pick one framework. UND UI does not, because the sites it serves do not: some pages are server-rendered PHP, some are React, one is a static site with no build step at all.

## What web components give us

- **One implementation.** A `<und-dialog>` behaves the same in React, Vue, Angular, Svelte, Solid and plain HTML. Fixes land once.
- **No build step needed.** A CDN link and the autoloader are enough. The autoloader watches the page and loads each element's module the first time it appears.
- **Load only what is used.** Every element is its own module. A page with a button and a dialog loads two modules, not the whole library.
- **Styles before scripts.** The `@und-ui/css` layer styles the elements before they upgrade, so pages do not jump when JavaScript arrives late, and the basic look survives with JavaScript off.

## What they cost

Web components are not free. Server rendering needs care (declarative shadow DOM, or the CSS layer for first paint). Form controls need the form-associated custom element APIs to take part in native forms. Framework wrappers are still useful for typed props and events, so we generate them from the Custom Elements Manifest instead of writing them by hand.

## How we keep it honest

Every element has a written spec, tests in Chromium, Firefox and WebKit, and an axe accessibility check. The size of every module is measured on each change and has a budget. When a claim is not yet true, such as a full manual screen reader pass, the docs say so.

If you want to see how far this goes, the [components page](/components) shows every element live.
