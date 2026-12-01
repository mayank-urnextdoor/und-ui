# @und-ui/react-native

**Status: placeholder. No code yet.**

React Native components (New Architecture, Expo-compatible) built on RN primitives, with
Reanimated 4 for motion and tokens generated as a TypeScript object.

- Planned v0.1 scope ("preview"): tokens and theme, Text, Button, Badge, Card, Switch, with Jest
  and React Native Testing Library role and label contract tests.
- Distribution: a `.tgz` attached to a GitHub Release (`npm install <url>`).
- It is not part of the pnpm workspace yet, so it does not affect web builds.
- CI: `.github/workflows/react-native.yml` runs once `native/react-native/package.json` exists.
