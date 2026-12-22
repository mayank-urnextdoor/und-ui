// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-message-list.js';
import type { UndChatMessageList as UndChatMessageListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A log of chat messages with density presets. */
export const UndChatMessageList = defineComponent({
  name: 'UndChatMessageList',
  props: {
    ...nativeListenerProps,
    /** Spacing preset for the list and every message in it. */
    density: { type: String as PropType<UndChatMessageListElement['density']>, default: undefined },
    /** Row gap override, a spacing step (`0`, `0.5`, `1` … `10`). */
    gap: { type: String as PropType<UndChatMessageListElement['gap']>, default: undefined },
    /** `bottom` (default) keeps a short conversation next to the composer; `top` starts it at the top. */
    align: { type: String as PropType<UndChatMessageListElement['align']>, default: undefined },
    /** A reply is streaming: the log reports `aria-busy`. */
    streaming: { type: Boolean as PropType<UndChatMessageListElement['streaming']>, default: undefined },
    /** Accessible name of the log. */
    label: { type: String as PropType<UndChatMessageListElement['label']>, default: undefined },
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
        'und-chat-message-list',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
