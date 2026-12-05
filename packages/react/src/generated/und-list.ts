'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/list.js';
import type { UndList as UndListElement } from '@und-ui/core';

export interface UndListProps
  extends Omit<HTMLAttributes<UndListElement>, 'type' | 'start' | 'marker' | 'density' | 'edge' | 'dividers'> {
  /** Marker kind: bullets, numbers or none. */
  type?: UndListElement['type'];
  /** Number of the first item when `type` is `ordered`. */
  start?: UndListElement['start'];
  /** Marker shape: `disc`, `circle` or `square` bullets for an unordered list; `decimal`, `lower-alpha` or `lower-roman` counters for an ordered one. Unset: `disc` and `decimal`. */
  marker?: UndListElement['marker'];
  /** Row height: `compact`, `balanced` (default) or `spacious`. */
  density?: UndListElement['density'];
  /** Where the row text sits: `padded` (default) inside the row padding, `flush` on the list's edge, `outset` on the edge with row fills reaching past it. */
  edge?: UndListElement['edge'];
  /** Draws a rule between rows. */
  dividers?: UndListElement['dividers'];
  ref?: Ref<UndListElement>;
}

/** An ordered, unordered or plain list. */
export function UndList(props: UndListProps): ReactElement {
  return createElement('und-list', props);
}
