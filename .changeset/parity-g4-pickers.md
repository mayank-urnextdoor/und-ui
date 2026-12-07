---
'@und-ui/core': minor
'@und-ui/css': minor
---

**Select, combobox, multi-select, typeahead, tokenizer, date and time fields, calendar and power search follow the Astryx look.** Field boxes are 32px high with a 20px line, a 16px chevron (a clip-path glyph, no image) and the Astryx hover and focus ring. The listbox, calendar popover and power-search tokens use 12px corners, the low shadow and no border; options are 32px rows with 10px corners, a `--und-bg-hover` active fill and a trailing check, and `und-multi-select` options lead with a 24px checkbox. The single select opens with its chosen row over the trigger when the list fits. The calendar button of `und-date-input` and `und-date-range-input` leads the field, `und-time-input` shows a clock, and `und-date-time-input` keeps one label for both parts. An empty `und-date-range-input` reads "Select date range" until focused (new `placeholder` property, default from the `selectRange` date string). An `<option hidden>` in `und-select` is a placeholder row that is not listed, and `<option selected>` children of `und-tokenizer` are its first tokens. `und-typeahead` drops the chevron.
