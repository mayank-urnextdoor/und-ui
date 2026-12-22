// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-message.js';
import type { UndChatMessage as UndChatMessageElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A chat message bubble with author, time, status, tool calls and sources. */
export const UndChatMessage = defineComponent({
  name: 'UndChatMessage',
  props: {
    ...nativeListenerProps,
    /** Who the message is from. System messages are centred and muted. */
    variant: { type: String as PropType<UndChatMessageElement['variant']>, default: undefined },
    /** Alias of `variant` (the Astryx name): who the message is from. */
    sender: { type: String as PropType<UndChatMessageElement['sender']>, default: undefined },
    /** Name shown above a composed message. */
    name: { type: String as PropType<UndChatMessageElement['name']>, default: undefined },
    /** Spacing preset; inherits the list's when unset. */
    density: { type: String as PropType<UndChatMessageElement['density']>, default: undefined },
    /** Display name of the author, shown in the metadata row after the time. */
    author: { type: String as PropType<UndChatMessageElement['author']>, default: undefined },
    /** When the message was sent: an ISO 8601 string or epoch milliseconds. Formatted with `Intl.DateTimeFormat` in the page language. */
    time: { type: null as unknown as PropType<UndChatMessageElement['time']>, default: undefined },
    /** Delivery state, shown with an icon next to the time. */
    status: { type: String as PropType<UndChatMessageElement['status']>, default: undefined },
    /** Message text. Use `appendText()` to add streamed chunks. */
    text: { type: String as PropType<UndChatMessageElement['text']>, default: undefined },
    /** `markdown` renders safe Markdown, `plain` keeps the text as typed; `auto` (default) is `plain` for user messages and `markdown` for the rest. */
    format: { type: String as PropType<UndChatMessageElement['format']>, default: undefined },
    /** `filled` (default) draws the bubble; `ghost` keeps the padding without a background, for long answers that read better as page text. */
    bubble: { type: String as PropType<UndChatMessageElement['bubble']>, default: undefined },
    /** Position in a run of consecutive messages from the same sender: tightens the sender-side corners so the bubbles read as one group. */
    group: { type: String as PropType<UndChatMessageElement['group']>, default: undefined },
    /** System messages only: draws a rule on both sides (a date separator). */
    divider: { type: Boolean as PropType<UndChatMessageElement['divider']>, default: undefined },
    /** The message is still arriving: shows a typing indicator, then a cursor. */
    streaming: { type: Boolean as PropType<UndChatMessageElement['streaming']>, default: undefined },
    /** Sources listed under the message (links go through the URL allowlist). */
    citations: { type: null as unknown as PropType<UndChatMessageElement['citations']>, default: undefined },
    /** Tool calls listed under the message; calls with input or output expand. */
    toolCalls: { type: null as unknown as PropType<UndChatMessageElement['toolCalls']>, default: undefined },
    /** Overrides for the built-in English strings. */
    strings: { type: null as unknown as PropType<UndChatMessageElement['strings']>, default: undefined },
  },
  emits: {
    'und-message-streaming': (_event: CustomEvent<{ streaming: boolean }>) => true,
    'und-message-complete': (_event: CustomEvent<{ author: string, text: string }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-message',
        {
          ...defined,
        onUndMessageStreaming: (event: CustomEvent<{ streaming: boolean }>) => emit('und-message-streaming', event),
        onUndMessageComplete: (event: CustomEvent<{ author: string, text: string }>) => emit('und-message-complete', event),
        },
        slots.default?.(),
      );
    };
  },
});
