'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/progress.js';
import type { UndProgress as UndProgressElement } from '@und-ui/core';

export interface UndProgressProps
  extends Omit<HTMLAttributes<UndProgressElement>, 'value' | 'max' | 'variant' | 'tone' | 'size' | 'label' | 'valueText' | 'showLabel' | 'showValue' | 'disabled'> {
  /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
  value?: UndProgressElement['value'];
  /** Value at completion. */
  max?: UndProgressElement['max'];
  /** A horizontal bar or a ring. */
  variant?: UndProgressElement['variant'];
  /** Color intent of the indicator (`neutral` is the secondary text colour). */
  tone?: UndProgressElement['tone'];
  /** Thickness (linear) or diameter (circular). */
  size?: UndProgressElement['size'];
  /** Accessible name, such as "Uploading photo". Required. */
  label?: UndProgressElement['label'];
  /** Overrides the spoken value, such as "3 of 10 files". */
  valueText?: UndProgressElement['valueText'];
  /** Shows the label above the bar. */
  showLabel?: UndProgressElement['showLabel'];
  /** Shows the value text above the bar, at the inline end (not when indeterminate). */
  showValue?: UndProgressElement['showValue'];
  /** Dims the bar and its text, for a cancelled or paused task. */
  disabled?: UndProgressElement['disabled'];
  ref?: Ref<UndProgressElement>;
}

/** Determinate or indeterminate progress, as a bar or a ring. */
export function UndProgress(props: UndProgressProps): ReactElement {
  return createElement('und-progress', props);
}
