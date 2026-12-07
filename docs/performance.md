# Load only what you use

A page that shows one UND UI button should download the button, the shared runtime and nothing
else. This page shows how to get that in each stack, and what CI checks to keep it true.

Sizes are minified and gzipped (framework code not counted). The one-button rows were measured on
v0.1; the other rows are v0.2.0 figures (118 elements) or CI budgets from
`packages/core/.size-limit.js` and `packages/css/package.json`.

| What you load                                           | Size                          |
| ------------------------------------------------------- | ----------------------------- |
| One button with the shared runtime, any framework       | 11 to 12 kB                   |
| Every element (`all.js`, 130 elements)                  | under 179 kB (CI budget)      |
| The autoloader itself                                   | under 2 kB (CI budget 1.9 kB) |
| `@und-ui/css/base.css` + `@und-ui/css/button.css`       | about 2.8 kB                  |
| All of `@und-ui/css` (minified)                         | about 35 kB                   |
| `@und-ui/tokens/css/base.css` (default theme, Neutral)  | about 20 kB                   |
| One more theme (`@und-ui/tokens/css/themes/<name>.css`) | 0.6 to 6 kB                   |
| All 14 themes (`@und-ui/tokens/css`)                    | about 40 kB                   |

## npm and a bundler (Vite, webpack, Rollup, esbuild, Parcel)

Import the element entry for each element you use. Each one registers one element (or a family,
such as `menu.js` with its items):

```js
import '@und-ui/core/button.js';
import '@und-ui/core/dialog.js';
```

Avoid `@und-ui/core/all.js` in an app: it registers everything. The package `sideEffects` field
lists exactly the entry files that register elements, so bundlers drop everything else.

## React, Vue and Angular

Import the components from the package as usual. Each wrapper module imports only its own element
entry, and the wrapper packages are marked side-effect free, so a production build keeps only the
components you import:

```js
import { UndButton } from '@und-ui/react'; // or '@und-ui/vue', '@und-ui/angular'
```

Every component also has its own subpath:

```js
import { UndButton } from '@und-ui/react/button';
import { UndMenuItem } from '@und-ui/vue/menu-item';
import { UndDialog } from '@und-ui/angular/dialog';
```

Production bundles are the same either way. The subpath helps where nothing is tree-shaken: dev
servers that pre-bundle a whole package (Vite's dependency optimizer does), test runners and
server rendering without a bundler.

Vue: `app.use(UndUi)` registers every wrapper globally, so it loads every element. Import the
components you use instead.

## Svelte and Solid

The packages contain only types. Register the elements you use with their core entries:

```js
import '@und-ui/core/button.js';
```

## CDN and server-rendered pages (plain HTML, PHP, Django, Rails, Laravel)

Load the autoloader. It finds the `<und-*>` elements on the page, now and as they are added, and
loads only their modules:

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js"
></script>
```

- `dist/cdn/` is a ready-to-serve build: Lit is bundled in, every file is minified, and the
  elements share one copy of the runtime. A page with only `<und-button>` loads the autoloader,
  the button and the runtime (about 12.5 kB in total), not the other elements.
- To self-host, copy `node_modules/@und-ui/core/dist/cdn/` into your static files (for example
  Django's `static/`, Rails' `public/`) and point the script at `autoloader.js` there.
- Works with a strict Content Security Policy (`script-src 'self'` or your CDN's origin, Trusted
  Types): the autoloader has a fixed map from tag name to module, made at build time, and never
  builds a URL from page content. CI runs it under such a policy in Chromium, Firefox and WebKit.
- Elements inside your own shadow roots: the autoloader cannot see into them by itself. Pass the
  root once and it is scanned and watched:

  ```js
  import { discover } from 'https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js';
  discover(this.shadowRoot);
  ```

- Want everything in one request? Use `dist/cdn/all.js` instead of the autoloader (under 179 kB, the CI budget).
  Use one or the other on a page, not both.

Do not use jsDelivr's `/+esm` form for more than one element file. `/+esm` bundles each file on its
own, so every element brings its own copy of the shared runtime (and of the id counter that keeps
`aria-describedby` ids unique). `dist/cdn/` shares one copy.

The autoloader also works through npm (`import '@und-ui/core/autoloader.js'`): a bundler turns each
element into its own lazy chunk.

## CSS per component (`@und-ui/css`)

Load the base file once, then one file per component you use:

```css
@import '@und-ui/css/base.css'; /* layer order and base styles */
@import '@und-ui/css/button.css';
@import '@und-ui/css/text-field.css';
@import '@und-ui/css/form-field.css'; /* the .und-field wrapper: label, hint, error */
```

Each component file also declares the layer order, so the order you load them in does not matter.
From a CDN, use `https://cdn.jsdelivr.net/npm/@und-ui/css@0.2.0/dist/button.css` and so on.
`@und-ui/css` (or `und.css`) is still the single file with everything. With the web components,
you need only `@und-ui/css/undefined.css` (the styles before the elements upgrade).

## Tokens per theme (`@und-ui/tokens`)

`css/base.css` holds every token, light and dark modes and the default theme (Neutral, with its Figtree
`@font-face` rules). Add only the
themes you use:

```css
@import '@und-ui/tokens/css/base.css';
@import '@und-ui/tokens/css/themes/kesar.css'; /* if you use data-und-theme="kesar" */
```

`@und-ui/tokens/css` is every theme in one file.

## What CI checks

- `tools/test/load-only-what-you-use.test.ts` bundles a one-component consumer for the core entry,
  each wrapper (package root and subpath), Svelte and Solid. It fails if `und-button` brings any
  other element or goes over its byte budget, or if any wrapper brings more elements than its
  core entry. It also checks the generated autoloader map and the per-component CSS files. All of
  it is generated from `custom-elements.json`, so new components are covered without edits.
- `tests/autoload/run.mjs` loads a page with only `<und-button>` under a strict CSP in Chromium,
  Firefox and WebKit, and fails if any other element module is requested.
- `pnpm size` budgets: the autoloader (1.9 kB), every element, `all.js`, `base.css` and
  `button.css`.
