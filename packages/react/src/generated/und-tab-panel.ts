'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tab-panel.js';
import type { UndTabPanel as UndTabPanelElement } from '@und-ui/core';

export interface UndTabPanelProps
  extends Omit<HTMLAttributes<UndTabPanelElement>, 'value'> {
  /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
  value?: UndTabPanelElement['value'];
  ref?: Ref<UndTabPanelElement>;
}

/** The content of a tab. */
export function UndTabPanel(props: UndTabPanelProps): ReactElement {
  return createElement('und-tab-panel', props);
}
