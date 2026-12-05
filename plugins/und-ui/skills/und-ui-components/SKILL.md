---
name: und-ui-components
description: 'Choose the right UND UI component for a need (form control, overlay, navigation, layout, data display, feedback, chat) and read its API with the und command. Use when deciding which <und-*> element or Und* wrapper to use, or before writing markup with an UND UI component.'
---

# Pick UND UI components

Confirm every name with `und list <query>` and read the API with `und docs <name>` before you
write markup; the table below is a starting point, not the API.

| Need                     | Components                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Actions                  | `button`, `icon-button`, `button-group`, `toggle-button-group`, `link`, `more-menu`                          |
| Menus and commands       | `menu` (+ `menu-item`, `menu-group`, `menu-separator`), `context-menu`, `command-palette`                    |
| Text input               | `text-field`, `textarea`, `number-input`, `input-group`, `tokenizer`                                         |
| Choosing                 | `select`, `combobox`, `typeahead`, `multi-select`, `segmented-control`, `selectable-card`                    |
| Booleans and options     | `checkbox`, `checkbox-list`, `radio-group` (+ `radio`), `radio-list`, `switch`, `slider`                     |
| Dates and times          | `date-input`, `date-range-input`, `date-time-input`, `time-input`, `calendar`                                |
| Files                    | `file-input`                                                                                                 |
| Form structure           | `form-field` (label, hint, error), `form-layout`                                                             |
| Overlays                 | `dialog`, `drawer`, `bottom-sheet`, `popover`, `hover-card`, `tooltip`, `info-tip`, `lightbox`               |
| Notifications            | `toast` in a `toaster`, `alert`, `banner`                                                                    |
| App frame and navigation | `app-shell`, `top-nav` (+ items), `side-nav` (+ items), `mobile-nav`, `breadcrumb`, `tab-menu`, `pagination` |
| In-page switching        | `tabs` (+ `tab`, `tab-panel`), `accordion`, `collapsible`, `stepper` (+ `step`), `carousel`, `outline`       |
| Layout                   | `stack`, `grid` (+ `grid-item`), `center`, `section`, `card`, `clickable-card`, `divider`, `aspect-ratio`    |
| Scrolling and sizing     | `scroll-area`, `overflow-list`, `resize-handle`                                                              |
| Data                     | `table`, `list` (+ `list-item`), `tree-list` (+ `tree-item`), `metadata-list` (+ `metadata-item`)            |
| People and status        | `avatar`, `avatar-group`, `badge`, `token`, `status-dot`                                                     |
| Text and code            | `heading`, `text`, `blockquote`, `code`, `code-block`, `kbd`, `markdown`, `citation`, `timestamp`, `timer`   |
| Media                    | `thumbnail`, `icon`                                                                                          |
| Loading and empty states | `progress`, `spinner`, `skeleton`, `empty-state`                                                             |
| Chat and AI              | `chat-layout`, `chat-message`, `chat-composer`, `markdown`, `citation`                                       |
| Accessibility helper     | `visually-hidden`                                                                                            |

## Rules of thumb

- Navigation goes to another page: a link (`link`, `button` with `href`, `tab-menu`). Switching
  content in place: `tabs`, `segmented-control`, `accordion`.
- Fewer than about 6 fixed options: `radio-group` or `segmented-control`; more: `select`;
  searchable or free text: `combobox` or `typeahead`; many values: `multi-select` or `tokenizer`.
- A blocking decision: `dialog` (or `drawer` for side panels, `bottom-sheet` on phones). A hint
  on hover or focus: `tooltip` (text only) or `hover-card` (rich). Click-to-open content:
  `popover`.
- Temporary feedback: `toast`. Persistent page-level message: `banner`. Inline message: `alert`.
- Prefer one primary (`variant="solid"`) button per view; others `soft`, `outline` or `ghost`.

## Look it up

```sh
und list dialog            # find by name or summary
und docs dialog            # attributes, events, slots, parts, keyboard, ARIA
und docs dialog --json     # the same as data
und add dialog tabs        # the import lines for this project
```
