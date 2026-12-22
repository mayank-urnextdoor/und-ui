// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/calendar.js';
import type { UndCalendar as UndCalendarElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A month grid for choosing a date or a date range. */
export const UndCalendar = defineComponent({
  name: 'UndCalendar',
  props: {
    ...nativeListenerProps,
    /** `single` selects one date, `range` selects a start and an end. */
    mode: { type: String as PropType<UndCalendarElement['mode']>, default: undefined },
    /** Selected date in single mode, `YYYY-MM-DD`. */
    value: { type: String as PropType<UndCalendarElement['value']>, default: undefined },
    /** Range start in range mode, `YYYY-MM-DD`. */
    start: { type: String as PropType<UndCalendarElement['start']>, default: undefined },
    /** Range end in range mode, `YYYY-MM-DD`. */
    end: { type: String as PropType<UndCalendarElement['end']>, default: undefined },
    /** Earliest selectable date, `YYYY-MM-DD`. */
    min: { type: String as PropType<UndCalendarElement['min']>, default: undefined },
    /** Latest selectable date, `YYYY-MM-DD`. */
    max: { type: String as PropType<UndCalendarElement['max']>, default: undefined },
    /** Number of months shown side by side (1 to 3). */
    months: { type: Number as PropType<UndCalendarElement['months']>, default: undefined },
    /** BCP 47 tag for names and week data. Defaults to the language of the page. */
    locale: { type: String as PropType<UndCalendarElement['locale']>, default: undefined },
    /** First day of the week, 0 (Sunday) to 6 (Saturday). Defaults to the locale's. */
    weekStart: { type: Number as PropType<UndCalendarElement['weekStart']>, default: undefined },
    /** Hides the days of neighbouring months. */
    hideOutsideDays: { type: Boolean as PropType<UndCalendarElement['hideOutsideDays']>, default: undefined },
    /** Overrides "today" (`YYYY-MM-DD`), for tests and server rendering. */
    today: { type: String as PropType<UndCalendarElement['today']>, default: undefined },
    /** Date (`YYYY-MM-DD`) whose month is shown, and which holds the focus, while nothing is selected. Defaults to today. */
    focusDate: { type: String as PropType<UndCalendarElement['focusDate']>, default: undefined },
    /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. Disabled days stay reachable by keyboard and are exposed as `aria-disabled`. */
    isDateDisabled: { type: null as unknown as PropType<UndCalendarElement['isDateDisabled']>, default: undefined },
  },
  emits: {
    'und-change': (_event: CustomEvent<unknown>) => true,
    'und-view-change': (_event: CustomEvent<{ year: number; month: number }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-calendar',
        {
          ...defined,
        onUndChange: (event: CustomEvent<unknown>) => emit('und-change', event),
        onUndViewChange: (event: CustomEvent<{ year: number; month: number }>) => emit('und-view-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
