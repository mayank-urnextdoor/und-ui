'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/date-time-input.js';
import type { UndDateTimeInput as UndDateTimeInputElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndDateTimeInputProps
  extends Omit<HTMLAttributes<UndDateTimeInputElement>, 'value' | 'defaultValue' | 'status' | 'statusMessage' | 'clearable' | 'format' | 'label' | 'description' | 'error' | 'required' | 'disabled' | 'readOnly' | 'name' | 'min' | 'max' | 'locale' | 'hourCycle' | 'size' | 'weekStart' | 'isDateDisabled' | 'onUndChange'> {
  /** The local date and time, `YYYY-MM-DDTHH:MM`, or empty. */
  value?: UndDateTimeInputElement['value'];
  /** Value restored on form reset (defaults to the initial `value`). */
  defaultValue?: UndDateTimeInputElement['defaultValue'];
  /** Validation status that does not block submission: `error`, `warning` or `success`. Both parts take the status colour and the message shows in a box under the row. */
  status?: UndDateTimeInputElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndDateTimeInputElement['statusMessage'];
  /** Shows a clear button in the date part while there is a value; it clears both parts. */
  clearable?: UndDateTimeInputElement['clearable'];
  /** Display format of the date part (`locale`, `iso`, `date`, `date_long`, `date_weekday`, `system_date`). */
  format?: UndDateTimeInputElement['format'];
  /** Visible label of the group. */
  label?: UndDateTimeInputElement['label'];
  /** Help text, referenced by `aria-describedby`. */
  description?: UndDateTimeInputElement['description'];
  /** Error message shown under the group, after a visually hidden "Error:". */
  error?: UndDateTimeInputElement['error'];
  /** Requires both parts. */
  required?: UndDateTimeInputElement['required'];
  /** Disables both parts. */
  disabled?: UndDateTimeInputElement['disabled'];
  /** Makes both parts read-only. */
  readOnly?: UndDateTimeInputElement['readOnly'];
  /** Name submitted with the form data (`YYYY-MM-DDTHH:MM`). */
  name?: UndDateTimeInputElement['name'];
  /** Earliest allowed date-time, `YYYY-MM-DDTHH:MM`. */
  min?: UndDateTimeInputElement['min'];
  /** Latest allowed date-time, `YYYY-MM-DDTHH:MM`. */
  max?: UndDateTimeInputElement['max'];
  /** BCP 47 tag for both parts. Defaults to the page language. */
  locale?: UndDateTimeInputElement['locale'];
  /** `auto`, `12` or `24` for the time part. */
  hourCycle?: UndDateTimeInputElement['hourCycle'];
  /** Size of both parts. */
  size?: UndDateTimeInputElement['size'];
  /** First day of the week in the calendar. */
  weekStart?: UndDateTimeInputElement['weekStart'];
  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  isDateDisabled?: UndDateTimeInputElement['isDateDisabled'];
  /** A part was committed and the combined value changed. `value` is `YYYY-MM-DDTHH:MM`, or empty. */
  onUndChange?: (event: UndEvent<CustomEvent<{ value: string }>, UndDateTimeInputElement>) => void;
  ref?: Ref<UndDateTimeInputElement>;
}

/** A date and a time field in one group, with a local date-time value. */
export function UndDateTimeInput(props: UndDateTimeInputProps): ReactElement {
  const { onUndChange, ...rest } = props;
  return createElement('und-date-time-input', {
    ...rest,
    'onund-change': onUndChange,
  });
}
