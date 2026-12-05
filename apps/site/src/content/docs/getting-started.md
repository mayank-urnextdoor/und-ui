---
title: Getting started
description: Put a UND UI button on a page in five minutes with a CDN link, or add it to a bundler project with three imports.
group: Get started
order: 2
updated: 2026-12-02
---

The fastest start is one HTML file and three tags from a CDN. The second route is a bundler project with three imports. Both load only the components the page uses.

## Quick start with a CDN

Create `index.html` and open it in a browser. No build step, no install.

1. Load the tokens, the early styles and the autoloader.
2. Write `<und-*>` elements.
3. Optionally set the theme with attributes on `<html>`.

```html
<!doctype html>
<html lang="en" data-und-theme="nabh" data-und-mode="system">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>UND UI</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.2.0/dist/css/base.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.2.0/dist/undefined.css" />
    <script
      type="module"
      src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js"
    ></script>
  </head>
  <body>
    <und-button variant="solid" tone="primary">Save</und-button>
  </body>
</html>
```

The autoloader (under 2 kB gzip) finds the `<und-*>` tags on the page, including ones added later, and loads only those elements. `undefined.css` styles elements that have not loaded yet, so the page does not jump when they appear.

Always pin an exact version in CDN URLs. To load every element in one request instead, use `dist/cdn/all.js` (under 138 kB gzip, the CI budget). Use the autoloader or `all.js`, not both.

## Quick start with a bundler

Install the packages:

```sh
npm install @und-ui/core @und-ui/css @und-ui/tokens
```

Load the styles in your main stylesheet. Vite and most bundlers resolve these imports:

```css
@import '@und-ui/tokens/css'; /* --und-* custom properties for every theme */
@import '@und-ui/css'; /* .und-* classes and styles for elements that have not loaded yet */
```

Register the elements you use:

```js
import '@und-ui/core/button.js';
import '@und-ui/core/text-field.js';
import '@und-ui/core/dialog.js';
```

Write HTML:

```html
<html lang="en" data-und-theme="nabh" data-und-mode="system">
  <body>
    <und-text-field label="Full name" name="name" required></und-text-field>

    <button type="button" commandfor="profile" command="--und-open">Edit profile</button>
    <und-dialog id="profile" label="Edit profile">
      <p>Your changes are saved when you press Save.</p>
      <und-button variant="solid" tone="primary">Save</und-button>
    </und-dialog>
  </body>
</html>
```

The dialog opens from a plain `<button>` through invoker commands (`commandfor` and `command`). Browsers without invoker commands get a small fallback that loads only when needed.

## Try a theme

Change the attributes on `<html>`. Nothing needs a rebuild:

```html
<html data-und-theme="kesar" data-und-mode="dark" data-und-contrast="more"></html>
```

Nabh is the default theme and is built into base.css. The others (Ujala, Kesar, Neem, Mitti, Raat, Sutra, Neutral, Stone, Butter, Chocolate, Gothic, Matcha and Y2K) are one CSS file each. See [Theming](/docs/theming) or try them live on the [Themes](/themes) page.

## Next steps

- Using a framework? See [Frameworks](/docs/frameworks).
- Building for mobile? See [Native](/docs/native).
- Need a page that works with no JavaScript? See [CSS-only layer](/docs/css-only).
- Want to edit code and watch it render? Open the [Playground](/playground).
