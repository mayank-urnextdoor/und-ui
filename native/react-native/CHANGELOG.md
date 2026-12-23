# Changelog

## 0.5.1

### Patch Changes

- @und-ui/tokens@0.5.1

## 0.5.0

### Patch Changes

- Updated dependencies [116a93f]
  - @und-ui/tokens@0.5.0

## 0.4.0

### Minor Changes

- 6216287: **Neutral is the default theme** (it was Nabh). Un-themed pages now get black and `#474747` text, a near-black `#1b1b1b` accent, 6, 10 and 12 px radii, new status colours and shadows, a 3 px focus offset, a 125 ms fast duration and Figtree. `@und-ui/tokens/css/base.css` and `css/tokens.css` carry Figtree's `@font-face` rules (`font-display: swap`); the font files ship in `@und-ui/tokens/fonts/`. Nabh stays available: load `css/themes/nabh.css` and set `data-und-theme="nabh"`. SwiftUI, Compose, Flutter and React Native default to Neutral too.
  
  In the palette themes the component-facing text roles read the element type scale: `--und-text-body-md-*` and `body-sm` 14/20, `label-md` 14/20, `caption` 12/20, `heading-sm` 17/24, `heading-md` 20/28, `heading-lg` 24/32. Component hosts (and the `@und-ui/css` component roots) now set the body face, size, line height and text colour themselves instead of inheriting the page's; inline text elements and layout primitives still inherit.

### Patch Changes

- Updated dependencies [6216287]
  - @und-ui/tokens@0.4.0

## 0.3.2

### Patch Changes

- @und-ui/tokens@0.3.2

## 0.3.1

### Patch Changes

- @und-ui/tokens@0.3.1

## 0.3.0

### Minor Changes

- ed65162: All 14 themes (Nabh, Neutral, Stone, Butter, Chocolate, Gothic, Matcha and Y2K join the original six). **Breaking:** the default theme is now Nabh instead of Ujala, with or without `UndThemeProvider`; pass `theme="ujala"` to keep the old look. Raat and Gothic are dark-only and resolve dark whatever `mode` is.

### Patch Changes

- Updated dependencies [9eace7c]
- Updated dependencies [a2bf279]
- Updated dependencies [fd510a3]
- Updated dependencies [87d056a]
  - @und-ui/tokens@0.3.0

## 0.1.1

### Patch Changes

- @und-ui/tokens@0.2.0

## 0.1.0

### Minor Changes

- f7f67c3: First preview of UND UI for React Native (New Architecture, Expo): a theme provider and the Text, Button, Badge, Card and Switch components, built on React Native primitives, `StyleSheet` and Reanimated 4. They follow the system's high-contrast and reduce-motion settings and work on iOS, Android and react-native-web.

### Patch Changes

- Updated dependencies [f7f67c3]
  - @und-ui/tokens@0.1.0

### Details

- `UndThemeProvider` and `useUndTheme()`: six themes, light/dark/system, high contrast, reduced
  motion, font scale and direction, from `@und-ui/tokens`.
- Components: `UndText`, `UndButton`, `UndBadge`, `UndCard`, `UndSwitch`.
- UND springs on Reanimated 4 with reduced-motion handling.
