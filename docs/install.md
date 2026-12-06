# Installing UND UI (JavaScript packages)

UND UI ships these packages for the web and React Native. Native platforms (Flutter, SwiftUI,
Compose) are covered in `docs/install-native.md`.

| Package                | What it is                                                                                   |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| `@und-ui/tokens`       | Design tokens: CSS custom properties, JS/TS, JSON, SCSS, Tailwind, native                    |
| `@und-ui/core`         | The web components (Lit 3) and the Custom Elements Manifest                                  |
| `@und-ui/css`          | CSS-only layer (`.und-*` classes) and `:not(:defined)` styles                                |
| `@und-ui/charts`       | `<und-chart>`: line, area, bar, pie, donut and sparkline charts in SVG                       |
| `@und-ui/richtext`     | `<und-rich-text-editor>`: a small rich text editor with a sanitizer                          |
| `@und-ui/tailwind`     | Tailwind CSS v4 preset                                                                       |
| `@und-ui/fonts`        | Self-hosted fonts (subset WOFF2)                                                             |
| `@und-ui/email`        | Email-safe, table-based button and card HTML                                                 |
| `@und-ui/react`        | React 19 wrappers                                                                            |
| `@und-ui/vue`          | Vue 3 components and plugin                                                                  |
| `@und-ui/angular`      | Angular standalone components (`@und-ui/angular/forms` for ControlValueAccessor)             |
| `@und-ui/svelte`       | Svelte 5 element typings                                                                     |
| `@und-ui/solid`        | Solid 2 JSX typings                                                                          |
| `@und-ui/react-native` | React Native components (New Architecture, Reanimated 4)                                     |
| `@und-ui/cli`          | The `und` command: project setup, offline docs, 58 page templates, themes, doctor (Node 20+) |

Every package is ESM-only and needs Node 22.12 or later for tooling. The wrappers depend on
`@und-ui/core`, so you only need to add the wrapper for your framework. `@und-ui/charts` and
`@und-ui/richtext` are optional peer dependencies of the wrappers: install one only if you use it,
and import its wrappers from the subpath (`@und-ui/react/charts`, `@und-ui/vue/richtext`,
`@und-ui/angular/richtext/forms`, `@und-ui/svelte/charts` ...). The main wrapper entries never load them.

