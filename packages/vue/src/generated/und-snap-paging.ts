// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/snap-paging.js';
import type { UndSnapPaging as UndSnapPagingElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A scrolling row that moves one view or one item per flick. */
export const UndSnapPaging = defineComponent({
  name: 'UndSnapPaging',
  props: {
    ...nativeListenerProps,
    /** What one flick moves: `view` lands on the item start nearest one viewport on; `item` moves one item. */
    pages: { type: String as PropType<UndSnapPagingElement['pages']>, default: undefined },
    /** Accessible name of the scrolling row. */
    label: { type: String as PropType<UndSnapPagingElement['label']>, default: undefined },
  },
  emits: {
    'und-page-change': (_event: CustomEvent<{ page: number; pages: number }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-snap-paging',
        {
          ...defined,
        onUndPageChange: (event: CustomEvent<{ page: number; pages: number }>) => emit('und-page-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
