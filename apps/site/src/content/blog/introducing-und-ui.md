---
title: Introducing UND UI
description: What UND UI is, who it is for, what works today and what is still experimental in the 0.2 release.
date: 2026-12-03
author: Ur Next Door
---

UND UI is an open-source UI library from Ur Next Door. It ships as web components (`<und-button>`, `<und-dialog>`, `<und-data-table>` and about a hundred more), design tokens, a CSS layer that styles elements before JavaScript loads, and thin wrappers for React, Vue, Angular, Svelte and Solid. The same tokens also generate code for Flutter, SwiftUI, Jetpack Compose and React Native.

## Why we built it

We run several sites that share one look: a community platform, a test-series platform, a tools site. Each had its own copy of buttons, dialogs and forms. We wanted one set of components that works on a plain PHP page, inside a React app and in a mobile app, without a build step when you do not want one.

Web components fit that. A `<und-button>` works the same in every framework, and the autoloader fetches only the elements a page actually uses.

## What works today

- Over a hundred elements with keyboard support, ARIA roles and focus management, each with a spec, tests and a page on this site.
- Themes that change colour, corners, type, density and motion with one attribute.
- Light, dark and more-contrast modes.
- Indic scripts: the type scale has line heights for Devanagari and other scripts, and the fonts package self-hosts Noto.
- A strict Content Security Policy works: no inline styles or scripts are needed.

## What is still experimental

The web components are version 0.2. APIs can still change between minor versions, and the changelog lists every breaking change. There has been automated accessibility testing (axe in real browsers) but no full manual screen reader pass yet, so we do not claim screen reader certification. The native ports are earlier still.

## Try it

The fastest start is the [getting started guide](/docs/getting-started): one HTML file and three tags from a CDN. Or open the [playground](/playground) and edit a live example.
