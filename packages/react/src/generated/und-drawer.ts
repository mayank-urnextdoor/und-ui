'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/drawer.js';
import type { UndDrawer as UndDrawerElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndDrawerProps
  extends Omit<HTMLAttributes<UndDrawerElement>, 'placement' | 'open' | 'modal' | 'variant' | 'size' | 'closedBy' | 'label' | 'description' | 'initialFocus' | 'closeLabel' | 'noCloseButton' | 'returnValue' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> {
  /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
  placement?: UndDrawerElement['placement'];
  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  open?: UndDrawerElement['open'];
  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  modal?: UndDrawerElement['modal'];
  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
  variant?: UndDrawerElement['variant'];
  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  size?: UndDrawerElement['size'];
  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  closedBy?: UndDrawerElement['closedBy'];
  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  label?: UndDrawerElement['label'];
  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  description?: UndDrawerElement['description'];
  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
  initialFocus?: UndDrawerElement['initialFocus'];
  /** Accessible name of the close button. */
  closeLabel?: UndDrawerElement['closeLabel'];
  /** Hides the close button. Make sure another way to close remains. */
  noCloseButton?: UndDrawerElement['noCloseButton'];
  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  returnValue?: UndDrawerElement['returnValue'];
  /** The user asked to open or close the drawer. Cancelable. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndDrawerElement>) => void;
  /** The drawer opened and its entry animation finished. */
  onUndAfterOpen?: (event: UndEvent<CustomEvent<undefined>, UndDrawerElement>) => void;
  /** The drawer closed and its exit animation finished. */
  onUndAfterClose?: (event: UndEvent<CustomEvent<undefined>, UndDrawerElement>) => void;
  ref?: Ref<UndDrawerElement>;
}

/** A dialog that slides in from an edge of the screen. */
export function UndDrawer(props: UndDrawerProps): ReactElement {
  const { onUndOpenChange, onUndAfterOpen, onUndAfterClose, ...rest } = props;
  return createElement('und-drawer', {
    ...rest,
    'onund-open-change': onUndOpenChange,
    'onund-after-open': onUndAfterOpen,
    'onund-after-close': onUndAfterClose,
  });
}
