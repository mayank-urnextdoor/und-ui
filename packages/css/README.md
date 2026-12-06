# @und-ui/css

The JavaScript-free layer of **UND UI**: `.und-*` classes in `@layer und.*` cascade layers for
server-rendered HTML (PHP, Django, Rails, Laravel, static sites), plus the `:not(:defined)` styles
that keep the [`@und-ui/core`](https://github.com/mayank-urnextdoor/und-ui/tree/main/packages/core) web components readable before JavaScript upgrades them.
Both read the same `--und-*` custom properties, so they look the same.

**Status: experimental (0.x).** Class names may change between minor versions.

## Install

```sh
npm install @und-ui/css @und-ui/tokens
```

Load `@import '@und-ui/tokens/css';` before it for the theme values (`--und-*`); without it the
classes fall back to the default light theme.

Or without a package manager, from the CDN or a GitHub release: see
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

## Use

```js
import '@und-ui/css'; // the bundled stylesheet, all layers
```

```css
@import '@und-ui/css/und.css';
```

```html
<button class="und-button und-button--solid">Save</button>
<a class="und-button und-button--outline und-button--neutral" href="/start">Get started</a>
```

## Files

| Import                                 | What it is                                         |
| -------------------------------------- | -------------------------------------------------- |
| `@und-ui/css` or `@und-ui/css/und.css` | Everything in one file                             |
| `@und-ui/css/base.css`                 | Layer order and base layer (load it first)         |
| `@und-ui/css/<name>.css`               | One component on its own, for example `button.css` |
| `@und-ui/css/undefined.css`            | `:not(:defined)` styles for the web components     |
| `@und-ui/css/components/<name>.css`    | One component, without the layer order             |

Load only what you use: `base.css` once, then one file per component (form controls also use
`form-field.css` for the `.und-field` label, hint and error):

```css
@import '@und-ui/css/base.css';
@import '@und-ui/css/button.css';
```

Every rule sits in a cascade layer (`und.tokens`, `und.base`, `und.components`, `und.utilities`), so
your own unlayered CSS wins without `!important`.

## License

[MIT](LICENSE)
