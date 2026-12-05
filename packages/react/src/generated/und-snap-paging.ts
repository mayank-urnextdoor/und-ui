'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/snap-paging.js';
import type { UndSnapPaging as UndSnapPagingElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndSnapPagingProps
  extends Omit<HTMLAttributes<UndSnapPagingElement>, 'pages' | 'label' | 'onUndPageChange'> {
  /** What one flick moves: `view` lands on the item start nearest one viewport on; `item` moves one item. */
  pages?: UndSnapPagingElement['pages'];
  /** Accessible name of the scrolling row. */
  label?: UndSnapPagingElement['label'];
  /** The settled page changed. */
  onUndPageChange?: (event: UndEvent<CustomEvent<{ page: number; pages: number }>, UndSnapPagingElement>) => void;
  ref?: Ref<UndSnapPagingElement>;
}

/** A scrolling row that moves one view or one item per flick. */
export function UndSnapPaging(props: UndSnapPagingProps): ReactElement {
  const { onUndPageChange, ...rest } = props;
  return createElement('und-snap-paging', {
    ...rest,
    'onund-page-change': onUndPageChange,
  });
}
