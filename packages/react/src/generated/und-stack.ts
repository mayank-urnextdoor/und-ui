'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/stack.js';
import type { UndStack as UndStackElement } from '@und-ui/core';

export interface UndStackProps
  extends Omit<HTMLAttributes<UndStackElement>, 'direction' | 'gap' | 'alignItems' | 'justifyContent' | 'hAlign' | 'vAlign' | 'wrap' | 'inline' | 'scrollable' | 'padding' | 'paddingInline' | 'paddingBlock' | 'paddingInlineStart' | 'paddingInlineEnd' | 'paddingBlockStart' | 'paddingBlockEnd'> {
  /** Main axis: `column` (default) or `vertical`, `row` or `horizontal`. */
  direction?: UndStackElement['direction'];
  /** Gap between items, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
  gap?: UndStackElement['gap'];
  /** Cross-axis alignment. */
  alignItems?: UndStackElement['alignItems'];
  /** Main-axis distribution. */
  justifyContent?: UndStackElement['justifyContent'];
  /** Horizontal alignment whatever the direction: the main axis of a row (`start`, `center`, `end`, `between`, `around`, `evenly`), the cross axis of a column (`start`, `center`, `end`, `stretch`). Wins over `align-items` and `justify-content`. */
  hAlign?: UndStackElement['hAlign'];
  /** Vertical alignment whatever the direction: the cross axis of a row (`start`, `center`, `end`, `stretch`), the main axis of a column (`start`, `center`, `end`, `between`, `around`, `evenly`). */
  vAlign?: UndStackElement['vAlign'];
  /** Lets items wrap onto further lines. A bare attribute wraps; the values `wrap`, `wrap-reverse` and `nowrap` are accepted too. */
  wrap?: UndStackElement['wrap'];
  /** Shrinks to its content instead of filling the line. */
  inline?: UndStackElement['inline'];
  /** Scrolls its own overflow (`overflow: auto`). Give it a size, and an `aria-label` plus `tabindex="0"` when the content has nothing focusable. */
  scrollable?: UndStackElement['scrollable'];
  /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). */
  padding?: UndStackElement['padding'];
  /** Inline (start and end) padding, a space step. Wins over `padding`. */
  paddingInline?: UndStackElement['paddingInline'];
  /** Block (top and bottom) padding, a space step. Wins over `padding`. */
  paddingBlock?: UndStackElement['paddingBlock'];
  /** Inline-start padding, a space step. Wins over `padding-inline`. */
  paddingInlineStart?: UndStackElement['paddingInlineStart'];
  /** Inline-end padding, a space step. Wins over `padding-inline`. */
  paddingInlineEnd?: UndStackElement['paddingInlineEnd'];
  /** Block-start padding, a space step. Wins over `padding-block`. */
  paddingBlockStart?: UndStackElement['paddingBlockStart'];
  /** Block-end padding, a space step. Wins over `padding-block`. */
  paddingBlockEnd?: UndStackElement['paddingBlockEnd'];
  ref?: Ref<UndStackElement>;
}

/** Stacks children in a row or column with a consistent gap. */
export function UndStack(props: UndStackProps): ReactElement {
  return createElement('und-stack', props);
}
