'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/code-diff.js';
import type { UndCodeDiff as UndCodeDiffElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndCodeDiffProps
  extends Omit<HTMLAttributes<UndCodeDiffElement>, 'original' | 'modified' | 'path' | 'oldPath' | 'language' | 'viewMode' | 'contextLines' | 'collapsed' | 'lineActions' | 'wrap' | 'toggleLabel' | 'strings' | 'onUndToggle' | 'onUndLineClick'> {
  /** The original text. Leave it out (`null`) for an added file. */
  original?: UndCodeDiffElement['original'];
  /** The changed text. Leave it out (`null`) for a deleted file. */
  modified?: UndCodeDiffElement['modified'];
  /** File path shown in the header; its extension picks the highlighter. */
  path?: UndCodeDiffElement['path'];
  /** Path before a rename (shown as `old → new`). */
  oldPath?: UndCodeDiffElement['oldPath'];
  /** Highlighter language, when the path does not tell (`ts`, `json`, `bash`...). */
  language?: UndCodeDiffElement['language'];
  /** `unified` (default) or `split` (old and new side by side). */
  viewMode?: UndCodeDiffElement['viewMode'];
  /** Unchanged lines shown around each change (default 3). */
  contextLines?: UndCodeDiffElement['contextLines'];
  /** Folds the file to its header. */
  collapsed?: UndCodeDiffElement['collapsed'];
  /** Makes line numbers buttons that fire `und-line-click`. */
  lineActions?: UndCodeDiffElement['lineActions'];
  /** Wraps long lines instead of scrolling sideways. */
  wrap?: UndCodeDiffElement['wrap'];
  /** Accessible name of the fold button when there is no path (localize it). */
  toggleLabel?: UndCodeDiffElement['toggleLabel'];
  /** Built-in labels; set any of them to localize. */
  strings?: UndCodeDiffElement['strings'];
  /** The header chevron folded or unfolded the file. */
  onUndToggle?: (event: UndEvent<CustomEvent<{ collapsed: boolean }>, UndCodeDiffElement>) => void;
  /** A line number was pressed (with `line-actions`). */
  onUndLineClick?: (event: UndEvent<CustomEvent<unknown>, UndCodeDiffElement>) => void;
  ref?: Ref<UndCodeDiffElement>;
}

/** Unified or split diff of two texts with word-level marks. */
export function UndCodeDiff(props: UndCodeDiffProps): ReactElement {
  const { onUndToggle, onUndLineClick, ...rest } = props;
  return createElement('und-code-diff', {
    ...rest,
    'onund-toggle': onUndToggle,
    'onund-line-click': onUndLineClick,
  });
}
