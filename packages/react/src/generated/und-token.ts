'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/token.js';
import type { UndToken as UndTokenElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTokenProps
  extends Omit<HTMLAttributes<UndTokenElement>, 'clickable' | 'value' | 'removable' | 'disabled' | 'removeLabel' | 'size' | 'color' | 'onUndRemove'> {
  /** Makes the token a button (icon and text): listen for `click`. The remove button stays a separate button after it. */
  clickable?: UndTokenElement['clickable'];
  /** Identifies the token in `und-remove`; defaults to its text. */
  value?: UndTokenElement['value'];
  /** Shows the remove button. */
  removable?: UndTokenElement['removable'];
  /** Disables the remove button. */
  disabled?: UndTokenElement['disabled'];
  /** Accessible name of the remove button; `{label}` is replaced by the token text. */
  removeLabel?: UndTokenElement['removeLabel'];
  /** Height: `sm` 20px, `md` 24px, `lg` 28px. */
  size?: UndTokenElement['size'];
  /** Colour: `default` (a neutral tint) or a categorical colour (a tinted fill with dark text). */
  color?: UndTokenElement['color'];
  /** The remove button was activated. */
  onUndRemove?: (event: UndEvent<CustomEvent<unknown>, UndTokenElement>) => void;
  ref?: Ref<UndTokenElement>;
}

/** A tag or chip with an optional remove button. */
export function UndToken(props: UndTokenProps): ReactElement {
  const { onUndRemove, ...rest } = props;
  return createElement('und-token', {
    ...rest,
    'onund-remove': onUndRemove,
  });
}
