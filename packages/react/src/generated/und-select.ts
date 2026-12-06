'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/select.js';
import type { UndSelect as UndSelectElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndSelectProps
  extends Omit<HTMLAttributes<UndSelectElement>, 'mode' | 'size' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'disabled' | 'required' | 'open' | 'value' | 'onChange' | 'onInput' | 'onUndOpenChange'> {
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
