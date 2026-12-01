# 0006. Distribution without registry accounts

- Status: Accepted, amended 2026-12-02 (see the note below)
- Date: 2026-12-01

## Context

The project should be installable on every target before registry accounts (npm, Maven Central, pub.dev, Swift Package Index) are set up. Each ecosystem has a route that only needs a public GitHub repository.

## Decision

| Target                         | Route                                                                                                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| npm consumers and React Native | Packed `.tgz` tarballs attached to GitHub Releases, installed by URL                                                                                                                      |
| CDN                            | jsDelivr `https://cdn.jsdelivr.net/gh/mayank-urnextdoor/und-ui@<tag>/...`, with built `dist/` committed to a release branch or tag (jsDelivr serves repository files, not release assets) |
| Swift (SPM)                    | A mirror repository `und-ui-swift`, populated from `native/swift` by CI (subtree split), tagged with plain semver (`0.1.0`), because SPM needs `Package.swift` at the repository root     |
| Android                        | JitPack building from a tag of a mirror repository (with `maven-publish` and `jitpack.yml`); optionally a static Maven repository on GitHub Pages                                         |
| Flutter                        | `pubspec.yaml` git dependency with `path: native/flutter` and `tag_pattern: flutter-v{{version}}`                                                                                         |

- Web packages (tokens, core, css, wrappers) are versioned as a fixed group with Changesets so the CEM and wrappers always match.
- Native packages version independently and declare the tokens and spec version they were generated from.
- Registries are added later as additional channels, with npm provenance and trusted publishing.

## Consequences

- Installs work without any registry account; discoverability is lower until registries are added.
- Mirror repositories and JitPack add release automation and some fragility (JitPack build flakiness, its immutability window).
- A single release workflow tags, builds, packs tarballs, creates the GitHub Release and updates native tags.

## Amendment (2026-12-02): no mirror repositories

The Swift and Android rows above are superseded. There are no mirror repositories.

- Swift: a root `Package.swift` makes the monorepo URL itself a Swift package (identity `und-ui`, product `UndUI`). Swift versions use plain tags (`0.1.0`) plus `0.1.0@swift-6` on the same commit, pushed together.
- Android: a root `jitpack.yml` lets JitPack build `und-ui-compose` and `und-ui-tokens` from `android-v*` tags of this repository. Maven Central publishing is prepared and gated on a repository variable.
- Because SwiftPM reads every `vX.Y.Z` tag as a Swift version, other ecosystems use prefixed tags: `npm-v*`, `flutter-v*` and `android-v*`. Bare `v*` tags are never used.

The cost the original decision tried to avoid (Swift consumers fetching the whole monorepo) is accepted: one repository and one tag history are simpler and less fragile than CI-synced mirrors. See `docs/install-native.md`.

## Alternatives considered

- Publish to npm, Maven Central and pub.dev from day one: requires accounts and ownership setup before any code is ready.
- `Package.swift` at the monorepo root: every Swift consumer clones the whole monorepo and tags are shared across platforms.
- GitHub Packages: requires consumers to authenticate even for public packages.

## References

- Architecture research: monorepo and release engineering.
- Native platforms research: repository constraint for SwiftPM, distribution without Maven Central, distribution via git before pub.dev.
- jsDelivr GitHub: https://www.jsdelivr.com/github
- JitPack: https://docs.jitpack.io/
- Dart package dependencies: https://dart.dev/tools/pub/dependencies
