---
'@und-ui/core': minor
'@und-ui/css': minor
---

**Buttons, basics, overlays and navigation match the Astryx docs.**

- `und-button` has no border; the destructive variant is soft, ghost buttons use the text ink, a pressed toggle is a soft fill and grouped buttons are split by 1 px dividers. `und-toggle-button-group` now defaults to `variant="separated"` (4 px apart). Small buttons (`size="sm"`, `.und-button--sm`) use 14 px text and 12 px side padding.
- `und-badge` (`.und-badge`): `variant` is now unset by default, so status tones render solid; set `variant="soft"` or `variant="outline"` for the previous looks. Badges are 20 px high with no border.
- `und-heading` levels 1 to 6 map to `--und-type-heading-1` .. `--und-type-heading-6` (h4 is 14 px semibold). `und-divider` has no outer margin; space it with the layout around it.
- `und-token` is 24 px with the inner radius; `und-nav-icon` is 32 px; `und-spinner` sizes are 14/20/24/36; the circle `und-skeleton` fits its host; `und-citation` numbers have no brackets; `und-code` has no chrome; `und-link` inherits its weight; `und-blockquote` has a 2 px rule.
- `und-dialog` shows no focus ring when opened by pointer or script and has a 12 px header inset. `und-toaster` picks up toasts added before `und-toast` was defined. A ghost or link `und-button` slotted into a toast takes the toast's ink (white on the default inverted card).
- Tabs, tab menu, nav items, pagination and menus use 32 px rows with a 20 px line and medium labels; `und-stepper` fits five steps in one row.
