// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-message-bubble.js';
import type { UndChatMessageBubble as UndChatMessageBubbleElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A chat bubble with an optional name and metadata row. */
export const UndChatMessageBubble = defineComponent({
  name: 'UndChatMessageBubble',
  props: {
    ...nativeListenerProps,
    /** `filled` (default) or `ghost` (no fill, same alignment padding). */
    variant: { type: String as PropType<UndChatMessageBubbleElement['variant']>, default: undefined },
    /** Text of the name row above the bubble (use the `name` slot for rich content). */
    name: { type: String as PropType<UndChatMessageBubbleElement['name']>, default: undefined },
    /** Position in a run of bubbles from one sender. */
    group: { type: String as PropType<UndChatMessageBubbleElement['group']>, default: undefined },
    /** A fixed bubble width (any CSS length, for example `100%`); lifts the width cap. */
    width: { type: String as PropType<UndChatMessageBubbleElement['width']>, default: undefined },
    /** The sender, read from the enclosing `und-chat-message`. */
    sender: { type: String as PropType<UndChatMessageBubbleElement['sender']>, default: undefined },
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
        'und-chat-message-bubble',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
