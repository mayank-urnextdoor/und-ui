'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/alert.js';
import type { UndAlert as UndAlertElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndAlertProps
  extends Omit<HTMLAttributes<UndAlertElement>, 'tone' | 'live' | 'dismissible' | 'dismissLabel' | 'onUndDismiss'> {
  /** Color intent and default icon. */
  tone?: UndAlertElement['tone'];
  /** Live region behaviour. `off` (default) for content present on load; `polite` (role `status`) or `assertive` (role `alert`) for messages that appear or change while the user works. */
  live?: UndAlertElement['live'];
  /** Shows a dismiss button. Pressing it fires `und-dismiss` and hides the alert. */
  dismissible?: UndAlertElement['dismissible'];
  /** Accessible name of the dismiss button (localise it). */
  dismissLabel?: UndAlertElement['dismissLabel'];
  /** Before the alert hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
  onUndDismiss?: (event: UndEvent<CustomEvent<unknown>, UndAlertElement>) => void;
  ref?: Ref<UndAlertElement>;
}

/** Shows a short, important message in context. */
export function UndAlert(props: UndAlertProps): ReactElement {
  const { onUndDismiss, ...rest } = props;
  return createElement('und-alert', {
    ...rest,
    'onund-dismiss': onUndDismiss,
  });
}
