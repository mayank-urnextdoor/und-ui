'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/checkbox.js';
import type { UndCheckbox as UndCheckboxElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndCheckboxProps
  extends Omit<HTMLAttributes<UndCheckboxElement>, 'indeterminate' | 'checked' | 'defaultChecked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'onInput' | 'onChange'> {
  /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
  indeterminate?: UndCheckboxElement['indeterminate'];
  /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
  checked?: UndCheckboxElement['checked'];
  /** Checked state restored on form reset (defaults to the initial `checked`). */
  defaultChecked?: UndCheckboxElement['defaultChecked'];
  /** Value submitted with `name` when checked. */
  value?: UndCheckboxElement['value'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndCheckboxElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndCheckboxElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndCheckboxElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndCheckboxElement['required'];
  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  optional?: UndCheckboxElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndCheckboxElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndCheckboxElement['name'];
  /** Native `input` from the inner checkbox. */
  onInput?: (event: UndEvent<InputEvent, UndCheckboxElement>) => void;
  /** Native `change` after the user toggles the checkbox. */
  onChange?: (event: UndEvent<Event, UndCheckboxElement>) => void;
  ref?: Ref<UndCheckboxElement>;
}

/** A checkbox with label, description, error and an indeterminate state. */
export function UndCheckbox(props: UndCheckboxProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `checked` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndCheckboxElement, 'checked'>('checked', props.checked, ref);
  return createElement('und-checkbox', {
    ...rest,
    ref: controlled.ref,
    'oninput': onInput,
    'onchange': (event: UndEvent<Event, UndCheckboxElement>) => {
      onChange?.(event);
      controlled.settle();
    },
  });
}
