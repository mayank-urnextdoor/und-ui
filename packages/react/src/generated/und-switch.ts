'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/switch.js';
import type { UndSwitch as UndSwitchElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndSwitchProps
  extends Omit<HTMLAttributes<UndSwitchElement>, 'labelPosition' | 'labelSpacing' | 'checked' | 'defaultChecked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onInput' | 'onChange'> {
  /** Which side of the switch the label sits on: `end` (default) or `start`. */
  labelPosition?: UndSwitchElement['labelPosition'];
  /** `hug` (default) keeps the label next to the switch; `spread` pushes the label and the switch to opposite ends of the row (settings lists). */
  labelSpacing?: UndSwitchElement['labelSpacing'];
  /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
  checked?: UndSwitchElement['checked'];
  /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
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
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndSwitchElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndSwitchElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndSwitchElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndSwitchElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndSwitchElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndSwitchElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndSwitchElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndSwitchElement['labelTooltip'];
  /** Native `input` from the inner switch input. */
  onInput?: (event: UndEvent<InputEvent, UndSwitchElement>) => void;
  /** Native `change` after the user toggles the switch. */
  onChange?: (event: UndEvent<Event, UndSwitchElement>) => void;
  ref?: Ref<UndSwitchElement>;
}

/** An on/off switch with label, description and error. */
export function UndSwitch(props: UndSwitchProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `checked` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndSwitchElement, 'checked'>('checked', props.checked, ref);
  return createElement('und-switch', {
    ...rest,
    ref: controlled.ref,
    'oninput': onInput,
    'onchange': (event: UndEvent<Event, UndSwitchElement>) => {
      onChange?.(event);
      controlled.settle();
    },
  });
}
