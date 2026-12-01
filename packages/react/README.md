# @und-ui/react

React 19 components for **UND UI**, generated from the `@und-ui/core` Custom Elements Manifest. Each
component renders the matching custom element with typed props and typed `onUnd*` event handlers,
and registers its element on import. The files start with `'use client'`, so they work in the
Next.js App Router.

**Status: pre-alpha.** APIs will change.

## Install

```sh
npm install @und-ui/react @und-ui/css
```

Peer dependency: `react@^19`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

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

## License

[MIT](LICENSE)
