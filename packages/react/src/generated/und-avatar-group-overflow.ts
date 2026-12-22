'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/avatar-group-overflow.js';
import type { UndAvatarGroupOverflow as UndAvatarGroupOverflowElement } from '@und-ui/core';

export interface UndAvatarGroupOverflowProps
  extends Omit<HTMLAttributes<UndAvatarGroupOverflowElement>, 'count' | 'label' | 'interactive'> {
  /** Number of people the group does not show. */
  count?: UndAvatarGroupOverflowElement['count'];
  /** Accessible name; `{count}` is replaced by the count (default `{count} more`). Localize it. */
  label?: UndAvatarGroupOverflowElement['label'];
  /** Renders the counter as a button (listen for `click`). */
  interactive?: UndAvatarGroupOverflowElement['interactive'];
  ref?: Ref<UndAvatarGroupOverflowElement>;
}

/** The "+N" overflow counter of an avatar group. */
export function UndAvatarGroupOverflow(props: UndAvatarGroupOverflowProps): ReactElement {
  return createElement('und-avatar-group-overflow', props);
}
