# @und-ui/solid

Solid 2 JSX typings for **UND UI**, generated from the `@und-ui/core` Custom Elements Manifest.
Solid renders custom elements natively, so this package only adds types for every `und-*` element:
attributes, `prop:` properties and `onUnd-*` events.

**Status: experimental (0.x).** APIs may change between minor versions.

## Install

```sh
npm install @und-ui/solid @und-ui/core @und-ui/css @und-ui/tokens
```

Peer dependency: `@solidjs/web@^2`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

Load the theme once in your CSS: `@import '@und-ui/tokens/css';` (the `--und-*` custom properties;
without it the components fall back to the default light theme).

## Use

```tsx
import '@und-ui/solid';
import '@und-ui/core/button.js';
import '@und-ui/css';

export function Save() {
  return (
    <und-button variant="solid" tone="primary">
      Save
    </und-button>
  );
}
```

## Charts and rich text (optional)

`@und-ui/charts` and `@und-ui/richtext` are optional peer dependencies. Install the one you use,
import its element, and import the typings from the matching subpath:

```ts
import '@und-ui/charts/chart.js';
import '@und-ui/solid/charts'; // types <und-chart>
import '@und-ui/richtext/rich-text-editor.js';
import '@und-ui/solid/richtext'; // types <und-rich-text-editor>
```

## License

[MIT](LICENSE)
