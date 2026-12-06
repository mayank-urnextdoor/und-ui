# und-ui-compose (Jetpack Compose)

**Status: 0.2.0 preview, on JitPack (tag `android-v0.2.0`).** Built and tested in CI. Install: see [`docs/install-native.md`](../../docs/install-native.md). What changed: [CHANGELOG.md](CHANGELOG.md).

UND UI for Jetpack Compose on Android. It is a design system on `compose.foundation` and
`compose.ui` with a `CompositionLocal` theme generated from `@und-ui/tokens`. There is **no
Material 3 dependency**, so Material defaults (colours, ripple, shapes) never leak in.

- **Modules:** `und-ui-tokens` (generated tokens, package `dev.undui.tokens`) and `und-ui-compose`
  (theme and components, package `dev.undui.compose`). `und-ui-compose` exposes the tokens as an
  `api` dependency.
- **Requirements:** minSdk 24, compileSdk 37.1, Kotlin 2.3 or later (built with 2.4.21), Compose BOM
  2026.11.01 (Compose 1.13).
- **Build:** Gradle 9.9.2 (wrapper), AGP 9.5.3 with built-in Kotlin, JDK 17.

## Theme

14 themes: `Nabh` (default), `Ujala`, `Kesar`, `Neem`, `Mitti`, `Raat` (dark only), `Sutra` (compact
density), `Neutral`, `Stone`, `Butter`, `Chocolate`, `Gothic` (dark only), `Matcha` and `Y2k`. Each has light, dark and high-contrast colours.

```kotlin
setContent {
    UndTheme(theme = UndThemeName.Neem, mode = UndColorMode.System) {
        Screen()
    }
}

@Composable
fun Screen() {
    val colors = UndTheme.colors
    Column(Modifier.background(colors.bgCanvas).padding(UndSpacing.s4)) {
        UndText("Neighbourhood drives", variant = UndTextVariant.HeadingLg, headingLevel = 1)
    }
}
```

- `mode`: `System` follows `isSystemInDarkTheme()`; `Light` and `Dark` force a scheme. Dark-only
  themes are always dark.
- `highContrast`: `null` follows the Android 14+ contrast setting (medium or high); `true` or
  `false` forces it.
- `reducedMotion`: `null` follows **Remove animations** (animator duration scale 0); `true` or
  `false` forces it.
- Read the theme with `UndTheme.current` (`UndThemeData`), `UndTheme.colors` and `UndTheme.spec`.
  Use `UndMotionPolicy.springSpec(UndSpringPreset.Snappy, motion, reduced)` for your own
  animations so they follow the same reduced-motion rules.

## Components

- **`UndText`**: the type ramp (display, heading, body, label, caption, code) with tone colours.
  Sizes are in sp, so it follows the font scale (Android 14 non-linear scaling up to 200%) with
  no clamping. `headingLevel` marks a heading for TalkBack. Mitti headings are serif. Indic text
  gets taller lines and no letter spacing.
- **`UndButton`**: variants `Solid`, `Soft`, `Outline`, `Ghost`, `Link`; tones `Neutral`,
  `Primary`, `Danger`, `Success`, `Warning`, `Info`; sizes `Sm`, `Md`, `Lg`; `enabled`,
  `fullWidth`, a text overload and a `RowScope` content overload. `loading` keeps focus and width,
  shows a spinner, blocks `onClick`, and exposes the loading label as the state description in a
  polite live region.
- **`UndBadge`**: a static status label, `Solid`, `Soft` or `Outline`, any tone, `Sm` or `Md`,
  optional dot. `contentDescription` replaces the text for TalkBack ("3 unread messages").
- **`UndCard`**: `Elevated`, `Outlined` or `Filled`. Padding is 16 dp, or 24 dp at 768 dp and
  wider. A static card is a traversal group. With `onClick`, the whole card is one button.
- **`UndSwitch`**: an on/off switch with a spring thumb, mirrored in RTL. Pass a visible `label`
  or a TalkBack-only `semanticLabel`.

```kotlin
UndButton("Join drive", onClick = ::join)
UndButton("Saving", onClick = ::save, variant = UndButtonVariant.Outline, loading = saving)
UndBadge("3", tone = UndTone.Danger, size = UndBadgeSize.Sm, contentDescription = "3 unread messages")
UndCard(onClick = { open(drive) }) { DriveSummary(drive) }
UndSwitch(checked = notify, onCheckedChange = { notify = it }, label = "Notifications")
```

## Accessibility contract

- **Roles and state:** buttons and interactive cards have `Role.Button`; switches use
  `toggleable` with `Role.Switch` and on/off state; label and control merge into one node.
- **Touch targets:** every interactive component is at least 48 x 48 dp, even when the visual is
  smaller (a `Sm` button is 32 dp tall).
