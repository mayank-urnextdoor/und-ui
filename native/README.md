# Native platforms

UND UI ships real native implementations per platform (ADR 0004), never web views. They share
three things with the web packages: generated tokens (`packages/tokens`), the component specs in
`specs/`, and parity screenshot tests.

| Directory       | Package                                                      | Status                   |
| --------------- | ------------------------------------------------------------ | ------------------------ |
| `flutter/`      | `und_ui` (Flutter: Android, iOS, web, Windows, macOS, Linux) | Placeholder, no code yet |
| `swift/`        | `UndUI` Swift package (iOS, iPadOS, macOS, visionOS)         | Placeholder, no code yet |
| `compose/`      | `und-ui-compose` (Jetpack Compose, Android)                  | Placeholder, no code yet |
| `react-native/` | `@und-ui/react-native` (New Architecture, Expo)              | Placeholder, no code yet |

Each platform has a CI workflow in `.github/workflows/` that is skipped until its build file
exists. Distribution without registry accounts is described in ADR 0006.
