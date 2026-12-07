# Theming

UND UI styles everything from design tokens. The tokens live in [`packages/tokens`](../packages/tokens) as DTCG 2025.10 JSON and compile to CSS custom properties, SCSS, JS/TS, JSON, Tailwind v4, Swift, Kotlin, Dart, React Native and Android XML. The web components, the CSS layer, the Tailwind preset, the email snippets and the native packages all read the same values.

This page covers the web. The [tokens README](../packages/tokens/README.md) has the full reference, including the native APIs.

## Tokens

Tokens come in three layers:

| Layer     | What it holds                                                                                     | Examples                                                                  |
| --------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Primitive | Raw scales: 15 OKLCH colour scales with 12 steps each (plus alpha steps), spacing, radius, motion | `--und-color-indigo-9`, `--und-space-4`, `--und-radius-md`                |
| Semantic  | What a value is for: surfaces, text, borders, accent, focus, status, type and motion              | `--und-bg-surface`, `--und-fg-muted`, `--und-accent-solid`                |
| Component | Hooks a component exposes so you can restyle it without reaching into its shadow DOM              | `--und-button-height`, `--und-button-tone`, `--und-button-padding-inline` |

Use semantic tokens in your own CSS. They change with the theme, the mode and the contrast setting. Primitive tokens do not know about the theme.

Colours are generated as 12-step OKLCH scales from a small seed per theme. By default the CSS uses sRGB hex values. On wide-gamut screens (`color-gamut: p3`), colours outside sRGB switch to `color(display-p3 …)`.

## CSS variable naming

Every public custom property starts with `--und-`:

```
--und-{category}-{role}-{variant?}-{state?}
```

- Primitives: `--und-{category}-{scale}-{step}`, for example `--und-color-neutral-12` or `--und-space-8`.
- Semantic: `--und-{category}-{role}-{state?}`, for example `--und-bg-muted-hover`, `--und-status-danger-fg` or `--und-text-body-md-size`.
- Component hooks: `--und-{component}-{part?}-{property}-{state?}`, for example `--und-button-tone-hover`.
- States always come last (`-hover`, `-active`, `-disabled`).
- Semantic and component names never name a hue. `--und-accent-solid` is fine; `--und-indigo-button` is not.
- Names are kebab-case and use logical directions (`inline`, `block`, `start`, `end`), never `left` or `right`.

Token names are part of the public API. Renaming one is a breaking change.

Some common semantic tokens:

| Group   | Tokens                                                                                                              |
| ------- | ------------------------------------------------------------------------------------------------------------------- |
| Surface | `--und-bg-canvas`, `--und-bg-surface`, `--und-bg-raised`, `--und-bg-subtle`, `--und-bg-muted`, `--und-bg-overlay`   |
| Text    | `--und-fg-default`, `--und-fg-muted`, `--und-fg-subtle`, `--und-fg-disabled`, `--und-fg-on-accent`                  |
| Border  | `--und-border-subtle`, `--und-border-default`, `--und-border-strong`, `--und-border-control`                        |
| Accent  | `--und-accent-solid`, `--und-accent-solid-hover`, `--und-accent-bg`, `--und-accent-fg`, `--und-accent-border`       |
| Status  | `--und-status-{info,success,warning,danger}-{bg,fg,border,solid,on-solid}`                                          |
| Focus   | `--und-focus-ring`, `--und-focus-width`, `--und-focus-offset`                                                       |
| Shape   | `--und-shape-control`, `--und-shape-card`, `--und-shape-dialog`, `--und-radius-{xs…3xl}`                            |
| Depth   | `--und-shadow-0` to `--und-shadow-5`                                                                                |
| Type    | `--und-font-sans`, `--und-font-mono`, `--und-text-body-md-font`, `--und-text-body-md-size`, `--und-text-body-md-lh` |
| Motion  | `--und-motion-*` durations, `--und-ease-*`, `--und-spring-{snap,smooth,snappy,gentle,bouncy,expressive}`            |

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

