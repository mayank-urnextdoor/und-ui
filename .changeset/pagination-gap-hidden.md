---
'@und-ui/core': patch
'@und-ui/css': patch
---

Pagination: the ellipsis list item is now `aria-hidden` (the `<li>`, not only its text), so assistive technology no longer announces an empty list item between page runs. The `.und-pagination` markup in the CSS docs uses the same pattern.
