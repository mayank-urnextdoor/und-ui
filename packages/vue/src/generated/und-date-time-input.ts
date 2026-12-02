// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/date-time-input.js';
import type { UndDateTimeInput as UndDateTimeInputElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A date and a time field in one group, with a local date-time value. */
export const UndDateTimeInput = defineComponent({
  name: 'UndDateTimeInput',
  props: {
    ...nativeListenerProps,
    /** The local date and time, `YYYY-MM-DDTHH:MM`, or empty. */
    value: { type: String as PropType<UndDateTimeInputElement['value']>, default: undefined },
    /** Value restored on form reset (defaults to the initial `value`). */
    defaultValue: { type: String as PropType<UndDateTimeInputElement['defaultValue']>, default: undefined },
    /** Visible label of the group. */
    label: { type: String as PropType<UndDateTimeInputElement['label']>, default: undefined },
    /** Help text, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndDateTimeInputElement['description']>, default: undefined },
    /** Error message shown under the group, after a visually hidden "Error:". */
    error: { type: String as PropType<UndDateTimeInputElement['error']>, default: undefined },
    /** Requires both parts. */
    required: { type: Boolean as PropType<UndDateTimeInputElement['required']>, default: undefined },
    /** Disables both parts. */
    disabled: { type: Boolean as PropType<UndDateTimeInputElement['disabled']>, default: undefined },
    /** Makes both parts read-only. */
    readOnly: { type: Boolean as PropType<UndDateTimeInputElement['readOnly']>, default: undefined },
    /** Name submitted with the form data (`YYYY-MM-DDTHH:MM`). */
    name: { type: String as PropType<UndDateTimeInputElement['name']>, default: undefined },
    /** Earliest allowed date-time, `YYYY-MM-DDTHH:MM`. */
    min: { type: String as PropType<UndDateTimeInputElement['min']>, default: undefined },
    /** Latest allowed date-time, `YYYY-MM-DDTHH:MM`. */
    max: { type: String as PropType<UndDateTimeInputElement['max']>, default: undefined },
    /** BCP 47 tag for both parts. Defaults to the page language. */
    locale: { type: String as PropType<UndDateTimeInputElement['locale']>, default: undefined },
    /** `auto`, `12` or `24` for the time part. */
    hourCycle: { type: String as PropType<UndDateTimeInputElement['hourCycle']>, default: undefined },
    /** Size of both parts. */
    size: { type: String as PropType<UndDateTimeInputElement['size']>, default: undefined },
    /** First day of the week in the calendar. */
    weekStart: { type: Number as PropType<UndDateTimeInputElement['weekStart']>, default: undefined },
    /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
    isDateDisabled: { type: null as unknown as PropType<UndDateTimeInputElement['isDateDisabled']>, default: undefined },
  },
  emits: {
    'und-change': (_event: CustomEvent<{ value: string }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-date-time-input',
        {
          ...defined,
        onUndChange: (event: CustomEvent<{ value: string }>) => emit('und-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
