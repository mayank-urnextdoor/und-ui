# @und-ui/tokens

Design tokens for **UND UI**, the MIT-licensed, all-platform UI library from Ur Next Door.

One source, many outputs. The tokens are written in [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) JSON, resolved through a DTCG Resolver document, and compiled to:

- CSS custom properties
- SCSS
- JS/TS
- JSON
- a Tailwind v4 preset
- Swift (SwiftUI)
- Kotlin (Jetpack Compose)
- Dart (Flutter)
- React Native
- Android XML

The colour palettes and spring curves come from a generator in `src/`, so anyone can reproduce them.

## What's inside

| Path                                                       | What it is                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens/und.resolver.json`                                 | DTCG 2025.10 Resolver. It resolves in this order: base → `mode` → `theme` → `contrast` → `density` → `transparency` → `motion`.                                                                                                                                                       |
| `tokens/primitives/`                                       | The primitive layer: 15 OKLCH scales × 12 steps in light and dark, with alpha twins and an on-solid `contrast` colour per scale. Also spacing, sizes, radius, border widths, breakpoints, containers, z-index, font stacks and weights, durations, easings, tempo bounds and springs. |
| `tokens/semantic/`                                         | The semantic layer: scale aliases, surfaces, text, borders, accent, focus, status, links, data-viz, glass, layout, type scale and motion aliases.                                                                                                                                     |
| `tokens/modes/`                                            | Values that differ between light and dark mode: surfaces, scrim, selection, glass backgrounds and shadows.                                                                                                                                                                            |
| `tokens/themes/`                                           | Overrides for the 14 themes.                                                                                                                                                                                                                                                          |
| `tokens/contrast/`, `density/`, `transparency/`, `motion/` | The accessibility and density modifiers.                                                                                                                                                                                                                                              |
| `src/color/`                                               | The OKLCH palette generator with P3 and then sRGB gamut fitting, plus WCAG 2.x contrast, APCA (advisory only) and the documented contrast pairs.                                                                                                                                      |
| `src/motion/spring.ts`                                     | Spring maths: response and ζ to stiffness and damping, overshoot, settle time, `linear()` sampling and a cubic-bezier fallback.                                                                                                                                                       |
| `src/themes/definitions.ts`                                | Theme seeds.                                                                                                                                                                                                                                                                          |
| `src/dtcg/engine.ts`                                       | A strict DTCG loader, validator and resolver.                                                                                                                                                                                                                                         |
| `src/build/`                                               | Output formats. Style Dictionary v5 builds the SCSS, JSON and Android XML. In-house formats build the CSS cascade, JS/d.ts, Tailwind, Swift, Kotlin, Dart and RN.                                                                                                                     |
| `dist/`                                                    | Build output (generated, not committed).                                                                                                                                                                                                                                              |

**Counts**

- 754 resolved tokens per context:
  - 523 colours
  - 107 dimensions
  - 38 durations
  - 36 numbers
  - 14 typography styles
  - 10 font families
  - 9 easings
  - 6 springs
  - 6 shadows
  - 5 font weights
- 1,661 token definitions across 26 source files.
- 857 CSS custom properties.
- 52 colour contexts (themes × modes × contrast).
- 352 resolver contexts in total, all validated.

### Themes

| Theme   | Accent                                              | Neutral                   | Radius | Tempo / character | Density / glass      | Modes         |
| ------- | --------------------------------------------------- | ------------------------- | ------ | ----------------- | -------------------- | ------------- |
| `ujala` | UND Indigo `#504bf2`, white text                    | Slate Dusk (h 275)        | 1.0    | 1.0 / standard    | comfortable / chrome | light, dark   |
| `kesar` | Saffron `#f68001`, dark text, neutral-12 focus ring | warm (h 60)               | 1.25   | 1.0 / expressive  | comfortable / on     | light, dark   |
| `neem`  | Green `#018241`                                     | sage (h 150)              | 1.0    | 1.0 / crisp       | comfortable / off    | light, dark   |
| `mitti` | Terracotta `#bb4d2a`, serif headings                | sand (h 70), cream canvas | 1.5    | 1.15 / standard   | comfortable / off    | light, dark   |
| `raat`  | Indigo, step-11 glow                                | midnight (L1 0.13)        | 1.25   | 1.0 / expressive  | comfortable / on     | **dark only** |
| `sutra` | Neutral-12 solid, blue links                        | pure grey                 | 0.5    | 0.85 / crisp      | **compact** / off    | light, dark   |

