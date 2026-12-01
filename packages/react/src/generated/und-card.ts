'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/card.js';
import type { UndCard as UndCardElement } from '@und-ui/core';

export interface UndCardProps
  extends Omit<HTMLAttributes<UndCardElement>, 'variant' | 'headingLevel' | 'href' | 'target' | 'rel'> {
  /** Surface style. */
  variant?: UndCardElement['variant'];
  /** Level of the heading (1 to 6), so the card fits the page outline. */
  headingLevel?: UndCardElement['headingLevel'];
  /** Makes the card interactive: the heading becomes a link whose hit area covers the card. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
  href?: UndCardElement['href'];
  /** Link target (with `href`). `_blank` adds `rel="noopener noreferrer"`. */
  target?: UndCardElement['target'];
  /** Link relationship (with `href`). */
  rel?: UndCardElement['rel'];
  ref?: Ref<UndCardElement>;
}

/** Groups related content and actions on a surface. */
export function UndCard(props: UndCardProps): ReactElement {
  return createElement('und-card', props);
}
