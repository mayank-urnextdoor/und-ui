'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/timestamp.js';
import type { UndTimestamp as UndTimestampElement } from '@und-ui/core';

export interface UndTimestampProps
  extends Omit<HTMLAttributes<UndTimestampElement>, 'datetime' | 'mode' | 'format' | 'dateStyle' | 'timeStyle' | 'relativeStyle' | 'numeric' | 'showTimeZone' | 'timeZone' | 'locale' | 'type' | 'color'> {
  /** The moment: an ISO 8601 string, a `Date` or epoch milliseconds. */
  datetime?: UndTimestampElement['datetime'];
  /** `absolute` writes the date and time, `relative` writes "3 hours ago" and keeps it current while the element is visible. */
  mode?: UndTimestampElement['mode'];
  /** What an absolute timestamp shows: `datetime` ("Feb 19, 2026, 10:30 PM"), `date` ("Feb 19, 2026"), `time` ("10:30 PM"), `date-long` ("February 19, 2026"), `date-weekday` ("Thu, Feb 19, 2026"), or the locale-independent `system-date` ("2026-02-19"), `system-datetime` ("2026-02-19 22:30:00"), `system-time` ("22:30:00") and `unix-seconds`. `date-style` and `time-style` refine `datetime`, `date` and `time`. */
  format?: UndTimestampElement['format'];
  /** `Intl.DateTimeFormat` date style (default `medium`). */
  dateStyle?: UndTimestampElement['dateStyle'];
  /** `Intl.DateTimeFormat` time style (default `short`). */
  timeStyle?: UndTimestampElement['timeStyle'];
  /** Width of relative text ("3 hours ago", "3 hr. ago", "3h ago"). */
  relativeStyle?: UndTimestampElement['relativeStyle'];
  /** `auto` says "yesterday" and "now"; `always` says "1 day ago" and "0 seconds ago". */
  numeric?: UndTimestampElement['numeric'];
  /** Adds the short zone name ("GMT+5:30") to a user-facing time. System formats never carry a zone. */
  showTimeZone?: UndTimestampElement['showTimeZone'];
  /** IANA time zone for absolute text (`Asia/Kolkata`). Default: the viewer's. */
  timeZone?: UndTimestampElement['timeZone'];
  /** BCP 47 language tag. Default: the `lang` of the page or an ancestor. */
  locale?: UndTimestampElement['locale'];
  /** Text style: `supporting` (12px), `body` (14px), `code` (14px monospace, for system formats) or `inherit` (the surrounding text). */
  type?: UndTimestampElement['type'];
  /** Text colour: `secondary`, `primary` or `inherit`. */
  color?: UndTimestampElement['color'];
  ref?: Ref<UndTimestampElement>;
}

/** A formatted date and time in a time element. */
export function UndTimestamp(props: UndTimestampProps): ReactElement {
  return createElement('und-timestamp', props);
}
