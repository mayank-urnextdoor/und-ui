'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/calendar.js';
import type { UndCalendar as UndCalendarElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndCalendarProps
  extends Omit<HTMLAttributes<UndCalendarElement>, 'mode' | 'value' | 'start' | 'end' | 'min' | 'max' | 'months' | 'locale' | 'weekStart' | 'hideOutsideDays' | 'today' | 'focusDate' | 'isDateDisabled' | 'onUndChange' | 'onUndViewChange'> {
  /** `single` selects one date, `range` selects a start and an end. */
  mode?: UndCalendarElement['mode'];
  /** Selected date in single mode, `YYYY-MM-DD`. */
  value?: UndCalendarElement['value'];
  /** Range start in range mode, `YYYY-MM-DD`. */
  start?: UndCalendarElement['start'];
  /** Range end in range mode, `YYYY-MM-DD`. */
  end?: UndCalendarElement['end'];
  /** Earliest selectable date, `YYYY-MM-DD`. */
  min?: UndCalendarElement['min'];
  /** Latest selectable date, `YYYY-MM-DD`. */
  max?: UndCalendarElement['max'];
  /** Number of months shown side by side (1 to 3). */
  months?: UndCalendarElement['months'];
  /** BCP 47 tag for names and week data. Defaults to the language of the page. */
  locale?: UndCalendarElement['locale'];
  /** First day of the week, 0 (Sunday) to 6 (Saturday). Defaults to the locale's. */
  weekStart?: UndCalendarElement['weekStart'];
  /** Hides the days of neighbouring months. */
  hideOutsideDays?: UndCalendarElement['hideOutsideDays'];
  /** Overrides "today" (`YYYY-MM-DD`), for tests and server rendering. */
  today?: UndCalendarElement['today'];
  /** Date (`YYYY-MM-DD`) whose month is shown, and which holds the focus, while nothing is selected. Defaults to today. */
  focusDate?: UndCalendarElement['focusDate'];
  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. Disabled days stay reachable by keyboard and are exposed as `aria-disabled`. */
  isDateDisabled?: UndCalendarElement['isDateDisabled'];
  /** A date was chosen. In range mode it fires after each of the two clicks. */
  onUndChange?: (event: UndEvent<CustomEvent<unknown>, UndCalendarElement>) => void;
  /** The first visible month changed. */
  onUndViewChange?: (event: UndEvent<CustomEvent<{ year: number; month: number }>, UndCalendarElement>) => void;
  ref?: Ref<UndCalendarElement>;
}

/** A month grid for choosing a date or a date range. */
export function UndCalendar(props: UndCalendarProps): ReactElement {
  const { onUndChange, onUndViewChange, ...rest } = props;
  return createElement('und-calendar', {
    ...rest,
    'onund-change': onUndChange,
    'onund-view-change': onUndViewChange,
  });
}
