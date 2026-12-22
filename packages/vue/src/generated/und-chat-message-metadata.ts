// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-message-metadata.js';
import type { UndChatMessageMetadata as UndChatMessageMetadataElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Timestamp, footer and delivery status under a chat bubble. */
export const UndChatMessageMetadata = defineComponent({
  name: 'UndChatMessageMetadata',
  props: {
    ...nativeListenerProps,
    /** Plain-text time (use the `timestamp` slot for `und-timestamp`). */
    timestamp: { type: String as PropType<UndChatMessageMetadataElement['timestamp']>, default: undefined },
    /** Delivery state, shown with an icon. */
    status: { type: String as PropType<UndChatMessageMetadataElement['status']>, default: undefined },
    /** Overrides for the built-in English strings. */
    strings: { type: null as unknown as PropType<UndChatMessageMetadataElement['strings']>, default: undefined },
    /** The sender, read from the enclosing `und-chat-message`. */
    sender: { type: String as PropType<UndChatMessageMetadataElement['sender']>, default: undefined },
  },
  emits: {
  },
  setup(props, { slots }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-message-metadata',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
