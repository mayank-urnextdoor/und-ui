'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/skeleton.js';
import type { UndSkeleton as UndSkeletonElement } from '@und-ui/core';

export interface UndSkeletonProps
  extends Omit<HTMLAttributes<UndSkeletonElement>, 'shape' | 'lines'> {
  /** Placeholder shape. */
  shape?: UndSkeletonElement['shape'];
  /** Number of text lines (`text` shape). The last of several lines is shorter. */
  lines?: UndSkeletonElement['lines'];
  ref?: Ref<UndSkeletonElement>;
}

/** Placeholder shapes for loading content. */
export function UndSkeleton(props: UndSkeletonProps): ReactElement {
  return createElement('und-skeleton', props);
}
