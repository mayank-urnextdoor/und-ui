'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/list-item.js';
import type { UndListItem as UndListItemElement } from '@und-ui/core';

export interface UndListItemProps
  extends Omit<HTMLAttributes<UndListItemElement>, 'href' | 'target' | 'rel' | 'interactive' | 'selected' | 'disabled' | 'context'> {
  /** Makes the row a link to this URL (checked against the safe URL schemes). */
  href?: UndListItemElement['href'];
  /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
  target?: UndListItemElement['target'];
  /** Link relationship. */
  rel?: UndListItemElement['rel'];
  /** Makes the row a button (when it has no `href`); listen for `click`. */
  interactive?: UndListItemElement['interactive'];
  /** Highlights the row as the current or chosen one. */
  selected?: UndListItemElement['selected'];
  /** Dims the row and turns its link or button off. */
  disabled?: UndListItemElement['disabled'];
  context?: UndListItemElement['context'];
  ref?: Ref<UndListItemElement>;
}

/** An entry of an und-list. */
export function UndListItem(props: UndListItemProps): ReactElement {
  return createElement('und-list-item', props);
}
