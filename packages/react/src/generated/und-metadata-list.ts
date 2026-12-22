'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/metadata-list.js';
import type { UndMetadataList as UndMetadataListElement } from '@und-ui/core';

export interface UndMetadataListProps
  extends Omit<HTMLAttributes<UndMetadataListElement>, 'layout' | 'divided' | 'columns' | 'maxItems' | 'showMoreLabel' | 'showLessLabel' | 'heading'> {
  /** Label placement: `stacked` puts the label above the value, `inline` puts it beside the value and `horizontal` flows stacked pairs in a wrapping row. */
  layout?: UndMetadataListElement['layout'];
  /** Draws a rule between rows. */
  divided?: UndMetadataListElement['divided'];
  /** `multi` fills the width with columns at least `--und-metadata-list-column-min` wide. */
  columns?: UndMetadataListElement['columns'];
  /** Shows only this many rows, plus a button to reveal the rest. 0 shows all. */
  maxItems?: UndMetadataListElement['maxItems'];
  /** Text of the button that reveals the hidden rows (localise it). */
  showMoreLabel?: UndMetadataListElement['showMoreLabel'];
  /** Text of the button that hides the extra rows again (localise it). */
  showLessLabel?: UndMetadataListElement['showLessLabel'];
  /** A title above the list (Astryx `title`); it also names the list. */
  heading?: UndMetadataListElement['heading'];
  ref?: Ref<UndMetadataListElement>;
}

/** Label and value pairs as a description list. */
export function UndMetadataList(props: UndMetadataListProps): ReactElement {
  return createElement('und-metadata-list', props);
}
