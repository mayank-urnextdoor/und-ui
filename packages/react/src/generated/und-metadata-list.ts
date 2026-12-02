'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/metadata-list.js';
import type { UndMetadataList as UndMetadataListElement } from '@und-ui/core';

export interface UndMetadataListProps
  extends Omit<HTMLAttributes<UndMetadataListElement>, 'layout' | 'divided'> {
  /** Label column placement: `stacked` puts the label above the value, `inline` puts it beside the value. */
  layout?: UndMetadataListElement['layout'];
  /** Draws a rule between rows. */
  divided?: UndMetadataListElement['divided'];
  ref?: Ref<UndMetadataListElement>;
}

/** Label and value pairs as a description list. */
export function UndMetadataList(props: UndMetadataListProps): ReactElement {
  return createElement('und-metadata-list', props);
}
