'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/divider.js';
import type { UndDivider as UndDividerElement } from '@und-ui/core';

export interface UndDividerProps
  extends Omit<HTMLAttributes<UndDividerElement>, 'orientation' | 'decorative'> {
  /** Direction of the line. */
  orientation?: UndDividerElement['orientation'];
  /** Purely visual: hides the divider from assistive technology. */
  decorative?: UndDividerElement['decorative'];
  ref?: Ref<UndDividerElement>;
}

/** Separates content, optionally with a label. */
export function UndDivider(props: UndDividerProps): ReactElement {
  return createElement('und-divider', props);
}
