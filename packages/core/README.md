# @und-ui/core

The web components of **UND UI**, the MIT-licensed, all-platform UI library: Lit 3 custom elements
(`und-button`, `und-dialog`, `und-text-field` and more), their controllers and the
[Custom Elements Manifest](https://custom-elements-manifest.open-wc.org/) (`custom-elements.json`).
They work in any framework, or with none.

**Status: experimental (0.x).** APIs may change between minor versions.

## Install

```sh
npm install @und-ui/core
```

pnpm, yarn, bun, deno, CDN and GitHub release tarballs are covered in
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

## Use

Register only the elements you use (each entry point defines its element once):

```js
import '@und-ui/core/button.js';
import '@und-ui/core/dialog.js';
```

or register everything:

```js
import '@und-ui/core/all.js';
```

```html
<und-button variant="solid" tone="primary">Save</und-button>
```

Without a bundler (CDN, PHP, Django, Rails), load `dist/cdn/autoloader.js` and it imports only the
elements on the page. See
[Load only what you use](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/performance.md).

The root entry (`@und-ui/core`) has no side effects. It exports the component classes, types and the
runtime, so you can call `UndButton.define()` yourself.

## Entry points

| Import                                  | What it is                                         |
| --------------------------------------- | -------------------------------------------------- |
| `@und-ui/core`                          | Classes, types and runtime (no registration)       |
| `@und-ui/core/all.js`                   | Registers every element                            |
| `@und-ui/core/<element>.js`             | Registers one element, for example `button.js`     |
| `@und-ui/core/autoloader.js`            | Loads the elements a page uses, when they appear   |
| `@und-ui/core/cdn/*`                    | Self-contained build for `<script>` tags and CDNs  |
| `@und-ui/core/controllers/*`, `utils/*` | Shared Lit controllers and helpers                 |
| `@und-ui/core/custom-elements.json`     | The Custom Elements Manifest (public API contract) |

Pair it with [`@und-ui/css`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/css) for the `:not(:defined)` styles and the CSS-only layer, and
with [`@und-ui/tokens`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/tokens) for the `--und-*` custom properties.

Framework wrappers: [`@und-ui/react`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/react), [`@und-ui/vue`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/vue),
[`@und-ui/angular`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/angular), [`@und-ui/svelte`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/svelte), [`@und-ui/solid`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/solid).

## License

[MIT](LICENSE)
