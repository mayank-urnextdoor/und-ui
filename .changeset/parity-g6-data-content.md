---
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/richtext': patch
---

**Data, content, chat and layout components match the Astryx docs.**

- Cards (`und-card`, `und-clickable-card`, `.und-card`) have 12 px of padding (it was 16), border included, and a 17/24 bold heading. The `muted` variant fills with `--und-bg-subtle`. A table placed in a card runs to the card's edges.
- `und-accordion` and `und-collapsible` headers use the large type (17/24, semibold) trimmed to a 17 px chevron in the muted icon colour. Divided rows have 8 px of padding and hairlines between items only. New `variant="card"` on `und-accordion` (`.und-accordion--card`) draws every item as its own card, 8 px apart. New `--und-accordion-line-height`. `--und-accordion-trigger-height` no longer defaults to 48 px.
- `und-code-block` no longer repeats the language when the heading already ends with it (`heading="app.ts — ts"`), and shows no label for `plaintext`. It reads the `--und-syntax-*` colours (background, header title, code, line numbers and token colours) and has a 10 px radius.
- `und-chat-message` shows the author in the metadata row after the time, at regular weight (it was a semibold line above the bubble). The `header` part stays, empty.
- `und-chat-composer` uses `--und-radius-chat` and a 22 px text line.
- `und-list-item` and `und-item` descriptions use the supporting type (12/20); list-item descriptions stay on one line. List rows are square inside `dividers` lists.
- `und-metadata-list` labels are medium weight (500).
- `und-alert` and `und-banner` text uses the strong status inks (`--und-status-*-fg-strong`); alerts have a 12 px row gap.
- `und-table` header cells are semibold and the table itself paints no background.
- `und-layout` side panels hug their content with 16 px of padding (set `--und-layout-start-width` / `--und-layout-end-width` for a fixed width). `und-section` has 20 px of padding by default and its `muted` variant fills with `--und-bg-subtle`. `und-toolbar` is square by default.
- `und-tree-list` chevrons are 16 px with a 2 px stroke.
- `und-rich-text-editor` labels are semibold and toolbar icons are 16 px.