- **Font scale:** text sizes are sp and heights are minimums, never fixed.
- **Focus:** keyboard focus draws the UND focus ring (2 dp, 3 dp under high contrast) with a
  canvas-coloured gap. Focus is never animated.
- **Reduced motion:** springs and colour fades snap; press scale is removed; the spinner slows.
- **RTL:** layouts use start and end; the switch thumb uses `BiasAlignment`, which mirrors.

## Tests

`./gradlew testDebugUnitTest` runs on the JVM:

- `ModelTest`: plain JUnit tests of themes, contrast (body text and solid buttons clear 4.5:1 in
  every theme, mode and contrast setting), tones, button, switch, badge and card models (parity with Flutter and
  Swift), Indic rules and the reduced-motion policy.
- `ComponentsTest`: Compose UI tests under Robolectric (SDK 34): roles, enabled state, clicks,
  loading, 48 dp targets, headings, switch toggling, RTL layout, font scale 2.0 and badge
  descriptions.

CI (`.github/workflows/compose.yml`) runs those tests, Android lint, and a `publishToMavenLocal`
dry run on Ubuntu with Temurin 17.

## Generated tokens (provenance)

`und-ui-tokens/src/main/kotlin/dev/undui/tokens/UndTokens.kt` is **generated**. It is a
byte-for-byte copy of `packages/tokens/dist/kotlin/UndTokens.kt` from `@und-ui/tokens` 0.1.0,
built at monorepo commit `ff9b728`. SHA-256:
`ef1d27df491bad25d887444e39cb592e279e327b0325b642111733b8d330de83`. The same facts are in
`UndTokensProvenance.kt`. Never edit the copy; rebuild the tokens package and copy it again.

## Gradle wrapper (provenance)

`gradle/wrapper/gradle-wrapper.jar` is the official wrapper for **Gradle 9.9.2**, as published on
services.gradle.org:

- Distribution SHA-256 (also pinned in `gradle-wrapper.properties`):
  `971fcd7150ca4ba04852c0b2ca0d2d0ab9468e14b03473eab19528809914c76b`, matching
  `https://services.gradle.org/distributions/gradle-9.9.2-bin.zip.sha256`.
- Wrapper JAR SHA-256: `621008afc4f5d59357fcf06ffa644dd5aade5e091bdc363742710445f73cdaf8`. This
  matches `https://services.gradle.org/distributions/gradle-9.9.2-wrapper.jar.sha256`.
- `gradlew` and `gradlew.bat` are the scripts `gradle wrapper` 9.9.2 generates.

CI validates the JAR again with `gradle/actions/setup-gradle` (`validate-wrappers: true`).

## Distribution

Full install instructions are in [`docs/install-native.md`](../../docs/install-native.md).

**JitPack** (no account needed) builds from any tag of the monorepo using the root
[`jitpack.yml`](../../jitpack.yml), which runs this Gradle project and publishes both modules.
Releases are tagged `android-v<version>`, and the JitPack version is the whole tag:

```kotlin
// settings.gradle.kts
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven("https://jitpack.io")
    }
}

// build.gradle.kts
dependencies {
    implementation("com.github.mayank-urnextdoor.und-ui:und-ui-compose:android-v0.2.0")
}
```

**Maven Central** (prepared, not yet published): `io.github.mayank-urnextdoor:und-ui-compose` and
`io.github.mayank-urnextdoor:und-ui-tokens`, version from `gradle.properties`. The root
`build.gradle.kts` adds the POM metadata Central requires (licence, developers, SCM), a
placeholder javadoc jar, a local `centralBundle` repository, and signing from the `SIGNING_KEY`
and `SIGNING_PASSWORD` environment variables (absent locally, so nothing is signed). The
`maven-central` job in `.github/workflows/release-native.yml` runs on `android-v*` tags when the
repository variable `MAVEN_CENTRAL_PUBLISH` is `true`.

To produce the unsigned bundle locally: `./gradlew publishAllPublicationsToCentralBundleRepository`
(output in `build/central-bundle`).

For a composite build from a monorepo clone:

```kotlin
// settings.gradle.kts of your app
includeBuild("path/to/und-ui/native/compose")
// build.gradle.kts
dependencies { implementation("io.github.mayank-urnextdoor:und-ui-compose:0.2.0") }
```

JitPack builds `android-v0.1.0` and `android-v0.2.0` successfully. Each build log is at
`https://jitpack.io/com/github/mayank-urnextdoor/und-ui/<tag>/build.log`.

## Not built yet

Roborazzi screenshot tests, an instrumented (emulator) suite with Accessibility Test Framework
checks, a catalog app, bundled brand fonts (system fonts are the default; the brand stack is in
`UndThemeSpec.fontFamilies`), API compatibility checks, a Material 3 bridge, and the rest of the
component set.
