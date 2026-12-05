'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/avatar.js';
import type { UndAvatar as UndAvatarElement } from '@und-ui/core';

export interface UndAvatarProps
  extends Omit<HTMLAttributes<UndAvatarElement>, 'src' | 'name' | 'size' | 'shape' | 'status' | 'statusLabel' | 'decorative' | 'loading' | 'referrerPolicy'> {
  /** Image URL. Loaded lazily; on error the initials are shown. Only http(s), blob, `data:image/...` and relative URLs are loaded (see `setAllowedUrlSchemes()`). */
  src?: UndAvatarElement['src'];
  /** Name of the person or entity: the accessible name and the source of the initials. */
  name?: UndAvatarElement['name'];
  /** Size of the avatar: `xs` 20px, `sm` 24px, `md` 36px, `lg` 48px, `xl` 128px. */
  size?: UndAvatarElement['size'];
  /** Corner style: `circle`, `rounded` (8px corners) or `square`. */
  shape?: UndAvatarElement['shape'];
  /** Presence indicator. It is part of the accessible name, and each status has its own look besides colour (offline is a hollow ring, busy a minus bar). */
  status?: UndAvatarElement['status'];
  /** Spoken text for `status` (defaults to the status value). Localize it. */
  statusLabel?: UndAvatarElement['statusLabel'];
  /** Hides the avatar from assistive technology (it sits next to a visible name). */
  decorative?: UndAvatarElement['decorative'];
  /** Image loading strategy. */
  loading?: UndAvatarElement['loading'];
  /** Referrer policy for the image request. */
  referrerPolicy?: UndAvatarElement['referrerPolicy'];
  ref?: Ref<UndAvatarElement>;
}

/** Picture, initials or icon for a person. */
export function UndAvatar(props: UndAvatarProps): ReactElement {
  return createElement('und-avatar', props);
}
