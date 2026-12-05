---
title: Browser support
description: "UND UI supports Baseline widely available browsers, with newer features as tested enhancements. No Internet Explorer; old browsers get readable text."
group: Guides
order: 7
updated: 2026-12-02
---

UND UI supports every browser in **Baseline widely available**, the browserslist query `baseline widely available with downstream`. The support window moves forward on its own as Baseline moves. Internet Explorer is not supported. Tests run in Chromium, Firefox and WebKit.

## Why Baseline and not a version list?

A fixed browser version list goes stale. Browserslist supports Baseline queries natively, including downstream Chromium browsers such as Samsung Internet. The features UND UI depends on are all Baseline widely available:

- custom elements and form-associated custom elements,
- constructable stylesheets,
- `<dialog>`,
- container queries,
- OKLCH and `color-mix()`,
- Declarative Shadow DOM.

The decision is recorded in [ADR 0005](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/adr/0005-browser-support-policy.md).

## What happens with newer features?

Features newer than the floor are progressive enhancements behind `@supports` or JavaScript feature detection, always with a working fallback:

| Feature | When it is missing |
| --- | --- |
| Invoker commands (`command`, `commandfor`) | A small built-in fallback loads lazily, only in browsers without support and only for the elements that use invokers (button, dialog, drawer, popover). It has no `oncommand` support, no `eval` and patches no built-in prototypes. |
| CSS anchor positioning | A lazily loaded `@floating-ui/dom` fallback positions popovers and menus. |
| Popover API, `referenceTarget`, View Transitions | Treated as enhancements. Status is re-checked each release. |

Supporting browsers never download the fallbacks.

## What do older browsers get?

Components load through `<script type="module">`, which very old browsers ignore without errors. Content stays in the light DOM, and the CSS-only layer styles not-yet-defined tags and native elements. The page stays readable, nested native form controls still work and post, and there are no JavaScript errors. See [CSS-only layer](/docs/css-only) for what each component shows.

## Which engines are tested?

Every web test runs in Chromium, Firefox and WebKit through Playwright, plus server rendering in Node. That includes axe-core, keyboard, accessibility tree and strict CSP tests. See [Accessibility](/docs/accessibility) and [Security and CSP](/docs/security-and-csp).

Safari has no reduced-transparency media query, so set `data-und-transparency="reduced"` or `data-und-glass="off"` yourself if you need it there ([Theming](/docs/theming)).