> **Status: v0.2.0 is on npm** under the [`@und-ui`](https://www.npmjs.com/org/und-ui) scope. The same
> tarballs are attached to the [GitHub Release](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.2.0)
> with a `SHA256SUMS` file. `@und-ui/email` and `@und-ui/fonts` stay at 0.1.0 and `@und-ui/react-native` is 0.1.1.

The quickest start is `npx @und-ui/cli init` in your project folder: it detects the stack, writes
the setup and prints the install command. See [cli.md](cli.md).

## From npm

```sh
npm install @und-ui/core @und-ui/css @und-ui/tokens
pnpm add @und-ui/core @und-ui/css @und-ui/tokens
yarn add @und-ui/core @und-ui/css @und-ui/tokens   # yarn classic (1.x) and yarn berry (2+)
bun add @und-ui/core @und-ui/css @und-ui/tokens
deno add npm:@und-ui/core npm:@und-ui/css npm:@und-ui/tokens
```

In Deno you can also import without adding the package first:

```ts
import { tokens } from 'npm:@und-ui/tokens@0.2.0';
```

Framework wrappers (each one brings `@und-ui/core` with it):

```sh
npm install @und-ui/react      # or @und-ui/vue, @und-ui/angular, @und-ui/svelte, @und-ui/solid
```

Then register the elements you use and load the styles:

```js
import '@und-ui/core/button.js'; // registers <und-button>
import '@und-ui/tokens/css'; // --und-* custom properties (with a CSS-aware bundler)
import '@und-ui/css'; // :not(:defined) styles and the CSS-only layer
```

To load less, see [Load only what you use](performance.md): one CSS file per component
(`@und-ui/css/button.css`) and one tokens file per theme.

With Tailwind CSS v4: `@import '@und-ui/tailwind';` in your CSS.

## From a GitHub Release

Each JS release is a GitHub Release on a tag `npm-vX.Y.Z` (for example `npm-v0.2.0`). It has one
tarball per package and a `SHA256SUMS` file. The tarballs are the exact files published to npm.

```
https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-core-0.2.0.tgz
https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-tokens-0.2.0.tgz
https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-react-0.2.0.tgz
...
```

The file name is the package name without the `@`, with `/` replaced by `-`, plus the version.
Check the downloads against `SHA256SUMS` (`sha256sum --check --ignore-missing SHA256SUMS`).

Packages depend on each other by version (`@und-ui/react` 0.2.0 needs `@und-ui/core@0.2.0`). To install
from tarballs only (for example, without access to the npm registry), point every
UND UI package you use, directly or through another UND UI package, at its tarball **and**
override it. With npm:

```json
{
  "dependencies": {
    "@und-ui/core": "https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-core-0.2.0.tgz",
    "@und-ui/tokens": "https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-tokens-0.2.0.tgz",
    "@und-ui/react": "https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-react-0.2.0.tgz"
  },
  "overrides": {
    "@und-ui/core": "$@und-ui/core",
    "@und-ui/tokens": "$@und-ui/tokens"
  }
}
```

The same idea for the other managers:

| Manager                | Where the override goes                                             |
| ---------------------- | ------------------------------------------------------------------- |
| npm                    | `overrides` in `package.json` (as above)                            |
| pnpm                   | `overrides` in `pnpm-workspace.yaml` (same URLs)                    |
| yarn classic and berry | `resolutions` in `package.json` (same URLs)                         |
| bun                    | `overrides` (or `resolutions`) in `package.json` (same URLs)        |
| deno                   | Not supported for tarball URLs; use the npm registry once published |

Which packages depend on which: the wrappers (`react`, `vue`, `angular`, `svelte`, `solid`) on
`core`; `tailwind` and `react-native` on `tokens`. `core` itself depends only on third-party
packages (`lit`, `@floating-ui/dom` and the invoker fallback).

The repository's `tools/release/install-matrix.mjs` does exactly this with local tarballs for npm,
pnpm, yarn classic, yarn berry and bun, then type-checks a smoke file. CI runs it on every pull
request (`.github/workflows/pack-check.yml`).

## From a CDN

`<script type="module">` from jsDelivr. The autoloader (under 2 kB gzip) loads only the elements the
page uses, as they appear:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.2.0/dist/css/base.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.2.0/dist/undefined.css" />
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js"
></script>

<und-button variant="solid" tone="primary">Save</und-button>
```

Or all 118 elements in one file (under 138 kB gzip, the CI budget):

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/all.js"
></script>
```

- Always pin an exact version in CDN URLs.
- `dist/cdn/` is a self-contained build (Lit bundled, minified) with no bare imports, so it works
  from jsDelivr, unpkg or your own static files without `/+esm` or an import map, and the
  elements share one copy of the runtime. It is served unchanged, so SRI works for the files you
  link directly.
- Use `/+esm` (`https://cdn.jsdelivr.net/npm/@und-ui/core@0.1.0/dist/all.js/+esm`) only for a
  single file such as `all.js`: jsDelivr bundles each `/+esm` file on its own, so two element
  files loaded that way each carry their own runtime. `/+esm` files are generated, so don't use
  SRI hashes on them.
- v0.1.0 has no `dist/cdn/`; use `https://cdn.jsdelivr.net/npm/@und-ui/core@0.1.0/dist/all.js/+esm`
  there.
- Per stack (bundlers, each framework, CSS per component, tokens per theme):
  [Load only what you use](performance.md).

### Why the CDN goes through npm (decision)

jsDelivr can serve a GitHub repository directly (`cdn.jsdelivr.net/gh/mayank-urnextdoor/und-ui@<tag>/<path>`),
but only files that are **committed** at that tag. We considered:

| Option                                                     | Works before npm? | Cost                                                                                                                                         |
| ---------------------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| jsDelivr `npm/` with `/+esm` (**chosen**)                  | No                | None. Serves the published tarball; bare imports are rewritten for the browser                                                               |
| jsDelivr `gh/` from `main`                                 | Yes               | Build output committed to `main`: noisy diffs, merge conflicts, a second source of truth. Rejected                                           |
| jsDelivr `gh/` from a release-only commit (tag off `main`) | Yes               | The release workflow would need write access to push commits and tags, plus a separate self-contained bundle to maintain. Rejected for now   |
| GitHub Release asset as the script `src`                   | No                | GitHub serves release assets as `application/octet-stream` downloads with `nosniff`, so browsers refuse them as module scripts. Not possible |

Since v0.1.0 is on npm, the jsDelivr URLs above work, for example
`https://cdn.jsdelivr.net/npm/@und-ui/core@0.1.0/dist/all.js/+esm`.
If a no-build CDN is needed earlier, the release-only-commit option is the fallback.

## Releasing (maintainers)

1. Version with Changesets (`pnpm changeset version`) and merge to `main`. The tokens, core, css,
   tailwind and wrapper packages share one version (the Changesets "fixed" group).
2. Tag that commit `npm-vX.Y.Z`, where X.Y.Z is the fixed group's version, and push the tag.
   **Never push bare `vX.Y.Z` tags**: SwiftPM reads those as Swift package versions.
3. `.github/workflows/release.yml` checks the tag against the versions, builds, packs and checks
   every package, runs the install matrix, and creates the GitHub Release with the tarballs and
   `SHA256SUMS`.
4. If the repository variable `NPM_PUBLISH` is `true`, its `npm` job publishes the same tarballs
   to npm with trusted publishing (OIDC) and provenance, in the `npm` environment. Versions that
   are already on npm are skipped, so fonts, email and react-native (which version on their own)
   only publish when they changed. A pre-release version (`npm-v0.2.0-beta.1`) is published
   under the `next` dist-tag.

## npm owner checklist

Do these once, as the npm account owner. Nothing here goes in the repository: no npm token is
ever stored as a secret.

1. **Create the npm organization `und-ui`** (free plan; public packages) at
   <https://www.npmjs.com/org/create>. The scope `@und-ui` comes with it. Turn on two-factor
   authentication for your account.
2. **First publish of each package needs a normal npm login, not OIDC.** npm can only attach a
   trusted publisher to a package that already exists: the `npm trust` docs say "the package you're
   configuring must already exist on the npm registry", and the trusted publisher settings live on
   the package's settings page. So the very first version of each package is published from your
   machine:
   - Download the tarballs and `SHA256SUMS` from the GitHub Release for the first `npm-v*` tag
     and check them: `sha256sum --check SHA256SUMS`.
   - `npm login` (with 2FA), then for each tarball, in dependency order (tokens, core, then the
     rest): `npm publish ./und-ui-tokens-0.2.0.tgz --access public`.
     The tarballs contain `publishConfig.provenance: true`, which only works in CI, so add
     `--provenance=false` for this manual publish. That first version has no provenance; every
     later one does.
   - Alternative: `npm stage publish` can create a new package from a local session or a
     stage-only granular token; you then promote the staged version on npmjs.com.
   - If you used a token, revoke it right after.
3. **Configure a trusted publisher for every package** (Package → Settings → Trusted publishing,
   or `npm trust github <package> --file release.yml --repo mayank-urnextdoor/und-ui --env npm --allow-publish`
   with npm 11.15 or later):
   - Provider: GitHub Actions
   - Organization or user: `mayank-urnextdoor`, repository: `und-ui`
   - Workflow file name: `release.yml`
   - Environment: `npm`

   Packages: `@und-ui/tokens`, `core`, `css`, `tailwind`, `fonts`, `email`, `react`, `vue`,
   `angular`, `svelte`, `solid`, `react-native`. npm says a new trusted publisher configuration
   must complete its first successful publish within 2 days, so set it up shortly before the next
   release.

4. **Lock publishing down**: on each package, Settings → Publishing access → "Require two-factor
   authentication and disallow tokens". Trusted publishing keeps working.
5. **GitHub**: create the environment `npm` (Settings → Environments; add yourself as a required
   reviewer if you want to approve each publish), then set the repository variable
   `NPM_PUBLISH` to `true` (Settings → Secrets and variables → Actions → Variables).
6. Push the next `npm-vX.Y.Z` tag. The workflow needs npm 11.5.1+ and Node 22.14+ for trusted
   publishing; it installs a pinned npm 11 itself.
