'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/section.js';
import type { UndSection as UndSectionElement } from '@und-ui/core';

export interface UndSectionProps
  extends Omit<HTMLAttributes<UndSectionElement>, 'label' | 'padding' | 'paddingInline' | 'paddingBlock' | 'paddingInlineStart' | 'paddingInlineEnd' | 'paddingBlockStart' | 'paddingBlockEnd' | 'variant' | 'tone' | 'dividers'> {
  /** Accessible name of the region. Takes precedence over the heading text. */
  label?: UndSectionElement['label'];
  /** Inner padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `5` (20 px). */
  padding?: UndSectionElement['padding'];
  /** Inline (start and end) padding, a space step. Wins over `padding`. */
  paddingInline?: UndSectionElement['paddingInline'];
  /** Block (top and bottom) padding, a space step. Wins over `padding`. */
  paddingBlock?: UndSectionElement['paddingBlock'];
  /** Inline-start padding, a space step. Wins over `padding-inline`. */
  paddingInlineStart?: UndSectionElement['paddingInlineStart'];
  /** Inline-end padding, a space step. Wins over `padding-inline`. */
  paddingInlineEnd?: UndSectionElement['paddingInlineEnd'];
  /** Block-start padding, a space step. Wins over `padding-block`. */
  paddingBlockStart?: UndSectionElement['paddingBlockStart'];
  /** Block-end padding, a space step. Wins over `padding-block`. */
  paddingBlockEnd?: UndSectionElement['paddingBlockEnd'];
  /** Background: `section` (default, the surface colour), `transparent` or `muted`. */
  variant?: UndSectionElement['variant'];
  /** Legacy background, wins over `variant`: `default` (none) or `subtle`. */
  tone?: UndSectionElement['tone'];
  /** Sides with a divider border, space separated: `top`, `bottom`, `start`, `end`. */
  dividers?: UndSectionElement['dividers'];
  ref?: Ref<UndSectionElement>;
}

/** A page section that becomes a named region landmark when labelled. */
export function UndSection(props: UndSectionProps): ReactElement {
  return createElement('und-section', props);
}
