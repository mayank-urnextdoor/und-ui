---
'@und-ui/tokens': minor
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/fonts': minor
'@und-ui/react-native': minor
---

**Neutral is the default theme** (it was Nabh). Un-themed pages now get the look of the Astryx docs: black and `#474747` text, a near-black `#1b1b1b` accent, 6, 10 and 12 px radii, the Astryx status colours and shadows, a 3 px focus offset, a 125 ms fast duration and Figtree. `@und-ui/tokens/css/base.css` and `css/tokens.css` carry Figtree's `@font-face` rules (`font-display: swap`); the font files ship in `@und-ui/tokens/fonts/`. Nabh stays available: load `css/themes/nabh.css` and set `data-und-theme="nabh"`. SwiftUI, Compose, Flutter and React Native default to Neutral too.

In the palette themes the component-facing text roles read the element type scale: `--und-text-body-md-*` and `body-sm` 14/20, `label-md` 14/20, `caption` 12/20, `heading-sm` 17/24, `heading-md` 20/28, `heading-lg` 24/32. Component hosts (and the `@und-ui/css` component roots) now set the body face, size, line height and text colour themselves instead of inheriting the page's; inline text elements and layout primitives still inherit.
