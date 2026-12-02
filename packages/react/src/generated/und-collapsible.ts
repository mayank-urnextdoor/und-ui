'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/collapsible.js';
import type { UndCollapsible as UndCollapsibleElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndCollapsibleProps
  extends Omit<HTMLAttributes<UndCollapsibleElement>, 'open' | 'onUndToggle'> {
  /** Whether the content is shown. */
  open?: UndCollapsibleElement['open'];
  /** The section opened or closed. */
  onUndToggle?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndCollapsibleElement>) => void;
  ref?: Ref<UndCollapsibleElement>;
}

/** One show/hide section built on details and summary. */
export function UndCollapsible(props: UndCollapsibleProps): ReactElement {
  const { onUndToggle, ...rest } = props;
  return createElement('und-collapsible', {
    ...rest,
    'onund-toggle': onUndToggle,
  });
}
