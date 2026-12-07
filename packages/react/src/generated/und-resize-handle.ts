'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/resize-handle.js';
import type { UndResizeHandle as UndResizeHandleElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndResizeHandleProps
  extends Omit<HTMLAttributes<UndResizeHandleElement>, 'orientation' | 'value' | 'min' | 'max' | 'step' | 'collapsible' | 'collapsed' | 'for' | 'reverse' | 'hoverPill' | 'label' | 'onUndResize'> {
  /** `vertical` (default): a vertical bar that resizes width. `horizontal`: a horizontal bar that resizes height. */
  orientation?: UndResizeHandleElement['orientation'];
  /** Size of the resized element as a percentage of its container. Unset: measured from the layout. */
  value?: UndResizeHandleElement['value'];
  /** Smallest size, in percent. */
  min?: UndResizeHandleElement['min'];
  /** Largest size, in percent. */
  max?: UndResizeHandleElement['max'];
  /** Percent moved by one arrow key press. */
  step?: UndResizeHandleElement['step'];
  /** Lets Enter collapse the element to nothing and restore it. */
  collapsible?: UndResizeHandleElement['collapsible'];
  /** The element is collapsed (size zero). */
  collapsed?: UndResizeHandleElement['collapsed'];
  /** Id of the element to resize. Default: the previous sibling (the next one with `reverse`; with `for`, add `reverse` when the named element comes after the handle). */
  for?: UndResizeHandleElement['for'];
  /** The element to resize sits after the handle (an end panel), so dragging toward it shrinks it. */
  reverse?: UndResizeHandleElement['reverse'];
  /** Shows the grab pill only on hover, keyboard focus and drag instead of at rest. */
  hoverPill?: UndResizeHandleElement['hoverPill'];
  /** Accessible name (English default; override per locale). An `aria-label` or `aria-labelledby` attribute wins. */
  label?: UndResizeHandleElement['label'];
  /** The user changed the size, by keys or by dragging. */
  onUndResize?: (event: UndEvent<CustomEvent<unknown>, UndResizeHandleElement>) => void;
  ref?: Ref<UndResizeHandleElement>;
}

/** A keyboard and pointer splitter that resizes the adjacent pane. */
export function UndResizeHandle(props: UndResizeHandleProps): ReactElement {
  const { onUndResize, ...rest } = props;
  return createElement('und-resize-handle', {
    ...rest,
    'onund-resize': onUndResize,
  });
}
