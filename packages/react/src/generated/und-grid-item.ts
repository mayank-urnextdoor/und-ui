'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/grid-item.js';
import type { UndGridItem as UndGridItemElement } from '@und-ui/core';

export interface UndGridItemProps
  extends Omit<HTMLAttributes<UndGridItemElement>, 'span' | 'rowSpan'> {
  /** Columns to span (1 to 12), or `full` for the whole row. */
  span?: UndGridItemElement['span'];
  /** Rows to span (1 to 6). */
  rowSpan?: UndGridItemElement['rowSpan'];
  ref?: Ref<UndGridItemElement>;
}

/** A grid cell with column and row span control. */
export function UndGridItem(props: UndGridItemProps): ReactElement {
  return createElement('und-grid-item', props);
}
