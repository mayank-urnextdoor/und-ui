---
'@und-ui/core': patch
---

Menus can open as a bottom sheet, and a few overlay layouts are tighter.

- `und-menu`, `und-more-menu` and `und-context-menu` take `presentation="popover | bottom-sheet | adaptive"`.
  `bottom-sheet` opens the menu in a modal bottom sheet titled with the menu's name, with spacious
  rows (12px all round, a 24px label line); `adaptive` does so only on a narrow screen with a coarse
  pointer. The keyboard model is unchanged (arrow keys, typeahead, Enter), Escape or the backdrop
  closes the sheet and focus returns to the trigger. Submenus still open beside their item. New parts
  `sheet` and `sheet-title`. The sheet element loads only when a sheet first opens.
- `und-combobox` and `und-typeahead` have `popup-header` and `popup-footer` slots: muted notes above
  and below the list in the popup (a heading such as "Filter by", a key hint).
- `und-multi-select`: the list now scrolls in its own box (new part `list`) under the search row, and
  the listbox inside keeps its full height.
- `und-command-palette`: the last group keeps a 4px inset under its rows, and `search-end` content
  is laid out as a flex box, so a shortcut no longer makes the search row taller.
