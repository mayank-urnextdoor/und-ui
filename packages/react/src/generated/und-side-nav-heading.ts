'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/side-nav-heading.js';
import type { UndSideNavHeading as UndSideNavHeadingElement } from '@und-ui/core';

export interface UndSideNavHeadingProps
  extends Omit<HTMLAttributes<UndSideNavHeadingElement>, 'subheading' | 'menuLabel' | 'rail' | 'variant'> {
  /** Smaller text under a `title` heading (an account name, a plan). */
  subheading?: UndSideNavHeadingElement['subheading'];
  /** Accessible name of the chevron button that opens the `menu` slot. */
  menuLabel?: UndSideNavHeadingElement['menuLabel'];
  /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
  rail?: UndSideNavHeadingElement['rail'];
  /** `group` (default) is a small group label; `title` is the app heading. */
  variant?: UndSideNavHeadingElement['variant'];
  ref?: Ref<UndSideNavHeadingElement>;
}

/** A group heading. */
export function UndSideNavHeading(props: UndSideNavHeadingProps): ReactElement {
  return createElement('und-side-nav-heading', props);
}
