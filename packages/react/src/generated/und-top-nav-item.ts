'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/top-nav-item.js';
import type { UndTopNavItem as UndTopNavItemElement } from '@und-ui/core';

export interface UndTopNavItemProps
  extends Omit<HTMLAttributes<UndTopNavItemElement>, 'href' | 'current'> {
  /** Link target. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`); anything else renders without `href`. */
  href?: UndTopNavItemElement['href'];
  /** Marks this item as the current page. */
  current?: UndTopNavItemElement['current'];
  ref?: Ref<UndTopNavItemElement>;
}

/** A top-level navigation link. */
export function UndTopNavItem(props: UndTopNavItemProps): ReactElement {
  return createElement('und-top-nav-item', props);
}
