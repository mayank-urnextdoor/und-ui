// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-composer-drawer.js';
import type { UndChatComposerDrawer as UndChatComposerDrawerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Collapsible panel tucked behind the top of a chat composer. */
export const UndChatComposerDrawer = defineComponent({
  name: 'UndChatComposerDrawer',
  props: {
    ...nativeListenerProps,
    /** Number of items; makes the drawer collapsible and shows in the summary. */
    count: { type: Number as PropType<UndChatComposerDrawerElement['count']>, default: undefined },
    /** What the items are ("Attachments"), for the summary and the handle's name. */
    label: { type: String as PropType<UndChatComposerDrawerElement['label']>, default: undefined },
    /** The drawer is collapsed to its summary. */
    collapsed: { type: Boolean as PropType<UndChatComposerDrawerElement['collapsed']>, default: undefined },
  },
  emits: {
    'und-toggle': (_event: CustomEvent<{ collapsed: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-composer-drawer',
        {
          ...defined,
        onUndToggle: (event: CustomEvent<{ collapsed: boolean }>) => emit('und-toggle', event),
        },
        slots.default?.(),
      );
    };
  },
});
