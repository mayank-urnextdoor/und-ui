'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/transfer-list.js';
import type { UndTransferList as UndTransferListElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndTransferListProps
  extends Omit<HTMLAttributes<UndTransferListElement>, 'options' | 'label' | 'labelHidden' | 'description' | 'name' | 'selectedLabel' | 'availableLabel' | 'search' | 'searchLabel' | 'searchPlaceholder' | 'selectAll' | 'clearable' | 'reorderable' | 'disabled' | 'selectedEmptyText' | 'availableEmptyText' | 'noResultsText' | 'value' | 'onInput' | 'onChange' | 'onUndChange'> {
  /** Options as data. When set, `<option>` children are ignored. */
  options?: UndTransferListElement['options'];
  /** Accessible name of the whole control, shown above it. */
  label?: UndTransferListElement['label'];
  /** Hides the label visually; it stays the accessible name. */
  labelHidden?: UndTransferListElement['labelHidden'];
  /** Supporting text under the label. */
  description?: UndTransferListElement['description'];
  /** Form field name; each selected value is submitted as its own entry. */
  name?: UndTransferListElement['name'];
  /** Heading of the selected list. Default "Selected". */
  selectedLabel?: UndTransferListElement['selectedLabel'];
  /** Heading of the available list. Default "Available". */
  availableLabel?: UndTransferListElement['availableLabel'];
  /** Shows a search field that filters both lists by label, description and group. */
  search?: UndTransferListElement['search'];
  /** Accessible name of the search field. Default "Search {label}". */
  searchLabel?: UndTransferListElement['searchLabel'];
  /** Placeholder of the search field. */
  searchPlaceholder?: UndTransferListElement['searchPlaceholder'];
  /** Shows "Add all" for the available options that can move. */
  selectAll?: UndTransferListElement['selectAll'];
  /** Shows "Clear" for the selected options that can move. */
  clearable?: UndTransferListElement['clearable'];
  /** Lets the selected options be reordered with a handle on each row. */
  reorderable?: UndTransferListElement['reorderable'];
  /** Disables every transfer, reorder and bulk action. */
  disabled?: UndTransferListElement['disabled'];
  /** Shown while nothing is selected. */
  selectedEmptyText?: UndTransferListElement['selectedEmptyText'];
  /** Shown while every option is selected. */
  availableEmptyText?: UndTransferListElement['availableEmptyText'];
  /** Shown in a list while the search matches none of its options. */
  noResultsText?: UndTransferListElement['noResultsText'];
  /** The selected values, in order. Until it is set, `<option selected>` children are selected. */
  value?: UndTransferListElement['value'];
  /** The selection changed by user action. */
  onInput?: (event: UndEvent<Event, UndTransferListElement>) => void;
  /** The selection changed by user action. */
  onChange?: (event: UndEvent<Event, UndTransferListElement>) => void;
  /** The selection changed; says how. */
  onUndChange?: (event: UndEvent<CustomEvent<unknown>, UndTransferListElement>) => void;
  ref?: Ref<UndTransferListElement>;
}

/** Chooses and orders a subset of options with two lists. */
export function UndTransferList(props: UndTransferListProps): ReactElement {
  const { onInput, onChange, onUndChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndTransferListElement, 'value'>('value', props.value, ref);
  return createElement('und-transfer-list', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<Event, UndTransferListElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
    'onund-change': onUndChange,
  });
}
