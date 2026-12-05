'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/code.js';
import type { UndCode as UndCodeElement } from '@und-ui/core';

export interface UndCodeProps
  extends Omit<HTMLAttributes<UndCodeElement>, 'tone' | 'size'> {
  /** Text color: `default`, `muted` or `inherit` (the surrounding color). */
  tone?: UndCodeElement['tone'];
  /** `inherit` adopts the surrounding font size instead of the code size. */
  size?: UndCodeElement['size'];
  ref?: Ref<UndCodeElement>;
}

/** Inline code. */
export function UndCode(props: UndCodeProps): ReactElement {
  return createElement('und-code', props);
}
