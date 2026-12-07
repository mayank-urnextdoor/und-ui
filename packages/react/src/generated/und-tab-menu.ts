'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tab-menu.js';
import type { UndTabMenu as UndTabMenuElement } from '@und-ui/core';

export interface UndTabMenuProps
  extends Omit<HTMLAttributes<UndTabMenuElement>, 'label' | 'orientation' | 'divider'> {
  /** Accessible name of the navigation landmark (localise it). */
  label?: UndTabMenuElement['label'];
  /** Layout of the links. */
  orientation?: UndTabMenuElement['orientation'];
  /** Draws a rail under horizontal links (vertical links always have one). */
  divider?: UndTabMenuElement['divider'];
  ref?: Ref<UndTabMenuElement>;
}

/** Tab-styled links between pages. */
export function UndTabMenu(props: UndTabMenuProps): ReactElement {
  return createElement('und-tab-menu', props);
}
