'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tabs.js';
import type { UndTabs as UndTabsElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTabsProps
  extends Omit<HTMLAttributes<UndTabsElement>, 'pattern' | 'layout' | 'size' | 'value' | 'orientation' | 'activation' | 'label' | 'divider' | 'onUndChange'> {
  /** `nav`: a navigation landmark of buttons marked with `aria-current` (Astryx's default). `tabs`: the WAI-ARIA tabs pattern. Unset: `tabs` when the element has `und-tab-panel` children, otherwise `nav`. */
  pattern?: UndTabsElement['pattern'];
  /** `hug` (default) sizes tabs to their content; `fill` shares the width equally. */
  layout?: UndTabsElement['layout'];
  /** Tab size: `md` (default) or `lg`. */
  size?: UndTabsElement['size'];
  /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
  value?: UndTabsElement['value'];
  /** Layout and arrow-key axis of the tab list. */
  orientation?: UndTabsElement['orientation'];
  /** `manual` (default) waits for Enter, Space or a click; `automatic` selects a tab as soon as it receives focus (the behaviour before 0.5). */
  activation?: UndTabsElement['activation'];
  /** Accessible name of the tab list. The `nav` pattern defaults to "Tabs". */
  label?: UndTabsElement['label'];
  /** Draws a rail under a horizontal tab list (a vertical list always has one). */
  divider?: UndTabsElement['divider'];
  /** The user selected another tab. */
  onUndChange?: (event: UndEvent<CustomEvent<unknown>, UndTabsElement>) => void;
  ref?: Ref<UndTabsElement>;
}

/** Switches between panels of related content. */
export function UndTabs(props: UndTabsProps): ReactElement {
  const { onUndChange, ...rest } = props;
  return createElement('und-tabs', {
    ...rest,
    'onund-change': onUndChange,
  });
}
