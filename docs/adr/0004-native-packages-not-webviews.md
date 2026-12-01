# 0004. Native packages per platform, not WebViews

- Status: Accepted
- Date: 2026-12-01

## Context

UND UI targets iOS, iPadOS, macOS, Android, desktop, Flutter and React Native as well as the web. Wrapping web components in a WebView breaks native accessibility, text input, platform gestures and performance. Mature systems (Material 3, Fluent 2, Airbnb DLS) ship separate native implementations that share tokens and specifications.

## Decision

- Each platform gets a real native implementation that shares three artifacts: generated tokens (ADR 0003), a component spec (`specs/components/*.yaml`, validated by JSON Schema) and parity tests fed by the same state fixtures.
- Packages: `native/flutter` (`und_ui`, first native target, covers Linux and Windows desktop), `native/swift` (SwiftUI `UndUI`, styling system controls via `ButtonStyle`, `ToggleStyle` and so on), `native/compose` (Jetpack Compose on foundation layers with a custom `CompositionLocal` design system), `native/react-native` (`@und-ui/react-native` on RN primitives).
- Components build on foundation layers, not on the host design system (Material 3, Cupertino).
- Electron and Tauri apps use the web layer unchanged. Native WinUI is out of scope.
- These directories are placeholders until the tokens pipeline exists; their CI workflows skip until code lands.

## Consequences

- Four native codebases are a large scope; v0.1 native scope is limited to tokens plus a handful of foundation components, labelled preview where only CI can build them.
- Screenshot tests per platform form the parity contract, reviewed side by side rather than pixel-compared.

## Alternatives considered

- WebView wrapping: poor accessibility, input and performance.
- A single cross-platform runtime for everything: loses platform conventions and assistive technology integration.

## References

- Architecture research: native platforms.
- Native platforms research: package layout, cross-platform parity, realistic v0.1 native scope, CI workflow outlines.
