---
'@und-ui/core': minor
'@und-ui/css': minor
---

Button: the default variant is now `secondary` (neutral fill, default text colour), as in Astryx. `und-button` and `und-icon-button` with no `variant` attribute, and a bare `.und-button`, no longer render the filled accent. Set `variant="solid"` (or `primary`) / `.und-button--solid` to keep the old look. `tone` now only affects the `solid`, `soft`, `outline`, `ghost` and `link` variants. The button sizes and radius read the real `--und-size-element-sm/md/lg` and `--und-radius-element` tokens instead of the never-defined `--und-button-element-*` hooks, and calendar, segmented-control and token read the existing `--und-text-label-*` tokens.
