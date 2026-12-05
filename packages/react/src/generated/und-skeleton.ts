'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/skeleton.js';
import type { UndSkeleton as UndSkeletonElement } from '@und-ui/core';

export interface UndSkeletonProps
  extends Omit<HTMLAttributes<UndSkeletonElement>, 'shape' | 'lines' | 'radius' | 'effect' | 'index'> {
  /** Placeholder shape. */
  shape?: UndSkeletonElement['shape'];
  /** Number of text lines (`text` shape). The last of several lines is shorter. */
  lines?: UndSkeletonElement['lines'];
  /** Corner radius: `none`/`0` square, `1` 4px, `2` 8px, `3`/`4` 12px (the default), `rounded` a pill. A circle stays round. */
  radius?: UndSkeletonElement['radius'];
  /** Animation: `pulse` (a stepped fade), `shimmer` (a moving highlight) or `none`. */
  effect?: UndSkeletonElement['effect'];
  /** Position in a group of skeletons; each step delays the fade by 100ms so the group fades in a wave. */
  index?: UndSkeletonElement['index'];
  ref?: Ref<UndSkeletonElement>;
}

/** Placeholder shapes for loading content. */
export function UndSkeleton(props: UndSkeletonProps): ReactElement {
  return createElement('und-skeleton', props);
}