The default theme is `neutral` (0.4): the look of the Astryx docs, with black and `#474747` text,
a `#1b1b1b` accent, 6, 10 and 12 px radii, a 14/20 px body and Figtree. Un-themed pages get it.
`css/base.css` and `css/tokens.css` carry Figtree's `@font-face` rules (`font-display: swap`,
unicode-range split, a metric-matched fallback); the two WOFF2 files ship in `dist/fonts/` and download
only when text renders in Figtree. `nabh`, the default in 0.3, is optional: load
`css/themes/nabh.css` and set `data-und-theme="nabh"`. `ujala`, the default before 0.3, stays
available as `data-und-theme="ujala"`.

In the palette themes the component-facing text roles read the element type scale (`--und-type-*`):
`body-md` and `body-sm` 14/20, `label-md` 14/20 (500), `caption` 12/20, `heading-sm` 17/24,
`heading-md` 20/28 and `heading-lg` 24/32. The original six themes keep their fluid scale. Native
text styles keep the platform type ramps.

Palette themes carry literal light and dark colours, radii, type scale and motion ported from
Astryx (MIT, (c) Meta Platforms, Inc.; see THIRD_PARTY_NOTICES.md), repaired to WCAG 2.2 AA where
the source falls short (`src/themes/aa.ts` moves only the failing colour's OKLCH lightness, or
softens a pastel status tint toward the page when no text colour can read on both):

| Theme               | Look                                                        | Fonts (`@und-ui/fonts/themes/<name>.css`)           | Modes         |
| ------------------- | ----------------------------------------------------------- | --------------------------------------------------- | ------------- |
| `neutral` (default) | Restrained greys, near-black accent                         | Figtree (built into `css/base.css`)                 | light, dark   |
| `nabh`              | Sky blue `#0064e0` on cool greys, system fonts, crisp radii | system stack (nothing to download)                  | light, dark   |
| `stone`             | Warm stone and slate                                        | Figtree, Montserrat headings, JetBrains Mono        | light, dark   |
| `butter`            | Creamy yellows, friendly blue accent                        | Outfit, Sarina display, JetBrains Mono              | light, dark   |
| `chocolate`         | Rich browns, editorial                                      | Albert Sans, Fraunces headings, JetBrains Mono      | light, dark   |
| `gothic`            | Deep blue-greys, blackletter display                        | Fustat, Manufacturing Consent, JetBrains Mono       | **dark only** |
| `matcha`            | Earthy greens, roomy spacing                                | DM Sans, Playwrite US Trad headings, JetBrains Mono | light, dark   |
| `y2k`               | Periwinkle, hot pink and lime, square corners               | Poppins, Crimson Text display, JetBrains Mono       | light, dark   |

Each theme is its own lazy file: load `@und-ui/tokens/css/base.css` plus only the theme you use,
`@und-ui/tokens/css/themes/<name>.css`, and its fonts `@und-ui/fonts/themes/<name>.css` (SIL OFL 1.1
WOFF2, Latin and Latin Extended, SHA-256 pinned to a google/fonts commit; a file downloads only when
text renders in that family). `css/tokens.css` still bundles every theme.

### Your own theme from seeds (`@und-ui/tokens/generate`)

```ts
import { generateTheme } from '@und-ui/tokens/generate';

const { css, failures } = generateTheme({
  name: 'brand', // data-und-theme="brand"
  accent: '#0f766e',
  neutral: '#0f766e', // optional grey tint; neutralChroma 0-0.04
  canvas: { light: '#fbfaf7' }, // optional page colour per mode
  radius: 8, // px; inner, container and page radii follow
  fonts: { body: '"Figtree", system-ui, sans-serif' },
});
// failures is []: every documented pair passes WCAG 2.2 AA in both modes.
```

