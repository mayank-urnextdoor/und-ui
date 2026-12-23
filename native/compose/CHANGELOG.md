# Changelog: und-ui-compose and und-ui-tokens (Android)

Releases are tagged `android-vX.Y.Z` and install through JitPack. See
[docs/install-native.md](../../docs/install-native.md).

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

- Seven new themes: Nabh, Neutral, Stone, Butter, Chocolate, Gothic (dark only), Matcha and Y2k.
  `UndThemeName` now has 14 entries.
- **Breaking:** the default theme of `UndTheme` and `LocalUndTheme` is now Nabh (was Ujala). Pass
  `theme = UndThemeName.Ujala` to keep the old look.
- `und-ui-tokens` regenerated from `@und-ui/tokens` 0.2.0 (new colour roles and radii; the focus
  ring offset is 3 dp).

## 0.2.0 (2026-12-02)

### Changed requirements for apps

- **compileSdk 37.1 or later** (was 36). Compose 1.13 and AndroidX Core 1.19, which this release
  depends on, require it.
- **Compose BOM 2026.11.01 or later** (Compose 1.13; was BOM 2025.10.01, Compose 1.9).
- **Kotlin 2.3 or later** (was 2.2). The library is built with Kotlin 2.4.21.
- Unchanged: minSdk 24, JVM target 17, JDK 17 to build.

### Build

- Gradle 9.9.2 and Android Gradle Plugin 9.5.3 with AGP's built-in Kotlin support (the
  `org.jetbrains.kotlin.android` plugin is no longer applied).
- Robolectric 4.18.1.

## 0.1.0 (2026-12-02)

- First preview: `UndTheme` with the six UND themes, and the Text, Button, Badge, Card, Switch and Spinner
  components on Compose Foundation (no Material 3), plus the `und-ui-tokens` module generated from the
  shared design tokens.
