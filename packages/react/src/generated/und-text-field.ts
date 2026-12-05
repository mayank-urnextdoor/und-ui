'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/text-field.js';
import type { UndTextField as UndTextFieldElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndTextFieldProps
  extends Omit<HTMLAttributes<UndTextFieldElement>, 'clearable' | 'loading' | 'type' | 'value' | 'defaultValue' | 'size' | 'readOnly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'enterKeyHint' | 'minLength' | 'maxLength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onUndClear' | 'onInput' | 'onChange'> {
  /** Shows a clear button while the input has a value. */
  clearable?: UndTextFieldElement['clearable'];
  /** Shows a spinner at the end of the input (async validation, search). */
  loading?: UndTextFieldElement['loading'];
  /** Input type. */
  type?: UndTextFieldElement['type'];
  /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
  value?: UndTextFieldElement['value'];
  /** Value restored on form reset (defaults to the initial `value`). */
  defaultValue?: UndTextFieldElement['defaultValue'];
  /** Size of the field. */
  size?: UndTextFieldElement['size'];
  /** Makes the value read-only (still focusable and submitted). */
  readOnly?: UndTextFieldElement['readOnly'];
  /** Placeholder hint. Never a substitute for a label. */
  placeholder?: UndTextFieldElement['placeholder'];
  /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
  autocomplete?: UndTextFieldElement['autocomplete'];
  /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
  inputMode?: UndTextFieldElement['inputMode'];
  /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
  enterKeyHint?: UndTextFieldElement['enterKeyHint'];
  /** Minimum length (native validation). */
  minLength?: UndTextFieldElement['minLength'];
  /** Maximum length (native, counted in UTF-16 code units). */
  maxLength?: UndTextFieldElement['maxLength'];
  /** Pattern the value must match (native validation). */
  pattern?: UndTextFieldElement['pattern'];
  /** Minimum for `type="number"`. */
  min?: UndTextFieldElement['min'];
  /** Maximum for `type="number"`. */
  max?: UndTextFieldElement['max'];
  /** Step for `type="number"`. */
  step?: UndTextFieldElement['step'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndTextFieldElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndTextFieldElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndTextFieldElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndTextFieldElement['required'];
  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  optional?: UndTextFieldElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndTextFieldElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndTextFieldElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndTextFieldElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndTextFieldElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndTextFieldElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndTextFieldElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndTextFieldElement['labelTooltip'];
  /** The clear button emptied the input (an `input` event fires too). */
  onUndClear?: (event: UndEvent<CustomEvent<unknown>, UndTextFieldElement>) => void;
  /** Native `input` from the inner `<input>`, bubbling through the host. `event.isComposing` is true during IME composition. */
  onInput?: (event: UndEvent<InputEvent, UndTextFieldElement>) => void;
  /** Native `change`: fires when the value is committed, never in the middle of IME composition. */
  onChange?: (event: UndEvent<Event, UndTextFieldElement>) => void;
  ref?: Ref<UndTextFieldElement>;
}

/** A labelled single-line text input with description and error. */
export function UndTextField(props: UndTextFieldProps): ReactElement {
  const { onUndClear, onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndTextFieldElement, 'value'>('value', props.value, ref);
  return createElement('und-text-field', {
    ...rest,
    ref: controlled.ref,
    'onund-clear': onUndClear,
    'oninput': (event: UndEvent<InputEvent, UndTextFieldElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