The result is one `:where([data-und-theme="brand"])` block with `light-dark()` colours for the
roles below; load it after `@und-ui/tokens/css`. Pure functions, no DOM or file system. Seeds are
validated (hex colours, safe font lists), so a seed cannot break out of the CSS block.

Tones (`tone-<hue>-bg/border/icon/fg` for blue, cyan, gray, green, orange, pink, purple, red,
teal, yellow), data colours (`data-categorical-*`, `data-neutral`, the sequential
`data-<ramp>-1..5` ramps and the `dataviz-1..8` series) and syntax colours (`syntax-*`) are derived
from the seeds too, so nothing falls back to Nabh: hues stay fixed (a blue tag stays blue), chroma
follows the accent, gray follows the neutral tint, and lightness is placed for your canvas. They
are AA-checked like the rest (`auditExtendedRoles`): tone and syntax text 4.5:1 on every surface and
on its own tint, borders, icons and chart colours 3:1, ramps strictly light to dark.

### Token map (new in 0.3)

Old names keep working: palette themes write their colours into the existing roles (`bg-canvas`,
`fg-muted`, `accent-solid`, `status-*` ...), so components on the old names follow every theme.
New roles and the Astryx property each one ports (`--und-` prefix in CSS):

| UND token                                                    | Source property                                  | Notes                                                                                                                             |
| ------------------------------------------------------------ | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `bg-card`                                                    | `color-background-card`                          | cards                                                                                                                             |
| `bg-hover`, `bg-pressed`                                     | `color-overlay-hover`, `color-overlay-pressed`   | translucent state layers                                                                                                          |
| `bg-inverse-danger`                                          | `color-background-error-inverted`                | error toasts                                                                                                                      |
| `bg-skeleton`, `bg-track`                                    | `color-skeleton`, `color-track`                  | loaders, sliders, progress                                                                                                        |
| `fg-on-dark`, `fg-on-light`                                  | `color-on-dark`, `color-on-light`                | text on fixed dark or light fills                                                                                                 |
| `icon-default`, `icon-muted`, `icon-disabled`, `icon-accent` | `color-icon-*`                                   | default to the matching `fg-*`                                                                                                    |
| `status-{success,warning,danger,info}-icon`                  | `color-icon-{success,warning,error,info}`        |                                                                                                                                   |
| `tone-<hue>-bg`, `-border`, `-icon`, `-fg`                   | `color-background-<hue>`, `color-border-<hue>` … | hues: blue, cyan, gray, green, orange, pink, purple, red, teal, yellow                                                            |
| `data-categorical-<hue>`, `data-neutral`                     | `color-data-categorical-*`, `color-data-neutral` | `dataviz-1..8` point at these in palette themes                                                                                   |
| `data-<ramp>-<1..5>`                                         | `color-data-<ramp>-<n>`                          | ramps: blue, shamrock, orange, pink, purple, red, teal, yellow, gray                                                              |
| `syntax-<role>`                                              | `color-syntax-*`                                 | keyword, string, comment, number, function, type, variable, operator, constant, tag, attribute, property, punctuation, background |
| `tint-hover`                                                 | `color-tint-hover`                               | mix target for solid hovers                                                                                                       |
| `elevation-shadow-color`                                     | `color-shadow`                                   |                                                                                                                                   |
| `shadow-inset-{hover,selected,success,warning,error}`        | `shadow-inset-*`                                 | `shadow-1..5` take `shadow-low/med/high`                                                                                          |
| `radius-{inner,element,container,page,chat}`                 | `radius-*`                                       | `shape-*` point at these                                                                                                          |
| `size-element-{sm,md,lg}`                                    | `size-element-*`                                 | 28 / 32 / 36 px                                                                                                                   |
| `font-size-{4xs,3xs,2xs,xs,sm,base,lg,xl,2xl,3xl,4xl,5xl}`   | `font-size-*`                                    |                                                                                                                                   |
| `type-<role>-{size,weight,leading}`                          | `text-<role>-*`                                  | roles: heading-1..6, display-1..3, body, large, label, code, supporting                                                           |