## The 14 themes

Neutral is the default (since 0.4; it was Nabh in 0.3). It is the look of the Astryx docs: black and `#474747` text, a near-black `#1b1b1b` accent, 6, 10 and 12 px radii, a 14/20 px body and Figtree. `base.css` carries it, including Figtree's `@font-face` rules (`font-display: swap`; the font files ship in `@und-ui/tokens/fonts/`). Nabh, the blue Astryx defaults, is an optional theme: load `css/themes/nabh.css` and set `data-und-theme="nabh"`. Neutral, Nabh, Stone, Butter, Chocolate, Gothic, Matcha and Y2K are palette themes whose visual design is ported from Astryx (MIT; see [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)). The other six are the original UND UI themes.

| Theme     | Attribute value     | Accent                                                          | Character                                                                          | Modes       |
| --------- | ------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------- |
| Neutral   | `neutral` (default) | Near-black `#1b1b1b` (dark `#f1f1f1`)                           | Restrained greys; Figtree. Built into `base.css`                                   | light, dark |
| Nabh      | `nabh`              | Sky blue `#0064e0` (dark `#0171e3`)                             | Clear and familiar; cool greys, system fonts, crisp corners                        | light, dark |
| Stone     | `stone`             | Slate `#25252a` (dark `#f0f0f9`)                                | Warm stone and slate; Figtree body, Montserrat headings                            | light, dark |
| Butter    | `butter`            | Blue `#225bff` (dark yellow `#fdee8c`)                          | Creamy yellows; Outfit, Sarina display                                             | light, dark |
| Chocolate | `chocolate`         | Brown `#8c5927` (dark `#d4a06a`)                                | Rich browns, editorial; Fraunces headings                                          | light, dark |
| Gothic    | `gothic`            | Pale blue-white `#e8f1f6`                                       | Deep blue-greys; blackletter display, Fustat body                                  | dark only   |
| Matcha    | `matcha`            | Olive green `#3e481d` (dark `#c0cba9`)                          | Earthy greens, roomy spacing; Playwrite headings                                   | light, dark |
| Y2K       | `y2k`               | Dark brown `#2d241b` (dark `#edeffc`), pink and lime highlights | Periwinkle, hot pink and lime; square corners, Poppins                             | light, dark |
| Ujala     | `ujala`             | UND Indigo `#504bf2`, white text                                | Friendly and modern. The original UND brand theme                                  | light, dark |
| Kesar     | `kesar`             | Saffron `#f68001`, dark text                                    | Warm and festive; rounder corners; Anek headings                                   | light, dark |
| Neem      | `neem`              | Green `#018241`                                                 | Calm and steady                                                                    | light, dark |
| Mitti     | `mitti`             | Terracotta `#bb4d2a`                                            | Editorial; serif headings, cream canvas, softest corners, slower motion            | light, dark |
| Raat      | `raat`              | Indigo with a brighter glow                                     | Night and media; glass materials on                                                | dark only   |
| Sutra     | `sutra`             | Near-black (or near-white in dark) solid, blue links            | Monochrome and precise; Geist type, sharp corners, compact density, quicker motion | light, dark |

A theme sets more than colour. It also sets the radius factor, the motion tempo and character, the default density, whether glass materials are on, and the heading fonts.

Every theme gets a "more contrast" variant, reduced transparency, reduced motion and forced-colours handling. A theme cannot switch any of these off. A test checks every documented text and UI colour pair against WCAG 2.2 AA in all 52 theme, mode and contrast combinations.

## Choosing a theme, mode, contrast and density

Set `data-und-*` attributes on `<html>`:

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

