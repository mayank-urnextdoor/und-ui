'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/grid.js';
import type { UndGrid as UndGridElement } from '@und-ui/core';

export interface UndGridProps
  extends Omit<HTMLAttributes<UndGridElement>, 'columns' | 'min' | 'gap' | 'alignItems' | 'dense'> {
  /** A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`. */
  columns?: UndGridElement['columns'];
  /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`. */
  min?: UndGridElement['min'];
  /** Gap between cells, a space token step (`0` to `32`). */
  gap?: UndGridElement['gap'];
  /** Cross-axis alignment of the items. */
  alignItems?: UndGridElement['alignItems'];
  /** Back-fills holes left by wide items (visual order may differ from DOM order). */
  dense?: UndGridElement['dense'];
  ref?: Ref<UndGridElement>;
}

/** A responsive grid with a minimum column width or a fixed column count. */
export function UndGrid(props: UndGridProps): ReactElement {
  return createElement('und-grid', props);
}
