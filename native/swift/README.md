# UndUI (SwiftUI)

**Status: placeholder. No code yet.**

A Swift package with two products, `UndUITokens` (generated) and `UndUI` (styles and components
for iOS, iPadOS, macOS and visionOS). It styles system controls (`ButtonStyle`, `ToggleStyle`) so
Dynamic Type, VoiceOver and keyboard support come from the platform.

- Planned v0.1 scope ("preview"): tokens and theme, Text, Button, Badge, Card, Switch, with
  swift-snapshot-testing (including AX5 Dynamic Type).
- Distribution: SwiftPM needs `Package.swift` at a repository root, so CI mirrors this directory
  to a separate `und-ui-swift` repository tagged with plain semver (`0.1.0`).
- CI: `.github/workflows/swift.yml` runs on macOS once `native/swift/Package.swift` exists.
