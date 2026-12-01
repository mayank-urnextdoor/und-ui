'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/menu-group.js';
import type { UndMenuGroup as UndMenuGroupElement } from '@und-ui/core';

export interface UndMenuGroupProps
  extends Omit<HTMLAttributes<UndMenuGroupElement>, 'label'> {
  /** The group label, shown above the items and used as the group's name. */
  label?: UndMenuGroupElement['label'];
  ref?: Ref<UndMenuGroupElement>;
}

/** A labelled group of menu items. */
export function UndMenuGroup(props: UndMenuGroupProps): ReactElement {
  return createElement('und-menu-group', props);
}
