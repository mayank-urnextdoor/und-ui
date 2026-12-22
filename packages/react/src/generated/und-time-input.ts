'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/time-input.js';
import type { UndTimeInput as UndTimeInputElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndTimeInputProps
  extends Omit<HTMLAttributes<UndTimeInputElement>, 'clearable' | 'seconds' | 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'locale' | 'hourCycle' | 'size' | 'readOnly' | 'placeholder' | 'autocomplete' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onUndChange' | 'onInput' | 'onChange'> {
  /** Shows a clear button while the field has a value. */
  clearable?: UndTimeInputElement['clearable'];
  /** Shows and accepts seconds. The value is then `HH:MM:SS`. */
  seconds?: UndTimeInputElement['seconds'];
  /** The time, `HH:MM` (24-hour), or empty. */
  value?: UndTimeInputElement['value'];
  /** Value restored on form reset (defaults to the initial `value`). */
  defaultValue?: UndTimeInputElement['defaultValue'];
  /** Earliest allowed time, `HH:MM`. */
  min?: UndTimeInputElement['min'];
  /** Latest allowed time, `HH:MM`. */
  max?: UndTimeInputElement['max'];
  /** Minutes added or removed by the Up and Down Arrow keys. */
  step?: UndTimeInputElement['step'];
  /** BCP 47 tag for the format. Defaults to the page language. */
  locale?: UndTimeInputElement['locale'];
  /** `auto` follows the locale (`en-IN` is 12-hour, `de` is 24-hour); `12` and `24` force it. */
  hourCycle?: UndTimeInputElement['hourCycle'];
  /** Size of the field. */
  size?: UndTimeInputElement['size'];
  /** Makes the value read-only. */
  readOnly?: UndTimeInputElement['readOnly'];
  /** Placeholder. Defaults to the format pattern, such as `hh:mm am`. */
  placeholder?: UndTimeInputElement['placeholder'];
  /** Autofill hint. Off by default. */
  autocomplete?: UndTimeInputElement['autocomplete'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndTimeInputElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndTimeInputElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndTimeInputElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndTimeInputElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndTimeInputElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndTimeInputElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndTimeInputElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndTimeInputElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndTimeInputElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndTimeInputElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndTimeInputElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndTimeInputElement['labelTooltip'];
  /** The time was committed (blur, Enter, or a key step). `value` is `HH:MM`, or empty. */
  onUndChange?: (event: UndEvent<CustomEvent<{ value: string }>, UndTimeInputElement>) => void;
  /** Native input event of the text input. */
  onInput?: (event: UndEvent<Event, UndTimeInputElement>) => void;
  /** Native change event of the text input. */
  onChange?: (event: UndEvent<Event, UndTimeInputElement>) => void;
  ref?: Ref<UndTimeInputElement>;
}

/** A text time field with a locale-aware 12 or 24-hour format. */
export function UndTimeInput(props: UndTimeInputProps): ReactElement {
  const { onUndChange, onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndTimeInputElement, 'value'>('value', props.value, ref);
  return createElement('und-time-input', {
    ...rest,
    ref: controlled.ref,
    'onund-change': onUndChange,
    'oninput': (event: UndEvent<Event, UndTimeInputElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
