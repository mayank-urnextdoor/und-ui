'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/text.js';
import type { UndText as UndTextElement } from '@und-ui/core';

export interface UndTextProps
  extends Omit<HTMLAttributes<UndTextElement>, 'size' | 'weight' | 'tone' | 'lines' | 'block'> {
  /** Type scale step. `inherit` keeps the surrounding font size and line height. */
  size?: UndTextElement['size'];
  /** Font weight. Unset keeps the weight of the size. */
  weight?: UndTextElement['weight'];
  /** Color intent. */
  tone?: UndTextElement['tone'];
  /** Clamps the text to this many lines and ends it with an ellipsis (visual only; the full text stays available to assistive technology). Unset or 0 shows all of it. A clamped text is block level. */
  lines?: UndTextElement['lines'];
  /** Lays the text out as a block instead of inline. */
  block?: UndTextElement['block'];
  ref?: Ref<UndTextElement>;
}

/** Text with size, weight, tone and optional line clamping. */
export function UndText(props: UndTextProps): ReactElement {
  return createElement('und-text', props);
}
