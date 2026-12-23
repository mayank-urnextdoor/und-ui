'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/overflow-list.js';
import type { UndOverflowList as UndOverflowListElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndOverflowListProps
  extends Omit<HTMLAttributes<UndOverflowListElement>, 'maxRows' | 'maxVisible' | 'collapseFrom' | 'indicator' | 'moreLabel' | 'open' | 'onUndOverflowChange'> {
  /** Wrap items across up to this many rows before collapsing the rest (rows of equal height). 1 keeps one line. */
  maxRows?: UndOverflowListElement['maxRows'];
  /** Show at most this many items even when more fit; the rest collapse. */
  maxVisible?: UndOverflowListElement['maxVisible'];
  /** Which end items collapse from: `end` (default) or `start` (the button then comes first). */
  collapseFrom?: UndOverflowListElement['collapseFrom'];
  /** How the button reads: `more` ("+N more", default), `count` (a "+N" chip, for tags) or `menu` ("+N" and a chevron, for toolbars). The accessible name always includes `more-label`. */
  indicator?: UndOverflowListElement['indicator'];
  /** The word after the count on the button ("+3 more"). Localise it; the number is formatted for the page language. */
  moreLabel?: UndOverflowListElement['moreLabel'];
  /** Whether the panel of collapsed items is open. */
  open?: UndOverflowListElement['open'];
  /** The number of collapsed items changed. */
  onUndOverflowChange?: (event: UndEvent<CustomEvent<unknown>, UndOverflowListElement>) => void;
  ref?: Ref<UndOverflowListElement>;
}

/** A row of items with a "+N more" panel for what does not fit. */
export function UndOverflowList(props: UndOverflowListProps): ReactElement {
  const { onUndOverflowChange, ...rest } = props;
  return createElement('und-overflow-list', {
    ...rest,
    'onund-overflow-change': onUndOverflowChange,
  });
}
