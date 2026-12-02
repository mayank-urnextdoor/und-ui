---
title: Frameworks
description: Use UND UI in React, Vue, Angular, Svelte, Solid, Tailwind, plain HTML, PHP, Django and Rails, with install commands and a first component for each.
group: Get started
order: 4
updated: 2026-12-02
---

UND UI components are standard web components, so they work in every framework. React, Vue and Angular also get generated wrapper components. Svelte and Solid get typings only. Server-rendered stacks use the CDN autoloader or the CSS-only layer.

| Stack | Install | Use |
| --- | --- | --- |
| React 19 | `npm install @und-ui/react` | `import { UndButton } from '@und-ui/react'` |
| Vue 3 | `npm install @und-ui/vue` | `import { UndButton } from '@und-ui/vue'` |
| Angular 21+ | `npm install @und-ui/angular` | `import { UndButton } from '@und-ui/angular'`, add it to `imports` |
| Svelte 5, Solid 2 | `npm install @und-ui/svelte` or `@und-ui/solid` | Typings only: write `<und-button>` directly |
| Tailwind CSS v4 | `npm install @und-ui/tailwind` | `@import '@und-ui/tailwind';` in your CSS |
| PHP, Django, Rails | `npm install @und-ui/css` or the CDN link | `<button class="und-button">Save</button>` |

All wrappers are generated from the Custom Elements Manifest, so nobody edits them by hand. They are experimental (0.x).

## React

React 19. Each component renders the matching custom element with typed props and typed `onUnd*` event handlers, and registers its element on import. The files start with `'use client'`, so they work in the Next.js App Router.

```sh
npm install @und-ui/react @und-ui/css @und-ui/tokens
```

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

Load the tokens once in your CSS with `@import '@und-ui/tokens/css';`. To load one component without the others, import its subpath: `import { UndButton } from '@und-ui/react/button';`.

## Vue

Vue 3.5 or later. Import components where you need them, or install the plugin once. The plugin registers every wrapper globally, so it loads every element; prefer importing what you use.

```vue
<script setup lang="ts">
import { UndButton } from '@und-ui/vue';
</script>

<template>
  <UndButton variant="solid" tone="primary">Save</UndButton>
</template>
```

```ts
import { createApp } from 'vue';
import { UndUi } from '@und-ui/vue';
import '@und-ui/css';

createApp(App).use(UndUi).mount('#app');
```

Form controls support `v-model`. The generated `v-model` skips events during IME composition and commits on `compositionend`, so bound values never contain half-composed syllables.

## Angular

Angular 21 or later. Components are standalone. For `ngModel` and reactive forms, import the value accessors from `@und-ui/angular/forms`.

```ts
import { Component } from '@angular/core';
import { UndButton } from '@und-ui/angular';

@Component({
  selector: 'app-save',
  imports: [UndButton],
  template: `<und-button variant="solid" tone="primary">Save</und-button>`,
})
export class SaveComponent {}
```

`UND_UI_COMPONENTS` imports every component at once. Add `node_modules/@und-ui/css/dist/und.css` to the `styles` array in `angular.json`.

## Svelte

Svelte 5 renders custom elements natively, so `@und-ui/svelte` only adds types for the props, attributes and `onund-*` events of every element. It has no runtime tests in Svelte, only type checks.

```svelte
<script lang="ts">
  import '@und-ui/svelte';
  import '@und-ui/core/button.js';
  import '@und-ui/css';
</script>

<und-button variant="solid" tone="primary">Save</und-button>
```

## Solid

Solid 2 renders custom elements natively. `@und-ui/solid` adds JSX types for attributes, `prop:` properties and `onUnd-*` events. Like Svelte, it has type checks only.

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

## Tailwind CSS v4

The preset is CSS-first. It loads the tokens and adds a theme mapping, variants such as `dark:`, `und-more:`, `und-compact:` and `theme-kesar:`, and `und-*` utilities.

```css
@import 'tailwindcss';
@import '@und-ui/tokens/css';
@import '@und-ui/tokens/tailwind';
```

Utilities point at the CSS variables, so they follow the active theme and mode. Examples: `bg-bg-surface`, `text-fg-muted`, `bg-accent-solid`, `rounded-card`.

## Plain HTML, PHP, Django, Rails and Laravel

Two routes:

1. **The autoloader** from a CDN or your own static files. It loads only the `<und-*>` elements the page uses. See [Getting started](/docs/getting-started).
2. **The CSS-only layer**, with no JavaScript at all. Use `.und-*` classes on native elements:

```html
<button class="und-button">Save</button>
<a class="und-button und-button--outline und-button--neutral" href="/start">Get started</a>
```

To self-host, copy `node_modules/@und-ui/core/dist/cdn/` into your static files (Django's `static/`, Rails' `public/`) and point the script at `autoloader.js` there. Works with a strict Content Security Policy. See [CSS-only layer](/docs/css-only), [Server rendering](/docs/server-rendering) and [Security and CSP](/docs/security-and-csp).

## Elements inside your own shadow roots

The autoloader cannot see into shadow roots by itself. Pass the root once and it is scanned and watched:

```js
import { discover } from 'https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js';
discover(this.shadowRoot);
```
