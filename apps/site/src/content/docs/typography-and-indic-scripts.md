---
title: Typography and Indic scripts
description: Self-hosted Inter and Noto fonts for nine Indic scripts, plus automatic taller line heights and zero letter spacing from the lang attribute.
group: Foundations
order: 3
updated: 2026-12-02
---

Set the right `lang` attribute and UND UI adjusts line height, letter spacing and reading width for Indic text on its own. The fonts are self-hosted, so pages never call a font CDN at runtime.

## What changes for Indic text

Elements with an Indic `lang` (`hi`, `mr`, `ne`, `sa`, `bn`, `gu`, `pa`, `ta`, `te`, `kn`, `ml`, `or` and others) switch every `--und-text-*-lh` line height to its taller Indic value, set letter spacing to 0 and narrow the reading width to 60ch.

```html
<p lang="hi">नमस्ते, यह एक उदाहरण है।</p>
```

Without a correct `lang`, none of this happens. Set it on the element, or on `<html>` for a single-language page.

## The fonts

`@und-ui/fonts` (version 0.1.0) provides subset variable WOFF2 files, one per script. Each file downloads only when the page renders that script, through `unicode-range`.

| Family | Role |
| --- | --- |
| Inter | UI sans; the `opsz` axis gives the Display cut automatically |
| Noto Sans Devanagari | Default Indic face (Hindi, Marathi, Nepali, Sanskrit and more) |
| Noto Sans Bengali, Gujarati, Gurmukhi, Kannada, Malayalam, Oriya, Tamil, Telugu | One family per Indic script |
| Noto Sans Arabic, Noto Sans Hebrew | Right-to-left scripts |
| Anek Latin, Anek Devanagari | Display face for the Kesar theme |
| Geist Mono | Code |

Every file keeps all OpenType layout features, so Indic conjuncts and matras shape correctly. The licence is the SIL Open Font License; the fonts keep their own licence, separate from the MIT licence of the code.

## Load the fonts

```css
/* Everything; each file downloads only when the page renders its script. */
@import '@und-ui/fonts';

/* Or only what you use. */
@import '@und-ui/fonts/inter.css';
@import '@und-ui/fonts/noto-sans-devanagari.css';
@import '@und-ui/fonts/indic.css'; /* all nine Indic Noto families */
```

Preload the Latin file only. Hindi-first apps can preload the Devanagari file too.

```html
<link rel="preload" href="/fonts/files/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
```

The CSS uses `font-display: swap` for text faces and `optional` for the display-only Anek faces, so headings never reflow late. Metric-matched fallback faces (`Inter Fallback`, `Noto Sans Devanagari Fallback` and others) keep text from shifting while a font loads. `size-adjust: 106%` on the Indic Noto faces makes them look the same size as Inter at the same `font-size`; treat it as a starting value.

## Font stack

The token stacks already start with `"Inter", "Noto Sans Devanagari"`. Put the metric-matched fallbacks right after each web font:

```css
font-family:
  Inter, 'Inter Fallback', 'Noto Sans Devanagari', 'Noto Sans Devanagari Fallback', system-ui,
  sans-serif;
```

## Type tokens

Typography is exposed as tokens, for example `--und-text-body-md-font`, `--und-text-body-md-size` and `--und-text-body-md-lh`, with fluid sizes. 14 typography styles are defined. Themes change the heading font: Kesar uses Anek, Mitti uses a serif and Sutra uses Geist.

## Input methods

Form controls handle input method editors (IME) correctly. `change` never fires in the middle of composition, and Enter during composition does not submit the form. See [Forms and validation](/docs/forms-and-validation).

## Right-to-left

Tokens use logical directions (`inline`, `block`, `start`, `end`). Components with direction-dependent keys or layout (tabs, slider, menu, pagination) have tests with `dir="rtl"`. Arrows and chevrons that point in a reading direction need `flip-rtl` on `und-icon`. See [Icons](/docs/icons).

## Known gaps

Built-in strings, such as the dialog's close label, are English by default. You can set them per component through attributes, but there is no bundled translation set yet.