Mapped onto existing roles: `color-background-body` to `bg-canvas`, `-surface` to `bg-surface`,
`-popover` to `bg-raised`, `-muted` to `bg-subtle`; `color-neutral` to `bg-muted`;
`color-text-primary`, `-secondary`, `-disabled` to `fg-default`, `fg-muted`, `fg-disabled`;
`color-on-accent` to `fg-on-accent`; `color-border` to `border-subtle`; `color-border-emphasized` to
`border-default`; `color-accent` and `-muted` to `accent-solid` and `accent-bg`; `color-text-accent`
to `accent-fg` and `link-default`; `color-<status>`, `-muted`, `color-on-<status>`,
`color-text-<status>`, `color-on-<status>-muted`, `color-border-<status>` to `status-<s>-solid`,
`-bg`, `-on-solid`, `-fg`, `-fg-strong`, `-border` (`error` is `danger`). Palette themes derive hover
and active fills, `fg-subtle`, `border-control` and `focus-ring` (AA-checked).

Every theme also gets:

- a `contrast: more` variant
- reduced transparency
- reduced motion
- forced-colours handling

Themes cannot loosen any of these accessibility modes.

## Use it

### CSS

```css
@import '@und-ui/tokens/css'; /* everything: dist/css/tokens.css */
/* or: base.css plus only the themes you ship */
@import '@und-ui/tokens/css/base.css';
@import '@und-ui/tokens/css/themes/kesar.css';
```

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

```css
.card {
  background: var(--und-bg-surface);
  color: var(--und-fg-default);
  border: var(--und-border-width-thin) solid var(--und-border-subtle);
  border-radius: var(--und-shape-card);
  box-shadow: var(--und-shadow-1);
  font: var(--und-text-body-md-font);
  transition: background-color var(--und-motion-hover) var(--und-motion-ease-enter);
}
.button:focus-visible {
  outline: var(--und-focus-width) solid var(--und-focus-ring);
  outline-offset: var(--und-focus-offset);
}
```

**How the cascade works**

- Every block uses a zero-specificity `:where()` selector. Blocks are emitted in resolver order, so the result is the same as resolving the DTCG sources. The test suite checks more than 100,000 values across all 352 contexts.
- Any element with `data-und-theme`, `data-und-mode` or `data-und-contrast` starts a scope. One level of nesting inherits the attributes the element doesn't set. For example, a `data-und-mode="dark"` island inside a Kesar page stays Kesar.
- **Automatic modes**: `prefers-color-scheme`, `prefers-contrast: more`, `prefers-reduced-motion`, `prefers-reduced-transparency`, `pointer: coarse` (switches to touch density) and `forced-colors: active` (maps to system colours). Safari has no reduced-transparency media query, so use `data-und-transparency="reduced"` or `data-und-glass="off"` there.
- **Colour**: colours are sRGB hex by default. Inside `@media (color-gamut: p3)` and `@supports (color: color(display-p3 1 1 1))`, out-of-sRGB colours switch to `color(display-p3 …)`.
- **Indic text**: `:lang(hi|mr|ne|sa|bn|gu|pa|ta|te|kn|ml|or|…)` switches every `--und-text-*-lh` to its Indic value, sets tracking to 0 and narrows the prose measure to 60ch.
- **Knobs**:
  - `--und-radius-factor` scales every radius.
  - `--und-motion-tempo` scales every duration. It is clamped to 0.75–1.5 and multiplied by 0.9 on fine-pointer desktops.

### Motion

`css/motion.css` is the motion subset (it is also included in `tokens.css`):

- Durations: `--und-duration-*` primitives and `--und-motion-*` semantic aliases. All are `calc(ms × tempo)`.
- Easings: `--und-ease-*` and the theme-character `--und-motion-ease-enter` / `--und-motion-ease-move`.
- Springs: `--und-spring-{snap,smooth,snappy,gentle,bouncy,expressive}` hold `linear()` curves with 40 points. `-duration` holds the settle time × tempo, and `-fallback` holds the cubic-bezier fallback. That fallback is swapped in under `@supports not (transition-timing-function: linear(0, 1))`.

Reduced motion follows report section 4.6:

- Durations become 0.
- Page transitions become a 150 ms cross-fade.
- Coarse pointers get an opacity-only cross-fade of up to 200 ms (`--und-motion-crossfade`).
- `--und-motion-spatial` and `--und-motion-loop` become 0, and press scales become 1.
- Spinners run at half speed.

