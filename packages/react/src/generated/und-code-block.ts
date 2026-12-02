'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/code-block.js';
import type { UndCodeBlock as UndCodeBlockElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndCodeBlockProps
  extends Omit<HTMLAttributes<UndCodeBlockElement>, 'code' | 'language' | 'lineNumbers' | 'startLine' | 'wrap' | 'wrapToggle' | 'copyable' | 'label' | 'copyLabel' | 'copiedLabel' | 'copyFailedLabel' | 'wrapLabel' | 'onUndCopy' | 'onUndWrapChange'> {
  /** The code as a string. Wins over the element's text. */
  code?: UndCodeBlockElement['code'];
  /** Language name (`js`, `html`, `hi`...). Reflected, shown in the toolbar, and exposed to styles and a future highlighter; it does not change how the code is rendered in v1. */
  language?: UndCodeBlockElement['language'];
  /** Shows line numbers (not part of the copied text). */
  lineNumbers?: UndCodeBlockElement['lineNumbers'];
  /** Number of the first line with `line-numbers`. */
  startLine?: UndCodeBlockElement['startLine'];
  /** Wraps long lines instead of scrolling sideways. */
  wrap?: UndCodeBlockElement['wrap'];
  /** Shows a button that toggles `wrap`. */
  wrapToggle?: UndCodeBlockElement['wrapToggle'];
  /** Shows a copy button. */
  copyable?: UndCodeBlockElement['copyable'];
  /** Accessible name of the scrolling code area (localise it). */
  label?: UndCodeBlockElement['label'];
  /** Text of the copy button (localise it). */
  copyLabel?: UndCodeBlockElement['copyLabel'];
  /** Text shown and announced after a successful copy (localise it). */
  copiedLabel?: UndCodeBlockElement['copiedLabel'];
  /** Message announced when the clipboard refuses the text (localise it). */
  copyFailedLabel?: UndCodeBlockElement['copyFailedLabel'];
  /** Text of the wrap toggle (localise it). */
  wrapLabel?: UndCodeBlockElement['wrapLabel'];
  /** The copy button was used; `success` tells whether the clipboard accepted the text. */
  onUndCopy?: (event: UndEvent<CustomEvent<unknown>, UndCodeBlockElement>) => void;
  /** The wrap toggle changed `wrap`. */
  onUndWrapChange?: (event: UndEvent<CustomEvent<unknown>, UndCodeBlockElement>) => void;
  ref?: Ref<UndCodeBlockElement>;
}

/** A block of code with line numbers, wrapping and a copy button. */
export function UndCodeBlock(props: UndCodeBlockProps): ReactElement {
  const { onUndCopy, onUndWrapChange, ...rest } = props;
  return createElement('und-code-block', {
    ...rest,
    'onund-copy': onUndCopy,
    'onund-wrap-change': onUndWrapChange,
  });
}
