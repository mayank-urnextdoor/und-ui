'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/combobox.js';
import type { UndCombobox as UndComboboxElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndComboboxProps
  extends Omit<HTMLAttributes<UndComboboxElement>, 'openOnFocus' | 'maxResults' | 'labelHidden' | 'optional' | 'status' | 'statusMessage' | 'statusVariant' | 'value' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'filter' | 'allowCustomValue' | 'loading' | 'debounce' | 'noResultsText' | 'loadingText' | 'options' | 'inputValue' | 'resultsMessage' | 'onChange' | 'onInput' | 'onUndSearch' | 'onUndOpenChange'> {
  /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
  openOnFocus?: UndComboboxElement['openOnFocus'];
  /** Most options shown at once (0: no limit). */
  maxResults?: UndComboboxElement['maxResults'];
  /** Hides the label (and description) visually; the label stays the accessible name. */
  labelHidden?: UndComboboxElement['labelHidden'];
  /** Shows an "optional" marker after the label. */
  optional?: UndComboboxElement['optional'];
  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
  status?: UndComboboxElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndComboboxElement['statusMessage'];
  /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
  statusVariant?: UndComboboxElement['statusVariant'];
  /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
  value?: UndComboboxElement['value'];
  /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
  label?: UndComboboxElement['label'];
  /** Help text under the label, announced as the input's description. */
  description?: UndComboboxElement['description'];
  /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
  error?: UndComboboxElement['error'];
  /** Placeholder text of the input. */
  placeholder?: UndComboboxElement['placeholder'];
  /** Form field name. */
  name?: UndComboboxElement['name'];
  /** Size of the control. */
  size?: UndComboboxElement['size'];
  /** Disables the control. */
  disabled?: UndComboboxElement['disabled'];
  /** Requires a non-empty value. */
  required?: UndComboboxElement['required'];
  /** Whether the listbox is open. */
  open?: UndComboboxElement['open'];
  /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
  filter?: UndComboboxElement['filter'];
  /** Accept free text as the value instead of only listed options. */
  allowCustomValue?: UndComboboxElement['allowCustomValue'];
  /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
  loading?: UndComboboxElement['loading'];
  /** Delay in ms before `und-search` fires after typing (0 fires at once). */
  debounce?: UndComboboxElement['debounce'];
  /** Text shown (and announced) when no option matches. */
  noResultsText?: UndComboboxElement['noResultsText'];
  /** Text shown while `loading`. */
  loadingText?: UndComboboxElement['loadingText'];
  /** Options as data. When set, light-DOM options are ignored. */
  options?: UndComboboxElement['options'];
  /** The text currently in the input. */
  inputValue?: UndComboboxElement['inputValue'];
  /** Builds the polite announcement for the number of visible options. Override it to localise. */
  resultsMessage?: UndComboboxElement['resultsMessage'];
  /** The value was committed (option picked, or text committed on Enter or blur). */
  onChange?: (event: UndEvent<Event, UndComboboxElement>) => void;
  /** The text changed (native, from the input) or an option was picked. */
  onInput?: (event: UndEvent<Event, UndComboboxElement>) => void;
  /** The user typed; use it to load options asynchronously. */
  onUndSearch?: (event: UndEvent<CustomEvent<unknown>, UndComboboxElement>) => void;
  /** The listbox opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<unknown>, UndComboboxElement>) => void;
  ref?: Ref<UndComboboxElement>;
}

/** A text input with a filtered list of suggestions. */
export function UndCombobox(props: UndComboboxProps): ReactElement {
  const { onChange, onInput, onUndSearch, onUndOpenChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndComboboxElement, 'value'>('value', props.value, ref);
  return createElement('und-combobox', {
    ...rest,
    ref: controlled.ref,
    'onchange': onChange,
    'oninput': (event: UndEvent<Event, UndComboboxElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onund-search': onUndSearch,
    'onund-open-change': onUndOpenChange,
  });
}
