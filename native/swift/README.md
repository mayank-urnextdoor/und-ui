# UndUI (SwiftUI)

**Status: 0.1.0 preview, tagged `0.1.0` (Swift Package Manager).** Built and tested only in CI (macOS runners).
Install: see [`docs/install-native.md`](../../docs/install-native.md).

UND UI for SwiftUI on iOS, iPadOS, macOS and visionOS. It styles the system controls (`Button`
through `ButtonStyle`, `Toggle` through `ToggleStyle`), so keyboard activation, focus, VoiceOver
traits, Dynamic Type and macOS default-button behaviour come from the platform.

- **Products:** `UndUITokens` (generated tokens) and `UndUI` (theme and components). `import UndUI`
  re-exports the tokens.
- **Requirements:** Swift 6 toolchain (Xcode 16 or later), iOS 17, macOS 14, visionOS 1. No
  third-party dependencies.

## Theme

14 themes from `@und-ui/tokens`: `UndTheme.neutral` (default; Nabh is `.nabh`), `.ujala`, `.kesar`, `.neem`, `.mitti`,
`.raat` (dark only), `.sutra` (compact density), `.stone`, `.butter`, `.chocolate`,
`.gothic` (dark only), `.matcha` and `.y2k`. Each has light, dark and increased-contrast colours.

```swift
import SwiftUI
import UndUI

@main
struct DemoApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
                .undTheme(.neem, mode: .system) // .light / .dark force a scheme for this subtree
        }
    }
}
```

- `.undTheme(_:mode:highContrast:)` sets the theme and the `colorScheme` for its subtree only, so
  a dark island inside a light screen works. Dark-only themes are always dark.
- The generated `.undTheme(_:)` (no `mode`) also works. It calls `preferredColorScheme(.dark)`
  for Raat, which changes the whole window.
- Increased contrast follows the system **Increase Contrast** setting. Pass `highContrast: true`
  or `false` to force it.
- In your own views, read the resolved theme with `@UndEnvironment private var und`, then use
  `und.palette.color(\.fgMuted)`, `und.theme.radius.md` and `und.animation(.snappy)`.

## Components (v0.1)

- **`UndText`**: the type ramp (display, heading, body, label, caption, code) with tone colours.
  It uses the system font at the matching Dynamic Type style, with no clamping. Mitti headings
  are serif. Indic text gets taller lines and no tracking. `headingLevel: 1...6` adds the header
  trait and heading level for the VoiceOver rotor.
- **`UndButton`** and **`UndButtonStyle`** (`.buttonStyle(.und(...))`): variants `solid`, `soft`,
  `outline`, `ghost`, `link`; tones `neutral`, `primary`, `danger`, `success`, `warning`, `info`;
  sizes `sm`, `md`, `lg`; `fullWidth`; start and end icons. It is a native `Button`, so
  `.disabled(true)` disables it. `loading` keeps focus and width, blocks the action, sets the
  loading label as the hint and announces it when loading starts. Icon-only buttons need
  `.accessibilityLabel(_:)`.
- **`UndBadge`**: a static status label, `solid`, `soft` or `outline`, any tone, `sm` or `md`,
  optional dot. VoiceOver reads one combined element; use `.accessibilityLabel` to give counts
  meaning.
- **`UndCard`**: `elevated`, `outlined` or `filled`. Padding is 16 pt, or 24 pt in regular width.
  A static card keeps its children as separate elements. With `action`, the whole card is one
  native button.
- **`UndSwitch`** and **`UndToggleStyle`** (`.toggleStyle(.und)`): an on/off switch with a label
  and a spring thumb, mirrored in right-to-left layouts. VoiceOver sees a native `Toggle` (switch
  trait, on/off value) through `accessibilityRepresentation`. The whole row is the hit target, and
  it takes keyboard focus on macOS.