These values are never scaled by tempo.

```css
.sheet {
  transition: transform var(--und-spring-gentle-duration) var(--und-spring-gentle);
}
.menu[open] {
  animation: menu-in var(--und-motion-menu-enter) var(--und-motion-ease-enter);
}
```

### SCSS

```scss
@use '@und-ui/tokens/scss/vars' as *; // $und-bg-surface: var(--und-bg-surface) (theme-aware)
@use '@und-ui/tokens/scss/variables' as v; // raw values, Ujala light
// Every context also has its own file: scss/<theme>.<light|dark|lightMore|darkMore>.scss
```

### JS / TypeScript

```ts
import { tokens, vars, getTokens, cssVar, themes } from '@und-ui/tokens';

tokens.bg.surface; // '#ffffff' (Ujala, light)
vars.bg.surface; // 'var(--und-bg-surface)' for CSS-in-JS that follows the theme
getTokens({
  theme: 'kesar',
  mode: 'dark',
  contrast: 'more',
  density: 'compact',
  motion: 'reduced',
});
tokens.spring.snappy; // { stiffness: 322.3, damping: 30.52, mass: 1, easing: 'linear(…)', … }
```

`getTokens()` returns exactly what the CSS computes for the same attributes, with radius factor and tempo applied. It is fully typed through `UndTokens`.

JSON versions are in `dist/json/flat/<theme>.<variant>.json` and `dist/json/nested/…`.

### Tailwind v4

```css
@import 'tailwindcss';
@import '@und-ui/tokens/css';
@import '@und-ui/tokens/tailwind';
```

**Utilities you get**:

- `bg-bg-surface`, `text-fg-muted`, `border-border-control`, `bg-accent-solid`, `text-status-danger-fg`
- `rounded-control`, `rounded-card`
- `shadow-1` to `shadow-5`
- `font-heading`, `text-body-md` (fluid size plus line height)
- `ease-enter`, `ease-spring-snappy`
- `p-4` = 1rem, because Tailwind's `--spacing` is the UND 4px base

**Variants**: `und-dark:`, `und-more:`, `und-compact:` and `theme-kesar:` (one per theme).

Utilities point at the CSS variables, so they follow the active theme and mode.

### Swift (SwiftUI)

```swift
// dist/swift/UndTokens.swift (Foundation value types + #if canImport(SwiftUI) layer)
let theme = UndTheme.kesar
let colors = UndColors(theme.colors)            // dynamic Colors: light/dark × Increase Contrast, Display P3
Text("नमस्ते").font(UndTypography.bodyMd.font)  // Dynamic Type style
  .foregroundStyle(colors.fgDefault)
  .padding(UndSpacing.s4)
  .animation(theme.motion.springSnappy.animation, value: isOn)
RootView().undTheme(.raat)                      // environment value; dark-only themes force .dark
```

### Kotlin (Jetpack Compose)

```kotlin
// dist/kotlin/UndTokens.kt, package dev.undui.tokens
val colors = UndColors.of(UndThemeName.Neem, dark = isSystemInDarkTheme(), highContrast = false)
val spec = UndThemeSpec.Neem
Text("Hello", style = UndTypography.bodyMd, color = colors.fgDefault)
Modifier.padding(UndSpacing.s4).clip(RoundedCornerShape(spec.radii.md))
animateFloatAsState(1f, spring(spec.motion.springSnappy.dampingRatio, spec.motion.springSnappy.stiffness))
```

Provide `UndThemeSpec` and `UndColors` through your own `CompositionLocal`s. Wide-gamut colours use `ColorSpaces.DisplayP3`.

### Dart (Flutter, no Material dependency)

```dart
// dist/dart/und_tokens.dart
UndTheme(
  data: UndThemeData.of(UndThemeName.mitti,
      brightness: MediaQuery.platformBrightnessOf(context),
      highContrast: MediaQuery.highContrastOf(context)),
  child: child,
);
final t = UndTheme.of(context);
Container(color: t.colors.bgSurface, padding: const EdgeInsets.all(UndSpacing.s4));
```

