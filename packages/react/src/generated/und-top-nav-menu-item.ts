'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/top-nav-menu-item.js';
import type { UndTopNavMenuItem as UndTopNavMenuItemElement } from '@und-ui/core';

export interface UndTopNavMenuItemProps
  extends Omit<HTMLAttributes<UndTopNavMenuItemElement>, 'href' | 'label' | 'description' | 'current'> {
  /** Link target. */
  href?: UndTopNavMenuItemElement['href'];
  /** The title (or put text in the default slot). */
  label?: UndTopNavMenuItemElement['label'];
  /** One line under the title. */
  description?: UndTopNavMenuItemElement['description'];
  /** Marks the item as the current page. */
  current?: UndTopNavMenuItemElement['current'];
  ref?: Ref<UndTopNavMenuItemElement>;
}

/** A titled link with icon and description for a navigation panel. */
export function UndTopNavMenuItem(props: UndTopNavMenuItemProps): ReactElement {
  return createElement('und-top-nav-menu-item', props);
}
