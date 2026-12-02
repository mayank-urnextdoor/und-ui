---
title: Installation
description: Install UND UI with npm, pnpm, yarn, bun or Deno, from jsDelivr, or from GitHub Release tarballs. All 12 packages and what each one is for.
group: Get started
order: 3
updated: 2026-12-02
---

Install `@und-ui/core`, `@und-ui/css` and `@und-ui/tokens` from npm, or load them from a CDN. Every package is ESM only and needs Node 22.12 or later for tooling. Native platforms are covered on [Native](/docs/native).

> [!NOTE]
> **v0.2.0 is on npm** under the [`@und-ui`](https://www.npmjs.com/org/und-ui) scope. The same tarballs are attached to the [GitHub Release](https://github.com/mayank-urnextdoor/und-ui/releases/tag/npm-v0.2.0) with a `SHA256SUMS` file. `@und-ui/email` and `@und-ui/fonts` stay at 0.1.0 and `@und-ui/react-native` is 0.1.1.

## The packages

| Package | What it is |
| --- | --- |
| `@und-ui/tokens` | Design tokens: CSS custom properties, JS/TS, JSON, SCSS, Tailwind, native |
| `@und-ui/core` | The web components (Lit 3) and the Custom Elements Manifest |
| `@und-ui/css` | CSS-only layer (`.und-*` classes) and `:not(:defined)` styles |
| `@und-ui/tailwind` | Tailwind CSS v4 preset |
| `@und-ui/fonts` | Self-hosted fonts (subset WOFF2) |
| `@und-ui/email` | Email-safe, table-based button and card HTML |
| `@und-ui/react` | React 19 wrappers |
| `@und-ui/vue` | Vue 3 components and plugin |
| `@und-ui/angular` | Angular standalone components (`@und-ui/angular/forms` for `ControlValueAccessor`) |
| `@und-ui/svelte` | Svelte 5 element typings |
| `@und-ui/solid` | Solid 2 JSX typings |
| `@und-ui/react-native` | React Native components (New Architecture, Reanimated 4) |

The wrappers depend on `@und-ui/core`, so you only add the wrapper for your framework.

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

Framework wrappers each bring `@und-ui/core` with them:

```sh
npm install @und-ui/react      # or @und-ui/vue, @und-ui/angular, @und-ui/svelte, @und-ui/solid
```

Then register the elements you use and load the styles:

```js
import '@und-ui/core/button.js'; // registers <und-button>
import '@und-ui/tokens/css'; // --und-* custom properties (with a CSS-aware bundler)
import '@und-ui/css'; // :not(:defined) styles and the CSS-only layer
```

With Tailwind CSS v4, add `@import '@und-ui/tailwind';` to your CSS. To load less, see [Performance](/docs/performance).

## From a CDN

Use `<script type="module">` from jsDelivr. Pin an exact version.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.2.0/dist/css/base.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.2.0/dist/undefined.css" />
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js"
></script>
```

Or all 118 elements in one file (under 138 kB gzip, the CI budget):

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/all.js"></script>
```

`dist/cdn/` is a self-contained build (Lit bundled, minified) with no bare imports. It works from jsDelivr, unpkg or your own static files without `/+esm` or an import map, and the elements share one copy of the runtime. It is served unchanged, so Subresource Integrity (SRI) works for the files you link directly.

Use jsDelivr's `/+esm` form only for a single file such as `all.js`. It bundles each file on its own, so two element files loaded that way each carry their own runtime, and `/+esm` files are generated, so do not use SRI hashes on them. v0.1.0 has no `dist/cdn/`.

## From a GitHub Release

Each JS release is a GitHub Release on a tag named `npm-vX.Y.Z` (for example `npm-v0.2.0`). It has one tarball per package and a `SHA256SUMS` file. The tarballs are the exact files published to npm.

```text
https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-core-0.2.0.tgz
https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-tokens-0.2.0.tgz
https://github.com/mayank-urnextdoor/und-ui/releases/download/npm-v0.2.0/und-ui-react-0.2.0.tgz
```

The file name is the package name without the `@`, with `/` replaced by `-`, plus the version. Check downloads against `SHA256SUMS` with `sha256sum --check --ignore-missing SHA256SUMS`.

Packages depend on each other by version, so to install from tarballs only, point every UND UI package you use at its tarball and override it. With npm:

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

| Manager | Where the override goes |
| --- | --- |
| npm | `overrides` in `package.json` (as above) |
| pnpm | `overrides` in `pnpm-workspace.yaml` (same URLs) |
| yarn classic and berry | `resolutions` in `package.json` (same URLs) |
| bun | `overrides` (or `resolutions`) in `package.json` (same URLs) |
| deno | Not supported for tarball URLs; use the npm registry |

The wrappers (`react`, `vue`, `angular`, `svelte`, `solid`) depend on `core`; `tailwind` and `react-native` depend on `tokens`. `core` itself depends only on third-party packages: `lit`, `@floating-ui/dom` and the invoker fallback.

## Next

- [Getting started](/docs/getting-started) for a first page.
- [Frameworks](/docs/frameworks) for React, Vue, Angular, Svelte, Solid and server-rendered stacks.
