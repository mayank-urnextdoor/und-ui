'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/list.js';
import type { UndList as UndListElement } from '@und-ui/core';

export interface UndListProps
  extends Omit<HTMLAttributes<UndListElement>, 'type' | 'start'> {
  /** Marker kind: bullets, numbers or none. */
  type?: UndListElement['type'];
  /** Number of the first item when `type` is `ordered`. */
  start?: UndListElement['start'];
  ref?: Ref<UndListElement>;
}

/** An ordered, unordered or plain list. */
export function UndList(props: UndListProps): ReactElement {
  return createElement('und-list', props);
}
