'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/top-nav-menu.js';
import type { UndTopNavMenu as UndTopNavMenuElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTopNavMenuProps
  extends Omit<HTMLAttributes<UndTopNavMenuElement>, 'open' | 'label' | 'variant' | 'onUndOpenChange'> {
  /** Whether the panel is open. */
  open?: UndTopNavMenuElement['open'];
  /** The button label. Use the `label` slot for rich content. */
  label?: UndTopNavMenuElement['label'];
  /** `dropdown` is a small panel under the button; `mega` spans the bar with columns and an optional featured card. */
  variant?: UndTopNavMenuElement['variant'];
  /** The panel opened or closed (user action). */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndTopNavMenuElement>) => void;
  ref?: Ref<UndTopNavMenuElement>;
}

/** A navigation item that reveals a panel of links. */
export function UndTopNavMenu(props: UndTopNavMenuProps): ReactElement {
  const { onUndOpenChange, ...rest } = props;
  return createElement('und-top-nav-menu', {
    ...rest,
    'onund-open-change': onUndOpenChange,
  });
}
