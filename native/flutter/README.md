# und_ui (Flutter)

**Status: placeholder. No code yet.**

The first native target (it builds and tests on every desktop OS): an `und_ui` package built on
`flutter/widgets.dart` (not Material or Cupertino), with a `ThemeExtension` generated from
`@und-ui/tokens`, golden tests and `meetsGuideline` accessibility checks.

- Planned v0.1 scope: tokens and theme, Text, Button, IconButton, Badge, Card, Avatar, Switch,
  Checkbox, Divider, Progress.
- Distribution before pub.dev: a git dependency with `path: native/flutter` and
  `tag_pattern: flutter-v{{version}}`.
- CI: `.github/workflows/flutter.yml` runs once `native/flutter/pubspec.yaml` exists.
