---
name: und-ui-theming
description: 'Theme an UND UI app: pick a built-in theme (Neutral, Nabh, Stone, Butter, Chocolate, Gothic, Matcha, Y2K, Ujala, Kesar, Neem, Mitti, Raat, Sutra), set light or dark mode, contrast and density, create a brand theme from a colour with und theme create, and style custom CSS with --und-* tokens. Use when changing colours, fonts, radius, dark mode or the brand look of an UND UI project.'
---

# Theme UND UI

Everything UND UI draws reads `--und-*` design tokens, so a theme is a set of token values
switched by attributes on `<html>` (or any element, for a scoped island).

## Built-in themes

`und theme list` prints them. Neutral is the default (built into the base tokens with its Figtree faces, no file
needed); Nabh (blue) is optional. For another, load its
file after the base tokens and set the attribute (Raat and Gothic are dark only; the palette
themes also have fonts in `@und-ui/fonts/themes/<name>.css`):

```css
@import '@und-ui/tokens/css/base.css';
@import '@und-ui/tokens/css/themes/kesar.css';
```

```html
<html data-und-theme="kesar" data-und-mode="system"></html>
```

| Attribute           | Values                                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `data-und-theme`    | neutral, nabh, stone, butter, chocolate, gothic, matcha, y2k, ujala, kesar, neem, mitti, raat, sutra, yours |
| `data-und-mode`     | light, dark, system                                                                                         |
| `data-und-contrast` | more, auto                                                                                                  |
| `data-und-density`  | comfortable, compact, touch, auto                                                                           |

`und init --theme <name>` writes these imports for you. Load only the themes you use.

## A brand theme

```sh
und theme create forest --accent "#2f6f5e" --neutral sage --radius 1.25 --font "'Inter', sans-serif"
```

It writes `und-theme-forest.css` (or `--out <file>`): an accent scale generated in OKLCH with
on-accent text checked to 4.5:1 (the lightness moves if needed, and the CLI says so), the
neutral scale, the radius factor and fonts. Load it after the base tokens and set
`data-und-theme="forest"`. Options: `--neutral` (neutral, gray, warm, sage, sand, midnight),
`--radius` (0 square to 3 very round; 1 default), `--font`, `--heading-font`, `--stdout`,
`--json`.

## Custom CSS

Use semantic tokens so your CSS follows the theme, mode and contrast:

```css
.panel {
  background: var(--und-bg-surface);
  color: var(--und-fg-default);
  border: var(--und-border-width-thin) solid var(--und-border-subtle);
  border-radius: var(--und-shape-card);
  box-shadow: var(--und-shadow-1);
  padding: var(--und-space-6);
}
```

- Surfaces `--und-bg-{canvas,surface,raised,subtle,muted}`; text `--und-fg-{default,muted,subtle}`;
  accent `--und-accent-{solid,bg,fg,border}`; status `--und-status-{info,success,warning,danger}-*`.
- Never raw hex, never hue tokens (`--und-color-indigo-9`) in app CSS, never pixel radii.
- Restyle a component through its documented CSS custom properties and parts
  (`und docs <component>` lists them), not by reaching into its shadow DOM.
