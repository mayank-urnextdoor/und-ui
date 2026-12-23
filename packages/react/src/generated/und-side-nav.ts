'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/side-nav.js';
import type { UndSideNav as UndSideNavElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndSideNavProps
  extends Omit<HTMLAttributes<UndSideNavElement>, 'inDrawer' | 'label' | 'collapsed' | 'collapsible' | 'collapseLabel' | 'expandLabel' | 'onUndCollapseChange'> {
  /** Set by `und-app-shell` while the nav is shown in its narrow-layout drawer: the nav fills the panel and its `title` heading moves to the drawer header. */
  inDrawer?: UndSideNavElement['inDrawer'];
  /** Accessible name of the navigation landmark (localise it). */
  label?: UndSideNavElement['label'];
  /** Collapsed to an icon rail. */
  collapsed?: UndSideNavElement['collapsed'];
  /** Shows the button that collapses and expands the nav. */
  collapsible?: UndSideNavElement['collapsible'];
  /** Name of the collapse button while the nav is expanded. */
  collapseLabel?: UndSideNavElement['collapseLabel'];
  /** Name of the collapse button while the nav is collapsed. */
  expandLabel?: UndSideNavElement['expandLabel'];
  /** The user collapsed or expanded the nav. */
  onUndCollapseChange?: (event: UndEvent<CustomEvent<unknown>, UndSideNavElement>) => void;
  ref?: Ref<UndSideNavElement>;
}

/** Vertical navigation with sections and a collapsible rail. */
export function UndSideNav(props: UndSideNavProps): ReactElement {
  const { onUndCollapseChange, ...rest } = props;
  return createElement('und-side-nav', {
    ...rest,
    'onund-collapse-change': onUndCollapseChange,
  });
}
