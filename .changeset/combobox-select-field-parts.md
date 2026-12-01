---
'@und-ui/core': minor
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
'@und-ui/svelte': minor
'@und-ui/solid': minor
---

`und-combobox` and `und-select` now expose their description, error and invalid state: aria-labelledby and aria-describedby from the host (as set by `und-form-field`) are mirrored onto the inner control, and both gain `description` and `error` properties. The `label` property now renders a visible label, as on `und-text-field`. `und-select` keeps a `value` set before its `<select>` child exists, and its custom listbox never grows taller than the viewport.
