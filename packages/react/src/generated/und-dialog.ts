'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/dialog.js';
import type { UndDialog as UndDialogElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndDialogProps
  extends Omit<HTMLAttributes<UndDialogElement>, 'open' | 'modal' | 'variant' | 'size' | 'closedBy' | 'label' | 'description' | 'initialFocus' | 'closeLabel' | 'noCloseButton' | 'returnValue' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> {
  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  open?: UndDialogElement['open'];
  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  modal?: UndDialogElement['modal'];
  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
  variant?: UndDialogElement['variant'];
  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  size?: UndDialogElement['size'];
  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  closedBy?: UndDialogElement['closedBy'];
  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  label?: UndDialogElement['label'];
  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  description?: UndDialogElement['description'];
  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
  initialFocus?: UndDialogElement['initialFocus'];
  /** Accessible name of the close button. */
  closeLabel?: UndDialogElement['closeLabel'];
  /** Hides the close button. Make sure another way to close remains. */
  noCloseButton?: UndDialogElement['noCloseButton'];
  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  returnValue?: UndDialogElement['returnValue'];
  /** The user asked to open or close the dialog (Escape, backdrop, close button, invoker command, `method="dialog"` form). Cancelable: call `preventDefault()` to keep the current state. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndDialogElement>) => void;
  /** The dialog opened and its entry animation finished. */
  onUndAfterOpen?: (event: UndEvent<CustomEvent<undefined>, UndDialogElement>) => void;
  /** The dialog closed and its exit animation finished. */
  onUndAfterClose?: (event: UndEvent<CustomEvent<undefined>, UndDialogElement>) => void;
  ref?: Ref<UndDialogElement>;
}

/** A modal or non-modal dialog window. */
export function UndDialog(props: UndDialogProps): ReactElement {
  const { onUndOpenChange, onUndAfterOpen, onUndAfterClose, ...rest } = props;
  return createElement('und-dialog', {
    ...rest,
    'onund-open-change': onUndOpenChange,
    'onund-after-open': onUndAfterOpen,
    'onund-after-close': onUndAfterClose,
  });
}
