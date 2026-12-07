---
'@und-ui/core': minor
'@und-ui/css': minor
---

**Forms A match the Astryx docs.** `checkbox` and `checkbox-list`: 6 px box radius, a 14 px check (1.5 stroke on a 10 grid), no mark drawn while unchecked; list rows are square with a hairline divider and an 8 px gutter, and a description now centres the control across both lines. `radio`, `radio-group` and `radio-list`: 4 px gap under the label, 8 px between options, no gap between a label and its description, and `radio-list` rows are bare (padding, radius and hover are opt-in through `--und-radio-list-padding`, `--und-radio-list-radius`, `--und-radio-list-hover`). `segmented-control`: a 4 px track inset with 2 px between segments. `file-input` is one 32 px row with an upload icon and "Drag files here or click to browse" (the native input covers it invisibly, so keyboard, forms and drops are unchanged). `number-input` steppers use a 1.5 stroke in the muted icon colour. `selectable-card` padding is 12 px. `form-field` styles a bare native `input`, `select` or `textarea` placed straight inside it. `indicator` uses the inner radius.
