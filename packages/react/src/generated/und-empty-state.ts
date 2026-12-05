'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/empty-state.js';
import type { UndEmptyState as UndEmptyStateElement } from '@und-ui/core';

export interface UndEmptyStateProps
  extends Omit<HTMLAttributes<UndEmptyStateElement>, 'heading' | 'headingLevel' | 'compact'> {
  /** Heading text (use the `heading` slot for rich content). */
  heading?: UndEmptyStateElement['heading'];
  /** Outline level of the heading, 1 to 6. */
  headingLevel?: UndEmptyStateElement['headingLevel'];
  /** Tighter spacing and smaller text for a panel, a table cell or a popover; the actions stack. */
  compact?: UndEmptyStateElement['compact'];
  ref?: Ref<UndEmptyStateElement>;
}

/** An empty or zero-data placeholder with an icon, text and actions. */
export function UndEmptyState(props: UndEmptyStateProps): ReactElement {
  return createElement('und-empty-state', props);
}