| Attribute               | Values                                    | Without the attribute (or with `auto` / `system`)               |
| ----------------------- | ----------------------------------------- | --------------------------------------------------------------- |
| `data-und-theme`        | X                                         |
| `data-und-mode`         | `light`, `dark`, `system`                 | Follows `prefers-color-scheme`. Raat and Gothic are always dark |
| `data-und-contrast`     | `more`, `auto`                            | Follows `prefers-contrast: more`                                |
| `data-und-density`      | `comfortable`, `compact`, `touch`, `auto` | The theme's density; `touch` on coarse pointers                 |
| `data-und-transparency` | `reduced`, `auto`                         | Follows `prefers-reduced-transparency`                          |
| `data-und-motion`       | `reduced`, `auto`                         | Follows `prefers-reduced-motion`                                |

`data-und-glass="off"` turns glass materials off. Safari has no reduced-transparency media query, so set `data-und-transparency="reduced"` or `data-und-glass="off"` yourself if you need it there.

When the OS is in forced colours mode (`forced-colors: active`, for example Windows High Contrast), the tokens map to system colours.

### Scoped themes

Any element with `data-und-theme`, `data-und-mode` or `data-und-contrast` starts its own scope. Attributes it does not set are inherited from one level up. For example, a dark island inside a Kesar page stays Kesar:

```html
<html data-und-theme="kesar">
  <body>
    <section data-und-mode="dark">Kesar, dark</section>
    <aside data-und-theme="sutra">Sutra, in the page's mode</aside>
  </body>
</html>
```

### Switching at runtime

Change the attribute. The CSS updates at once; nothing needs a rebuild or a reload.

```js
const root = document.documentElement;
root.dataset.undTheme = 'neem';
root.dataset.undMode = 'dark';
root.dataset.undContrast = 'more';
```

Store the user's choice yourself (for example in `localStorage`) and set the attributes before first paint to avoid a flash of the wrong theme.

## Loading the CSS

```css
/* Everything: all 14 themes and every mode */
@import '@und-ui/tokens/css';

/* Or the base (Neutral, its Figtree faces and every mode) and only the themes you use */
@import '@und-ui/tokens/css/base.css';
@import '@und-ui/tokens/css/themes/kesar.css';
/* Themes with their own web fonts also load them, for example: */
@import '@und-ui/fonts/themes/butter.css';
```

With Tailwind v4, `@import '@und-ui/tailwind';` loads the tokens too, and adds variants such as `dark:`, `und-more:`, `und-compact:` and `theme-kesar:`. See the [Tailwind preset README](../packages/tailwind/README.md).

To make your own theme from a few seeds, use `generateTheme(...)` from `@und-ui/tokens/generate` (see the [tokens README](../packages/tokens/README.md)), or `und theme create` from the CLI.

For CSS-in-JS, `@und-ui/tokens` exports `vars` (values like `'var(--und-bg-surface)'` that follow the theme) and `getTokens({ theme, mode, contrast, density, motion })`, which returns the resolved values.

## Knobs

- `--und-radius-factor` scales every radius.
- `--und-motion-tempo` scales every duration. It is clamped to 0.75 to 1.5.

Reduced motion is designed, not just switched off: durations drop to 0, page transitions become a short cross-fade and spinners run at half speed. Tempo never scales reduced-motion values.

## Indic scripts

Elements with an Indic `lang` (`hi`, `mr`, `ne`, `sa`, `bn`, `gu`, `pa`, `ta`, `te`, `kn`, `ml`, `or` and others) switch every `--und-text-*-lh` line height to its taller Indic value, set letter spacing to 0 and narrow the reading width to 60ch. Set `lang` correctly and this happens on its own. [`@und-ui/fonts`](../packages/fonts/README.md) provides the Noto Sans family for each script.

## Native platforms

The native packages use the same themes through each platform's own mechanism: an `UndTheme` widget in Flutter, an environment value in SwiftUI (`.undTheme(.raat)`), `UndColors.of(...)` and `UndThemeSpec` in Jetpack Compose, and `getTheme(...)` or the theme provider in React Native. See the [tokens README](../packages/tokens/README.md) and [docs/install-native.md](install-native.md).
