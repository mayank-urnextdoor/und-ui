'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/bottom-sheet.js';
import type { UndBottomSheet as UndBottomSheetElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndBottomSheetProps
  extends Omit<HTMLAttributes<UndBottomSheetElement>, 'snapPoints' | 'snap' | 'height' | 'handleLabel' | 'placement' | 'open' | 'modal' | 'variant' | 'purpose' | 'inline' | 'headerDivider' | 'presentation' | 'width' | 'maxHeight' | 'size' | 'closedBy' | 'label' | 'description' | 'initialFocus' | 'closeLabel' | 'noCloseButton' | 'labelHidden' | 'returnValue' | 'onUndSnapChange' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> {
  /** Heights the sheet snaps to, as fractions of the viewport height (`0.4,0.9`), lowest first. Without snap points the sheet has one height (`--und-drawer-size`) and can only be dismissed by swiping. */
  snapPoints?: UndBottomSheetElement['snapPoints'];
  /** Index into `snap-points` of the current height. */
  snap?: UndBottomSheetElement['snap'];
  /** Height budget without snap points: `hug` (fits the content, at most 92% of the viewport), `capped` (62%), `tall` (92%) or any CSS length. Unset is `capped` (`--und-drawer-size` overrides it). */
  height?: UndBottomSheetElement['height'];
  /** Accessible name of the resize handle (shown only with several snap points). */
  handleLabel?: UndBottomSheetElement['handleLabel'];
  /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
  placement?: UndBottomSheetElement['placement'];
  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  open?: UndBottomSheetElement['open'];
  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  modal?: UndBottomSheetElement['modal'];
  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
  variant?: UndBottomSheetElement['variant'];
  /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
  purpose?: UndBottomSheetElement['purpose'];
  /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
  inline?: UndBottomSheetElement['inline'];
  /** Draws a hairline between the header (title and description) and the body. */
  headerDivider?: UndBottomSheetElement['headerDivider'];
  /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
  presentation?: UndBottomSheetElement['presentation'];
  /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
  width?: UndBottomSheetElement['width'];
  /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
  maxHeight?: UndBottomSheetElement['maxHeight'];
  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  size?: UndBottomSheetElement['size'];
  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  closedBy?: UndBottomSheetElement['closedBy'];
  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  label?: UndBottomSheetElement['label'];
  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  description?: UndBottomSheetElement['description'];
  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
  initialFocus?: UndBottomSheetElement['initialFocus'];
  /** Accessible name of the close button. */
  closeLabel?: UndBottomSheetElement['closeLabel'];
  /** Hides the close button. Make sure another way to close remains. */
  noCloseButton?: UndBottomSheetElement['noCloseButton'];
  /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
  labelHidden?: UndBottomSheetElement['labelHidden'];
  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  returnValue?: UndBottomSheetElement['returnValue'];
  /** The sheet settled on another snap point. */
  onUndSnapChange?: (event: UndEvent<CustomEvent<{ index: number; fraction: number }>, UndBottomSheetElement>) => void;
  /** The user asked to open or close the sheet (`reason` is `swipe` for a swipe down). Cancelable. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndBottomSheetElement>) => void;
  /** The sheet opened and its entry animation finished. */
  onUndAfterOpen?: (event: UndEvent<CustomEvent<undefined>, UndBottomSheetElement>) => void;
  /** The sheet closed and its exit animation finished. */
  onUndAfterClose?: (event: UndEvent<CustomEvent<undefined>, UndBottomSheetElement>) => void;
  ref?: Ref<UndBottomSheetElement>;
}

/** A dialog that rises from the bottom edge, with drag snap points. */
export function UndBottomSheet(props: UndBottomSheetProps): ReactElement {
  const { onUndSnapChange, onUndOpenChange, onUndAfterOpen, onUndAfterClose, ...rest } = props;
  return createElement('und-bottom-sheet', {
    ...rest,
    'onund-snap-change': onUndSnapChange,
    'onund-open-change': onUndOpenChange,
    'onund-after-open': onUndAfterOpen,
    'onund-after-close': onUndAfterClose,
  });
}
