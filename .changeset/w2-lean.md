---
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
---

Load only what you use. `@und-ui/core/autoloader.js` loads only the `<und-*>` elements a page uses,
from a map generated from the Custom Elements Manifest, and `dist/cdn/` is a self-contained build
for `<script>` tags and static hosting (one shared runtime, no bare imports). `@und-ui/css` has one
standalone file per component (`@und-ui/css/button.css`) and `base.css` now declares the layer
order. The React, Vue and Angular wrappers have per-component subpaths (`@und-ui/react/button`).
See docs/performance.md.
