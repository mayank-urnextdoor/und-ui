'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/code.js';
import type { UndCode as UndCodeElement } from '@und-ui/core';

export interface UndCodeProps
  extends Omit<HTMLAttributes<UndCodeElement>, never> {
  ref?: Ref<UndCodeElement>;
}

/** Inline code. */
export function UndCode(props: UndCodeProps): ReactElement {
  return createElement('und-code', props);
}
