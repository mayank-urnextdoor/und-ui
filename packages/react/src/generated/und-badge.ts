'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/badge.js';
import type { UndBadge as UndBadgeElement } from '@und-ui/core';

export interface UndBadgeProps
  extends Omit<HTMLAttributes<UndBadgeElement>, 'tone' | 'variant' | 'size' | 'dot' | 'color'> {
  /** Color intent. */
  tone?: UndBadgeElement['tone'];
  /** Visual style. Unset: status tones (`info`, `success`, `warning`, `danger`) are solid and every other badge is a soft tint (the Astryx look). */
  variant?: UndBadgeElement['variant'];
  /** Size of the badge. */
  size?: UndBadgeElement['size'];
  /** Shows a status dot before the text (decorative; the text carries the meaning). */
  dot?: UndBadgeElement['dot'];
  /** Categorical colour (a tinted fill with dark text); overrides `tone`. */
  color?: UndBadgeElement['color'];
  ref?: Ref<UndBadgeElement>;
}

/** Static status, count or category label. */
export function UndBadge(props: UndBadgeProps): ReactElement {
  return createElement('und-badge', props);
}
