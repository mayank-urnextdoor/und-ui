'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/markdown.js';
import type { UndMarkdown as UndMarkdownElement } from '@und-ui/core';

export interface UndMarkdownProps
  extends Omit<HTMLAttributes<UndMarkdownElement>, 'value' | 'linkTarget' | 'headingOffset' | 'headingScale' | 'maxLength' | 'streaming' | 'sources' | 'density' | 'codeLabel' | 'tableLabel'> {
  /** The Markdown source. */
  value?: UndMarkdownElement['value'];
  /** `target` for links. `_blank` (default) also adds `noopener noreferrer`. */
  linkTarget?: UndMarkdownElement['linkTarget'];
  /** Added to heading levels so a `#` does not compete with the page's own `h1` (default 2: `#` renders as `h3`; the result is capped at `h6`). */
  headingOffset?: UndMarkdownElement['headingOffset'];
  /** What sets a heading's size: `markdown` (default) keeps the Markdown level (`#` is always the largest), `tag` follows the rendered tag, so with `heading-offset="2"` a `##` looks like the page's `h4`. */
  headingScale?: UndMarkdownElement['headingScale'];
  /** Longest input rendered, in UTF-16 code units. The rest is dropped. */
  maxLength?: UndMarkdownElement['maxLength'];
  /** Shows a typing cursor and batches re-renders to one per frame. */
  streaming?: UndMarkdownElement['streaming'];
  /** Sources for citation markers: `[key]` in the text becomes a source pill (`und-citation`) with the title, linked to the URL. Set it as a property. Markers whose key is not listed stay plain text. */
  sources?: UndMarkdownElement['sources'];
  /** Space between blocks: `default`, or `compact` for chat bubbles and other tight places. */
  density?: UndMarkdownElement['density'];
  /** Accessible name of scrollable code blocks. */
  codeLabel?: UndMarkdownElement['codeLabel'];
  /** Accessible name of scrollable tables. */
  tableLabel?: UndMarkdownElement['tableLabel'];
  ref?: Ref<UndMarkdownElement>;
}

/** Safe Markdown to DOM, built for streaming chat output. */
export function UndMarkdown(props: UndMarkdownProps): ReactElement {
  return createElement('und-markdown', props);
}
