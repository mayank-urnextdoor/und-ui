'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/toast.js';
import type { UndToast as UndToastElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndToastProps
  extends Omit<HTMLAttributes<UndToastElement>, 'label' | 'tone' | 'variant' | 'duration' | 'priority' | 'dismissible' | 'closeLabel' | 'onUndDismiss'> {
  /** The title. */
  label?: UndToastElement['label'];
  /** Color intent. */
  tone?: UndToastElement['tone'];
  /** Look of the card: `inverted` (default, dark on a light page; `danger` paints it in the danger color) or `surface` (a raised card with a stripe in the tone color). */
  variant?: UndToastElement['variant'];
  /** Time in ms before the toast dismisses itself; `0` keeps it until closed. Defaults to 5000, or 0 when the toast has an action. */
  duration?: UndToastElement['duration'];
  /** `assertive` interrupts the screen reader; reserve it for errors. */
  priority?: UndToastElement['priority'];
  /** Shows the close button (default). Set `dismissible="false"` to hide it; Escape and swipe still work. */
  dismissible?: UndToastElement['dismissible'];
  /** Accessible name of the close button. */
  closeLabel?: UndToastElement['closeLabel'];
  /** The toast is closing (`timeout`, `close-button`, `escape`, `swipe` or `programmatic`). It is removed after its exit animation. */
  onUndDismiss?: (event: UndEvent<CustomEvent<{ reason: string }>, UndToastElement>) => void;
  ref?: Ref<UndToastElement>;
}

/** A brief notification. */
export function UndToast(props: UndToastProps): ReactElement {
  const { onUndDismiss, ...rest } = props;
  return createElement('und-toast', {
    ...rest,
    'onund-dismiss': onUndDismiss,
  });
}
