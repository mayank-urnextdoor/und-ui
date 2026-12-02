---
'@und-ui/core': minor
'@und-ui/css': minor
---

Add the wave 2 input components: `und-button-group`, `und-toggle-button-group`, `und-toolbar`, `und-segmented-control` (with `und-segmented-control-item`), `und-checkbox-list`, `und-radio-list`, `und-number-input`, `und-file-input`, `und-input-group`, `und-clickable-card`, `und-selectable-card` and `und-stepper` (with `und-step`). The form-associated ones keep a real native control in the light DOM and work with the same `label`, `description`, `error` and `required` attributes as `und-text-field`. Each has a CSS twin in `@und-ui/css` where it can work without JavaScript, and replaceable built-in strings (`setNumberInputStrings`, `setFileInputStrings`, `setStepperStrings`, `setToggleButtonGroupStrings`, `setCheckboxListStrings`).

`und-radio-group` and `und-radio` gain `itemSelector`, `lightStyles` and `block` statics so that `und-radio-list` and `und-segmented-control` extend them instead of duplicating them, and `und-card` gains two protected hooks (`isInteractive`, `renderControl`) for `und-clickable-card`'s button mode. Existing behaviour does not change.
