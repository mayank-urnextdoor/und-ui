'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/switch.js';
import type { UndSwitch as UndSwitchElement } from '@und-ui/core';

export interface UndSwitchProps
  extends Omit<HTMLAttributes<UndSwitchElement>, 'checked' | 'defaultChecked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'onInput' | 'onChange'> {
  /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
  checked?: UndSwitchElement['checked'];
  /** Checked state restored on form reset (defaults to the initial `checked`). */
  defaultChecked?: UndSwitchElement['defaultChecked'];
  /** Value submitted with `name` when checked. */
  value?: UndSwitchElement['value'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndSwitchElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndSwitchElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndSwitchElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndSwitchElement['required'];
  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  optional?: UndSwitchElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndSwitchElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndSwitchElement['name'];
  /** Native `input` from the inner switch input. */
  onInput?: (event: InputEvent) => void;
  /** Native `change` after the user toggles the switch. */
  onChange?: (event: Event) => void;
  ref?: Ref<UndSwitchElement>;
}

/** An on/off switch with label, description and error. */
export function UndSwitch(props: UndSwitchProps): ReactElement {
  const { onInput, onChange, ...rest } = props;
  return createElement('und-switch', {
    ...rest,
    'oninput': onInput,
    'onchange': onChange,
  });
}
