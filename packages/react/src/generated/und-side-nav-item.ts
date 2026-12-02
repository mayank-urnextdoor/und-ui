'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/side-nav-item.js';
import type { UndSideNavItem as UndSideNavItemElement } from '@und-ui/core';

export interface UndSideNavItemProps
  extends Omit<HTMLAttributes<UndSideNavItemElement>, 'href' | 'current' | 'disabled' | 'label' | 'target' | 'rail'> {
  /** Link target. Without it the item renders as a button. */
  href?: UndSideNavItemElement['href'];
  /** Marks the item as the current page (`aria-current="page"`). */
  current?: UndSideNavItemElement['current'];
  /** Disables the item. */
  disabled?: UndSideNavItemElement['disabled'];
  /** Accessible name when it differs from the text content (icon-only items). */
  label?: UndSideNavItemElement['label'];
  /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
  target?: UndSideNavItemElement['target'];
  /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
  rail?: UndSideNavItemElement['rail'];
  ref?: Ref<UndSideNavItemElement>;
}

/** A navigation link. */
export function UndSideNavItem(props: UndSideNavItemProps): ReactElement {
  return createElement('und-side-nav-item', props);
}
