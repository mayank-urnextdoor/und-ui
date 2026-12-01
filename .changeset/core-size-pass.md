---
'@und-ui/core': patch
---

Smaller bundles, same behaviour. The build minifies the CSS inside `css` templates, and `und-select`, `und-combobox`, `und-form-field` and `und-radio-group` no longer bundle the `UndFieldElement` base class they never extend (the shared field helpers moved to their own module). The manifest lists `setFieldStrings()` and `getFieldStrings()` under that module; the package exports are unchanged.
