// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-tool-calls.js';
import type { UndChatToolCalls as UndChatToolCallsElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Collapsible rows of agent tool calls with status, target and stats. */
export const UndChatToolCalls = defineComponent({
  name: 'UndChatToolCalls',
  props: {
    ...nativeListenerProps,
    /** The calls, oldest first (property, or JSON in the `calls` attribute). */
    calls: { type: null as unknown as PropType<UndChatToolCallsElement['calls']>, default: undefined },
    /** Group header text (default "{count} tool calls"). */
    label: { type: String as PropType<UndChatToolCallsElement['label']>, default: undefined },
    /** The group starts (or is) expanded. */
    expanded: { type: Boolean as PropType<UndChatToolCallsElement['expanded']>, default: undefined },
    /** Overrides for the built-in English strings. */
    strings: { type: null as unknown as PropType<UndChatToolCallsElement['strings']>, default: undefined },
  },
  emits: {
    'und-toggle': (_event: CustomEvent<{ expanded: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-tool-calls',
        {
          ...defined,
        onUndToggle: (event: CustomEvent<{ expanded: boolean }>) => emit('und-toggle', event),
        },
        slots.default?.(),
      );
    };
  },
});
