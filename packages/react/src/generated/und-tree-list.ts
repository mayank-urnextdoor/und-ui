'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tree-list.js';
import type { UndTreeList as UndTreeListElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTreeListProps
  extends Omit<HTMLAttributes<UndTreeListElement>, 'variant' | 'label' | 'selection' | 'density' | 'value' | 'onUndSelect'> {
  /** `line-guides` (default) draws a hairline under each parent's chevron; `no-guides` leaves the nested items without one. */
  variant?: UndTreeListElement['variant'];
  /** Accessible name of the tree (localise it). */
  label?: UndTreeListElement['label'];
  /** `single` keeps one selected item, `multiple` allows many, `none` turns selection off (items are only expanded and activated). */
  selection?: UndTreeListElement['selection'];
  /** Row height: `compact` (4 px row padding), `balanced` (8 px, default) or `spacious` (12 px). */
  density?: UndTreeListElement['density'];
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
