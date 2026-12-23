'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/number-input.js';
import type { UndNumberInput as UndNumberInputElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndNumberInputProps
  extends Omit<HTMLAttributes<UndNumberInputElement>, 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'largeStep' | 'locale' | 'currency' | 'minimumFractionDigits' | 'maximumFractionDigits' | 'noGrouping' | 'noSteppers' | 'size' | 'readOnly' | 'placeholder' | 'clearable' | 'units' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onInput' | 'onChange' | 'onUndValueChange' | 'onUndClear'> {
  /** The numeric value, or `null` when empty. The `value` attribute also sets the default that a form reset restores. */
  value?: UndNumberInputElement['value'];
  /** Value restored on form reset (defaults to the initial `value`). */
  defaultValue?: UndNumberInputElement['defaultValue'];
  /** Smallest allowed value. Typed values are clamped to it on commit. */
  min?: UndNumberInputElement['min'];
  /** Largest allowed value. Typed values are clamped to it on commit. */
  max?: UndNumberInputElement['max'];
  /** Amount of Up, Down and the stepper buttons. */
  step?: UndNumberInputElement['step'];
  /** Amount of Page Up and Page Down (default: ten steps). */
  largeStep?: UndNumberInputElement['largeStep'];
  /** BCP 47 locale used to format and parse (for example `en-IN`, `de-DE`, `hi-IN-u-nu-deva`). Defaults to the page language. */
  locale?: UndNumberInputElement['locale'];
  /** ISO 4217 currency code (`INR`): formats as money. */
  currency?: UndNumberInputElement['currency'];
  /** Fewest fraction digits shown. */
  minimumFractionDigits?: UndNumberInputElement['minimumFractionDigits'];
  /** Most fraction digits shown (default 3, or the digits of `step`). */
  maximumFractionDigits?: UndNumberInputElement['maximumFractionDigits'];
  /** Turns thousands grouping off. */
  noGrouping?: UndNumberInputElement['noGrouping'];
  /** Hides the stepper buttons (keyboard and wheel-free stepping still work). */
  noSteppers?: UndNumberInputElement['noSteppers'];
  /** Size of the field. */
  size?: UndNumberInputElement['size'];
  /** Makes the value read-only (still focusable and submitted). */
  readOnly?: UndNumberInputElement['readOnly'];
  /** Placeholder hint. Never a substitute for a label. */
  placeholder?: UndNumberInputElement['placeholder'];
  /** Shows a clear button while the field has a value. */
  clearable?: UndNumberInputElement['clearable'];
  /** Unit text shown after the number ("kg", "%"), outside the value. */
  units?: UndNumberInputElement['units'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndNumberInputElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndNumberInputElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndNumberInputElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndNumberInputElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndNumberInputElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndNumberInputElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndNumberInputElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndNumberInputElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndNumberInputElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndNumberInputElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndNumberInputElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndNumberInputElement['labelTooltip'];
  /** Native `input` from the inner `<input>` (typing, and each step). */
  onInput?: (event: UndEvent<InputEvent, UndNumberInputElement>) => void;
  /** Native `change` when a value is committed (typed text, or a step). */
  onChange?: (event: UndEvent<Event, UndNumberInputElement>) => void;
  /** The numeric value changed by user input. */
  onUndValueChange?: (event: UndEvent<CustomEvent<unknown>, UndNumberInputElement>) => void;
  /** The clear button emptied the field (`input`, `change` and `und-value-change` fire too). */
  onUndClear?: (event: UndEvent<CustomEvent<unknown>, UndNumberInputElement>) => void;
  ref?: Ref<UndNumberInputElement>;
}

/** A labelled number input with steppers and locale-aware formatting. */
export function UndNumberInput(props: UndNumberInputProps): ReactElement {
  const { onInput, onChange, onUndValueChange, onUndClear, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndNumberInputElement, 'value'>('value', props.value, ref);
  return createElement('und-number-input', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<InputEvent, UndNumberInputElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
    'onund-value-change': onUndValueChange,
    'onund-clear': onUndClear,
  });
}
