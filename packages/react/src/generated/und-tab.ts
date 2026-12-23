'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tab.js';
import type { UndTab as UndTabElement } from '@und-ui/core';

export interface UndTabProps
  extends Omit<HTMLAttributes<UndTabElement>, 'menu' | 'label' | 'value' | 'disabled' | 'selected' | 'selectedLabel' | 'pattern' | 'boldText'> {
  /** Makes the tab a menu button: `und-menu-item` children with `slot="menu"` become its options. The tab is selected while the tabs' `value` is one of the item values, and then shows that item's label. */
  menu?: UndTabElement['menu'];
  /** Label of a `menu` tab while none of its items is selected. */
  label?: UndTabElement['label'];
  /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
  value?: UndTabElement['value'];
  /** Disables the tab. Arrow keys skip it and it cannot be selected. */
  disabled?: UndTabElement['disabled'];
  /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
  selected?: UndTabElement['selected'];
  selectedLabel?: UndTabElement['selectedLabel'];
  pattern?: UndTabElement['pattern'];
  boldText?: UndTabElement['boldText'];
  ref?: Ref<UndTabElement>;
}

/** A tab in a tab list. */
export function UndTab(props: UndTabProps): ReactElement {
  return createElement('und-tab', props);
}
