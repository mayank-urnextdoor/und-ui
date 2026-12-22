'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/date-input.js';
import type { UndDateInput as UndDateInputElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndDateInputProps
  extends Omit<HTMLAttributes<UndDateInputElement>, 'value' | 'defaultValue' | 'min' | 'max' | 'locale' | 'clearable' | 'formatDate' | 'format' | 'size' | 'readOnly' | 'placeholder' | 'autocomplete' | 'weekStart' | 'months' | 'isDateDisabled' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onUndChange' | 'onInput' | 'onChange'> {
  /** The date, `YYYY-MM-DD`, or empty. */
  value?: UndDateInputElement['value'];
  /** Value restored on form reset (defaults to the initial `value`). */
  defaultValue?: UndDateInputElement['defaultValue'];
  /** Earliest allowed date, `YYYY-MM-DD`. */
  min?: UndDateInputElement['min'];
  /** Latest allowed date, `YYYY-MM-DD`. */
  max?: UndDateInputElement['max'];
  /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
  locale?: UndDateInputElement['locale'];
  /** Shows a clear button while the field has a value. */
  clearable?: UndDateInputElement['clearable'];
  /** Formats the date shown while the field is not focused. Receives `YYYY-MM-DD`. Typing still uses the locale text. */
  formatDate?: UndDateInputElement['formatDate'];
  /** `locale` shows and parses the locale order (`en-IN`: `dd/mm/yyyy`); `iso` shows `yyyy-mm-dd`. `date` (`Mar 21, 2026`), `date_long` (`March 21, 2026`), `date_weekday` (`Sat, Mar 21, 2026`) and `system_date` (`2026-03-21`) are display formats: the field shows them while it is not focused and switches to the editable locale text on focus. */
  format?: UndDateInputElement['format'];
  /** Size of the field. */
  size?: UndDateInputElement['size'];
  /** Makes the value read-only (the calendar button is disabled). */
  readOnly?: UndDateInputElement['readOnly'];
  /** Placeholder. Defaults to the format pattern, such as `dd/mm/yyyy`. */
  placeholder?: UndDateInputElement['placeholder'];
  /** Autofill hint, for example `bday`. Off by default. */
  autocomplete?: UndDateInputElement['autocomplete'];
  /** First day of the week in the calendar, 0 (Sunday) to 6. */
  weekStart?: UndDateInputElement['weekStart'];
  /** Months shown side by side in the calendar (1 to 3). */
  months?: UndDateInputElement['months'];
  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  isDateDisabled?: UndDateInputElement['isDateDisabled'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndDateInputElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndDateInputElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndDateInputElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndDateInputElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndDateInputElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndDateInputElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndDateInputElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndDateInputElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndDateInputElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndDateInputElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndDateInputElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndDateInputElement['labelTooltip'];
  /** The date was committed (blur, Enter, or a calendar choice). `value` is `YYYY-MM-DD`, or empty. */
  onUndChange?: (event: UndEvent<CustomEvent<{ value: string }>, UndDateInputElement>) => void;
  /** Native input event of the text input. */
  onInput?: (event: UndEvent<Event, UndDateInputElement>) => void;
  /** Native change event of the text input. */
  onChange?: (event: UndEvent<Event, UndDateInputElement>) => void;
  ref?: Ref<UndDateInputElement>;
}

/** A text date field with a calendar popover. */
export function UndDateInput(props: UndDateInputProps): ReactElement {
  const { onUndChange, onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndDateInputElement, 'value'>('value', props.value, ref);
  return createElement('und-date-input', {
    ...rest,
    ref: controlled.ref,
    'onund-change': onUndChange,
    'oninput': (event: UndEvent<Event, UndDateInputElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
