// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-layout.js';
import type { UndChatLayout as UndChatLayoutElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Scrolling conversation frame with stick-to-bottom, a jump button and a composer region. */
export const UndChatLayout = defineComponent({
  name: 'UndChatLayout',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the message log. */
    label: { type: String as PropType<UndChatLayoutElement['label']>, default: undefined },
    /** Size of the blur behind the composer: `compact`, `balanced` (default) or `spacious`. */
    density: { type: String as PropType<UndChatLayoutElement['density']>, default: undefined },
    /** Text of the jump button. */
    jumpLabel: { type: String as PropType<UndChatLayoutElement['jumpLabel']>, default: undefined },
    /** Text the jump button widens to when new content arrives below the fold. */
    newLabel: { type: String as PropType<UndChatLayoutElement['newLabel']>, default: undefined },
    /** Longest text announced when a streamed message completes (characters). */
    announceMaxLength: { type: Number as PropType<UndChatLayoutElement['announceMaxLength']>, default: undefined },
    /** Turns off the completion announcement (for apps that announce themselves). */
    noAnnounce: { type: Boolean as PropType<UndChatLayoutElement['noAnnounce']>, default: undefined },
  },
  emits: {
    'und-scroll-state': (_event: CustomEvent<{ pinned: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-layout',
        {
          ...defined,
        onUndScrollState: (event: CustomEvent<{ pinned: boolean }>) => emit('und-scroll-state', event),
        },
        slots.default?.(),
      );
    };
  },
});
