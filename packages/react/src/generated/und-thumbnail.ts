'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/thumbnail.js';
import type { UndThumbnail as UndThumbnailElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndThumbnailProps
  extends Omit<HTMLAttributes<UndThumbnailElement>, 'src' | 'alt' | 'label' | 'ratio' | 'fit' | 'loading' | 'busy' | 'disabled' | 'removable' | 'showRemoveOn' | 'removeLabel' | 'onUndLoad' | 'onUndError' | 'onUndRemove'> {
  /** Image URL. Only http(s), blob, `data:image/...` and relative URLs load. */
  src?: UndThumbnailElement['src'];
  /** Text alternative. Required; `""` marks the image decorative. */
  alt?: UndThumbnailElement['alt'];
  /** Accessible name when there is no `alt` (a placeholder or file chip, for example the file name). Shown to assistive technology only. */
  label?: UndThumbnailElement['label'];
  /** Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1. */
  ratio?: UndThumbnailElement['ratio'];
  /** How the image fills the box. */
  fit?: UndThumbnailElement['fit'];
  /** Image loading strategy. */
  loading?: UndThumbnailElement['loading'];
  /** Shows that the image is uploading or loading: a spinner over the image, or a shimmer while there is no image. Sets `aria-busy` on the host. */
  busy?: UndThumbnailElement['busy'];
  /** Dims the thumbnail and makes the remove button inert. */
  disabled?: UndThumbnailElement['disabled'];
  /** Adds an overlaid remove button that fires `und-remove`. */
  removable?: UndThumbnailElement['removable'];
  /** When the remove button shows: `hover` (on hover and keyboard focus, and always on touch screens) or `always`. */
  showRemoveOn?: UndThumbnailElement['showRemoveOn'];
  /** Accessible name of the remove button (localise it, and name the file, for example "Remove beach.jpg"). */
  removeLabel?: UndThumbnailElement['removeLabel'];
  /** The image loaded. */
  onUndLoad?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
  /** The image failed; the fallback is shown. */
  onUndError?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
  /** The remove button was pressed (remove the thumbnail yourself). */
  onUndRemove?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
  ref?: Ref<UndThumbnailElement>;
}

/** An image with an aspect ratio and a fallback. */
export function UndThumbnail(props: UndThumbnailProps): ReactElement {
  const { onUndLoad, onUndError, onUndRemove, ...rest } = props;
  return createElement('und-thumbnail', {
    ...rest,
    'onund-load': onUndLoad,
    'onund-error': onUndError,
    'onund-remove': onUndRemove,
  });
}
