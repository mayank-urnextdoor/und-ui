# @und-ui/svelte

Svelte 5 element typings for **UND UI**, generated from the `@und-ui/core` Custom Elements Manifest.
Svelte renders custom elements natively, so this package only adds types: the props, attributes and
`onund-*` events of every `und-*` element are checked in `.svelte` files.

**Status: pre-alpha.** APIs will change.

## Install

```sh
npm install @und-ui/svelte @und-ui/core @und-ui/css
```

Peer dependency: `svelte@^5`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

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

## License

[MIT](LICENSE)
