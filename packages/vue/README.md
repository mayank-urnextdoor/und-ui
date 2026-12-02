# @und-ui/vue

Vue 3 components for **UND UI**, generated from the `@und-ui/core` Custom Elements Manifest: one
component per element, a plugin that registers them all, and `GlobalComponents` types.

**Status: experimental (0.x).** APIs may change between minor versions.

## Install

```sh
npm install @und-ui/vue @und-ui/css @und-ui/tokens
```

Peer dependency: `vue@^3.5`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

Load the theme once in your CSS: `@import '@und-ui/tokens/css';` (the `--und-*` custom properties;
without it the components fall back to the default light theme).

## Use

Import components where you need them:

```vue
<script setup lang="ts">
import { UndButton } from '@und-ui/vue';
</script>

<template>
  <UndButton variant="solid" tone="primary">Save</UndButton>
</template>
```

or install the plugin once:

```ts
import { createApp } from 'vue';
import { UndUi } from '@und-ui/vue';
import '@und-ui/css';
import App from './App.vue';

createApp(App).use(UndUi).mount('#app');
```

## License

[MIT](LICENSE)
