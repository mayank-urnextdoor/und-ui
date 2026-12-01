---
'@und-ui/core': patch
---

Smaller bundles, same behaviour. The build minifies the CSS inside `css` templates, and `und-select`, `und-combobox`, `und-form-field` and `und-radio-group` no longer bundle the `UndFieldElement` base class they never extend (the shared field helpers moved to their own module). `und-select` and `und-combobox` adopt the field-part styles without the error-summary styles; `showErrorSummary()` now adopts the error-summary styles itself, so a summary is styled in any form. The manifest lists `setFieldStrings()` and `getFieldStrings()` under the new helpers module; the package exports are unchanged.
