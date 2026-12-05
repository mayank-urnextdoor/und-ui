'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/input-group.js';
import type { UndInputGroup as UndInputGroupElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndInputGroupProps
  extends Omit<HTMLAttributes<UndInputGroupElement>, 'clearable' | 'loading' | 'type' | 'value' | 'defaultValue' | 'size' | 'readOnly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'enterKeyHint' | 'minLength' | 'maxLength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onInput' | 'onChange' | 'onUndClear'> {
  /** Shows a clear button while the input has a value. */
  clearable?: UndInputGroupElement['clearable'];
  /** Shows a spinner at the end of the input (async validation, search). */
  loading?: UndInputGroupElement['loading'];
  /** Input type. */
  type?: UndInputGroupElement['type'];
  /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
  value?: UndInputGroupElement['value'];
  /** Value restored on form reset (defaults to the initial `value`). */
  defaultValue?: UndInputGroupElement['defaultValue'];
  /** Size of the field. */
  size?: UndInputGroupElement['size'];
  /** Makes the value read-only (still focusable and submitted). */
  readOnly?: UndInputGroupElement['readOnly'];
  /** Placeholder hint. Never a substitute for a label. */
  placeholder?: UndInputGroupElement['placeholder'];
  /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
  autocomplete?: UndInputGroupElement['autocomplete'];
  /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
  inputMode?: UndInputGroupElement['inputMode'];
  /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
  enterKeyHint?: UndInputGroupElement['enterKeyHint'];
  /** Minimum length (native validation). */
  minLength?: UndInputGroupElement['minLength'];
  /** Maximum length (native, counted in UTF-16 code units). */
  maxLength?: UndInputGroupElement['maxLength'];
  /** Pattern the value must match (native validation). */
  pattern?: UndInputGroupElement['pattern'];
  /** Minimum for `type="number"`. */
  min?: UndInputGroupElement['min'];
  /** Maximum for `type="number"`. */
  max?: UndInputGroupElement['max'];
  /** Step for `type="number"`. */
  step?: UndInputGroupElement['step'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndInputGroupElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndInputGroupElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndInputGroupElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndInputGroupElement['required'];
  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  optional?: UndInputGroupElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndInputGroupElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndInputGroupElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndInputGroupElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndInputGroupElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndInputGroupElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndInputGroupElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndInputGroupElement['labelTooltip'];
  /** Native `input` from the inner `<input>`. */
  onInput?: (event: UndEvent<InputEvent, UndInputGroupElement>) => void;
  /** Native `change` when the value is committed. */
  onChange?: (event: UndEvent<Event, UndInputGroupElement>) => void;
  /** The clear button emptied the input (an `input` event fires too). */
  onUndClear?: (event: UndEvent<CustomEvent<unknown>, UndInputGroupElement>) => void;
  ref?: Ref<UndInputGroupElement>;
}

/** A text field with prefix and suffix text or buttons. */
export function UndInputGroup(props: UndInputGroupProps): ReactElement {
  const { onInput, onChange, onUndClear, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndInputGroupElement, 'value'>('value', props.value, ref);
  return createElement('und-input-group', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<InputEvent, UndInputGroupElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
    'onund-clear': onUndClear,
  });
}
