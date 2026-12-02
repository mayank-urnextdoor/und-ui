# Without JavaScript

UND UI has two ways to render a page that has no JavaScript (or before the scripts load).

1. **The `.und-*` classes** from `@und-ui/css` on native elements. This is the supported no-JS route. It needs no scripts at all.
2. **`<und-*>` elements before they upgrade.** `@und-ui/css` styles `:not(:defined)` so the page keeps its layout and the text stays readable. This does **not** make the elements work. Most `<und-*>` elements build their markup in JavaScript.

Use route 1 when the page must work without JavaScript. Use route 2 as a safety net for slow loads and old browsers.

## What `:not(:defined)` can and cannot do

- Text and elements that you write inside an `<und-*>` tag are real DOM. They show and work before upgrade. A native `<input>` or `<select>` inside a field is usable and posts with the form.
- Values in attributes (`label`, `description`, `error`, `value`) are not DOM. Before upgrade, `@und-ui/css` shows them as text with `::before` and `::after`. That text is for sighted readers. Do not rely on it as an accessible name.
- A custom element has no role, no focus and no behaviour until its class is defined. `<und-link href>` is not a link and `<und-button>` is not a button without JavaScript.

## Per-component table

| Component                                                                       | Without JS                  | What you get before upgrade                                                                     | Pattern for no-JS pages                                                                |
| ------------------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `und-text-field`, `und-textarea`                                                | Works with a nested control | Nested `<input>` or `<textarea>` is visible, focusable and posts. Label, hint and error as text | Nest `<input>` or `<textarea>` with its own `aria-label`; or use `.und-text-field`     |
| `und-checkbox`, `und-switch`                                                    | Works with a nested control | Nested `<input type="checkbox">` is visible and usable. Label as text                           | Nest the `<input>` with `aria-label`; or use `.und-checkbox`, `.und-switch`            |
| `und-form-field`                                                                | Works                       | The native control and any `slot="label"`, `slot="description"` or `slot="error"` child         | Put a native `<label slot="label" for>` and the control inside                         |
| `und-select`                                                                    | Works                       | The native `<select>` child, with its own `<label>`                                             | Native `<select>` inside; or `.und-select`                                             |
| `und-radio-group`, `und-radio`                                                  | Readable only               | Group label and option text, no radio buttons                                                   | `.und-radio` markup with native `<input type="radio">`                                 |
| `und-slider`                                                                    | Readable only (label)       | Label text only                                                                                 | Native `<input type="range">`; or `.und-slider`                                        |
| `und-combobox`                                                                  | Needs JS                    | An empty bordered box with the label. The `<option>` children are hidden                        | Use `und-select`, or `.und-combobox` markup with a native `<input list>`               |
| `und-multi-select`                                                              | Needs JS                    | An empty bordered box. The `<option>` children are hidden                                       | Native `<select multiple>` with `.und-multi-select`                                    |
| `und-tokenizer`, `und-typeahead`                                                | Needs JS                    | An empty box (typeahead: the combobox box)                                                      | Native `<input list>` with `.und-combobox`; submit tags as a plain text field          |
| `und-token`                                                                     | Readable only               | The text, as an inline block                                                                    | `.und-token` markup (removal needs your own script)                                    |
| `und-progress`                                                                  | Readable only               | Label and value as text                                                                         | Native `<progress>`; or `.und-progress`                                                |
| `und-button`, `und-icon-button`                                                 | Readable only               | Styled text. Not focusable, does not submit                                                     | `<button class="und-button">` or `<a class="und-button">`                              |
| `und-link`                                                                      | Readable only               | Text styled like a link. Not focusable, not clickable                                           | `<a class="und-link" href>`                                                            |
| `und-breadcrumb`, `-item`                                                       | Readable only               | Item text in a row. No links                                                                    | `.und-breadcrumb` markup with `<a href>`                                               |
| `und-pagination`                                                                | Needs JS                    | An empty box that reserves the height                                                           | `.und-pagination` markup with `<a href>` per page                                      |
| `und-tabs`, `-tab`, `-tab-panel`                                                | Readable only               | Tab labels as text, first panel visible, others hidden. Tabs are not focusable                  | Show the sections as headings and content, or `.und-tabs` markup                       |
| `und-accordion`                                                                 | Readable only               | Content in a block                                                                              | Native `<details>` and `<summary>`; or `.und-accordion` markup                         |
| `und-alert`, `und-card`                                                         | Works (content)             | Styled block with the slotted content                                                           | Same markup, or `.und-alert`, `.und-card`                                              |
| `und-table`                                                                     | Works (content)             | Native `<table>` in a scrolling block                                                           | Native `<table>`; or `.und-table`                                                      |
| `und-badge`, `und-avatar`, others                                               | Works (content)             | Text and layout. No behaviour is needed                                                         | `.und-badge`, `.und-avatar`                                                            |
| `und-dialog`, `-drawer`, `-popover`, `-tooltip`, `-menu`, `-toast` / `-toaster` | Needs JS                    | Hidden until they upgrade. A menu keeps its trigger button                                      | The trigger is a native `<button>`; the overlay is not available. Use a link to a page |

"Works" means the content is usable without JavaScript. "Readable only" means the text shows, but there is no control. "Needs JS" means nothing useful shows. The `.und-*` column assumes the class exists in `@und-ui/css`; the [package source](../packages/css/src/components) lists them.

## The nested-control pattern for fields

`und-text-field`, `und-textarea`, `und-checkbox` and `und-switch` adopt a native control that you put inside them. Without JavaScript the control is a plain form control. With JavaScript the component keeps your element, wraps it and adds the label, hint and error.

```html
<und-text-field label="Email" description="Used for receipts.">
  <input name="email" type="email" aria-label="Email" />
</und-text-field>
```

- Before upgrade, `Email` and `Used for receipts.` show as text above and below the input. The `aria-label` gives the input its accessible name.
- After upgrade, the component adds a real `<label>` and hint and wires `aria-describedby`.
- Do not also write a `<label>` inside the element. The component adds its own, and the label would show twice after upgrade.

`und-form-field` is different. It does not build a control. It wraps one, so a `<label slot="label" for="id">` plus the control already works without JavaScript.

## Tests

`packages/css/test/no-js.test.ts` loads the CSS without defining any component. It checks that nested inputs are visible, focusable and named, that attribute text is readable, and that the same markup upgrades without duplicating the input.
