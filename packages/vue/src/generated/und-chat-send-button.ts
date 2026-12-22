// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-send-button.js';
import type { UndChatSendButton as UndChatSendButtonElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Round send / stop-generating button for a chat composer. */
export const UndChatSendButton = defineComponent({
  name: 'UndChatSendButton',
  props: {
    ...nativeListenerProps,
    /** Shows the stop-generating button instead of send. */
    stop: { type: Boolean as PropType<UndChatSendButtonElement['stop']>, default: undefined },
    /** Disables the send button (the stop button stays usable). */
    disabled: { type: Boolean as PropType<UndChatSendButtonElement['disabled']>, default: undefined },
    /** `md` (default, 32px) or `sm`. */
    size: { type: String as PropType<UndChatSendButtonElement['size']>, default: undefined },
    /** Accessible name of the send button. */
    sendLabel: { type: String as PropType<UndChatSendButtonElement['sendLabel']>, default: undefined },
    /** Accessible name of the stop button. */
    stopLabel: { type: String as PropType<UndChatSendButtonElement['stopLabel']>, default: undefined },
  },
  emits: {
    'und-send': (_event: CustomEvent<unknown>) => true,
    'und-stop': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-send-button',
        {
          ...defined,
        onUndSend: (event: CustomEvent<unknown>) => emit('und-send', event),
        onUndStop: (event: CustomEvent<unknown>) => emit('und-stop', event),
        },
        slots.default?.(),
      );
    };
  },
});
