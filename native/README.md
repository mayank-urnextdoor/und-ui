# Native platforms

UND UI ships real native implementations per platform (ADR 0004), never web views. They share
two things with the web packages: generated tokens (`packages/tokens`) and the component specs in
`specs/`. Cross-platform screenshot (parity) tests are planned, not built yet.

| Directory       | Package                                                      | Status                                                                                              |
| --------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `flutter/`      | `und_ui` (Flutter: Android, iOS, web, Windows, macOS, Linux) | 0.1.0 preview on pub.dev: Text, Button, IconButton, Badge, Card, Switch, Checkbox, TextField        |
| `swift/`        | `UndUI` Swift package (iOS, iPadOS, macOS, visionOS)         | 0.1.0 preview, SwiftPM tag `0.1.0`: Text, Button, Badge, Card, Switch (built and tested in CI only) |
| `compose/`      | `und-ui-compose` (Jetpack Compose, Android)                  | 0.2.0 preview on JitPack: Text, Button, Badge, Card, Switch (built and tested in CI only)           |
| `react-native/` | `@und-ui/react-native` (New Architecture, Expo)              | 0.1.1 preview on npm: Text, Button, Badge, Card, Switch                                             |

Each platform has a CI workflow in `.github/workflows/` that builds and tests it. Install routes
(pub.dev and git, SwiftPM, JitPack and Maven Central, npm) and the version-tag scheme are in
[`docs/install-native.md`](../docs/install-native.md); release automation is in
`.github/workflows/release-native.yml`. ADR 0006 records the earlier registry-free plan.
