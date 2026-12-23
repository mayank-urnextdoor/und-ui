---
'@und-ui/core': patch
'@und-ui/css': patch
---

Parity polish for the basics, forms, nav and dates groups.

- `und-text[block]` no longer leaves a strut of the surrounding font behind its inner text, so a small label in a block host sits on the same baseline as plain text.
- Inline `und-code` uses the 6px (`--und-radius-md`) corner radius.
- `und-step` in an on-track stepper puts 2px between label and description, content slots get 8px above them (and no extra padding below), and the description line height is exactly 16px.
- `und-metadata-list[columns=multi]` keeps one full column of width when its parent shrink-wraps it.
- `und-tree-list` chevron cell is 16px wide, so labels and guide lines sit 4px closer to the chevron.
- `und-date-range-input` collapsed summary is as wide as its text (`field-sizing: content`), not a 20 character input.
- `und-card` variants without a border (`muted`, `filled`, `transparent`) no longer reserve a 1px edge, so bleeding content reaches the card edge; forced-colors mode keeps a hairline.
