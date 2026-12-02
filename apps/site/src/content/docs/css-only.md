---
title: CSS-only layer (no JavaScript)
navTitle: CSS-only layer
description: Render UND UI without JavaScript with the .und-* classes on native elements, and know what each <und-*> element shows before it upgrades.
group: Guides
order: 1
updated: 2026-12-02
---

A page can use UND UI with no JavaScript at all: put the `.und-*` classes from `@und-ui/css` on native HTML elements. That is the supported no-JS route. The `<und-*>` web components also stay readable before their scripts load, but most of them only work once JavaScript runs.

## What are the two routes?

1. **The `.und-*` classes** from `@und-ui/css` on native elements. This needs no scripts at all.
2. **`<und-*>` elements before they upgrade.** `@und-ui/css` styles `:not(:defined)` so the page keeps its layout and the text stays readable. This does **not** make the elements work. Most `<und-*>` elements build their markup in JavaScript.

Use route 1 when a page must work without JavaScript. Use route 2 as a safety net for slow loads and old browsers.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.2.0/dist/css/base.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.2.0/dist/base.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.2.0/dist/button.css" />

<button class="und-button" type="submit">Save</button>
<a class="und-link" href="/help">Help</a>
```

You can load one CSS file per component, as above, or the whole layer in one file (`und.css`). See [Performance](/docs/performance) for the sizes.

## What can `:not(:defined)` do, and what can it not?

- Text and elements that you write inside an `<und-*>` tag are real DOM. They show and work before upgrade. A native `<input>` or `<select>` inside a field is usable and posts with the form.
- Values in attributes (`label`, `description`, `error`, `value`) are not DOM. Before upgrade, `@und-ui/css` shows them as text with `::before` and `::after`. That text is for sighted readers. Do not rely on it as an accessible name.
- A custom element has no role, no focus and no behaviour until its class is defined. `<und-link href>` is not a link and `<und-button>` is not a button without JavaScript.

## Which components work without JavaScript?

"Works" means the content is usable without JavaScript. "Readable only" means the text shows, but there is no control. "Needs JS" means nothing useful shows.

| Component | Without JS | Pattern for no-JS pages |
| --- | --- | --- |
| `und-text-field`, `und-textarea` | Works with a nested control | Nest `<input>` or `<textarea>` with its own `aria-label`, or use `.und-text-field` |
| `und-checkbox`, `und-switch` | Works with a nested control | Nest the `<input>` with `aria-label`, or use `.und-checkbox`, `.und-switch` |
| `und-form-field` | Works | Put a native `<label slot="label" for>` and the control inside |
| `und-select` | Works | Native `<select>` inside, or `.und-select` |
| `und-radio-group`, `und-radio` | Readable only | `.und-radio` markup with native `<input type="radio">` |
| `und-slider` | Readable only (label) | Native `<input type="range">`, or `.und-slider` |
| `und-combobox` | Needs JS | `und-select`, or `.und-combobox` markup with a native `<input list>` |
| `und-multi-select` | Needs JS | Native `<select multiple>` with `.und-multi-select` |
| `und-tokenizer`, `und-typeahead` | Needs JS | Native `<input list>` with `.und-combobox` |
| `und-token` | Readable only | `.und-token` markup (removal needs your own script) |
| `und-progress` | Readable only | Native `<progress>`, or `.und-progress` |
| `und-button`, `und-icon-button` | Readable only | `<button class="und-button">` or `<a class="und-button">` |
| `und-link` | Readable only | `<a class="und-link" href>` |
| `und-breadcrumb` | Readable only | `.und-breadcrumb` markup with `<a href>` |
| `und-pagination` | Needs JS | `.und-pagination` markup with `<a href>` per page |
| `und-tabs` | Readable only | Headings and sections, or `.und-tabs` markup |
| `und-accordion` | Readable only | Native `<details>` and `<summary>`, or `.und-accordion` markup |
| `und-alert`, `und-card` | Works (content) | Same markup, or `.und-alert`, `.und-card` |
| `und-table` | Works (content) | Native `<table>`, or `.und-table` |
| `und-badge`, `und-avatar` and other display elements | Works (content) | `.und-badge`, `.und-avatar` |
| `und-dialog`, `und-drawer`, `und-popover`, `und-tooltip`, `und-menu`, `und-toast` | Needs JS | The trigger is a native `<button>`; the overlay is not available. Link to a page instead |

The full table, with what each element shows before upgrade, is in [docs/no-js.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/no-js.md) in the repository. Each component page here also has a CSS-only note, for example [Button](/components/button).

## How does the nested-control pattern work?

`und-text-field`, `und-textarea`, `und-checkbox` and `und-switch` adopt a native control that you put inside them. Without JavaScript it is a plain form control. With JavaScript the component keeps your element, wraps it and adds the label, hint and error.

```html
<und-text-field label="Email" description="Used for receipts.">
  <input name="email" type="email" aria-label="Email" />
</und-text-field>
```

- Before upgrade, `Email` and `Used for receipts.` show as text above and below the input. The `aria-label` gives the input its accessible name.
- After upgrade, the component adds a real `<label>` and hint and wires `aria-describedby`.
- Do not also write a `<label>` inside the element. The component adds its own, and the label would show twice after upgrade.

`und-form-field` is different. It does not build a control, it wraps one, so a `<label slot="label" for="id">` plus the control already works without JavaScript.

## How is this tested?

`packages/css/test/no-js.test.ts` loads the CSS without defining any component. It checks that nested inputs are visible, focusable and named, that attribute text is readable, and that the same markup upgrades without duplicating the input. The CSS-only layer also runs the same axe-core checks as the web components (see [Accessibility](/docs/accessibility)).
