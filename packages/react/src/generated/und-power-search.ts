'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/power-search.js';
import type { UndPowerSearch as UndPowerSearchElement } from '@und-ui/core';
import { useControlledProp, type UndEvent } from './shared.js';

export interface UndPowerSearchProps
  extends Omit<HTMLAttributes<UndPowerSearchElement>, 'fields' | 'filters' | 'label' | 'placeholder' | 'name' | 'size' | 'disabled' | 'readOnly' | 'strict' | 'noClear' | 'contentField' | 'maxResults' | 'resultCount' | 'editMode' | 'open' | 'inputValue' | 'value' | 'onInput' | 'onChange' | 'onUndChange' | 'onUndOpenChange'> {
  /** The fields the user can filter by. */
  fields?: UndPowerSearchElement['fields'];
  /** The applied filters. Set it to replace them. */
  filters?: UndPowerSearchElement['filters'];
  /** Accessible name of the search input. Default "Search". */
  label?: UndPowerSearchElement['label'];
  /** Placeholder shown while there are no filters. */
  placeholder?: UndPowerSearchElement['placeholder'];
  /** Form field name; the form receives the query text. */
  name?: UndPowerSearchElement['name'];
  /** Size of the control. */
  size?: UndPowerSearchElement['size'];
  /** Disables the control. */
  disabled?: UndPowerSearchElement['disabled'];
  /** Shows the filters without letting the user change them. */
  readOnly?: UndPowerSearchElement['readOnly'];
  /** Only structured filters: free text is not accepted. */
  strict?: UndPowerSearchElement['strict'];
  /** Hides the clear-all button. */
  noClear?: UndPowerSearchElement['noClear'];
  /** Field key that free text is stored under (default `''`, a plain text search). */
  contentField?: UndPowerSearchElement['contentField'];
  /** Maximum suggestions for typed text (the empty input lists every field). */
  maxResults?: UndPowerSearchElement['maxResults'];
  /** Number of results the current filters match, shown at the end of the field ("5 results"). Unset: nothing is shown. */
  resultCount?: UndPowerSearchElement['resultCount'];
  /** How a token is edited when activated: `popover` (default) opens a filter editor with field, operator and value selectors and Delete, Cancel and Apply; `inline` puts the filter back into the input to retype it. Free-text filters are always edited inline. */
  editMode?: UndPowerSearchElement['editMode'];
  /** Whether the suggestions are open. */
  open?: UndPowerSearchElement['open'];
  /** The text currently in the input. */
  inputValue?: UndPowerSearchElement['inputValue'];
  /** The filters as query text (for example `status:open "road repair"`). Setting it parses the text with the current `fields`; invalid terms are dropped. */
  value?: UndPowerSearchElement['value'];
  /** The filters changed by user action. */
  onInput?: (event: UndEvent<Event, UndPowerSearchElement>) => void;
  /** The filters changed by user action. */
  onChange?: (event: UndEvent<Event, UndPowerSearchElement>) => void;
  /** The filters changed; says how. */
  onUndChange?: (event: UndEvent<CustomEvent<unknown>, UndPowerSearchElement>) => void;
  /** The suggestions opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndPowerSearchElement>) => void;
  ref?: Ref<UndPowerSearchElement>;
}

/** Structured search with filter tokens, operators and suggestions. */
export function UndPowerSearch(props: UndPowerSearchProps): ReactElement {
  const { onInput, onChange, onUndChange, onUndOpenChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndPowerSearchElement, 'value'>('value', props.value, ref);
  return createElement('und-power-search', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<Event, UndPowerSearchElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
    'onund-change': onUndChange,
    'onund-open-change': onUndOpenChange,
  });
}
