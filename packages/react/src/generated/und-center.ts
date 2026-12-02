'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/center.js';
import type { UndCenter as UndCenterElement } from '@und-ui/core';

export interface UndCenterProps
  extends Omit<HTMLAttributes<UndCenterElement>, 'max' | 'intrinsic' | 'text'> {
  /** Maximum width: `content` (default), `prose`, `wide`, or `none`. */
  max?: UndCenterElement['max'];
  /** Centers each child by its own width instead of stretching it. */
  intrinsic?: UndCenterElement['intrinsic'];
  /** Centers the text too. */
  text?: UndCenterElement['text'];
  ref?: Ref<UndCenterElement>;
}

/** Centers content with a maximum width and gutters. */
export function UndCenter(props: UndCenterProps): ReactElement {
  return createElement('und-center', props);
}
