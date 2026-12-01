'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/toaster.js';
import type { UndToaster as UndToasterElement } from '@und-ui/core';

export interface UndToasterProps
  extends Omit<HTMLAttributes<UndToasterElement>, 'placement' | 'label' | 'hotkey'> {
  /** Corner or edge of the viewport where toasts appear. */
  placement?: UndToasterElement['placement'];
  /** Accessible name of the region. */
  label?: UndToasterElement['label'];
  /** Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to the newest toast. Set it to an empty string to turn it off. */
  hotkey?: UndToasterElement['hotkey'];
  ref?: Ref<UndToasterElement>;
}

/** The region that shows toast notifications. */
export function UndToaster(props: UndToasterProps): ReactElement {
  return createElement('und-toaster', props);
}
