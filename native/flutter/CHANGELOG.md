# Changelog

## 0.5.1

- Tokens from `@und-ui/tokens` 0.5.1 (no colour or value changes); version kept in step with the JS and Swift packages.

## 0.5.0

- Tokens from `@und-ui/tokens` 0.5.0: the Neutral theme gains translucent accent washes, #1b1b1b inverse surface, new track and data colours, and motion keeps the reference durations (hover 125 ms, press scale 0.98); version kept in step with the JS and Swift packages.

## 0.4.0

- Tokens from `@und-ui/tokens` 0.4.0: Neutral (Figtree) is now the default theme and Nabh is optional; version kept in step with the JS and Swift packages.

## 0.3.2

- Tokens from `@und-ui/tokens` 0.3.2 (no colour changes); version kept in step with the JS and Swift packages.

## 0.3.1

- Tokens from `@und-ui/tokens` 0.3.1 (no colour changes); version kept in step with the JS and Swift packages.

## 0.3.0

- Seven new themes: Nabh, Neutral, Stone, Butter, Chocolate, Gothic (dark only), Matcha and Y2K.
  `UndThemeName` now has 14 values, in the order of `@und-ui/tokens` 0.2.0.
- **Breaking:** the default theme is now Nabh (was Ujala), in `UndThemeScope` and without a scope.
  Pass `theme: UndThemeName.ujala` to keep the old look.
- Vendored tokens regenerated from `@und-ui/tokens` 0.2.0. New colour roles (`bgCard`, `icon*`,
  `tone*`, `data*`, `syntax*`) and radii (`element`, `container`, `page`, `chat`).
  `UndRadii.inner(outer, padding)` is renamed `concentricInner` because `inner` is now a radius value.
  Shadow sets gain named inset entries.
- The example app starts on Nabh and locks the dark-mode switch for every dark-only theme.

## 0.1.0

- First version of `und_ui`, built on widgets only (no Material or Cupertino).
- `UndTheme` InheritedWidget, `UndThemeScope` and `AnimatedUndTheme`, covering the six UND themes
  in light and dark, with high contrast and density.
- Vendored generated tokens from `@und-ui/tokens` 0.1.0.
- Components: `UndText`, `UndButton`, `UndIconButton`, `UndBadge`, `UndCard`, `UndSwitch`,
  `UndCheckbox`, `UndTextField`.
- Spring motion that respects reduced motion. Focus ring, 44 px hit targets, RTL and text scaling.
- Example gallery app.
