// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/date-input.js';
import type { UndDateInput as UndDateInputElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A text date field with a calendar popover. */
export const UndDateInput = defineComponent({
  name: 'UndDateInput',
  props: {
    ...nativeListenerProps,
    /** The date, `YYYY-MM-DD`, or empty. */
    value: { type: String as PropType<UndDateInputElement['value']>, default: undefined },
    /** Value restored on form reset (defaults to the initial `value`). */
    defaultValue: { type: String as PropType<UndDateInputElement['defaultValue']>, default: undefined },
    /** Earliest allowed date, `YYYY-MM-DD`. */
    min: { type: String as PropType<UndDateInputElement['min']>, default: undefined },
    /** Latest allowed date, `YYYY-MM-DD`. */
    max: { type: String as PropType<UndDateInputElement['max']>, default: undefined },
    /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
    locale: { type: String as PropType<UndDateInputElement['locale']>, default: undefined },
    /** Shows a clear button while the field has a value. */
    clearable: { type: Boolean as PropType<UndDateInputElement['clearable']>, default: undefined },
    /** Formats the date shown while the field is not focused. Receives `YYYY-MM-DD`. Typing still uses the locale text. */
    formatDate: { type: null as unknown as PropType<UndDateInputElement['formatDate']>, default: undefined },
    /** `locale` shows and parses the locale order (`en-IN`: `dd/mm/yyyy`); `iso` shows `yyyy-mm-dd`. `date` (`Mar 21, 2026`), `date_long` (`March 21, 2026`), `date_weekday` (`Sat, Mar 21, 2026`) and `system_date` (`2026-03-21`) are display formats: the field shows them while it is not focused and switches to the editable locale text on focus. */
    format: { type: String as PropType<UndDateInputElement['format']>, default: undefined },
    /** Size of the field. */
    size: { type: String as PropType<UndDateInputElement['size']>, default: undefined },
    /** Makes the value read-only (the calendar button is disabled). */
    readOnly: { type: Boolean as PropType<UndDateInputElement['readOnly']>, default: undefined },
    /** Placeholder. Defaults to the format pattern, such as `dd/mm/yyyy`. */
    placeholder: { type: String as PropType<UndDateInputElement['placeholder']>, default: undefined },
    /** Autofill hint, for example `bday`. Off by default. */
    autocomplete: { type: String as PropType<UndDateInputElement['autocomplete']>, default: undefined },
    /** First day of the week in the calendar, 0 (Sunday) to 6. */
    weekStart: { type: Number as PropType<UndDateInputElement['weekStart']>, default: undefined },
    /** Months shown side by side in the calendar (1 to 3). */
    months: { type: Number as PropType<UndDateInputElement['months']>, default: undefined },
    /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
    isDateDisabled: { type: null as unknown as PropType<UndDateInputElement['isDateDisabled']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndDateInputElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndDateInputElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndDateInputElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndDateInputElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndDateInputElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndDateInputElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndDateInputElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndDateInputElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndDateInputElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndDateInputElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndDateInputElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndDateInputElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndDateInputElement['value']>, default: undefined },
  },
  emits: {
    'und-change': (_event: CustomEvent<{ value: string }>) => true,
    'input': (_event: Event) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndDateInputElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-date-input',
        {
          ...defined,
        onUndChange: (event: CustomEvent<{ value: string }>) => emit('und-change', event),
        onChange: (event: Event) => emit('change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndDateInputElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndDateInputElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
