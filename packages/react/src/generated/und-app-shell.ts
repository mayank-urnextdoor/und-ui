'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/app-shell.js';
import type { UndAppShell as UndAppShellElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndAppShellProps
  extends Omit<HTMLAttributes<UndAppShellElement>, 'open' | 'variant' | 'panelRole' | 'panelLabel' | 'skipLabel' | 'toggleLabel' | 'mobileNav' | 'onUndPanelToggle'> {
  /** Whether the side panel is open on a narrow layout. Wide layouts always show it. */
  open?: UndAppShellElement['open'];
  /** Surface treatment: unset keeps the divided panel; `elevated` puts the panel on the page wash and raises the main area as a surface (rounded at its leading corner under a header bar on wide layouts). */
  variant?: UndAppShellElement['variant'];
  /** Role of the side panel: `navigation` (default) or `complementary`. */
  panelRole?: UndAppShellElement['panelRole'];
  /** Accessible name of the side panel landmark. */
  panelLabel?: UndAppShellElement['panelLabel'];
  /** Text of the skip link. */
  skipLabel?: UndAppShellElement['skipLabel'];
  /** Text of the button that opens the panel on narrow layouts. */
  toggleLabel?: UndAppShellElement['toggleLabel'];
  /** Narrow-layout presentation of the panel: `drawer` (default, as Astryx) opens it in a modal drawer from a hamburger in the top bar; `inline` keeps the earlier text toggle that shows it above the content. */
  mobileNav?: UndAppShellElement['mobileNav'];
  /** The panel was opened or closed on a narrow layout. */
  onUndPanelToggle?: (event: UndEvent<CustomEvent<{open: boolean}>, UndAppShellElement>) => void;
  ref?: Ref<UndAppShellElement>;
}

/** An app frame with header, side panel, main and footer landmarks. */
export function UndAppShell(props: UndAppShellProps): ReactElement {
  const { onUndPanelToggle, ...rest } = props;
  return createElement('und-app-shell', {
    ...rest,
    'onund-panel-toggle': onUndPanelToggle,
  });
}
