'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/nav-menu.js';
import type { UndNavMenu as UndNavMenuElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndNavMenuProps
  extends Omit<HTMLAttributes<UndNavMenuElement>, 'size' | 'label' | 'heading' | 'onUndClose'> {
  /** Size: `sm` (160px), `md` (200px) or `lg` (240px) minimum width. The items take their padding from it. */
  size?: UndNavMenuElement['size'];
  /** Accessible name of the menu, when its heading does not name it through `aria-labelledby`. */
  label?: UndNavMenuElement['label'];
  /** A short heading shown above the items. It also names the menu when `label` is not set. Use the `heading` slot for rich content. */
  heading?: UndNavMenuElement['heading'];
  /** An item was chosen or Escape was pressed. */
  onUndClose?: (event: UndEvent<CustomEvent<{ reason: 'select' | 'escape' }>, UndNavMenuElement>) => void;
  ref?: Ref<UndNavMenuElement>;
}

/** A vertical menu of navigation items for a heading popover. */
export function UndNavMenu(props: UndNavMenuProps): ReactElement {
  const { onUndClose, ...rest } = props;
  return createElement('und-nav-menu', {
    ...rest,
    'onund-close': onUndClose,
  });
}
