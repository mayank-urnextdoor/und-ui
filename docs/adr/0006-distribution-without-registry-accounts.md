# 0006. Distribution without registry accounts

- Status: Accepted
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
