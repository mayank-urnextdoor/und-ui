'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/thumbnail.js';
import type { UndThumbnail as UndThumbnailElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndThumbnailProps
  extends Omit<HTMLAttributes<UndThumbnailElement>, 'src' | 'alt' | 'ratio' | 'fit' | 'loading' | 'onUndLoad' | 'onUndError'> {
  /** Image URL. Only http(s), blob, `data:image/...` and relative URLs load. */
  src?: UndThumbnailElement['src'];
  /** Text alternative. Required; `""` marks the image decorative. */
  alt?: UndThumbnailElement['alt'];
  /** Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1. */
  ratio?: UndThumbnailElement['ratio'];
  /** How the image fills the box. */
  fit?: UndThumbnailElement['fit'];
  /** Image loading strategy. */
  loading?: UndThumbnailElement['loading'];
  /** The image loaded. */
  onUndLoad?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
  /** The image failed; the fallback is shown. */
  onUndError?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
  ref?: Ref<UndThumbnailElement>;
}

/** An image with an aspect ratio and a fallback. */
export function UndThumbnail(props: UndThumbnailProps): ReactElement {
  const { onUndLoad, onUndError, ...rest } = props;
  return createElement('und-thumbnail', {
    ...rest,
    'onund-load': onUndLoad,
    'onund-error': onUndError,
  });
}
