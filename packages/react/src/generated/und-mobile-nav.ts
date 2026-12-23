'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/mobile-nav.js';
import type { UndMobileNav as UndMobileNavElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndMobileNavProps
  extends Omit<HTMLAttributes<UndMobileNavElement>, 'open' | 'label' | 'toggleLabel' | 'closeLabel' | 'placement' | 'onUndOpenChange'> {
  /** Whether the panel is open. */
  open?: UndMobileNavElement['open'];
  /** The panel title. */
  label?: UndMobileNavElement['label'];
  /** Accessible name of the toggle button (localise it). */
  toggleLabel?: UndMobileNavElement['toggleLabel'];
  /** Accessible name of the panel's close button. */
  closeLabel?: UndMobileNavElement['closeLabel'];
  /** The edge the panel slides from; follows the text direction. Defaults to `end` (the side of the toggle in a top bar, as Astryx). */
  placement?: UndMobileNavElement['placement'];
  /** The panel opened or closed. The toggle and navigation fire it from this element (cancelable); Escape and the close button fire it from the inner drawer. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<unknown>, UndMobileNavElement>) => void;
  ref?: Ref<UndMobileNavElement>;
}

/** A menu button with an off-canvas navigation panel. */
export function UndMobileNav(props: UndMobileNavProps): ReactElement {
  const { onUndOpenChange, ...rest } = props;
  return createElement('und-mobile-nav', {
    ...rest,
    'onund-open-change': onUndOpenChange,
  });
}
