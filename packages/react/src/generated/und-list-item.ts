'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/list-item.js';
import type { UndListItem as UndListItemElement } from '@und-ui/core';

export interface UndListItemProps
  extends Omit<HTMLAttributes<UndListItemElement>, 'context'> {
  context?: UndListItemElement['context'];
  ref?: Ref<UndListItemElement>;
}

/** An entry of an und-list. */
export function UndListItem(props: UndListItemProps): ReactElement {
  return createElement('und-list-item', props);
}
