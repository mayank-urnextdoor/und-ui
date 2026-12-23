'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/table.js';
import type { UndTable as UndTableElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTableProps
  extends Omit<HTMLAttributes<UndTableElement>, 'label' | 'density' | 'striped' | 'hoverable' | 'columnDividers' | 'stickyHeader' | 'bare' | 'framed' | 'stickyFirstColumn' | 'resizable' | 'hiddenColumns' | 'selectionBarHidden' | 'selectionMessage' | 'resizeLabel' | 'sortMessage' | 'ascendingLabel' | 'descendingLabel' | 'onUndSort' | 'onUndSelectionChange' | 'onUndColumnResize' | 'onUndExpandChange' | 'onUndColumnsChange'> {
  /** Accessible name of the scroll region. Defaults to the caption text. */
  label?: UndTableElement['label'];
  /** Cell spacing: `compact` (4/8 px), `balanced` or `comfortable` (8/12 px, the default) and `spacious` (12/16 px). */
  density?: UndTableElement['density'];
  /** Shades every other body row. */
  striped?: UndTableElement['striped'];
  /** Tints the body row under the pointer. */
  hoverable?: UndTableElement['hoverable'];
  /** Draws a divider between columns. */
  columnDividers?: UndTableElement['columnDividers'];
  /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
  stickyHeader?: UndTableElement['stickyHeader'];
  /** Keeps the table without a card even when `framed` is set (the default look since 0.5). */
  bare?: UndTableElement['bare'];
  /** Draws a rounded card (border, radius, surface) around the table. Off by default: the table sits on its container. */
  framed?: UndTableElement['framed'];
  /** Keeps the first column visible while the region scrolls horizontally. */
  stickyFirstColumn?: UndTableElement['stickyFirstColumn'];
  /** Adds a keyboard- and pointer-operable resize handle to each header cell (cells with `data-resize="false"` or a column span are skipped). */
  resizable?: UndTableElement['resizable'];
  /** Zero-based indexes of columns to hide, comma separated (`1,3`). Build your own column picker with `columns` and `setColumnHidden()`; this stays headless. */
  hiddenColumns?: UndTableElement['hiddenColumns'];
  /** Hides the built-in selection bar, for a table whose bulk actions live in your own toolbar. Rows still get `data-selected` and the count is still announced. */
  selectionBarHidden?: UndTableElement['selectionBarHidden'];
  /** Text of the selected-count status; `{count}` is replaced. */
  selectionMessage?: UndTableElement['selectionMessage'];
  /** Accessible name of a resize handle; `{column}` is replaced by the header text. */
  resizeLabel?: UndTableElement['resizeLabel'];
  /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
  sortMessage?: UndTableElement['sortMessage'];
  /** Word used for `{direction}` when sorting ascending. */
  ascendingLabel?: UndTableElement['ascendingLabel'];
  /** Word used for `{direction}` when sorting descending. */
  descendingLabel?: UndTableElement['descendingLabel'];
  /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
  onUndSort?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  /** The user changed the row selection. */
  onUndSelectionChange?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  /** The user resized a column. */
  onUndColumnResize?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  /** The user expanded or collapsed a row. */
  onUndExpandChange?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  /** `setColumnHidden()` changed which columns are shown. */
  onUndColumnsChange?: (event: UndEvent<CustomEvent<{ hidden: number[] }>, UndTableElement>) => void;
  ref?: Ref<UndTableElement>;
}

/** A styled native table with responsive overflow, sorting, selection, resizing and expandable rows. */
export function UndTable(props: UndTableProps): ReactElement {
  const { onUndSort, onUndSelectionChange, onUndColumnResize, onUndExpandChange, onUndColumnsChange, ...rest } = props;
  return createElement('und-table', {
    ...rest,
    'onund-sort': onUndSort,
    'onund-selection-change': onUndSelectionChange,
    'onund-column-resize': onUndColumnResize,
    'onund-expand-change': onUndExpandChange,
    'onund-columns-change': onUndColumnsChange,
  });
}
