'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/button-group.js';
import type { UndButtonGroup as UndButtonGroupElement } from '@und-ui/core';

export interface UndButtonGroupProps
  extends Omit<HTMLAttributes<UndButtonGroupElement>, 'label' | 'variant' | 'orientation'> {
  /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
  label?: UndButtonGroupElement['label'];
  /** `attached` joins the buttons into one strip; `separated` spaces them. */
  variant?: UndButtonGroupElement['variant'];
  /** Direction the buttons are laid out in. */
  orientation?: UndButtonGroupElement['orientation'];
  ref?: Ref<UndButtonGroupElement>;
}

/** Groups related buttons visually and as a named group. */
export function UndButtonGroup(props: UndButtonGroupProps): ReactElement {
  return createElement('und-button-group', props);
}
