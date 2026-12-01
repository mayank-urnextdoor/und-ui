'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/button.js';
import type { UndButton as UndButtonElement } from '@und-ui/core';

export interface UndButtonProps
  extends Omit<HTMLAttributes<UndButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'loading' | 'loadingLabel' | 'label' | 'name' | 'value' | 'fullWidth'> {
  /** Visual style. */
  variant?: UndButtonElement['variant'];
  /** Color intent. */
  tone?: UndButtonElement['tone'];
  /** Size of the button. */
  size?: UndButtonElement['size'];
  /** Behaviour inside a form, as on a native button. */
  type?: UndButtonElement['type'];
  /** Disables the button. It is removed from the tab order, as natively. For a focusable "disabled with explanation" button, use `loading` or wait for the planned `disabled-focusable` option. */
  disabled?: UndButtonElement['disabled'];
  /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
  loading?: UndButtonElement['loading'];
  /** Text announced through a polite live region when `loading` turns on. */
  loadingLabel?: UndButtonElement['loadingLabel'];
  /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner button). Prefer visible text when you can. */
  label?: UndButtonElement['label'];
  /** Name submitted with the form data when this button submits the form. */
  name?: UndButtonElement['name'];
  /** Value submitted with `name` when this button submits the form. */
  value?: UndButtonElement['value'];
  /** Stretches the button to the inline size of its container. */
  fullWidth?: UndButtonElement['fullWidth'];
  ref?: Ref<UndButtonElement>;
}

/** Triggers an action or submits a form. */
export function UndButton(props: UndButtonProps): ReactElement {
  return createElement('und-button', props);
}
