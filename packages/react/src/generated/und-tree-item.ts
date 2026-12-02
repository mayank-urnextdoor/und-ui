'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tree-item.js';
import type { UndTreeItem as UndTreeItemElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTreeItemProps
  extends Omit<HTMLAttributes<UndTreeItemElement>, 'value' | 'expanded' | 'selected' | 'disabled' | 'lazy' | 'loading' | 'onUndExpandChange' | 'onUndLoadChildren' | 'onUndActivate'> {
  /** Identifies the item in `und-select` events. Defaults to its label text. */
  value?: UndTreeItemElement['value'];
  /** Whether the branch is open. */
  expanded?: UndTreeItemElement['expanded'];
  /** Whether the item is selected (see `selection` on the tree). */
  selected?: UndTreeItemElement['selected'];
  /** Disables the item: it is skipped by the arrow keys and cannot be selected. */
  disabled?: UndTreeItemElement['disabled'];
  /** The item has children that are not in the DOM yet. Opening it fires `und-load-children`. */
  lazy?: UndTreeItemElement['lazy'];
  /** Children are loading: shows a spinner and sets `aria-busy`. Set by the element when it asks for children; clear it when they arrive or fail. */
  loading?: UndTreeItemElement['loading'];
  /** The user opened or closed the branch. */
  onUndExpandChange?: (event: UndEvent<CustomEvent<unknown>, UndTreeItemElement>) => void;
  /** A lazy branch was opened and needs its children. Add the child items, or set `loading` to `false` (and `lazy` to `false` when there are none). */
  onUndLoadChildren?: (event: UndEvent<CustomEvent<{ value: string }>, UndTreeItemElement>) => void;
  /** The user pressed Enter on the item. */
  onUndActivate?: (event: UndEvent<CustomEvent<{ value: string }>, UndTreeItemElement>) => void;
  ref?: Ref<UndTreeItemElement>;
}

/** A node in a tree list. */
export function UndTreeItem(props: UndTreeItemProps): ReactElement {
  const { onUndExpandChange, onUndLoadChildren, onUndActivate, ...rest } = props;
  return createElement('und-tree-item', {
    ...rest,
    'onund-expand-change': onUndExpandChange,
    'onund-load-children': onUndLoadChildren,
    'onund-activate': onUndActivate,
  });
}
