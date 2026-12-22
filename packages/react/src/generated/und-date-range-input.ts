'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/date-range-input.js';
import type { UndDateRangeInput as UndDateRangeInputElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndDateRangeInputProps
  extends Omit<HTMLAttributes<UndDateRangeInputElement>, 'clearable' | 'start' | 'end' | 'defaultStart' | 'defaultEnd' | 'min' | 'max' | 'locale' | 'format' | 'size' | 'readOnly' | 'placeholder' | 'weekStart' | 'months' | 'isDateDisabled' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onUndChange' | 'onInput' | 'onChange'> {
  /** Shows a clear button while the range is set. */
  clearable?: UndDateRangeInputElement['clearable'];
  /** Range start, `YYYY-MM-DD`, or empty. */
  start?: UndDateRangeInputElement['start'];
  /** Range end, `YYYY-MM-DD`, or empty. */
  end?: UndDateRangeInputElement['end'];
  /** Start restored on form reset (defaults to the initial `start`). */
  defaultStart?: UndDateRangeInputElement['defaultStart'];
  /** End restored on form reset (defaults to the initial `end`). */
  defaultEnd?: UndDateRangeInputElement['defaultEnd'];
  /** Earliest allowed date, `YYYY-MM-DD`. */
  min?: UndDateRangeInputElement['min'];
  /** Latest allowed date, `YYYY-MM-DD`. */
  max?: UndDateRangeInputElement['max'];
  /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
  locale?: UndDateRangeInputElement['locale'];
  /** `locale` shows and parses the locale order; `iso` shows `yyyy-mm-dd`. */
  format?: UndDateRangeInputElement['format'];
  /** Size of the field. */
  size?: UndDateRangeInputElement['size'];
  /** Makes the values read-only. */
  readOnly?: UndDateRangeInputElement['readOnly'];
  /** Prompt shown while the range is empty and the field is not being edited. Defaults to "Select date range". */
  placeholder?: UndDateRangeInputElement['placeholder'];
  /** First day of the week in the calendar, 0 (Sunday) to 6. */
  weekStart?: UndDateRangeInputElement['weekStart'];
  /** Months shown side by side in the calendar (1 to 3). Two is the default. */
  months?: UndDateRangeInputElement['months'];
  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  isDateDisabled?: UndDateRangeInputElement['isDateDisabled'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndDateRangeInputElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndDateRangeInputElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndDateRangeInputElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndDateRangeInputElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndDateRangeInputElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndDateRangeInputElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndDateRangeInputElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndDateRangeInputElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndDateRangeInputElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndDateRangeInputElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndDateRangeInputElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndDateRangeInputElement['labelTooltip'];
  /** The range was committed: both dates are set or both are empty. */
  onUndChange?: (event: UndEvent<CustomEvent<{ start: string; end: string }>, UndDateRangeInputElement>) => void;
  /** Native input event of either text input. */
  onInput?: (event: UndEvent<Event, UndDateRangeInputElement>) => void;
  /** Native change event of either text input. */
  onChange?: (event: UndEvent<Event, UndDateRangeInputElement>) => void;
  ref?: Ref<UndDateRangeInputElement>;
}

/** A start and end date field with a range calendar. */
export function UndDateRangeInput(props: UndDateRangeInputProps): ReactElement {
  const { onUndChange, onInput, onChange, ...rest } = props;
  return createElement('und-date-range-input', {
    ...rest,
    'onund-change': onUndChange,
    'oninput': onInput,
    'onchange': onChange,
  });
}
