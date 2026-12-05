'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/swipe-action.js';
import type { UndSwipeAction as UndSwipeActionElement } from '@und-ui/core';

export interface UndSwipeActionProps
  extends Omit<HTMLAttributes<UndSwipeActionElement>, 'variant' | 'disabled' | 'label'> {
  /** Color: `accent`, `neutral`, `danger`, `success` or `warning`. */
  variant?: UndSwipeActionElement['variant'];
  /** Disables the action. */
  disabled?: UndSwipeActionElement['disabled'];
  /** Accessible name when the visible label is an icon only. */
  label?: UndSwipeActionElement['label'];
  ref?: Ref<UndSwipeActionElement>;
}

/** An action revealed by swiping an `und-swipe` row. */
export function UndSwipeAction(props: UndSwipeActionProps): ReactElement {
  return createElement('und-swipe-action', props);
}
