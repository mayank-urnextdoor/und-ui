'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/center.js';
import type { UndCenter as UndCenterElement } from '@und-ui/core';

export interface UndCenterProps
  extends Omit<HTMLAttributes<UndCenterElement>, 'max' | 'intrinsic' | 'text' | 'axis' | 'inline' | 'padding' | 'paddingInline' | 'paddingBlock' | 'paddingInlineStart' | 'paddingInlineEnd' | 'paddingBlockStart' | 'paddingBlockEnd'> {
  /** Maximum width: `content` (default), `prose`, `wide`, or `none`. */
  max?: UndCenterElement['max'];
  /** Centers each child by its own width instead of stretching it. */
  intrinsic?: UndCenterElement['intrinsic'];
  /** Centers the text too. */
  text?: UndCenterElement['text'];
  /** Astryx flex centering: `both`, `horizontal` or `vertical`. Unset keeps the max-width column. */
  axis?: UndCenterElement['axis'];
  /** An inline flex box that centers its content (both axes unless `axis` says otherwise). */
  inline?: UndCenterElement['inline'];
  /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Replaces the gutter. */
  padding?: UndCenterElement['padding'];
  /** Inline (start and end) padding, a space step. Wins over `padding`. */
  paddingInline?: UndCenterElement['paddingInline'];
  /** Block (top and bottom) padding, a space step. Wins over `padding`. */
  paddingBlock?: UndCenterElement['paddingBlock'];
  /** Inline-start padding, a space step. Wins over `padding-inline`. */
  paddingInlineStart?: UndCenterElement['paddingInlineStart'];
  /** Inline-end padding, a space step. Wins over `padding-inline`. */
  paddingInlineEnd?: UndCenterElement['paddingInlineEnd'];
  /** Block-start padding, a space step. Wins over `padding-block`. */
  paddingBlockStart?: UndCenterElement['paddingBlockStart'];
  /** Block-end padding, a space step. Wins over `padding-block`. */
  paddingBlockEnd?: UndCenterElement['paddingBlockEnd'];
  ref?: Ref<UndCenterElement>;
}

/** Centers content with a maximum width and gutters. */
export function UndCenter(props: UndCenterProps): ReactElement {
  return createElement('und-center', props);
}
