'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/top-nav.js';
import type { UndTopNav as UndTopNavElement } from '@und-ui/core';

export interface UndTopNavProps
  extends Omit<HTMLAttributes<UndTopNavElement>, 'label'> {
  /** Accessible name of the navigation landmark (localise it). */
  label?: UndTopNavElement['label'];
  ref?: Ref<UndTopNavElement>;
}

/** A horizontal site navigation bar with dropdown and mega menus. */
export function UndTopNav(props: UndTopNavProps): ReactElement {
  return createElement('und-top-nav', props);
}
