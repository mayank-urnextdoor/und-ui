'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/status-dot.js';
import type { UndStatusDot as UndStatusDotElement } from '@und-ui/core';

export interface UndStatusDotProps
  extends Omit<HTMLAttributes<UndStatusDotElement>, 'tone' | 'label' | 'shape' | 'pulse'> {
  /** Color intent and shape. */
  tone?: UndStatusDotElement['tone'];
  /** Accessible name of a dot that has no visible text ("Online"). Ignored when the element has text. */
  label?: UndStatusDotElement['label'];
  /** `auto` draws a different shape per tone; `dot` a round dot for every tone (only next to visible text). */
  shape?: UndStatusDotElement['shape'];
  /** Pulses the dot to show ongoing activity (still under reduced motion). */
  pulse?: UndStatusDotElement['pulse'];
  ref?: Ref<UndStatusDotElement>;
}

/** A status marker whose meaning is also in its shape and name. */
export function UndStatusDot(props: UndStatusDotProps): ReactElement {
  return createElement('und-status-dot', props);
}
