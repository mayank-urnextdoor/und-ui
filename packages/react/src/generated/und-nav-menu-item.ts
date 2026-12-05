'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/nav-menu-item.js';
import type { UndNavMenuItem as UndNavMenuItemElement } from '@und-ui/core';

export interface UndNavMenuItemProps
  extends Omit<HTMLAttributes<UndNavMenuItemElement>, 'href' | 'target' | 'rel' | 'disabled'> {
  /** Follows this address when chosen. Only http(s), mailto, tel and relative URLs are followed. */
  href?: UndNavMenuItemElement['href'];
  /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  target?: UndNavMenuItemElement['target'];
  /** Link relationship. */
  rel?: UndNavMenuItemElement['rel'];
  /** Disables the item. It takes focus but cannot be chosen. */
  disabled?: UndNavMenuItemElement['disabled'];
  ref?: Ref<UndNavMenuItemElement>;
}

/** An item of a navigation menu. */
export function UndNavMenuItem(props: UndNavMenuItemProps): ReactElement {
  return createElement('und-nav-menu-item', props);
}
