# @und-ui/react

React 19 components for **UND UI**, generated from the `@und-ui/core` Custom Elements Manifest. Each
component renders the matching custom element with typed props and typed `onUnd*` event handlers,
and registers its element on import. The files start with `'use client'`, so they work in the
Next.js App Router.

**Status: experimental (0.x).** APIs may change between minor versions.

## Install

```sh
npm install @und-ui/react @und-ui/css @und-ui/tokens
```

Peer dependency: `react@^19`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

Load the theme once in your CSS: `@import '@und-ui/tokens/css';` (the `--und-*` custom properties;
without it the components fall back to the default light theme).

## Use

```tsx
import '@und-ui/css';
import { UndButton } from '@und-ui/react';

export function Save() {
  return (
    <UndButton variant="solid" tone="primary" onClick={() => console.log('saved')}>
      Save
    </UndButton>
  );
}
```

To load one component without the others, import its subpath:
`import { UndButton } from '@und-ui/react/button';`. See
[Load only what you use](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/performance.md).

## License

[MIT](LICENSE)
