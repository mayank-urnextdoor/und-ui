'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/blockquote.js';
import type { UndBlockquote as UndBlockquoteElement } from '@und-ui/core';

export interface UndBlockquoteProps
  extends Omit<HTMLAttributes<UndBlockquoteElement>, 'cite'> {
  /** URL of the source, set on the `blockquote`. Only http(s), mailto, tel and relative URLs are used; anything else is dropped. */
  cite?: UndBlockquoteElement['cite'];
  ref?: Ref<UndBlockquoteElement>;
}

/** A quotation with an optional attribution. */
export function UndBlockquote(props: UndBlockquoteProps): ReactElement {
  return createElement('und-blockquote', props);
}
