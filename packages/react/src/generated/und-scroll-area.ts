'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/scroll-area.js';
import type { UndScrollArea as UndScrollAreaElement } from '@und-ui/core';

export interface UndScrollAreaProps
  extends Omit<HTMLAttributes<UndScrollAreaElement>, 'orientation' | 'label'> {
  /** Scroll direction: `vertical` (default), `horizontal`, or `both`. Edge fades follow the main axis (the block axis for `both`). */
  orientation?: UndScrollAreaElement['orientation'];
  /** Accessible name. With it, an overflowing area is exposed as a region landmark. */
  label?: UndScrollAreaElement['label'];
  ref?: Ref<UndScrollAreaElement>;
}

/** A scroll container that is focusable when it overflows, with edge fades. */
export function UndScrollArea(props: UndScrollAreaProps): ReactElement {
  return createElement('und-scroll-area', props);
}
