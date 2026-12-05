'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/swipe.js';
import type { UndSwipe as UndSwipeElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndSwipeProps
  extends Omit<HTMLAttributes<UndSwipeElement>, 'behavior' | 'open' | 'disabled' | 'onUndSwipeChange' | 'onUndSwipeAction'> {
  /** What a swipe does: `reveal` rests the row open with every action a real button; `commit` runs the outermost action when the swipe goes far enough. */
  behavior?: UndSwipeElement['behavior'];
  /** The side currently open (`leading` or `trailing`), if any. Set it to open a side from code, or remove it to close. */
  open?: UndSwipeElement['open'];
  /** Turns the gesture off. The actions stay in the DOM. */
  disabled?: UndSwipeElement['disabled'];
  /** The open side changed. */
  onUndSwipeChange?: (event: UndEvent<CustomEvent<unknown>, UndSwipeElement>) => void;
  /** An action was activated. */
  onUndSwipeAction?: (event: UndEvent<CustomEvent<unknown>, UndSwipeElement>) => void;
  ref?: Ref<UndSwipeElement>;
}

/** A row that uncovers actions when swiped sideways. */
export function UndSwipe(props: UndSwipeProps): ReactElement {
  const { onUndSwipeChange, onUndSwipeAction, ...rest } = props;
  return createElement('und-swipe', {
    ...rest,
    'onund-swipe-change': onUndSwipeChange,
    'onund-swipe-action': onUndSwipeAction,
  });
}
