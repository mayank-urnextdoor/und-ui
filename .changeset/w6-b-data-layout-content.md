---
'@und-ui/core': patch
'@und-ui/css': patch
---

Data, layout and content parity fixes.

- `und-table`: new `selection-bar-hidden` attribute for tables whose bulk actions live in your own toolbar (rows still get `data-selected` and the count is still announced). Body numbers use the font's default figures.
- `und-pagination`: `justify-content` on the element (for example `center`) now places the controls.
- `und-layout`: inside a card it bleeds over the card border, so a full-bleed region meets the edge; with `content-width` the middle row sizes from its container (CSS twin: `und-layout--content-width`).
- `und-markdown`: new `heading-scale="tag"` sizes headings by the rendered tag; heading weights and line heights follow the theme's type tokens; `###` gets the section spacing; bullets are drawn dots, rings and squares; table columns get readable `ch` floors and column rules; block quotes have the 2px rule; `sources` entries accept `iconName` for an `und-icon` in the pill.
- `und-code-block`: a titled header is divided from the code only with line numbers; otherwise the code rises into it (CSS twin too).
- `und-code-diff`: the first hunk row keeps its top rule.
- `und-breadcrumb`: links are 28px tall (the 24px target floor now includes the padding).
- `und-accordion`: spacious open panels get 12px below the content (CSS twin too).
- `und-chat-composer-drawer`: the drawer uses the subtle background, opaque in dark mode.
