'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/metadata-item.js';
import type { UndMetadataItem as UndMetadataItemElement } from '@und-ui/core';

export interface UndMetadataItemProps
  extends Omit<HTMLAttributes<UndMetadataItemElement>, 'label'> {
  /** The term (plain text). */
  label?: UndMetadataItemElement['label'];
  ref?: Ref<UndMetadataItemElement>;
}

/** A label and value pair of an und-metadata-list. */
export function UndMetadataItem(props: UndMetadataItemProps): ReactElement {
  return createElement('und-metadata-item', props);
}
