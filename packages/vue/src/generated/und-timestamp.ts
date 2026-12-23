// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/timestamp.js';
import type { UndTimestamp as UndTimestampElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A formatted date and time in a time element. */
export const UndTimestamp = defineComponent({
  name: 'UndTimestamp',
  props: {
    ...nativeListenerProps,
    /** The moment: an ISO 8601 string, a `Date` or epoch milliseconds. */
    datetime: { type: null as unknown as PropType<UndTimestampElement['datetime']>, default: undefined },
    /** `absolute` writes the date and time, `relative` writes "3 hours ago" and keeps it current while the element is visible. */
    mode: { type: String as PropType<UndTimestampElement['mode']>, default: undefined },
    /** What an absolute timestamp shows: `datetime` ("Feb 19, 2026, 10:30 PM"), `date` ("Feb 19, 2026"), `time` ("10:30 PM"), `date-long` ("February 19, 2026"), `date-weekday` ("Thu, Feb 19, 2026"), or the locale-independent `system-date` ("2026-02-19"), `system-datetime` ("2026-02-19 22:30:00"), `system-time` ("22:30:00") and `unix-seconds`. `date-style` and `time-style` refine `datetime`, `date` and `time`. */
    format: { type: String as PropType<UndTimestampElement['format']>, default: undefined },
    /** `Intl.DateTimeFormat` date style (default `medium`). */
    dateStyle: { type: String as PropType<UndTimestampElement['dateStyle']>, default: undefined },
    /** `Intl.DateTimeFormat` time style (default `short`). */
    timeStyle: { type: String as PropType<UndTimestampElement['timeStyle']>, default: undefined },
    /** Width of relative text ("3 hours ago", "3 hr. ago", "3h ago"). */
    relativeStyle: { type: String as PropType<UndTimestampElement['relativeStyle']>, default: undefined },
    /** `auto` says "yesterday" and "now"; `always` says "1 day ago" and "0 seconds ago". */
    numeric: { type: String as PropType<UndTimestampElement['numeric']>, default: undefined },
    /** Adds the short zone name ("GMT+5:30") to a user-facing time. System formats never carry a zone. */
    showTimeZone: { type: Boolean as PropType<UndTimestampElement['showTimeZone']>, default: undefined },
    /** IANA time zone for absolute text (`Asia/Kolkata`). Default: the viewer's. */
    timeZone: { type: String as PropType<UndTimestampElement['timeZone']>, default: undefined },
    /** BCP 47 language tag. Default: the `lang` of the page or an ancestor. */
    locale: { type: String as PropType<UndTimestampElement['locale']>, default: undefined },
    /** Text style: `supporting` (12px), `body` (14px), `code` (14px monospace, for system formats) or `inherit` (the surrounding text). */
    type: { type: String as PropType<UndTimestampElement['type']>, default: undefined },
    /** Text colour: `secondary`, `primary` or `inherit`. */
    color: { type: String as PropType<UndTimestampElement['color']>, default: undefined },
  },
  emits: {
  },
  setup(props, { slots }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-timestamp',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
