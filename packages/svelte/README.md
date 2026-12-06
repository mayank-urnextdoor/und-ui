# @und-ui/svelte

Svelte 5 element typings for **UND UI**, generated from the `@und-ui/core` Custom Elements Manifest.
Svelte renders custom elements natively, so this package only adds types: the props, attributes and
`onund-*` events of every `und-*` element are checked in `.svelte` files.

**Status: experimental (0.x).** APIs may change between minor versions.

## Install

```sh
npm install @und-ui/svelte @und-ui/core @und-ui/css @und-ui/tokens
```

Peer dependency: `svelte@^5`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

Load the theme once in your CSS: `@import '@und-ui/tokens/css';` (the `--und-*` custom properties;
without it the components fall back to the default light theme).

## Use

```svelte
<script lang="ts">
  import '@und-ui/svelte';
  import '@und-ui/core/button.js';
  import '@und-ui/css';
</script>

<und-button variant="solid" tone="primary">Save</und-button>
```

Importing `@und-ui/svelte` once (or adding it to `compilerOptions.types`) loads the typings. The
`@und-ui/core/<element>.js` imports register the elements.

## Charts and rich text (optional)

`@und-ui/charts` and `@und-ui/richtext` are optional peer dependencies. Install the one you use,
import its element, and import the typings from the matching subpath:

```ts
import '@und-ui/charts/chart.js';
import '@und-ui/svelte/charts'; // types <und-chart>
import '@und-ui/richtext/rich-text-editor.js';
import '@und-ui/svelte/richtext'; // types <und-rich-text-editor>
```

## License

[MIT](LICENSE)
