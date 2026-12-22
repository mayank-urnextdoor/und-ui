'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/breadcrumb.js';
import type { UndBreadcrumb as UndBreadcrumbElement } from '@und-ui/core';

export interface UndBreadcrumbProps
  extends Omit<HTMLAttributes<UndBreadcrumbElement>, 'variant' | 'separator' | 'label'> {
  /** Text size and tone: `default` or `supporting` (smaller, secondary). */
  variant?: UndBreadcrumbElement['variant'];
  /** Glyph between the steps: `slash` (default), `chevron`, or any short text such as `→` or `·`. */
  separator?: UndBreadcrumbElement['separator'];
  /** Accessible name of the navigation landmark (localise it). */
  label?: UndBreadcrumbElement['label'];
  ref?: Ref<UndBreadcrumbElement>;
}

/** Shows where the current page sits in the site hierarchy. */
export function UndBreadcrumb(props: UndBreadcrumbProps): ReactElement {
  return createElement('und-breadcrumb', props);
}
