'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/lightbox.js';
import type { UndLightbox as UndLightboxElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndLightboxProps
  extends Omit<HTMLAttributes<UndLightboxElement>, 'images' | 'index' | 'zoomable' | 'zoomed' | 'previousLabel' | 'nextLabel' | 'zoomLabel' | 'errorLabel' | 'counterLabel' | 'size' | 'label' | 'noCloseButton' | 'open' | 'modal' | 'variant' | 'purpose' | 'inline' | 'headerDivider' | 'presentation' | 'width' | 'maxHeight' | 'closedBy' | 'description' | 'initialFocus' | 'closeLabel' | 'labelHidden' | 'returnValue' | 'onUndIndexChange' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> {
  /** The images, instead of `<img>` children. */
  images?: UndLightboxElement['images'];
  /** Index of the shown image. */
  index?: UndLightboxElement['index'];
  /** Adds the zoom button and click-to-zoom. */
  zoomable?: UndLightboxElement['zoomable'];
  /** Whether the image is shown at 200%. */
  zoomed?: UndLightboxElement['zoomed'];
  /** Accessible name of the Previous button. */
  previousLabel?: UndLightboxElement['previousLabel'];
  /** Accessible name of the Next button. */
  nextLabel?: UndLightboxElement['nextLabel'];
  /** Accessible name of the zoom button. */
  zoomLabel?: UndLightboxElement['zoomLabel'];
  /** Text shown when an image cannot be loaded. */
  errorLabel?: UndLightboxElement['errorLabel'];
  /** Builds the position text ("2 of 5"), shown and announced on every change. */
  counterLabel?: UndLightboxElement['counterLabel'];
  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  size?: UndLightboxElement['size'];
  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  label?: UndLightboxElement['label'];
  /** Hides the close button. Make sure another way to close remains. */
  noCloseButton?: UndLightboxElement['noCloseButton'];
  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  open?: UndLightboxElement['open'];
  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  modal?: UndLightboxElement['modal'];
  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
  variant?: UndLightboxElement['variant'];
  /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
  purpose?: UndLightboxElement['purpose'];
  /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
  inline?: UndLightboxElement['inline'];
  /** Draws a hairline between the header (title and description) and the body. */
  headerDivider?: UndLightboxElement['headerDivider'];
  /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
  presentation?: UndLightboxElement['presentation'];
  /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
  width?: UndLightboxElement['width'];
  /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
  maxHeight?: UndLightboxElement['maxHeight'];
  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  closedBy?: UndLightboxElement['closedBy'];
  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  description?: UndLightboxElement['description'];
  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
  initialFocus?: UndLightboxElement['initialFocus'];
  /** Accessible name of the close button. */
  closeLabel?: UndLightboxElement['closeLabel'];
  /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
  labelHidden?: UndLightboxElement['labelHidden'];
  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  returnValue?: UndLightboxElement['returnValue'];
  /** The shown image changed. */
  onUndIndexChange?: (event: UndEvent<CustomEvent<{ index: number }>, UndLightboxElement>) => void;
  /** The user asked to open or close the lightbox. Cancelable. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndLightboxElement>) => void;
  /** The lightbox opened and its entry animation finished. */
  onUndAfterOpen?: (event: UndEvent<CustomEvent<undefined>, UndLightboxElement>) => void;
  /** The lightbox closed and its exit animation finished. */
  onUndAfterClose?: (event: UndEvent<CustomEvent<undefined>, UndLightboxElement>) => void;
  ref?: Ref<UndLightboxElement>;
}

/** A full-screen viewer for one or more images. */
export function UndLightbox(props: UndLightboxProps): ReactElement {
  const { onUndIndexChange, onUndOpenChange, onUndAfterOpen, onUndAfterClose, ...rest } = props;
  return createElement('und-lightbox', {
    ...rest,
    'onund-index-change': onUndIndexChange,
    'onund-open-change': onUndOpenChange,
    'onund-after-open': onUndAfterOpen,
    'onund-after-close': onUndAfterClose,
  });
}
