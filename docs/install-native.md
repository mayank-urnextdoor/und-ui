# Installing the native packages

UND UI's native packages live in `native/` of this repository. Each one installs from its
platform's standard package manager, straight from this repository, with no mirror repositories.

| Platform                     | Package                           | Channels                                       |
| ---------------------------- | --------------------------------- | ---------------------------------------------- |
| Flutter (all six platforms)  | `und_ui`                          | pub.dev, git dependency                        |
| iOS, iPadOS, macOS, visionOS | `UndUI` Swift package             | Swift Package Manager (Xcode or Package.swift) |
| Android (Jetpack Compose)    | `und-ui-compose`, `und-ui-tokens` | JitPack now, Maven Central once published      |
| React Native                 | `@und-ui/react-native`            | npm (see its own install doc)                  |

## Version tags

Each platform versions independently and has its own release tag, so tags never collide.

| Platform          | Tag format                                   | Example                  | Version consumers write                           |
| ----------------- | -------------------------------------------- | ------------------------ | ------------------------------------------------- |
| Swift (SwiftPM)   | `X.Y.Z` **and** `X.Y.Z@swift-6`, same commit | `0.1.0`, `0.1.0@swift-6` | `0.1.0`                                           |
| Flutter           | `flutter-vX.Y.Z`                             | `flutter-v0.1.0`         | `^0.1.0` (pub.dev or git `tag_pattern`)           |
| Android           | `android-vX.Y.Z`                             | `android-v0.3.1`         | JitPack: `android-v0.3.1`; Maven Central: `0.3.1` |
| npm, React Native | `npm-vX.Y.Z` (managed by the npm release)    | `npm-v0.3.1`             | see the npm docs                                  |

Why the Swift tags look different:

- SwiftPM has no tag prefix setting. It treats every tag that parses as a semantic version as a
  release, and it strips a leading `v`, so `v0.1.0` and `0.1.0` both mean 0.1.0 to it. Prefixed
  tags such as `flutter-v0.1.0` and `android-v0.1.0` are ignored.
- npm's `vX.Y.Z` tags would therefore look like Swift releases. To stop that, every Swift release
  also gets an `X.Y.Z@swift-6` tag. When a repository has any `@swift-6` tags, Swift 6 toolchains
  resolve versions from those tags only, so npm tags are invisible to them. The plain `X.Y.Z` tag
  keeps the release readable for people and tools that do not know this rule.
- A future Swift 7 toolchain would look for `@swift-7` tags instead and fall back to all plain
  tags. When Swift 7 ships, add `X.Y.Z@swift-7` tags as well (the manifest needs tools 6.0, so
  Swift 5 toolchains cannot use the package at all).
- The tags in a pair must point to the same commit. `release-native.yml` checks this.

Releasing (maintainers):

```sh
# Swift: both tags in one atomic push
git tag 0.1.0 && git tag 0.1.0@swift-6
git push --atomic origin 0.1.0 0.1.0@swift-6

# Flutter: version in native/flutter/pubspec.yaml must be 0.1.0
git tag flutter-v0.1.0 && git push origin flutter-v0.1.0

# Android: version in native/compose/gradle.properties must be 0.1.0
git tag android-v0.1.0 && git push origin android-v0.1.0
```

## Flutter

Requirements: Flutter 3.47 or later, Dart 3.9 or later.

### From pub.dev

