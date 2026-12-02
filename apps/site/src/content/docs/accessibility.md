---
title: Accessibility
description: What UND UI tests for WCAG 2.2 AA (axe, keyboard, accessibility tree, contrast, forced colours) and the gaps, such as no manual screen reader pass yet.
group: Guides
order: 5
updated: 2026-12-02
---

UND UI aims for WCAG 2.2 level AA. Every web component has automated axe-core and keyboard tests in Chromium, Firefox and WebKit, and every documented colour pair is checked for contrast. There has been **no manual screen reader pass and no independent audit yet**, so treat it as tested by machines, not by assistive technology users.

## What is tested?

All web tests run with Vitest in browser mode on Chromium, Firefox and WebKit, through Playwright. CI runs them on every pull request, and a test also fails on any console warning or error.

### axe-core on every web component

Every component test file in [`packages/core/test`](https://github.com/mayank-urnextdoor/und-ui/blob/main/packages/core/test) runs axe-core with the WCAG 2.0, 2.1 and 2.2 A and AA rules plus axe's best-practice rules. axe walks open shadow roots, so component internals are checked too. Page-level rules that make no sense for a single component (`region`, `landmark-one-main`, `page-has-heading-one`) are turned off. The CSS-only layer runs the same checks on its HTML.

axe finds only part of the problems a person would. A clean axe run is necessary, not enough.

### Keyboard

Every interactive component has keyboard tests that follow the matching [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) pattern: Tab order, arrow keys, Home and End, typeahead, Escape, Enter and Space, and where focus goes when an overlay opens and closes. The expected keys for each component are written in its spec under `specs/components/*.yaml`, and each component page here shows them.

### Accessible names across shadow roots

ID references (`for`, `aria-labelledby`, `aria-describedby` and others) do not cross shadow boundaries. A cross-root suite checks that no reference points into another tree, and reads the browser's own accessibility tree through Playwright to check each control's role and accessible name in all three engines. This is why form controls keep their native input and label in the light DOM ([ADR 0002](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/adr/0002-light-dom-first-forms.md)).

### Colour contrast in every theme

The token tests check every documented text and UI colour pair against WCAG 2 contrast in all 22 combinations of theme, mode and contrast setting:

- 4.5:1 for normal text,
- 3:1 for large text and for UI parts such as borders, focus rings and controls.

One failing pair fails the test. APCA contrast is also computed, but only as an advisory warning. A separate test checks that text on glass materials stays readable when transparency is reduced. See [Dark mode and contrast](/docs/dark-mode-and-contrast).

### Forced colours

Tests emulate `forced-colors: active` (Windows High Contrast and similar) and check that key parts use system colours, for example a pressed toggle button, a checked checkbox, a selected radio and the slider. About ten component test files include these checks. Where an engine cannot emulate forced colours, the assertion is skipped in that engine.

### Reduced motion

Tests emulate `prefers-reduced-motion: reduce` and check that transitions and animations drop to zero or to a short cross-fade. Spinners keep turning at half speed so they still show progress. See [Motion](/docs/motion).

### Also covered

- **Right-to-left:** components with direction-dependent keys or layout (for example tabs, slider, menu and pagination) have tests with `dir="rtl"`.
- **Server rendering:** SSR tests check that components render readable HTML before JavaScript runs.
- **Before JavaScript loads:** `@und-ui/css` keeps not-yet-defined elements readable, and the CSS-only twins are tested for parity with the web components.
- **Live regions:** toasts and live alerts announce through a status or alert region.

## What is not covered yet?

Do not assume these work until the project says so.

- **No manual screen reader pass.** Nobody has yet tested the components with NVDA, JAWS, VoiceOver or TalkBack. The automated accessibility tree checks do not replace this.
- **No independent accessibility audit.** An internal review for v0.1.0 (keyboard, accessibility tree, forced colours, reduced motion, RTL, 320 px reflow, Hindi text) found 23 issues, and 21 are fixed. An external audit is still to come.
- **No visual regression tests**, so a change that hides a focus ring visually could pass if the computed styles still look right.
- **Svelte and Solid** have type checks only. The React, Vue and Angular wrappers have runtime tests.
- **Built-in strings** such as the dialog's close label are English by default. You can set them per component through attributes, but there is no bundled translation set yet.
- **Native packages** are previews with far fewer components and less test coverage than the web packages.

## Why are roles set as attributes?

Composite widgets set roles and ARIA states as attributes on the host element (for example `role="tab"` and `aria-selected`), not only through `ElementInternals`. axe and Playwright cannot see roles that exist only in `ElementInternals`, so attributes keep the tests honest.

## How do I report a problem?

Open an [issue](https://github.com/mayank-urnextdoor/und-ui/issues) with the component, the browser, the assistive technology and its version, and what you expected to hear or do. Accessibility bugs are treated as bugs, not feature requests.

The source of this page is [docs/accessibility.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/accessibility.md).
