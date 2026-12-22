'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/toolbar.js';
import type { UndToolbar as UndToolbarElement } from '@und-ui/core';

export interface UndToolbarProps
  extends Omit<HTMLAttributes<UndToolbarElement>, 'size' | 'variant' | 'dividers' | 'label' | 'orientation'> {
  /** Height of the bar and of its controls: `sm`, `md` (default) or `lg`. Give the controls the same `size`. */
  size?: UndToolbarElement['size'];
  /** `muted` fills the bar with the canvas colour. */
  variant?: UndToolbarElement['variant'];
  /** Space-separated edges that get a divider line: `top`, `bottom`. */
  dividers?: UndToolbarElement['dividers'];
  /** Accessible name of the toolbar (`aria-label`). Required when a page has more than one toolbar. */
  label?: UndToolbarElement['label'];
  /** Layout and arrow-key axis. */
  orientation?: UndToolbarElement['orientation'];
  ref?: Ref<UndToolbarElement>;
}

/** A single tab stop with arrow-key navigation across its controls. */
export function UndToolbar(props: UndToolbarProps): ReactElement {
  return createElement('und-toolbar', props);
}
