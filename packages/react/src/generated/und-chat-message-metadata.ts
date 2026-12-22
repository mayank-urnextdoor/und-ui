'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-message-metadata.js';
import type { UndChatMessageMetadata as UndChatMessageMetadataElement } from '@und-ui/core';

export interface UndChatMessageMetadataProps
  extends Omit<HTMLAttributes<UndChatMessageMetadataElement>, 'timestamp' | 'status' | 'strings' | 'sender'> {
  /** Plain-text time (use the `timestamp` slot for `und-timestamp`). */
  timestamp?: UndChatMessageMetadataElement['timestamp'];
  /** Delivery state, shown with an icon. */
  status?: UndChatMessageMetadataElement['status'];
  /** Overrides for the built-in English strings. */
  strings?: UndChatMessageMetadataElement['strings'];
  /** The sender, read from the enclosing `und-chat-message`. */
  sender?: UndChatMessageMetadataElement['sender'];
  ref?: Ref<UndChatMessageMetadataElement>;
}

/** Timestamp, footer and delivery status under a chat bubble. */
export function UndChatMessageMetadata(props: UndChatMessageMetadataProps): ReactElement {
  return createElement('und-chat-message-metadata', props);
}
