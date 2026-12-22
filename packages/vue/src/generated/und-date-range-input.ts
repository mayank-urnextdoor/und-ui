// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/date-range-input.js';
import type { UndDateRangeInput as UndDateRangeInputElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A start and end date field with a range calendar. */
export const UndDateRangeInput = defineComponent({
  name: 'UndDateRangeInput',
  props: {
    ...nativeListenerProps,
    /** Shows a clear button while the range is set. */
    clearable: { type: Boolean as PropType<UndDateRangeInputElement['clearable']>, default: undefined },
    /** Range start, `YYYY-MM-DD`, or empty. */
    start: { type: String as PropType<UndDateRangeInputElement['start']>, default: undefined },
    /** Range end, `YYYY-MM-DD`, or empty. */
    end: { type: String as PropType<UndDateRangeInputElement['end']>, default: undefined },
    /** Start restored on form reset (defaults to the initial `start`). */
    defaultStart: { type: String as PropType<UndDateRangeInputElement['defaultStart']>, default: undefined },
    /** End restored on form reset (defaults to the initial `end`). */
    defaultEnd: { type: String as PropType<UndDateRangeInputElement['defaultEnd']>, default: undefined },
    /** Earliest allowed date, `YYYY-MM-DD`. */
    min: { type: String as PropType<UndDateRangeInputElement['min']>, default: undefined },
    /** Latest allowed date, `YYYY-MM-DD`. */
    max: { type: String as PropType<UndDateRangeInputElement['max']>, default: undefined },
    /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
    locale: { type: String as PropType<UndDateRangeInputElement['locale']>, default: undefined },
    /** `locale` shows and parses the locale order; `iso` shows `yyyy-mm-dd`. */
    format: { type: String as PropType<UndDateRangeInputElement['format']>, default: undefined },
    /** Size of the field. */
    size: { type: String as PropType<UndDateRangeInputElement['size']>, default: undefined },
    /** Makes the values read-only. */
    readOnly: { type: Boolean as PropType<UndDateRangeInputElement['readOnly']>, default: undefined },
    /** Prompt shown while the range is empty and the field is not being edited. Defaults to "Select date range". */
    placeholder: { type: String as PropType<UndDateRangeInputElement['placeholder']>, default: undefined },
    /** First day of the week in the calendar, 0 (Sunday) to 6. */
    weekStart: { type: Number as PropType<UndDateRangeInputElement['weekStart']>, default: undefined },
    /** Months shown side by side in the calendar (1 to 3). Two is the default. */
    months: { type: Number as PropType<UndDateRangeInputElement['months']>, default: undefined },
    /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
    isDateDisabled: { type: null as unknown as PropType<UndDateRangeInputElement['isDateDisabled']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndDateRangeInputElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndDateRangeInputElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndDateRangeInputElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndDateRangeInputElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndDateRangeInputElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndDateRangeInputElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndDateRangeInputElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndDateRangeInputElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndDateRangeInputElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndDateRangeInputElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndDateRangeInputElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndDateRangeInputElement['labelTooltip']>, default: undefined },
  },
  emits: {
    'und-change': (_event: CustomEvent<{ start: string; end: string }>) => true,
    'input': (_event: Event) => true,
    'change': (_event: Event) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-date-range-input',
        {
          ...defined,
        onUndChange: (event: CustomEvent<{ start: string; end: string }>) => emit('und-change', event),
        onInput: (event: Event) => emit('input', event),
        onChange: (event: Event) => emit('change', event),
        },
        slots.default?.(),
      );
    };
  },
});
