'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tab.js';
import type { UndTab as UndTabElement } from '@und-ui/core';

export interface UndTabProps
  extends Omit<HTMLAttributes<UndTabElement>, 'value' | 'disabled' | 'selected'> {
  /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
  value?: UndTabElement['value'];
  /** Disables the tab. Arrow keys skip it and it cannot be selected. */
  disabled?: UndTabElement['disabled'];
  /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
  selected?: UndTabElement['selected'];
  ref?: Ref<UndTabElement>;
}

/** A tab in a tab list. */
export function UndTab(props: UndTabProps): ReactElement {
  return createElement('und-tab', props);
}
