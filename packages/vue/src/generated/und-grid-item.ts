// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/grid-item.js';
import type { UndGridItem as UndGridItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A grid cell with column and row span control. */
export const UndGridItem = defineComponent({
  name: 'UndGridItem',
  props: {
    ...nativeListenerProps,
    /** Columns to span (1 to 12), or `full` for the whole row. */
    span: { type: String as PropType<UndGridItemElement['span']>, default: undefined },
    /** Rows to span (1 to 6). */
    rowSpan: { type: String as PropType<UndGridItemElement['rowSpan']>, default: undefined },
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
        'und-grid-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
