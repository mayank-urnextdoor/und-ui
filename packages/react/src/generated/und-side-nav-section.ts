'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/side-nav-section.js';
import type { UndSideNavSection as UndSideNavSectionElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndSideNavSectionProps
  extends Omit<HTMLAttributes<UndSideNavSectionElement>, 'label' | 'expanded' | 'rail' | 'onUndToggle'> {
  /** The text of the section button. */
  label?: UndSideNavSectionElement['label'];
  /** Whether the nested items are shown. */
  expanded?: UndSideNavSectionElement['expanded'];
  /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
  rail?: UndSideNavSectionElement['rail'];
  /** The user opened or closed the section. */
  onUndToggle?: (event: UndEvent<CustomEvent<unknown>, UndSideNavSectionElement>) => void;
  ref?: Ref<UndSideNavSectionElement>;
}

/** A collapsible group of nav items. */
export function UndSideNavSection(props: UndSideNavSectionProps): ReactElement {
  const { onUndToggle, ...rest } = props;
  return createElement('und-side-nav-section', {
    ...rest,
    'onund-toggle': onUndToggle,
  });
}
