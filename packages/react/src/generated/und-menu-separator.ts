'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/menu-separator.js';
import type { UndMenuSeparator as UndMenuSeparatorElement } from '@und-ui/core';

export interface UndMenuSeparatorProps
  extends Omit<HTMLAttributes<UndMenuSeparatorElement>, never> {
  ref?: Ref<UndMenuSeparatorElement>;
}

/** A divider between menu items. */
export function UndMenuSeparator(props: UndMenuSeparatorProps): ReactElement {
  return createElement('und-menu-separator', props);
}
