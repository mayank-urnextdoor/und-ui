'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/multi-select.js';
import type { UndMultiSelect as UndMultiSelectElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndMultiSelectProps
  extends Omit<HTMLAttributes<UndMultiSelectElement>, 'presentation' | 'variant' | 'labelHidden' | 'optional' | 'status' | 'statusMessage' | 'statusVariant' | 'selectAll' | 'selectAllLabel' | 'search' | 'searchLabel' | 'searchPlaceholder' | 'noResultsText' | 'triggerDisplay' | 'value' | 'options' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'tokens' | 'summaryMax' | 'selectedMessage' | 'removeLabel' | 'onInput' | 'onChange' | 'onUndOpenChange'> {
  /** Where the list opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list or the search field owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
  presentation?: UndMultiSelectElement['presentation'];
  /** Look of the trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
  variant?: UndMultiSelectElement['variant'];
  /** Hides the label (and description) visually; the label stays the accessible name. */
  labelHidden?: UndMultiSelectElement['labelHidden'];
  /** Shows an "optional" marker after the label. */
  optional?: UndMultiSelectElement['optional'];
  /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
  status?: UndMultiSelectElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndMultiSelectElement['statusMessage'];
  /** Where the status or error message sits: `attached` (default), `detached`, or `tooltip` (only the icon; the message is its tooltip and part of the trigger's description). */
  statusVariant?: UndMultiSelectElement['statusVariant'];
  /** Adds a "Select all" option at the top of the list. It is checked when every enabled option is chosen and mixed when some are. */
  selectAll?: UndMultiSelectElement['selectAll'];
  /** Text of the "Select all" option. */
  selectAllLabel?: UndMultiSelectElement['selectAllLabel'];
  /** Adds a search field at the top of the popup that filters the options by label. Focus moves into it when the popup opens. */
  search?: UndMultiSelectElement['search'];
  /** Accessible name of the search field. */
  searchLabel?: UndMultiSelectElement['searchLabel'];
  /** Placeholder of the search field. */
  searchPlaceholder?: UndMultiSelectElement['searchPlaceholder'];
  /** Text shown when the search matches no option. */
  noResultsText?: UndMultiSelectElement['noResultsText'];
  /** What the trigger shows: `auto` (labels up to `summary-max`, then a count), `count`, `labels` (every label, truncated) or `badges`. */
  triggerDisplay?: UndMultiSelectElement['triggerDisplay'];
  /** The chosen values. Until it is set, options marked `selected` are the chosen ones. */
  value?: UndMultiSelectElement['value'];
  /** Options as data. When set, light-DOM options are ignored. */
  options?: UndMultiSelectElement['options'];
  /** Visible label text, shown above the trigger and used as its accessible name. */
  label?: UndMultiSelectElement['label'];
  /** Help text under the label, announced as the trigger's description. */
  description?: UndMultiSelectElement['description'];
  /** Error message. Marks the control invalid and shows the message with a visually hidden "Error:" prefix. */
  error?: UndMultiSelectElement['error'];
  /** Text shown in the trigger while nothing is chosen. */
  placeholder?: UndMultiSelectElement['placeholder'];
  /** Form field name; each chosen value is submitted as its own entry. */
  name?: UndMultiSelectElement['name'];
  /** Size of the control. */
  size?: UndMultiSelectElement['size'];
  /** Disables the control. */
  disabled?: UndMultiSelectElement['disabled'];
  /** Requires at least one choice. */
  required?: UndMultiSelectElement['required'];
  /** Whether the listbox is open. */
  open?: UndMultiSelectElement['open'];
  /** Shows the choices as removable tokens below the trigger; the trigger then only shows the count. */
  tokens?: UndMultiSelectElement['tokens'];
  /** Most labels listed in the trigger before it switches to "N selected". */
  summaryMax?: UndMultiSelectElement['summaryMax'];
  /** Trigger text for a count; `{count}` is replaced. */
  selectedMessage?: UndMultiSelectElement['selectedMessage'];
  /** Accessible name of each token's remove button; `{label}` is replaced. */
  removeLabel?: UndMultiSelectElement['removeLabel'];
  /** The user changed the selection. */
  onInput?: (event: UndEvent<Event, UndMultiSelectElement>) => void;
  /** The user changed the selection. */
  onChange?: (event: UndEvent<Event, UndMultiSelectElement>) => void;
  /** The listbox opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<unknown>, UndMultiSelectElement>) => void;
  ref?: Ref<UndMultiSelectElement>;
}

/** Chooses several options from a list. */
export function UndMultiSelect(props: UndMultiSelectProps): ReactElement {
  const { onInput, onChange, onUndOpenChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndMultiSelectElement, 'value'>('value', props.value, ref);
  return createElement('und-multi-select', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<Event, UndMultiSelectElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
    'onund-open-change': onUndOpenChange,
  });
}
