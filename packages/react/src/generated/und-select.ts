'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/select.js';
import type { UndSelect as UndSelectElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndSelectProps
  extends Omit<HTMLAttributes<UndSelectElement>, 'presentation' | 'variant' | 'labelHidden' | 'optional' | 'status' | 'statusMessage' | 'statusVariant' | 'clearable' | 'clearLabel' | 'valueLayout' | 'mode' | 'size' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'disabled' | 'required' | 'open' | 'value' | 'onChange' | 'onInput' | 'onUndOpenChange'> {
  /** Where the custom listbox opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
  presentation?: UndSelectElement['presentation'];
  /** Look of the custom trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
  variant?: UndSelectElement['variant'];
  /** Hides the label (and description) visually; the label stays the accessible name. */
  labelHidden?: UndSelectElement['labelHidden'];
  /** Shows an "optional" marker after the label. */
  optional?: UndSelectElement['optional'];
  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
  status?: UndSelectElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndSelectElement['statusMessage'];
  /** Where the status or error message sits: `attached` (default, tucked under the trigger), `detached`, or `tooltip` (only the icon; the status message is its tooltip and part of the trigger's description). */
  statusVariant?: UndSelectElement['statusVariant'];
  /** Shows a clear button while a non-empty option is selected (custom mode). Clearing selects the option with an empty value, or none. */
  clearable?: UndSelectElement['clearable'];
  /** Accessible name of the clear button. */
  clearLabel?: UndSelectElement['clearLabel'];
  /** How the custom trigger shows an option with a `data-description`: `label` (default, the label only), `inline` (label and description on one line) or `stacked` (the description on a second line). */
  valueLayout?: UndSelectElement['valueLayout'];
  /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
  mode?: UndSelectElement['mode'];
  /** Size of the control. */
  size?: UndSelectElement['size'];
  /** Visible label text, shown above the select as on `und-text-field`. It is also the accessible name; a `<label for>` on the inner select, `aria-labelledby` or `aria-label` works too. */
  label?: UndSelectElement['label'];
  /** Help text under the label, announced as the select's description. */
  description?: UndSelectElement['description'];
  /** Error message. Marks the select invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
  error?: UndSelectElement['error'];
  /** Text shown in the custom trigger while the value is empty. */
  placeholder?: UndSelectElement['placeholder'];
  /** Form field name in custom mode. Defaults to the inner select's `name`. */
  name?: UndSelectElement['name'];
  /** Disables the control. */
  disabled?: UndSelectElement['disabled'];
  /** Requires a non-empty value (the inner select's `required` also counts). */
  required?: UndSelectElement['required'];
  /** Whether the custom listbox is open. */
  open?: UndSelectElement['open'];
  /** The current value: the `value` of the selected option. */
  value?: UndSelectElement['value'];
  /** The user picked a different option. Fired on the inner `<select>` and bubbles to the host in both modes. */
  onChange?: (event: UndEvent<Event, UndSelectElement>) => void;
  /** The user picked a different option. Fired on the inner `<select>` and bubbles (composed) to the host in both modes. */
  onInput?: (event: UndEvent<Event, UndSelectElement>) => void;
  /** The custom listbox opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<unknown>, UndSelectElement>) => void;
  ref?: Ref<UndSelectElement>;
}

/** Chooses one option from a list. */
export function UndSelect(props: UndSelectProps): ReactElement {
  const { onChange, onInput, onUndOpenChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndSelectElement, 'value'>('value', props.value, ref);
  return createElement('und-select', {
    ...rest,
    ref: controlled.ref,
    'onchange': onChange,
    'oninput': (event: UndEvent<Event, UndSelectElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onund-open-change': onUndOpenChange,
  });
}