`UndThemeData` and `UndColors` implement `==`, `hashCode` and `lerp`. Wide-gamut colours use `Color.from(colorSpace: ColorSpace.displayP3)`.

### React Native

```ts
import { getTheme } from '@und-ui/tokens/react-native';
const t = getTheme({ theme: 'ujala', scheme: colorScheme, highContrast });
<View style={[{ backgroundColor: t.color.bgSurface, padding: t.spacing.s4, borderRadius: t.radius.md }, t.shadows['2']]} />
```

The values are platform-aware:

- Shadows use iOS `shadow*` props, Android `elevation` and web `boxShadow`.
- `minTarget` is 44 on iOS and 48 on Android.
- `hairlineWidth` is set per platform.
- The monospace family is chosen per OS.

Colours are sRGB hex.

### Android XML (Views interop)

`dist/android/values/und_colors.xml`, `values-night/und_colors.xml` and `values/und_dimens.xml` hold the default theme's semantic roles. Use the Compose output for other themes.

### Component bridge (v0 names)

The v0 components in `@und-ui/core` and `@und-ui/css` (`und-button`) read an older set of names. `tokens/semantic/bridge.tokens.json` maps each of them to the semantic layer. The full set:

- `--und-color-{accent,neutral,success,warning,danger}` and `--und-color-on-*`
- `--und-radius-control`, `--und-border-width`
- `--und-focus-ring-{color,width,offset}`
- `--und-target-min-coarse`, `--und-duration-spin`
- `--und-disabled-opacity`, `--und-line-height-body`

**How the tones are mapped.** The button uses one tone for two jobs: as a fill, with on-tone text on top, and as text on the page (outline, ghost and link variants). To keep both jobs at AA, tones map to step 11 and on-tones map to `bg.canvas`. Sutra maps its tone to neutral-12. The contrast matrix checks these pairs too.

**Limits.**

- These names are CSS and JS only.
- New code should read `accent.solid`, `accent.fg`, `status.*` and `focus.*` directly.
- Kesar's saffron fill with dark text needs those semantic names, so a v0 Kesar button renders saffron step 11.

`test/consumers.test.ts` fails if `core`, `css` or `tailwind` read a `--und-*` variable that the tokens don't declare. Per-component hooks (`--und-button-*`) are exempt because they are optional overrides with fallbacks.

## Contrast (WCAG 2.2 AA, enforced)

`pnpm test` and `pnpm contrast` check 104–108 documented pairs in each of the 52 contexts:

| Kind       | Threshold | Pairs                                                                                                                                                                                                                                                                                                                                            |
| ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Text       | 4.5:1     | `fg.default` and `fg.muted` on every surface; `fg.on-accent` and `scale.accent.contrast` on the accent solid band (steps 9 and 10, `accent.solid`, `accent.solid-hover`); `accent.fg` and links on surfaces and on `accent.bg`; status fg, fg-strong and on-solid; `fg.default` on every glass material over pure black and pure white backdrops |
| Large text | 3:1       | `fg.subtle`                                                                                                                                                                                                                                                                                                                                      |
| UI / focus | 3:1       | `border.control` and `focus.ring` on canvas, surface, subtle, raised and muted; danger-solid border; check mark on accent solid                                                                                                                                                                                                                  |

**Results**: every pair passes AA in every theme, mode and contrast context.

| Theme | Min text (light / dark) | Min UI (light / dark) | Min with contrast `more` (text / UI) |
| ----- | ----------------------- | --------------------- | ------------------------------------ |
| ujala | 4.90 / 4.58             | 3.00 / 3.01           | 4.71 / 3.72                          |
| kesar | 4.90 / 4.57             | 3.01 / 3.01           | 4.90 / 3.72                          |
| neem  | 4.90 / 4.90             | 3.04 / 3.03           | 4.90 / 3.70                          |
| mitti | 4.90 / 4.90             | 3.01 / 3.01           | 4.90 / 3.72                          |
| raat  | (dark only) 4.59        | 3.02                  | 4.71 / 3.93                          |
| sutra | 4.90 / 4.90             | 3.00 / 3.00           | 4.90 / 3.73                          |

The tightest pairs are:

