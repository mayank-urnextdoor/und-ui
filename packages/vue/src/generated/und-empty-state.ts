// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/empty-state.js';
import type { UndEmptyState as UndEmptyStateElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An empty or zero-data placeholder with an icon, text and actions. */
export const UndEmptyState = defineComponent({
  name: 'UndEmptyState',
  props: {
    ...nativeListenerProps,
    /** Heading text (use the `heading` slot for rich content). */
    heading: { type: String as PropType<UndEmptyStateElement['heading']>, default: undefined },
    /** Outline level of the heading, 1 to 6. */
    headingLevel: { type: Number as PropType<UndEmptyStateElement['headingLevel']>, default: undefined },
    /** Tighter spacing and smaller text for a panel, a table cell or a popover; the actions stack. */
    compact: { type: Boolean as PropType<UndEmptyStateElement['compact']>, default: undefined },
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
        'und-empty-state',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
