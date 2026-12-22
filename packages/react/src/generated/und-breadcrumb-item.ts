'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/breadcrumb-item.js';
import type { UndBreadcrumbItem as UndBreadcrumbItemElement } from '@und-ui/core';

export interface UndBreadcrumbItemProps
  extends Omit<HTMLAttributes<UndBreadcrumbItemElement>, 'menu' | 'href' | 'current'> {
  /** Turns the item into a menu button. Put `und-menu-item` children with `slot="menu"` inside the item; the label is the trigger. */
  menu?: UndBreadcrumbItemElement['menu'];
  /** Link target. Without it the item renders as plain text. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
  href?: UndBreadcrumbItemElement['href'];
  /** Marks this item as the current page. By default the last item is current. */
  current?: UndBreadcrumbItemElement['current'];
  ref?: Ref<UndBreadcrumbItemElement>;
}

/** A breadcrumb step. */
export function UndBreadcrumbItem(props: UndBreadcrumbItemProps): ReactElement {
  return createElement('und-breadcrumb-item', props);
}
