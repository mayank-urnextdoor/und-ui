---
title: Native (Flutter, SwiftUI, Compose, React Native)
navTitle: Native
description: Install and theme the UND UI native previews for Flutter, SwiftUI, Jetpack Compose and React Native. They are real native widgets, not web views.
group: Get started
order: 5
updated: 2026-12-02
---

UND UI has native packages for four platforms. They are previews: real native widgets, not web views, but with only 5 to 8 components each. They use the same six themes as the web, from the same tokens.

| Platform | Package | Where from | Components today |
| --- | --- | --- | --- |
| Flutter (all six platforms) | `und_ui` | pub.dev, git | 8: Text, Button, IconButton, Badge, Card, Switch, Checkbox, TextField |
| iOS, iPadOS, macOS, visionOS | `UndUI` Swift package | Swift Package Manager | 5: Text, Button, Badge, Card, Switch |
| Android (Jetpack Compose) | `und-ui-compose`, `und-ui-tokens` | JitPack now, Maven Central once published | 5: Text, Button, Badge, Card, Switch |
| React Native | `@und-ui/react-native` | npm | 5: Text, Button, Badge, Card, Switch |

SwiftUI and Compose are built and tested in CI only. Each platform versions on its own and has its own release tag.

## Flutter

Requires Flutter 3.47 or later and Dart 3.9 or later. `und_ui` is on [pub.dev](https://pub.dev/packages/und_ui).

```sh
flutter pub add und_ui
```

```dart
import 'package:flutter/widgets.dart';
import 'package:und_ui/und_ui.dart';

void main() => runApp(
  WidgetsApp(
    color: const Color(0xFF504FEC),
    pageRouteBuilder: <T>(RouteSettings s, WidgetBuilder b) =>
        PageRouteBuilder<T>(settings: s, pageBuilder: (c, _, _) => b(c)),
    home: UndThemeScope(
      theme: UndThemeName.neem,     // ujala (default), kesar, neem, mitti, raat, sutra
      mode: UndThemeMode.system,    // or light / dark
      child: const MyScreen(),
    ),
  ),
);
```

From git, the package sits in `native/flutter`, so give pub the `path`. With `tag_pattern` (Dart 3.9 or later), pub picks a version from the `flutter-v*` tags:

```yaml
dependencies:
  und_ui:
    git:
      url: https://github.com/mayank-urnextdoor/und-ui.git
      path: native/flutter
      tag_pattern: flutter-v{{version}}
    version: ^0.1.0
```

## SwiftUI

Requires a Swift 6 toolchain (Xcode 16 or later), iOS 17, macOS 14 or visionOS 1. No third-party dependencies. The repository root has a `Package.swift`, so the repository URL is the package URL.

In Xcode, choose **File, Add Package Dependencies**, paste `https://github.com/mayank-urnextdoor/und-ui`, set the rule to Up to Next Major Version from `0.1.0`, and add the **UndUI** library to your target. In `Package.swift`:

```swift
dependencies: [
    .package(url: "https://github.com/mayank-urnextdoor/und-ui", from: "0.1.0"),
],
targets: [
    .target(name: "MyApp", dependencies: [.product(name: "UndUI", package: "und-ui")]),
]
```

Set a theme for a subtree:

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

There is no CocoaPods podspec. CocoaPods trunk stops accepting new pods and versions on 2 December 2026, so a pod could never be published or updated there.

## Jetpack Compose

Requires minSdk 24, compileSdk 37.1, Kotlin 2.3 or later and Compose BOM 2026.11.01 or later. There is no Material 3 dependency. `und-ui-compose` depends on `und-ui-tokens`, so you declare only `und-ui-compose`.

JitPack builds a tag the first time anyone asks for it. The group is `com.github.mayank-urnextdoor.und-ui` and the version is the git tag, for example `android-v0.2.0`. The first request for a new tag can time out while JitPack builds; retry after a few minutes.

```kotlin
// settings.gradle.kts, inside dependencyResolutionManagement { repositories { ... } }
exclusiveContent {
    forRepository { maven("https://jitpack.io") }
    filter { includeGroup("com.github.mayank-urnextdoor.und-ui") }
}

// app/build.gradle.kts
dependencies {
    implementation("com.github.mayank-urnextdoor.und-ui:und-ui-compose:android-v0.2.0")
}
```

```kotlin
UndButton("Join drive", onClick = ::join)
UndSwitch(checked = notify, onCheckedChange = { notify = it }, label = "Notifications")
```

Do not mix JitPack and Maven Central in one build, because the group IDs differ and Gradle would see two libraries.

## React Native

Requires the New Architecture, Reanimated 4 and `react-native-worklets`. Expo SDK 54 and later ship all of these. `@und-ui/react-native` is at 0.1.1.

```sh
npm install @und-ui/react-native   # brings @und-ui/tokens with it
npx expo install react-native-reanimated react-native-worklets
```

```tsx
import { UndButton, UndCard, UndText, UndThemeProvider } from '@und-ui/react-native';

export default function App() {
  return (
    <UndThemeProvider theme="neem" mode="system">
      <UndCard>
        <UndText variant="headingMd" headingLevel={1}>Diwali food drive</UndText>
        <UndButton onPress={() => {}}>Join drive</UndButton>
      </UndCard>
    </UndThemeProvider>
  );
}
```

## Version tags

Each platform has its own tag format, so tags never collide: Swift uses `X.Y.Z` and `X.Y.Z@swift-6`, Flutter `flutter-vX.Y.Z`, Android `android-vX.Y.Z`, and npm (including React Native) `npm-vX.Y.Z`. SwiftPM treats any tag that parses as a semantic version as a Swift release, which is why the other platforms use prefixes and why Swift releases also carry the `@swift-6` tag. The full details are in the repository's [native install guide](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install-native.md).

## What native does not have yet

Native packages have far fewer components and less test coverage than the web packages. The web has 118 elements; native has 5 to 8 each. Accessibility on native follows each platform's own contract (roles, 44 or 48 point touch targets, Dynamic Type and font scale, reduced motion), but there has been no manual screen reader pass. See [Accessibility](/docs/accessibility).
