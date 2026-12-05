'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/nav-item.js';
import type { UndNavItem as UndNavItemElement } from '@und-ui/core';

export interface UndNavItemProps
  extends Omit<HTMLAttributes<UndNavItemElement>, 'size' | 'current' | 'disabled' | 'href' | 'target' | 'rel' | 'label'> {
  /** Size: `sm`, `md` or `lg` (minimum height 32, 40 or 48px). */
  size?: UndNavItemElement['size'];
  /** Marks the current page (`aria-current="page"`). */
  current?: UndNavItemElement['current'];
  /** Disables the item. A disabled link has no destination. */
  disabled?: UndNavItemElement['disabled'];
  /** Renders a native link. Only http(s), mailto, tel and relative URLs are linked. */
  href?: UndNavItemElement['href'];
  /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  target?: UndNavItemElement['target'];
  /** Link relationship. */
  rel?: UndNavItemElement['rel'];
  /** Accessible name for an icon-only item. */
  label?: UndNavItemElement['label'];
  ref?: Ref<UndNavItemElement>;
}

/** A navigation link or button row with a current-page state. */
export function UndNavItem(props: UndNavItemProps): ReactElement {
  return createElement('und-nav-item', props);
}
