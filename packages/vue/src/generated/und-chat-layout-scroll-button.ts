// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-layout-scroll-button.js';
import type { UndChatLayoutScrollButton as UndChatLayoutScrollButtonElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Floating scroll-to-bottom button that widens with a label. */
export const UndChatLayoutScrollButton = defineComponent({
  name: 'UndChatLayoutScrollButton',
  props: {
    ...nativeListenerProps,
    /** Shows the button (the reader scrolled away from the latest message). */
    visible: { type: Boolean as PropType<UndChatLayoutScrollButtonElement['visible']>, default: undefined },
    /** Visible text; widens the button (for example "New messages"). */
    label: { type: String as PropType<UndChatLayoutScrollButtonElement['label']>, default: undefined },
    /** Accessible name without a label. */
    scrollLabel: { type: String as PropType<UndChatLayoutScrollButtonElement['scrollLabel']>, default: undefined },
  },
  emits: {
    'und-scroll-bottom': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-layout-scroll-button',
        {
          ...defined,
        onUndScrollBottom: (event: CustomEvent<unknown>) => emit('und-scroll-bottom', event),
        },
        slots.default?.(),
      );
    };
  },
});
