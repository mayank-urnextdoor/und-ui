'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/table.js';
import type { UndTable as UndTableElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTableProps
  extends Omit<HTMLAttributes<UndTableElement>, 'label' | 'density' | 'striped' | 'stickyHeader' | 'sortMessage' | 'ascendingLabel' | 'descendingLabel' | 'onUndSort'> {
  /** Accessible name of the scroll region. Defaults to the caption text. */
  label?: UndTableElement['label'];
  /** Cell spacing. */
  density?: UndTableElement['density'];
  /** Shades every other body row. */
  striped?: UndTableElement['striped'];
  /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
  stickyHeader?: UndTableElement['stickyHeader'];
  /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
  sortMessage?: UndTableElement['sortMessage'];
  /** Word used for `{direction}` when sorting ascending. */
  ascendingLabel?: UndTableElement['ascendingLabel'];
  /** Word used for `{direction}` when sorting descending. */
  descendingLabel?: UndTableElement['descendingLabel'];
  /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
  onUndSort?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  ref?: Ref<UndTableElement>;
}

/** A styled native table with responsive overflow and sortable headers. */
export function UndTable(props: UndTableProps): ReactElement {
  const { onUndSort, ...rest } = props;
  return createElement('und-table', {
    ...rest,
    'onund-sort': onUndSort,
  });
}
