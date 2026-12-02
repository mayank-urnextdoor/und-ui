'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/stack.js';
import type { UndStack as UndStackElement } from '@und-ui/core';

export interface UndStackProps
  extends Omit<HTMLAttributes<UndStackElement>, 'direction' | 'gap' | 'alignItems' | 'justifyContent' | 'wrap' | 'inline'> {
  /** Main axis: `column` (vertical) or `row` (horizontal). */
  direction?: UndStackElement['direction'];
  /** Gap between items, a space token step (`0` to `32`, for example `4`). */
  gap?: UndStackElement['gap'];
  /** Cross-axis alignment. */
  alignItems?: UndStackElement['alignItems'];
  /** Main-axis distribution. */
  justifyContent?: UndStackElement['justifyContent'];
  /** Lets items wrap onto further lines. */
  wrap?: UndStackElement['wrap'];
  /** Shrinks to its content instead of filling the line. */
  inline?: UndStackElement['inline'];
  ref?: Ref<UndStackElement>;
}

/** Stacks children in a row or column with a consistent gap. */
export function UndStack(props: UndStackProps): ReactElement {
  return createElement('und-stack', props);
}
