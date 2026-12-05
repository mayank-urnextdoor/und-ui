'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/avatar-group.js';
import type { UndAvatarGroup as UndAvatarGroupElement } from '@und-ui/core';

export interface UndAvatarGroupProps
  extends Omit<HTMLAttributes<UndAvatarGroupElement>, 'label' | 'max' | 'size' | 'shape' | 'moreLabel'> {
  /** Accessible name of the group, such as "Project members". */
  label?: UndAvatarGroupElement['label'];
  /** Maximum number of avatars shown before the "+N" counter. */
  max?: UndAvatarGroupElement['max'];
  /** Size of the overlap and of the "+N" counter; match it to the avatars. */
  size?: UndAvatarGroupElement['size'];
  /** Corner style of the rings and the "+N" counter; match it to the avatars. */
  shape?: UndAvatarGroupElement['shape'];
  /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
  moreLabel?: UndAvatarGroupElement['moreLabel'];
  ref?: Ref<UndAvatarGroupElement>;
}

/** Overlapping avatars with an overflow counter. */
export function UndAvatarGroup(props: UndAvatarGroupProps): ReactElement {
  return createElement('und-avatar-group', props);
}
