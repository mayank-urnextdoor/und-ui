'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/comment-pin.js';
import type { UndCommentPin as UndCommentPinElement } from '@und-ui/core';

export interface UndCommentPinProps
  extends Omit<HTMLAttributes<UndCommentPinElement>, 'label' | 'size' | 'threadCount' | 'unreadCount' | 'highlighted' | 'disabled' | 'participants'> {
  /** Accessible name of the button and its tooltip ("Open comment from Maya Chen"). */
  label?: UndCommentPinElement['label'];
  /** Pin height: `sm` 28px (default), `md` 32px, `lg` 36px. */
  size?: UndCommentPinElement['size'];
  /** Threads this pin stands for; above one, the grouped look with the total. */
  threadCount?: UndCommentPinElement['threadCount'];
  /** Threads with unread activity; above zero, an accent dot (capped at `thread-count`). */
  unreadCount?: UndCommentPinElement['unreadCount'];
  /** Draws the pin as the current target (a 2px accent ring). Visual only. */
  highlighted?: UndCommentPinElement['highlighted'];
  /** Makes the pin unavailable (it stays focusable and is announced as disabled). */
  disabled?: UndCommentPinElement['disabled'];
  /** Participants, lead first; when unset, the `und-avatar` children are read. */
  participants?: UndCommentPinElement['participants'];
  ref?: Ref<UndCommentPinElement>;
}

/** A speech-bubble button that marks a comment thread. */
export function UndCommentPin(props: UndCommentPinProps): ReactElement {
  return createElement('und-comment-pin', props);
}
