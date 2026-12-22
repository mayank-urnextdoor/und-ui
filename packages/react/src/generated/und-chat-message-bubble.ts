'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-message-bubble.js';
import type { UndChatMessageBubble as UndChatMessageBubbleElement } from '@und-ui/core';

export interface UndChatMessageBubbleProps
  extends Omit<HTMLAttributes<UndChatMessageBubbleElement>, 'variant' | 'name' | 'group' | 'width' | 'sender'> {
  /** `filled` (default) or `ghost` (no fill, same alignment padding). */
  variant?: UndChatMessageBubbleElement['variant'];
  /** Text of the name row above the bubble (use the `name` slot for rich content). */
  name?: UndChatMessageBubbleElement['name'];
  /** Position in a run of bubbles from one sender. */
  group?: UndChatMessageBubbleElement['group'];
  /** A fixed bubble width (any CSS length, for example `100%`); lifts the width cap. */
  width?: UndChatMessageBubbleElement['width'];
  /** The sender, read from the enclosing `und-chat-message`. */
  sender?: UndChatMessageBubbleElement['sender'];
  ref?: Ref<UndChatMessageBubbleElement>;
}

/** A chat bubble with an optional name and metadata row. */
export function UndChatMessageBubble(props: UndChatMessageBubbleProps): ReactElement {
  return createElement('und-chat-message-bubble', props);
}
