'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/heading.js';
import type { UndHeading as UndHeadingElement } from '@und-ui/core';

export interface UndHeadingProps
  extends Omit<HTMLAttributes<UndHeadingElement>, 'level' | 'size' | 'type' | 'tone' | 'weight' | 'align' | 'textWrap' | 'lines' | 'strikethrough'> {
  /** Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything else falls back to 2. */
  level?: UndHeadingElement['level'];
  /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 `sm`, 5 `xs`, 6 `2xs`). */
  size?: UndHeadingElement['size'];
  /** Display type (`display-1` largest to `display-3`); wins over `size`. */
  type?: UndHeadingElement['type'];
  /** Color intent. */
  tone?: UndHeadingElement['tone'];
  /** Font weight. Unset keeps the weight of the size (semibold, or regular for display types). */
  weight?: UndHeadingElement['weight'];
  /** Text alignment (logical: `start`, `center`, `end`). */
  align?: UndHeadingElement['align'];
  /** Line wrapping (default `balance`). */
  textWrap?: UndHeadingElement['textWrap'];
  /** Clamps the heading to this many lines with an ellipsis (visual only). */
  lines?: UndHeadingElement['lines'];
  /** Draws a line through the text. */
  strikethrough?: UndHeadingElement['strikethrough'];
  ref?: Ref<UndHeadingElement>;
}

/** A heading with level semantics and an independent visual size. */
export function UndHeading(props: UndHeadingProps): ReactElement {
  return createElement('und-heading', props);
}
