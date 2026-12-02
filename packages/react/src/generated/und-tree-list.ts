'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tree-list.js';
import type { UndTreeList as UndTreeListElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTreeListProps
  extends Omit<HTMLAttributes<UndTreeListElement>, 'label' | 'selection' | 'value' | 'onUndSelect'> {
  /** Accessible name of the tree (localise it). */
  label?: UndTreeListElement['label'];
  /** `single` keeps one selected item, `multiple` allows many, `none` turns selection off (items are only expanded and activated). */
  selection?: UndTreeListElement['selection'];
  /** The values of the selected items. Setting it selects the items with those values. */
  value?: UndTreeListElement['value'];
  /** The user selected or deselected an item. */
  onUndSelect?: (event: UndEvent<CustomEvent<unknown>, UndTreeListElement>) => void;
  ref?: Ref<UndTreeListElement>;
}

/** A hierarchical list with expandable branches and selection. */
export function UndTreeList(props: UndTreeListProps): ReactElement {
  const { onUndSelect, ...rest } = props;
  return createElement('und-tree-list', {
    ...rest,
    'onund-select': onUndSelect,
  });
}
