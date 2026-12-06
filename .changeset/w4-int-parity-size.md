---
'@und-ui/tokens': minor
'@und-ui/core': minor
'@und-ui/css': minor
---

Lighter and closer to Astryx. `@und-ui/css` now ships minified (all layers about 35 kB gzip, was 61 kB) and core's style templates drop their line breaks and last semicolons. Nabh's modal scrim is neutral black (50% light, 80% dark). `und-top-nav` paints a translucent surface bar with a backdrop blur (`--und-top-nav-bg`). `und-mobile-nav` opens a 320px panel with a 48px divided header and an 8px inset. `undConfirm()`/`undAlert()` keep the message right under the title. The lightbox caption band is two lines tall whatever the caption. The listbox and native select picker paint the popover surface instead of the scrim, the button press layer reads a declared motion token, and the `.und-metadata-list` twin matches the element's 400 label weight (`--und-metadata-list-label-weight`).
