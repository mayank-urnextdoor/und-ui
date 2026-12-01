# @und-ui/tailwind

A Tailwind CSS v4 preset for **UND UI**. It is CSS-first: there is no JavaScript config and no plugin
to load.

```css
@import 'tailwindcss';
@import '@und-ui/tailwind';
```

That one import brings in:

1. the token values (`@und-ui/tokens/css`: every `--und-*` custom property for the default theme,
   dark mode, more contrast, density, reduced motion and the Indic line heights),
2. the `@theme` mapping from `@und-ui/tokens/tailwind`,
3. variants that follow the UND attribute contract (below),
4. `und-*` utilities for focus rings, surfaces, glass materials, springs and press feedback.

If the page already loads the tokens (for example through `@und-ui/css` or a `<link>`), import the
mapping only:

```css
@import 'tailwindcss';
@import '@und-ui/tokens/css';
@import '@und-ui/tailwind/theme.css';
```

Add the non-default themes you use with `@import '@und-ui/tokens/css/themes/kesar.css';`.

Every utility reads a `var(--und-*)`, so a `data-und-theme`, `data-und-mode`, `data-und-contrast`,
`data-und-density` or `data-und-motion` attribute on any ancestor re-themes that subtree at runtime
without rebuilding CSS.

Use string imports (`@import '…'`). Tailwind v4 leaves `@import url(…)` untouched instead of inlining
it.

## Utilities from the token mapping

| Group     | Examples                                                                                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colour    | `bg-bg-surface`, `text-fg-muted`, `border-border-control`, `bg-accent-solid`, `text-accent-on-solid`, `text-status-danger-fg`, primitive scales such as `bg-indigo-9` |
| Spacing   | `p-4` is 1rem: Tailwind's `--spacing` is the UND 4px base                                                                                                             |
| Radius    | `rounded-control`, `rounded-card`, `rounded-dialog`, plus `rounded-sm` to `rounded-3xl`                                                                               |
| Elevation | `shadow-0` to `shadow-5`                                                                                                                                              |
| Type      | `font-sans`, `font-heading`, `font-display`, `font-mono`, `text-body-md` (fluid size, line height, tracking and weight)                                               |
| Motion    | `ease-enter`, `ease-exit`, `ease-move`, `ease-spring-snappy`                                                                                                          |
| Compat    | `bg-und-accent` and `rounded-und-control` from the 0.0.0 placeholder still work                                                                                       |

`text-accent-on-solid` is added by this package (`src/extras.css`) until the tokens Tailwind format
maps it. See the [`@und-ui/tokens` README](../tokens/README.md#tailwind-v4) for the full list.

## Variants

The token CSS applies an explicit `data-und-*` attribute first and falls back to the OS media query
only where no attribute is set (or it is set to `auto` or `system`). These variants use the same
rule, so `dark:` utilities agree with the colours the tokens resolve to.

| Variant                                                   | Matches                                                                                                              |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `dark:` (redefined)                                       | `data-und-mode="dark"`, the dark-only `data-und-theme="raat"`, or `prefers-color-scheme: dark` with no explicit mode |
| `und-light:`                                              | `data-und-mode="light"`, or `prefers-color-scheme: light` with no explicit mode (never inside Raat)                  |
| `contrast-more:` (redefined)                              | `data-und-contrast="more"`, or `prefers-contrast: more` with no explicit contrast                                    |
| `motion-reduce:` (redefined)                              | `data-und-motion="reduced"`, or `prefers-reduced-motion: reduce` with no explicit setting                            |
| `motion-safe:` (redefined)                                | `prefers-reduced-motion: no-preference` and not inside `data-und-motion="reduced"`                                   |
| `und-reduced-transparency:`                               | `data-und-transparency="reduced"`, `data-und-glass="off"`, or `prefers-reduced-transparency: reduce`                 |
| `und-touch:`                                              | `data-und-density="touch"`, or `pointer: coarse` with no explicit density                                            |
| `und-indic:`                                              | Text in an Indic language: `:lang(hi, mr, ne, sa, bn, gu, pa, ta, te, kn, ml, or, as, kok, mai)`                     |
| `und-rtl:`                                                | `:dir(rtl)`                                                                                                          |
| `und-dark:`, `und-more:`, `und-compact:`, `theme-<name>:` | Attribute-only variants from `@und-ui/tokens/tailwind`                                                               |

Attribute variants match any ancestor with the attribute. An inner `data-und-mode="light"` inside a
dark page still matches `dark:` through the outer ancestor, so avoid nesting opposite modes around
`dark:` utilities.

## `und-*` utilities

| Utility                                                                      | What it does                                                                                                                                              |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `und-focus-ring`                                                             | `:focus-visible` outline from `--und-focus-ring-width`, `-color` and `-offset`                                                                            |
| `und-focus-ring-inset`                                                       | The same ring drawn inside the border box, for edge-to-edge list rows                                                                                     |
| `und-focus-ring-within`                                                      | A ring on a container while a descendant has keyboard focus (`:has(:focus-visible)`)                                                                      |
| `und-surface`, `und-surface-canvas`, `-subtle`, `-muted`                     | A background plus `fg-default`, a pair that meets WCAG AA in every theme                                                                                  |
| `und-surface-raised`, `und-surface-overlay`                                  | The same with `shadow-2` or `shadow-4`, for cards and popovers                                                                                            |
| `und-surface-inverse`                                                        | `bg-inverse` with `fg-inverse`                                                                                                                            |
| `und-material-thin`, `-regular`, `-thick`, `-chrome`                         | Glass: material background, hairline border and `backdrop-filter`. The tokens swap in solid surfaces under reduced transparency or `data-und-glass="off"` |
| `und-spring-snappy`, `-smooth`, `-gentle`, `-bouncy`, `-expressive`, `-snap` | The spring `linear()` easing plus its tempo-scaled settle time. Pair with a `transition-*` property utility                                               |
| `und-press`, `und-press-card`                                                | Scale to `--und-motion-press-scale` while `:active`, skipped when disabled. The duration is 0 under reduced motion                                        |

Utilities work with every variant: `hover:und-surface-raised`, `md:und-spring-gentle`,
`und-touch:p-3`.

```html
<button
  class="und-focus-ring und-press rounded-control bg-accent-solid px-4 py-2 text-accent-on-solid hover:bg-accent-solid-hover"
>
  Join
</button>
```

## Fonts

The token font stacks name Inter, Noto Sans Devanagari (and the other Indic Noto families), Anek and
Geist Mono. Self-host them with [`@und-ui/fonts`](../fonts/README.md):

```css
@import '@und-ui/fonts/inter.css';
@import '@und-ui/fonts/noto-sans-devanagari.css';
```

## Tests

`pnpm test` compiles the preset with `@tailwindcss/node`, the compiler behind the Tailwind CLI, Vite
and PostCSS integrations, including its package-exports resolver. It asserts the generated utilities,
the variant selectors and media queries, and that every `--und-*` variable the preset reads is
declared by `@und-ui/tokens`.

## Licence

MIT.