```swift
UndText("Neighbourhood drives", variant: .headingLg, headingLevel: 1)
UndButton("Join drive", startIcon: Image(systemName: "plus")) { join() }
UndButton("Saving", variant: .outline, loading: isSaving) { save() }
Button("Cancel") { dismiss() }.buttonStyle(.und(.ghost, tone: .neutral))
UndBadge("3", tone: .danger, size: .sm).accessibilityLabel("3 unread messages")
UndCard(action: { open(drive) }) { DriveSummary(drive) }
UndSwitch("Notifications", isOn: $notify)
```

## Accessibility contract

- **Hit targets:** interactive components lay out at least 44 x 44 pt on iOS, iPadOS and visionOS
  (24 pt on macOS), even when the visual is smaller.
- **Dynamic Type:** text uses Dynamic Type styles; paddings, control heights and the switch track
  scale with `@ScaledMetric`. Labels wrap instead of truncating.
- **Increase Contrast:** switches to the `contrast: more` colours and strengthens card and switch
  outlines.
- **Reduce Motion:** springs, press scale and hover fades become instant (`UndMotionPolicy`).
  `.undSpring(.snappy, value:)` gives your own views the same behaviour.
- **Right to left:** layouts use leading and trailing; the switch thumb moves to the left when on, and button icons swap sides.

## Tests

`swift test` runs swift-testing suites: theme and palette resolution, contrast checks, colour
maths, each component's colour and size model (parity with the Flutter package), Indic text rules,
the reduced-motion policy, and an offscreen render of every component in all 14 themes, light and
dark, LTR and RTL, at the default and AX5 Dynamic Type sizes.

CI (`.github/workflows/swift.yml`) runs `swift build` and `swift test` on macOS, then builds and
tests the package on an iOS simulator with `xcodebuild`.

## Generated tokens (provenance)

`Sources/UndUITokens/UndTokens.swift` is **generated**. It is a byte-for-byte copy of
`packages/tokens/dist/swift/UndTokens.swift` from `@und-ui/tokens` 0.1.0, built at monorepo commit
`ff9b728`. SHA-256: `479493310f18809a34145116a07c51098b0a1e9aaaa8b42161852cf0c39a5c3f`. The same
facts are in `Sources/UndUITokens/Provenance.swift` (`UndTokens.provenance`). Never edit the copy;
rebuild the tokens package and copy it again.

## Distribution

Full install instructions are in [`docs/install-native.md`](../../docs/install-native.md).

SwiftPM only reads a `Package.swift` at the root of a git repository, so the monorepo has a root
`Package.swift` whose targets point into `native/swift` with `path:`. There is no mirror
repository. This directory's `Package.swift` stays for local work (`swift build`, `swift test`,
Xcode **Add Local**); CI checks that both manifests declare the same products and targets.

```swift
.package(url: "https://github.com/mayank-urnextdoor/und-ui", from: "0.1.0")
// target dependency:
.product(name: "UndUI", package: "und-ui")
```

In Xcode: **File > Add Package Dependencies...**, paste `https://github.com/mayank-urnextdoor/und-ui`,
choose **Up to Next Major Version** from `0.1.0`, and add the `UndUI` product to your target.

**Release tags.** A Swift release is two tags on the same commit: `0.1.0` and `0.1.0@swift-6`.
SwiftPM reads every tag that parses as a version, with or without a leading `v`, so npm's
`v0.1.0`-style tags would otherwise look like Swift releases. When any `@swift-6` tags exist,
Swift 6 toolchains read only those and ignore all other tags. Push both in one go:

```sh
git tag 0.1.0 && git tag 0.1.0@swift-6
git push --atomic origin 0.1.0 0.1.0@swift-6
```

`.github/workflows/release-native.yml` checks the pair and builds and tests the tag through the
root manifest.

SwiftPM and Xcode clone the whole monorepo (about 6 MB of history today) into their cache, then
build only these targets.

There is no CocoaPods podspec: CocoaPods trunk stops accepting new pods and versions on
2 December 2026 (it becomes read-only), so a new pod could never be published or updated there.

## Not built yet

Snapshot tests (they must be recorded on a pinned CI simulator), bundled brand fonts (the system
font is the default; the brand stack is in `UndTheme.typeface`), a DocC catalog, Liquid Glass
surfaces, and the rest of the component set (icon button, checkbox, text field and more).
