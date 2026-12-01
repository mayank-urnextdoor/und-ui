'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/visually-hidden.js';
import type { UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

export interface UndVisuallyHiddenProps
  extends Omit<HTMLAttributes<UndVisuallyHiddenElement>, 'focusable'> {
  /** Show the content while something inside it has focus (skip links). */
  focusable?: UndVisuallyHiddenElement['focusable'];
  ref?: Ref<UndVisuallyHiddenElement>;
}

/** Screen-reader-only content. */
export function UndVisuallyHidden(props: UndVisuallyHiddenProps): ReactElement {
  return createElement('und-visually-hidden', props);
}
