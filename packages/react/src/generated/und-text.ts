'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/text.js';
import type { UndText as UndTextElement } from '@und-ui/core';

export interface UndTextProps
  extends Omit<HTMLAttributes<UndTextElement>, 'size' | 'type' | 'weight' | 'tone' | 'align' | 'textWrap' | 'strikethrough' | 'tabular' | 'lines' | 'block'> {
  /** Type scale step. `inherit` keeps the surrounding font size and line height. */
  size?: UndTextElement['size'];
  /** Type role from the Astryx scale; wins over `size`. `body` 14/20, `large` 17/24 semibold, `label` 14/20 medium, `supporting` 12/20, `code` 14/20 monospace, `display-1` to `display-3` 42, 35 and 29 px regular. */
  type?: UndTextElement['type'];
  /** Font weight. Unset keeps the weight of the size. */
  weight?: UndTextElement['weight'];
  /** Color intent. */
  tone?: UndTextElement['tone'];
  /** Text alignment (logical: `start`, `center`, `end`). */
  align?: UndTextElement['align'];
  /** Line wrapping. */
  textWrap?: UndTextElement['textWrap'];
  /** Draws a line through the text. */
  strikethrough?: UndTextElement['strikethrough'];
  /** Uses tabular (equal width) numbers, for figures that line up. */
  tabular?: UndTextElement['tabular'];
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
