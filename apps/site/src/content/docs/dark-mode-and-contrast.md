---
title: Dark mode and contrast
description: How UND UI handles light, dark and system modes, the more-contrast variant and forced colours, and how every colour pair is tested against WCAG 2.2 AA.
group: Foundations
order: 5
updated: 2026-12-02
---

Dark mode, high contrast and forced colours are settings, not separate themes. Every theme supports them through `data-und-mode` and `data-und-contrast`, or by following the operating system. Every documented colour pair is checked against WCAG 2.2 AA in CI.

## Modes

`data-und-mode` takes `light`, `dark` or `system`. Without it, the mode follows `prefers-color-scheme`. Raat is dark only and stays dark whatever you set.

```html
<html data-und-theme="neem" data-und-mode="dark"></html>
```

A scoped island can have its own mode: `<section data-und-mode="dark">` inside a light page. Set the mode before first paint to avoid a flash. See [Theming](/docs/theming).

## More contrast

`data-und-contrast="more"` switches to a higher-contrast variant of the theme. With `auto` or no attribute it follows `prefers-contrast: more`. A theme cannot loosen it.

## Forced colours

When the operating system is in forced colours mode (`forced-colors: active`, for example Windows High Contrast), the tokens map to system colours such as `Canvas` and `Highlight`. Tests emulate this mode and check that key parts use system colours: a pressed toggle button, a checked checkbox, a selected radio and the slider. Where an engine cannot emulate forced colours, that assertion is skipped in that engine.

## Reduced transparency

`data-und-transparency="reduced"` or `prefers-reduced-transparency` turns glass materials into solid surfaces. Safari has no media query for it, so set the attribute or `data-und-glass="off"` yourself. A test checks that text on glass stays readable when transparency is reduced.

## What is tested

The token tests check every documented text and UI colour pair in all 22 combinations of theme, mode and contrast setting:

- 4.5:1 for normal text.
- 3:1 for large text and for UI parts such as borders, focus rings and controls.

A single failing pair fails the test. The lowest results in the package README are 4.57 for text and 3.00 for UI parts in the default contrast setting, and 4.71 and 3.72 with more contrast. APCA contrast is computed as an advisory warning only. The email package has its own check that button and card text meets 4.5:1 in every theme and mode.

## What this does not prove

Passing the contrast tests means the documented token pairs are readable. It does not cover your own colour overrides, text over images, or a real person using a screen with glare. Check custom colours yourself. See [Accessibility](/docs/accessibility) for the full list of tests and the known gaps.
