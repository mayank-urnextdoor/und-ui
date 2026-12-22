// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-tokenized-text.js';
import type { UndChatTokenizedText as UndChatTokenizedTextElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Plain text with inline token badges. */
export const UndChatTokenizedText = defineComponent({
  name: 'UndChatTokenizedText',
  props: {
    ...nativeListenerProps,
    /** Runs of text to draw as badges (property, or JSON in the `tokens` attribute). */
    tokens: { type: null as unknown as PropType<UndChatTokenizedTextElement['tokens']>, default: undefined },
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
        'und-chat-tokenized-text',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
