'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/grid.js';
import type { UndGrid as UndGridElement } from '@und-ui/core';

export interface UndGridProps
  extends Omit<HTMLAttributes<UndGridElement>, 'columns' | 'min' | 'gap' | 'rowGap' | 'columnGap' | 'alignItems' | 'justifyItems' | 'dense' | 'maxColumns' | 'repeat' | 'rowHeight'> {
  /** A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`. */
  columns?: UndGridElement['columns'];
  /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`, or a number of pixels such as `240` (the Astryx `minWidth`). */
  min?: UndGridElement['min'];
  /** Gap between cells, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
  gap?: UndGridElement['gap'];
  /** Gap between rows, a space step. Wins over `gap` for rows. */
  rowGap?: UndGridElement['rowGap'];
  /** Gap between columns, a space step. Wins over `gap` for columns. */
  columnGap?: UndGridElement['columnGap'];
  /** Cross-axis alignment of the items. */
  alignItems?: UndGridElement['alignItems'];
  /** Inline-axis alignment of the items in their cells (the Astryx `justify`). */
  justifyItems?: UndGridElement['justifyItems'];
  /** Back-fills holes left by wide items (visual order may differ from DOM order). */
  dense?: UndGridElement['dense'];
  /** Caps the number of responsive columns (1 to 12). The columns that are present still fill the row, so a single column on a phone is full width. Ignored when `columns` is set. */
  maxColumns?: UndGridElement['maxColumns'];
  /** Responsive tracks: `fit` (default) stretches the items to fill the row, `fill` keeps empty tracks so every column has the same width. */
  repeat?: UndGridElement['repeat'];
  /** Height of every implicit row in pixels (`grid-auto-rows`), for masonry-like layouts with `und-grid-item row-span`. */
  rowHeight?: UndGridElement['rowHeight'];
  ref?: Ref<UndGridElement>;
}

/** A responsive grid with a minimum column width or a fixed column count. */
export function UndGrid(props: UndGridProps): ReactElement {
  return createElement('und-grid', props);
}
