---
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
'@und-ui/svelte': minor
'@und-ui/solid': minor
'@und-ui/cli': patch
---

`und-icon` gets a `filled` attribute (`.und-icon--filled` in `@und-ui/css`) that fills the shapes with the icon color, for solid glyphs such as rating stars. The course-detail template draws its stars with it, and the editor and file-explorer templates disable their history buttons with plain `disabled` now that `und-button` re-enables correctly.
