'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-message.js';
import type { UndChatMessage as UndChatMessageElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatMessageProps
  extends Omit<HTMLAttributes<UndChatMessageElement>, 'variant' | 'sender' | 'name' | 'density' | 'author' | 'time' | 'status' | 'text' | 'format' | 'bubble' | 'group' | 'divider' | 'streaming' | 'citations' | 'toolCalls' | 'strings' | 'onUndMessageStreaming' | 'onUndMessageComplete'> {
  /** Who the message is from. System messages are centred and muted. */
  variant?: UndChatMessageElement['variant'];
  /** Alias of `variant` (the Astryx name): who the message is from. */
  sender?: UndChatMessageElement['sender'];
  /** Name shown above a composed message. */
  name?: UndChatMessageElement['name'];
  /** Spacing preset; inherits the list's when unset. */
  density?: UndChatMessageElement['density'];
  /** Display name of the author, shown in the metadata row after the time. */
  author?: UndChatMessageElement['author'];
  /** When the message was sent: an ISO 8601 string or epoch milliseconds. Formatted with `Intl.DateTimeFormat` in the page language. */
  time?: UndChatMessageElement['time'];
  /** Delivery state, shown with an icon next to the time. */
  status?: UndChatMessageElement['status'];
  /** Message text. Use `appendText()` to add streamed chunks. */
  text?: UndChatMessageElement['text'];
  /** `markdown` renders safe Markdown, `plain` keeps the text as typed; `auto` (default) is `plain` for user messages and `markdown` for the rest. */
  format?: UndChatMessageElement['format'];
  /** `filled` (default) draws the bubble; `ghost` keeps the padding without a background, for long answers that read better as page text. */
  bubble?: UndChatMessageElement['bubble'];
  /** Position in a run of consecutive messages from the same sender: tightens the sender-side corners so the bubbles read as one group. */
  group?: UndChatMessageElement['group'];
  /** System messages only: draws a rule on both sides (a date separator). */
  divider?: UndChatMessageElement['divider'];
  /** The message is still arriving: shows a typing indicator, then a cursor. */
  streaming?: UndChatMessageElement['streaming'];
  /** Sources listed under the message (links go through the URL allowlist). */
  citations?: UndChatMessageElement['citations'];
  /** Tool calls listed under the message; calls with input or output expand. */
  toolCalls?: UndChatMessageElement['toolCalls'];
  /** Overrides for the built-in English strings. */
  strings?: UndChatMessageElement['strings'];
  /** `streaming` changed. */
  onUndMessageStreaming?: (event: UndEvent<CustomEvent<{ streaming: boolean }>, UndChatMessageElement>) => void;
  /** Streaming finished. */
  onUndMessageComplete?: (event: UndEvent<CustomEvent<{ author: string, text: string }>, UndChatMessageElement>) => void;
  ref?: Ref<UndChatMessageElement>;
}

/** A chat message bubble with author, time, status, tool calls and sources. */
export function UndChatMessage(props: UndChatMessageProps): ReactElement {
  const { onUndMessageStreaming, onUndMessageComplete, ...rest } = props;
  return createElement('und-chat-message', {
    ...rest,
    'onund-message-streaming': onUndMessageStreaming,
    'onund-message-complete': onUndMessageComplete,
  });
}
