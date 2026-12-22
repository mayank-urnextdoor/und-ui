'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/code-block.js';
import type { UndCodeBlock as UndCodeBlockElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndCodeBlockProps
  extends Omit<HTMLAttributes<UndCodeBlockElement>, 'code' | 'language' | 'hideLanguage' | 'heading' | 'size' | 'container' | 'highlightLines' | 'diff' | 'lineNumbers' | 'startLine' | 'wrap' | 'wrapToggle' | 'copyable' | 'label' | 'copyLabel' | 'copiedLabel' | 'copyFailedLabel' | 'wrapLabel' | 'onUndCopy' | 'onUndWrapChange'> {
  /** The code as a string. Wins over the element's text. */
  code?: UndCodeBlockElement['code'];
  /** Language name (`ts`, `json`, `bash`...). Reflected, shown in the toolbar and used by the built-in highlighter (unknown languages stay plain text). */
  language?: UndCodeBlockElement['language'];
  /** Hides the language name in the header (the code is still highlighted). */
  hideLanguage?: UndCodeBlockElement['hideLanguage'];
  /** Title shown in the header (a file name, "Example"), before the language (which is not added again when the title already ends with it). */
  heading?: UndCodeBlockElement['heading'];
  /** Code size: `md` (default, 14 px) or `sm` (12 px). */
  size?: UndCodeBlockElement['size'];
  /** `card` (default) draws a border and a muted background; `section` blends into the surface around it. */
  container?: UndCodeBlockElement['container'];
  /** Lines to highlight, by number as shown: "3", "2, 4-6". */
  highlightLines?: UndCodeBlockElement['highlightLines'];
  /** Treats the code as a unified diff: lines starting with `+` and `-` are tinted, hunk headers are muted. The text is unchanged. */
  diff?: UndCodeBlockElement['diff'];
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
