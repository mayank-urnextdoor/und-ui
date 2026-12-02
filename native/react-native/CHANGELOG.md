# Changelog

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
