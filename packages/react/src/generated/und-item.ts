'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/item.js';
import type { UndItem as UndItemElement } from '@und-ui/core';

export interface UndItemProps
  extends Omit<HTMLAttributes<UndItemElement>, 'align' | 'density' | 'layout' | 'labelLines' | 'descriptionLines' | 'interactive' | 'href' | 'target' | 'rel' | 'highlighted' | 'selected' | 'disabled'> {
  /** Vertical alignment of the start and end slots: `center` on the whole text block, `start` on its top, `first-line` on the label's first line. */
  align?: UndItemElement['align'];
  /** Block padding: `compact` (4px), `balanced` (8px) or `spacious` (12px, and 12px inline). */
  density?: UndItemElement['density'];
  /** `stacked` puts the description under the label; `inline` keeps both on one line, with the description ellipsizing first. */
  layout?: UndItemElement['layout'];
  /** Lines before the label truncates with an ellipsis. */
  labelLines?: UndItemElement['labelLines'];
  /** Lines before the description truncates with an ellipsis. */
  descriptionLines?: UndItemElement['descriptionLines'];
  /** Makes the whole row one button. Listen for `click` on the element. Ignored with `href`. */
  interactive?: UndItemElement['interactive'];
  /** Makes the whole row one link. Only http(s), mailto, tel and relative URLs are linked. */
  href?: UndItemElement['href'];
  /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  target?: UndItemElement['target'];
  /** Link relationship. */
  rel?: UndItemElement['rel'];
  /** Draws the hover or keyboard-focus look (for a parent that drives highlight, such as a listbox). */
  highlighted?: UndItemElement['highlighted'];
  /** Draws the selected look and exposes the state to assistive technology. */
  selected?: UndItemElement['selected'];
  /** Disabled. An interactive row stays focusable but cannot activate. */
  disabled?: UndItemElement['disabled'];
  ref?: Ref<UndItemElement>;
}

/** A row of marker, start content, label, description and end content. */
export function UndItem(props: UndItemProps): ReactElement {
  return createElement('und-item', props);
}
