'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/form-layout.js';
import type { UndFormLayout as UndFormLayoutElement } from '@und-ui/core';

export interface UndFormLayoutProps
  extends Omit<HTMLAttributes<UndFormLayoutElement>, 'labels'> {
  /** Label position: `side` (default, a label column) or `top` (always stacked). */
  labels?: UndFormLayoutElement['labels'];
  ref?: Ref<UndFormLayoutElement>;
}

/** Aligns form fields in label and field columns, stacked on narrow screens. */
export function UndFormLayout(props: UndFormLayoutProps): ReactElement {
  return createElement('und-form-layout', props);
}
