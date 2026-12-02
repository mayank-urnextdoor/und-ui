// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/overflow-list.js';
import type { UndOverflowList as UndOverflowListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A row of items with a "+N more" panel for what does not fit. */
export const UndOverflowList = defineComponent({
  name: 'UndOverflowList',
  props: {
    ...nativeListenerProps,
    /** The word after the count on the button ("+3 more"). Localise it; the number is formatted for the page language. */
    moreLabel: { type: String as PropType<UndOverflowListElement['moreLabel']>, default: undefined },
    /** Whether the panel of collapsed items is open. */
    open: { type: Boolean as PropType<UndOverflowListElement['open']>, default: undefined },
    /** Number of collapsed items. */
    count: { type: Number as PropType<UndOverflowListElement['count']>, default: undefined },
  },
  emits: {
    'und-overflow-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-overflow-list',
        {
          ...defined,
        onUndOverflowChange: (event: CustomEvent<unknown>) => emit('und-overflow-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
