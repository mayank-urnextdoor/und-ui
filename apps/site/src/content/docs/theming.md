---
title: Theming
description: "Six themes, light and dark modes, contrast and density, chosen with data-und-* attributes. Switch at runtime, scope a theme to a section, or load one."
group: Foundations
order: 1
updated: 2026-12-02
---

You theme UND UI by setting `data-und-*` attributes on `<html>` or on any element. The CSS updates at once, with no rebuild or reload. Every colour, radius, space and duration is a `--und-*` CSS custom property, so your own CSS can follow the theme too. To see the themes live, open [Themes](/themes).

## The six themes

| Theme | Attribute value | Accent | Character | Modes |
| --- | --- | --- | --- | --- |
| Ujala | `ujala` (default) | UND Indigo `#504bf2`, white text | Friendly and modern. The UND brand | light, dark |
| Kesar | `kesar` | Saffron `#f68001`, dark text | Warm and festive; rounder corners; Anek headings | light, dark |
| Neem | `neem` | Green `#018241` | Calm and steady | light, dark |
| Mitti | `mitti` | Terracotta `#bb4d2a` | Editorial; serif headings, cream canvas, softest corners, slower motion | light, dark |
| Raat | `raat` | Indigo with a brighter glow | Night and media; glass materials on | dark only |
| Sutra | `sutra` | Near-black (near-white in dark) solid, blue links | Monochrome and precise; Geist type, sharp corners, compact density, quicker motion | light, dark |

A theme sets more than colour. It also sets the radius factor, the motion tempo and character, the default density, whether glass materials are on, and the heading fonts.

Every theme gets a "more contrast" variant, reduced transparency, reduced motion and forced-colours handling. A theme cannot switch any of these off. A test checks every documented text and UI colour pair against WCAG 2.2 AA in all 22 theme, mode and contrast combinations.

## Attributes

```html
<html
  data-und-theme="kesar"
  data-und-mode="system"
  data-und-contrast="auto"
  data-und-density="auto"
  data-und-transparency="auto"
  data-und-motion="auto"
></html>
```

| Attribute | Values | Without the attribute (or with `auto` / `system`) |
| --- | --- | --- |
| `data-und-theme` | `ujala`, `kesar`, `neem`, `mitti`, `raat`, `sutra` | Ujala |
| `data-und-mode` | `light`, `dark`, `system` | Follows `prefers-color-scheme`. Raat is always dark |
| `data-und-contrast` | `more`, `auto` | Follows `prefers-contrast: more` |
| `data-und-density` | `comfortable`, `compact`, `touch`, `auto` | The theme's density; `touch` on coarse pointers |
| `data-und-transparency` | `reduced`, `auto` | Follows `prefers-reduced-transparency` |
| `data-und-motion` | `reduced`, `auto` | Follows `prefers-reduced-motion` |

`data-und-glass="off"` turns glass materials off. Safari has no reduced-transparency media query, so set `data-und-transparency="reduced"` or `data-und-glass="off"` yourself if you need it there.

When the operating system is in forced colours mode (`forced-colors: active`, for example Windows High Contrast), the tokens map to system colours.

## Scoped themes

Any element with `data-und-theme`, `data-und-mode` or `data-und-contrast` starts its own scope. Attributes it does not set are inherited from one level up. A dark island inside a Kesar page stays Kesar:

```html
<html data-und-theme="kesar">
  <body>
    <section data-und-mode="dark">Kesar, dark</section>
    <aside data-und-theme="sutra">Sutra, in the page's mode</aside>
  </body>
</html>
```

The [Themes](/themes) page uses exactly this to preview a theme inside a panel.

## Switching at runtime

Change the attribute:

```js
const root = document.documentElement;
root.dataset.undTheme = 'neem';
root.dataset.undMode = 'dark';
root.dataset.undContrast = 'more';
```

Store the user's choice yourself (for example in `localStorage`) and set the attributes before first paint to avoid a flash of the wrong theme.

## Loading the CSS

```css
/* Everything: all six themes and every mode */
@import '@und-ui/tokens/css';

/* Or the base (Ujala plus every mode) and only the themes you use */
@import '@und-ui/tokens/css/base.css';
@import '@und-ui/tokens/css/themes/kesar.css';
```

One extra theme file is 0.6 to 4 kB gzip. See [Performance](/docs/performance). With Tailwind v4, `@import '@und-ui/tailwind';` loads the tokens too. For CSS-in-JS, `@und-ui/tokens` exports `vars` (values like `'var(--und-bg-surface)'` that follow the theme) and `getTokens({ theme, mode, contrast, density, motion })`, which returns the resolved values.

## Using tokens in your own CSS

Use semantic tokens. They change with the theme, the mode and the contrast setting. Primitive tokens do not know about the theme.

```css
.panel {
  background: var(--und-bg-surface);
  color: var(--und-fg-default);
  border: var(--und-border-width-thin) solid var(--und-border-subtle);
  border-radius: var(--und-shape-card);
  box-shadow: var(--und-shadow-1);
}
.panel:focus-visible {
  outline: var(--und-focus-width) solid var(--und-focus-ring);
  outline-offset: var(--und-focus-offset);
}
```

See [Design tokens](/docs/design-tokens) for the naming scheme and the common tokens.

## Knobs

- `--und-radius-factor` scales every radius.
- `--und-motion-tempo` scales every duration. It is clamped to 0.75 to 1.5.

Reduced motion is designed, not just switched off. Durations drop to 0, page transitions become a short cross-fade and spinners run at half speed. Tempo never scales reduced-motion values.

## Build your own theme

A theme is a block of token overrides. The simplest custom theme overrides semantic tokens in a scope you choose:

```css
[data-brand="acme"] {
  --und-accent-solid: #0b6e4f;
  --und-accent-solid-hover: #095a40;
  --und-fg-on-accent: #ffffff;
  --und-radius-factor: 1.25;
}
```

```html
<section data-brand="acme">
  <und-button variant="solid" tone="primary">Pay now</und-button>
</section>
```

Check contrast yourself when you override colours. The built-in themes are tested against WCAG 2.2 AA, but your overrides are not. Prefer overriding `--und-radius-factor`, `--und-motion-tempo` and the semantic accent tokens over primitives. Token names are part of the public API; renaming one is a breaking change, and this is a 0.x release, so check the [changelog](/changelog) when you upgrade.

Components also expose hooks (for example `--und-button-height`) so you can restyle one component without reaching into its shadow DOM.

## Native platforms

The native packages use the same themes through each platform's own mechanism: `UndThemeScope` in Flutter, `.undTheme(.raat)` in SwiftUI, `UndColors.of(...)` and `UndThemeSpec` in Jetpack Compose, and `getTheme(...)` or `UndThemeProvider` in React Native. See [Native](/docs/native).
