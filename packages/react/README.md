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

## Charts and rich text (optional)

`@und-ui/charts` and `@und-ui/richtext` are optional peer dependencies: install the one you use and
import its subpath. The main `@und-ui/react` entry never loads them.

```sh
npm install @und-ui/charts      # for @und-ui/react/charts
npm install @und-ui/richtext    # for @und-ui/react/richtext
```

```tsx
import { UndChart } from '@und-ui/react/charts';
import { UndRichTextEditor } from '@und-ui/react/richtext';

<UndChart
  type="bar"
  label="Visits"
  data={{ labels: ['Jan', 'Feb'], series: [{ name: 'Visits', data: [3, 5] }] }}
/>;
<UndRichTextEditor label="Notes" name="notes" onInput={(e) => setHtml(e.currentTarget.value)} />;
```

## License

[MIT](LICENSE)
