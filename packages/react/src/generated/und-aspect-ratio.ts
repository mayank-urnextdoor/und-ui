'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/aspect-ratio.js';
import type { UndAspectRatio as UndAspectRatioElement } from '@und-ui/core';

export interface UndAspectRatioProps
  extends Omit<HTMLAttributes<UndAspectRatioElement>, 'ratio' | 'fit'> {
  /** Width over height: `16/9`, `4:3` or a number such as `1.5`. */
  ratio?: UndAspectRatioElement['ratio'];
  /** How an image or video fills the box: `cover` (default), `contain`, `fill`. */
  fit?: UndAspectRatioElement['fit'];
  ref?: Ref<UndAspectRatioElement>;
}

/** A box with a fixed aspect ratio that fills slotted media. */
export function UndAspectRatio(props: UndAspectRatioProps): ReactElement {
  return createElement('und-aspect-ratio', props);
}
