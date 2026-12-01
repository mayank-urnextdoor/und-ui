# @und-ui/solid

Solid 2 JSX typings for **UND UI**, generated from the `@und-ui/core` Custom Elements Manifest.
Solid renders custom elements natively, so this package only adds types for every `und-*` element:
attributes, `prop:` properties and `onUnd-*` events.

**Status: pre-alpha.** APIs will change.

## Install

```sh
npm install @und-ui/solid @und-ui/core @und-ui/css
```

Peer dependency: `@solidjs/web@^2`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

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

## License

[MIT](LICENSE)
