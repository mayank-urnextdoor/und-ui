---
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
'@und-ui/svelte': minor
'@und-ui/solid': minor
---

**Parity round 2: app shell, navigation, tabs and pagination match the Astryx docs.**

- `und-app-shell` takes `variant="elevated"` (`.und-app-shell--elevated`): the panel sits on the page wash at a side nav's width and the main area is a raised surface, rounded at its leading corner under a header. The wide layout's panel and main row now fills the shell height.
- `und-side-nav-heading` takes `variant="title"` (`.und-side-nav__heading--title`) and an `icon` slot for an app heading. Side nav icons are 16 px.
- `und-top-nav` has `start` and `end` slots (parts `start`, `end`; `.und-top-nav__start`, `.und-top-nav__end`) for the product name and trailing actions.
- `und-tabs` and `und-tab-menu`: the rail under a horizontal list is opt-in with the new `divider` attribute (`.und-tabs--divider`, `.und-tab-menu--divider`); the geometry is unchanged.
- `und-resize-handle` shows its grab pill at rest; `hover-pill` restores the hover, focus and drag only pill.
- `und-citation` has an `icon` slot for the label variant.
- `und-pagination`: 20 px chevrons in square previous and next buttons, 8 px dots in the accent color, unpadded status text and an en dash in the default count label.
- `und-nav-icon` glyphs are 16 px; the dialog close icon is 16 px; a table in a card bleeds under the card border; a bare table has no border width.
