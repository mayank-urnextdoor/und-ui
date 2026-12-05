'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/nav-icon.js';
import type { UndNavIcon as UndNavIconElement } from '@und-ui/core';

export interface UndNavIconProps
  extends Omit<HTMLAttributes<UndNavIconElement>, 'label'> {
  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  label?: UndNavIconElement['label'];
  ref?: Ref<UndNavIconElement>;
}

/** A round accent-colored container for a navigation logo icon. */
export function UndNavIcon(props: UndNavIconProps): ReactElement {
  return createElement('und-nav-icon', props);
}
