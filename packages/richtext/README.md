# @und-ui/richtext

A small, security-first rich text editor for **UND UI**: `und-rich-text-editor`. A formatting toolbar
(bold, italic, underline, strikethrough, inline code, link, headings, quote, lists), Markdown shortcuts
as you type, autolinked URLs, native undo, and a form value that is always sanitized HTML (plus
Markdown if you want it). No editor framework: about 10 kB gzipped on top of the shared `@und-ui/core`
runtime.

```sh
npm install @und-ui/richtext @und-ui/tokens
```

```html
<script type="module">
  import '@und-ui/richtext/rich-text-editor.js';
</script>

<form method="post">
  <und-rich-text-editor
    label="Event description"
    name="body"
    markdown-name="body_md"
    placeholder="What is happening, when and where?"
    required
  ></und-rich-text-editor>
</form>
```

| Attribute / property | What it does                                                               |
| -------------------- | -------------------------------------------------------------------------- |
| `label`              | Visible label and accessible name of the editing area                      |
| `value`              | The content as HTML. Input is sanitized; reading it returns sanitized HTML |
| `markdown` (read)    | The content as Markdown (CommonMark plus `~~strikethrough~~`)              |
| `name`               | Form field name for the HTML                                               |
| `markdown-name`      | Optional second form field with the Markdown                               |
| `placeholder`        | Text shown while empty                                                     |
| `required`           | Requires some text (native constraint validation)                          |
| `disabled`           | Disables editing (a disabled `<fieldset>` does too)                        |
| `readonly`           | Shows the content without allowing edits                                   |
| `no-toolbar`         | Hides the toolbar (shortcuts still work)                                   |

Children written inside the element are the initial content (their safe parts only).

## Shortcuts

- Ctrl/Cmd + B, I, U, E (code), K (link), Shift + X (strikethrough).
- At the start of a paragraph, then a space: `#` or `##` heading, `###` subheading, `-` or `*` list,
  `1.` numbered list, `>` quote, ` ``` ` code block.
- Inline, when the closing mark is typed: `**bold**`, `_italic_` or `*italic*`, `~~strike~~`, `` `code` ``.
- A URL (`https://…` or `www.…`) becomes a link when you type a space or press Enter after it.
- The toolbar is one tab stop: arrow keys, Home and End move between buttons; Escape returns to the text.

## Security

- Pasted, dropped and assigned HTML is parsed into an inert document and rebuilt node by node from an
  allowlist: `p h2 h3 ul ol li blockquote pre strong em u s code a br`. Everything else is unwrapped
  or (scripts, styles, frames, SVG, MathML, forms, media) dropped with its content. No attributes
  survive except `href` on links, and only for safe schemes (`http`, `https`, `mailto`, `tel` and
  relative URLs; `javascript:`, `data:` and friends are refused). Links get
  `rel="noopener noreferrer nofollow"`.
- The value is written by a serializer that escapes every text node; no `innerHTML` or other HTML
  sink touches the page.
- Trusted Types: the only HTML parse goes to the inert `DOMParser` through a policy named
  `und-ui-richtext`. Allow it (`trusted-types und-ui-richtext`); if the policy is blocked, pasted HTML
  is inserted as plain text instead.
- Still sanitize on the server before you render stored HTML to other users: client-side checks can
  be bypassed by anyone posting to your form directly. The sanitizer is exported
  (`sanitizeHtml`, `sanitizeNode`, `toHtml`, `toMarkdown`, `cleanHref` from
  `@und-ui/richtext/sanitize.js`) for Node with a DOM implementation, but a server-side library such
  as DOMPurify or your framework's sanitizer is the right place for that.

## Accessibility

The editing area is a light-DOM `contenteditable` with `role="textbox"` and `aria-multiline`, named
by the visible label, so screen readers, spell checkers, browser translation and IME input behave as
on a plain editable region. Toolbar buttons are toggle buttons (`aria-pressed`) that follow the caret,
with `aria-keyshortcuts`. The link form is a labelled input with an error message announced by
`role="alert"`. Reduced motion and forced colours are supported.

Built-in strings are English; replace them with `setRichTextStrings({ bold, italic, link, … })`.

Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see `THIRD_PARTY_NOTICES.md` in the
repository. Toolbar icons from Lucide (ISC).

## Licence

MIT

## Framework wrappers

React, Vue and Angular wrappers ship in the framework packages as an optional subpath, so the main
framework entry never loads this package: `@und-ui/react/richtext`, `@und-ui/vue/richtext`,
`@und-ui/angular/richtext` (and `@und-ui/angular/richtext/forms` for ngModel and
formControl). Svelte and Solid typings: `@und-ui/svelte/richtext`, `@und-ui/solid/richtext`.
This package is an optional peer dependency of each of them.