- `border.control` on `bg.muted` (light) and on `bg.raised` (dark). The neutral step 9 is solved to clear 3:1 on steps 1–3.
- Dark glass over a pure-white backdrop.

APCA (0.0.98G) is reported as an advisory only and never fails the build. Run `pnpm contrast --all` for every pair.

## Scripts

| Script               | What it does                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm generate`      | Regenerates the computed sources: palettes, springs, mode values, scale aliases, themes and the resolver. `--check` fails if the committed files have drifted.                                                                                                                                                                                                                                                |
| `pnpm build`         | Validates and resolves every context, then writes `dist/` and compiles `dist/lib` (the generator API, exported as `@und-ui/tokens/generator`).                                                                                                                                                                                                                                                                |
| `pnpm test`          | Runs vitest: DTCG validation (all 352 contexts, references, cycles, value shapes), palette tests (report reproduction, monotonic lightness, guarantees, alpha twins), springs (constants, settle time, overshoot, `linear()`), the contrast matrix, output snapshots, postcss parsing, a CSS-cascade-vs-resolver check, `getTokens()` vs the resolver, and compiling Sass, Tailwind v4 and the `.d.ts` files. |
| `pnpm lint`          | Runs ESLint and `tsc --noEmit` (strict).                                                                                                                                                                                                                                                                                                                                                                      |
| `pnpm contrast`      | Prints the contrast matrix.                                                                                                                                                                                                                                                                                                                                                                                   |
| `pnpm verify:native` | Runs `flutter analyze` on the Dart output. When Docker is running, it also runs `swiftc -typecheck` on the Swift output and compiles the Kotlin output against Compose API stubs.                                                                                                                                                                                                                             |

## Where this differs from the design-language report

Each difference is computed and tested.

1. **Neutral step 9 is solved, not fixed.** It is solved to give at least 3:1 against steps 1–3, so input borders also pass on cards and popovers.
   - Light changes from L 0.655 to 0.641, and dark from 0.500 to 0.521.
   - The report's values gave 2.86:1 on light `bg.muted` and 2.98:1 on dark `bg.surface`.
   - Step 10 follows step 9.
2. **Dark step 10 goes darker for six white-text hues**: green, red, blue, teal, terracotta and pink. The recipe's lighter hover dropped white text to between 3.95 and 4.19:1, so the hover now moves away from the text (seed − 0.045). Indigo keeps the lighter hover at 4.69:1.
3. **The focus ring is accent step 11, not step 9.** Step 11 clears 4.5:1 on steps 1–3 in both modes, so the ring always clears 3:1 without a rule that depends on the mode. For Indigo, step 11 looks almost the same as step 9 (`#4b4dd5` vs `#504bf2`). Kesar and Sutra keep neutral-12, as the report specifies.
4. **Dark `material-thin` alpha rises from 0.55 to 0.65.** At 0.55, `fg.default` measured 3.3:1 over a white backdrop, which breaks the report's own glass legibility floor.
5. **Spring settle times are analytic.** They are 368, 588, 488, 882, 819 and 890 ms, against 411, 619, 524, 889, 834 and 965 ms in the report. Snappy's overshoot is 0.63%, against 0.5%. The stiffness and damping values match the report exactly.
6. **Light step 10 follows the stated recipe (seed − 0.04).** The report's tables for Indigo, Saffron and Amber are 0.005 off their own recipe. Every hex value is within 3/255 of the report.
7. **Alpha twins are solved per channel against white and black.** This is the Radix method, so each twin reproduces its solid exactly. The report's neutral alpha row was matched on luminance only.
8. **Name and format changes:**
   - The tempo knob is `--und-motion-tempo`.
   - Links are `--und-link-default` and `--und-link-visited`.
   - Glass tokens are split into `-bg`, `-border`, `-blur`, `-saturate` and `-filter`.
   - Springs are DTCG `transition` tokens, because `object` isn't a DTCG type. Their physics are in `$extensions["com.urnextdoor.und"]`.
   - Letter spacing is stored as px at the maximum size in `$value`, plus `em` in `$extensions`. This is because DTCG dimensions only allow px and rem.

## Licence

MIT. The font families named in the tokens (Inter, Noto, Anek, Geist) are OFL and ship separately in `@und-ui/fonts`.
