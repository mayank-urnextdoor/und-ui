'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/typeahead.js';
import type { UndTypeahead as UndTypeaheadElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndTypeaheadProps
  extends Omit<HTMLAttributes<UndTypeaheadElement>, 'minLength' | 'filter' | 'debounce' | 'openOnFocus' | 'maxResults' | 'labelHidden' | 'optional' | 'status' | 'statusMessage' | 'statusVariant' | 'value' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'allowCustomValue' | 'loading' | 'noResultsText' | 'loadingText' | 'options' | 'inputValue' | 'resultsMessage' | 'onUndSearch' | 'onChange' | 'onInput' | 'onUndOpenChange'> {
  /** Fewest characters that start a search and open the popup. */
  minLength?: UndTypeaheadElement['minLength'];
  /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
  filter?: UndTypeaheadElement['filter'];
  /** Delay in ms before `und-search` fires after typing (0 fires at once). */
  debounce?: UndTypeaheadElement['debounce'];
  /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
  openOnFocus?: UndTypeaheadElement['openOnFocus'];
  /** Most options shown at once (0: no limit). */
  maxResults?: UndTypeaheadElement['maxResults'];
  /** Hides the label (and description) visually; the label stays the accessible name. */
  labelHidden?: UndTypeaheadElement['labelHidden'];
  /** Shows an "optional" marker after the label. */
  optional?: UndTypeaheadElement['optional'];
  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
  status?: UndTypeaheadElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndTypeaheadElement['statusMessage'];
  /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
  statusVariant?: UndTypeaheadElement['statusVariant'];
  /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
  value?: UndTypeaheadElement['value'];
  /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
  label?: UndTypeaheadElement['label'];
  /** Help text under the label, announced as the input's description. */
  description?: UndTypeaheadElement['description'];
  /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
  error?: UndTypeaheadElement['error'];
  /** Placeholder text of the input. */
  placeholder?: UndTypeaheadElement['placeholder'];
  /** Form field name. */
  name?: UndTypeaheadElement['name'];
  /** Size of the control. */
  size?: UndTypeaheadElement['size'];
  /** Disables the control. */
  disabled?: UndTypeaheadElement['disabled'];
  /** Requires a non-empty value. */
  required?: UndTypeaheadElement['required'];
  /** Whether the listbox is open. */
  open?: UndTypeaheadElement['open'];
  /** Accept free text as the value instead of only listed options. */
  allowCustomValue?: UndTypeaheadElement['allowCustomValue'];
  /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
  loading?: UndTypeaheadElement['loading'];
  /** Text shown (and announced) when no option matches. */
  noResultsText?: UndTypeaheadElement['noResultsText'];
  /** Text shown while `loading`. */
  loadingText?: UndTypeaheadElement['loadingText'];
  /** Options as data. When set, light-DOM options are ignored. */
  options?: UndTypeaheadElement['options'];
  /** The text currently in the input. */
  inputValue?: UndTypeaheadElement['inputValue'];
  /** Builds the polite announcement for the number of visible options. Override it to localise. */
  resultsMessage?: UndTypeaheadElement['resultsMessage'];
  /** The user typed; load options for `detail.query`. `detail.signal` aborts when the search is superseded. */
  onUndSearch?: (event: UndEvent<CustomEvent<unknown>, UndTypeaheadElement>) => void;
  /** The value was committed (option picked, or text committed on Enter or blur). */
  onChange?: (event: UndEvent<Event, UndTypeaheadElement>) => void;
  /** The text changed (native, from the input) or an option was picked. */
  onInput?: (event: UndEvent<Event, UndTypeaheadElement>) => void;
  /** The listbox opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<unknown>, UndTypeaheadElement>) => void;
  ref?: Ref<UndTypeaheadElement>;
}

/** A search input with asynchronously loaded suggestions. */
export function UndTypeahead(props: UndTypeaheadProps): ReactElement {
  const { onUndSearch, onChange, onInput, onUndOpenChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndTypeaheadElement, 'value'>('value', props.value, ref);
  return createElement('und-typeahead', {
    ...rest,
    ref: controlled.ref,
    'onund-search': onUndSearch,
    'onchange': onChange,
    'oninput': (event: UndEvent<Event, UndTypeaheadElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onund-open-change': onUndOpenChange,
  });
}
