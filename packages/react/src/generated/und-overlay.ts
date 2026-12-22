'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/overlay.js';
import type { UndOverlay as UndOverlayElement } from '@und-ui/core';

export interface UndOverlayProps
  extends Omit<HTMLAttributes<UndOverlayElement>, 'scrim' | 'position' | 'align' | 'showOn' | 'open'> {
  /** The scrim behind the content: `dark` (default; content in the dark scheme), `light` (content in the light scheme) or `none`. */
  scrim?: UndOverlayElement['scrim'];
  /** Where the content layer sits: `fill` (default, the whole media), `bottom` or `top` (a strip that hugs its content). */
  position?: UndOverlayElement['position'];
  /** Horizontal alignment of the content: `start`, `center` or `end` (default). `center` also centres it vertically in a `fill` layer. */
  align?: UndOverlayElement['align'];
  /** When the content shows: `always` (default), `hover` (pointer over the media, or focus inside it), `hover-or-focus` (the same) or `focus`. */
  showOn?: UndOverlayElement['showOn'];
  /** Controls visibility from code: `open` shows the content, `open="false"` hides it (and makes it inert). Unset follows `show-on`. */
  open?: UndOverlayElement['open'];
  ref?: Ref<UndOverlayElement>;
}

/** Content laid over media, always shown or revealed on hover and focus. */
export function UndOverlay(props: UndOverlayProps): ReactElement {
  return createElement('und-overlay', props);
}
