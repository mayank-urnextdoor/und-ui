// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-system-message.js';
import type { UndChatSystemMessage as UndChatSystemMessageElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A centred system notice or date divider in a chat. */
export const UndChatSystemMessage = defineComponent({
  name: 'UndChatSystemMessage',
  props: {
    ...nativeListenerProps,
    /** `default` or `divider`. */
    variant: { type: String as PropType<UndChatSystemMessageElement['variant']>, default: undefined },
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
        'und-chat-system-message',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