`und_ui` is on [pub.dev](https://pub.dev/packages/und_ui):

```sh
flutter pub add und_ui
```

```yaml
dependencies:
  und_ui: ^0.1.0
```

### From git

The package sits in `native/flutter`, so give pub the `path`. With `tag_pattern` (Dart 3.9 or
later), pub picks a version from the `flutter-v*` tags that matches your constraint. `tag_pattern`
cannot be combined with `ref`.

```yaml
dependencies:
  und_ui:
    git:
      url: https://github.com/mayank-urnextdoor/und-ui.git
      path: native/flutter
      tag_pattern: flutter-v{{version}}
    version: ^0.1.0
```

To pin a tag, branch or commit instead:

```yaml
dependencies:
  und_ui:
    git:
      url: https://github.com/mayank-urnextdoor/und-ui.git
      path: native/flutter
      ref: flutter-v0.1.0 # or main, or a commit SHA
```

## Swift (SwiftPM)

Requirements: Swift 6 toolchain (Xcode 16 or later), iOS 17, macOS 14, visionOS 1.

The repository root has a `Package.swift` whose targets point into `native/swift`, so the
monorepo URL is the package URL. SwiftPM and Xcode clone the whole repository (all platforms'
sources) into their cache and build only the Swift targets. The package identity is `und-ui`.

### Xcode

1. **File > Add Package Dependencies...**
2. Paste `https://github.com/mayank-urnextdoor/und-ui` into the search field.
3. **Dependency Rule:** Up to Next Major Version, from `0.1.0`.
4. **Add Package**, then add the **UndUI** library to your app target. `UndUITokens` comes with it
   (`import UndUI` re-exports it); add it on its own only if you want the tokens without the
   components.

### Package.swift

```swift
// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "MyApp",
    platforms: [.iOS(.v17), .macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/mayank-urnextdoor/und-ui", from: "0.1.0"),
    ],
    targets: [
        .target(
            name: "MyApp",
            dependencies: [.product(name: "UndUI", package: "und-ui")]
        ),
    ]
)
```

### CocoaPods

There is no podspec. CocoaPods trunk stops accepting new pods and new versions on
2 December 2026 and becomes read-only, so a pod could never be published or updated there.
Existing CocoaPods projects can add the Swift package alongside their pods in Xcode.

## Android (Jetpack Compose)

Requirements: minSdk 24, compileSdk 37.1, Kotlin 2.3 or later, Compose BOM 2026.11.01 or later.
There is no Material 3 dependency.

`und-ui-compose` depends on `und-ui-tokens` (`api`), so you only declare `und-ui-compose`.

### JitPack (available now)

JitPack builds a tag the first time anyone asks for it, using `jitpack.yml` at the repository
root. For this multi-module build in a subdirectory, the coordinates are:

- group: `com.github.mayank-urnextdoor.und-ui` (`com.github.<user>.<repo>`)
- artifacts: `und-ui-compose`, `und-ui-tokens` (the module names)
- version: the git tag, for example `android-v0.3.1` (a commit SHA or `main-SNAPSHOT` also works)

The first request for a new tag can time out while JitPack builds; retry after a few minutes.
Build logs are at `https://jitpack.io/com/github/mayank-urnextdoor/und-ui/<tag>/build.log`.

Gradle Kotlin DSL, `settings.gradle.kts`. The `exclusiveContent` filter makes Gradle ask JitPack
only for this group:

```kotlin
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
        exclusiveContent {
            forRepository { maven("https://jitpack.io") }
            filter { includeGroup("com.github.mayank-urnextdoor.und-ui") }
        }
    }
}
```

`app/build.gradle.kts`:

```kotlin
dependencies {
    implementation("com.github.mayank-urnextdoor.und-ui:und-ui-compose:android-v0.3.1")
}
```

Version catalog, `gradle/libs.versions.toml`:

```toml
[versions]
undUi = "android-v0.3.1"

[libraries]
und-ui-compose = { module = "com.github.mayank-urnextdoor.und-ui:und-ui-compose", version.ref = "undUi" }
```

```kotlin
dependencies {
    implementation(libs.und.ui.compose)
}
```

### Maven Central (later)

Once published, drop the JitPack repository and use:

```kotlin
dependencies {
    implementation("io.github.mayank-urnextdoor:und-ui-compose:0.3.1")
}
```

```toml
[versions]
undUi = "0.3.1"

[libraries]
und-ui-compose = { module = "io.github.mayank-urnextdoor:und-ui-compose", version.ref = "undUi" }
```

The Maven Central version is plain `0.1.0`; the JitPack version is the whole tag. Do not mix the
two channels in one build, because the group IDs differ and Gradle would see two libraries.

### Composite build (from a clone)

```kotlin
// settings.gradle.kts
includeBuild("path/to/und-ui/native/compose")
// build.gradle.kts
dependencies { implementation("io.github.mayank-urnextdoor:und-ui-compose:0.3.1") }
```

## React Native

`@und-ui/react-native` is an npm package; its install instructions are in
[`native/react-native/README.md`](../native/react-native/README.md#install) and the npm
documentation for the web packages.

## Maintainer setup (one time)

Release automation is `.github/workflows/release-native.yml`. Its pub.dev and Maven Central jobs
do nothing until the repository variables below are `true`.

### pub.dev

1. Sign in to pub.dev with the Google account that will own the package.
2. Publish the first version by hand; pub.dev can only automate packages that already exist.
   From a clean checkout of tag `flutter-v0.1.0`:
   `cd native/flutter && flutter pub publish` (it opens a browser to authorise the Google account).
3. Optional, recommended: create a verified publisher. User menu (top right) > **Create
   Publisher**, enter a domain you control (for example `urnextdoor.com`), and finish the Google
   Search Console domain verification it opens. Then on
   `https://pub.dev/packages/und_ui/admin` enter the publisher name and click
   **Transfer to Publisher** (this cannot be undone).
4. On `https://pub.dev/packages/und_ui/admin`, under **Automated publishing**, click
   **Enable publishing from GitHub Actions** and set:
   - Repository: `mayank-urnextdoor/und-ui`
   - Tag pattern: `flutter-v{{version}}`
   - Tick **Require GitHub Actions environment** and enter `pub.dev`.
5. In GitHub, **Settings > Environments > New environment**, name `pub.dev`. Add yourself as a
   required reviewer, and limit deployments to tags matching `flutter-v*`.
6. Set the repository variable `PUB_PUBLISH` to `true` (**Settings > Secrets and variables >
   Actions > Variables**, or `gh variable set PUB_PUBLISH --body true`).

No secret is stored: GitHub's OIDC token proves the workflow, repository, tag and environment.

### Maven Central

1. Sign in at `https://central.sonatype.com` with the GitHub account `mayank-urnextdoor`.
2. Open your username menu > **View Namespaces**. `io.github.mayank-urnextdoor` is usually
   verified automatically for GitHub sign-ups. If it is missing: **Add Namespace**, enter
   `io.github.mayank-urnextdoor`, click **Verify Namespace**, copy the verification key, create a
   public GitHub repository named exactly that key under `mayank-urnextdoor`, wait for the status
   to become Verified, then delete that repository. If the portal shows the namespace in another
   form, change `group` in `native/compose/gradle.properties` to match.
3. Generate a user token at `https://central.sonatype.com/usertoken` (**Generate User Token**).
   It is shown once: it has a username and a password part.
4. Create a GPG signing key and publish its public half:

   ```sh
   gpg --full-generate-key                    # RSA 4096 (sign only is fine), 2y expiry,
                                              # name "Mayank", the GitHub noreply email
   gpg --list-secret-keys --keyid-format long # note the key ID
   gpg --keyserver keyserver.ubuntu.com --send-keys <KEYID>
   gpg --keyserver keys.openpgp.org --send-keys <KEYID>
   gpg --armor --export-secret-keys <KEYID> > signing-key.asc   # secret; delete after step 5
   ```

   Sign with the primary key: if the key has a separate signing subkey, Central's tooling
   verifies against the primary key only.

5. In GitHub, create the environment `maven-central` (required reviewer, deployments limited to
   tags matching `android-v*`) and add these environment secrets:

   ```sh
   gh secret set MAVEN_CENTRAL_SIGNING_KEY --env maven-central < signing-key.asc
   gh secret set MAVEN_CENTRAL_SIGNING_PASSWORD --env maven-central   # the GPG passphrase
   gh secret set MAVEN_CENTRAL_USERNAME --env maven-central           # token username
   gh secret set MAVEN_CENTRAL_PASSWORD --env maven-central           # token password
   ```

   Then delete `signing-key.asc`.

6. Set the repository variable `MAVEN_CENTRAL_PUBLISH` to `true`. Optionally set
   `MAVEN_CENTRAL_PUBLISHING_TYPE` to `AUTOMATIC`; the default, `USER_MANAGED`, stops after
   validation so you click **Publish** at `https://central.sonatype.com/publishing/deployments`.

### Swift and JitPack

Nothing to set up. Push the tags above. Optionally, submit the repository to the Swift Package
Index (`https://swiftpackageindex.com/add-a-package`) for discoverability.
