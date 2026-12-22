'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/layout.js';
import type { UndLayout as UndLayoutElement } from '@und-ui/core';

export interface UndLayoutProps
  extends Omit<HTMLAttributes<UndLayoutElement>, 'height' | 'contentWidth' | 'padding' | 'contentPadding' | 'dividers' | 'startLabel' | 'endLabel' | 'startResizable' | 'endResizable'> {
  /** `fill` fits the container and scrolls the content inside; `auto` grows with the content and lets the page scroll. */
  height?: UndLayoutElement['height'];
  /** Maximum width the header, content and footer children align to, as any CSS length (`60ch`, `960px`). */
  contentWidth?: UndLayoutElement['contentWidth'];
  /** Inset of the regions, a space token step (`0` is full bleed). */
  padding?: UndLayoutElement['padding'];
  /** Inset of the content region only (a space step). `0` lets children such as `und-section` run edge to edge while the header and footer keep `padding`. */
  contentPadding?: UndLayoutElement['contentPadding'];
  /** Draws a divider between the header, the footer and the panels and the rest. */
  dividers?: UndLayoutElement['dividers'];
  /** Names the start panel and exposes it as a region. */
  startLabel?: UndLayoutElement['startLabel'];
  /** Names the end panel and exposes it as a region. */
  endLabel?: UndLayoutElement['endLabel'];
  /** Adds a draggable, keyboard-operable handle that resizes the start panel. */
  startResizable?: UndLayoutElement['startResizable'];
  /** Adds a draggable, keyboard-operable handle that resizes the end panel. */
  endResizable?: UndLayoutElement['endResizable'];
  ref?: Ref<UndLayoutElement>;
}

/** Header, start, content, end and footer regions with scroll containment. */
export function UndLayout(props: UndLayoutProps): ReactElement {
  return createElement('und-layout', props);
}
