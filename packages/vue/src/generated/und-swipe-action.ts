// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/swipe-action.js';
import type { UndSwipeAction as UndSwipeActionElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An action revealed by swiping an `und-swipe` row. */
export const UndSwipeAction = defineComponent({
  name: 'UndSwipeAction',
  props: {
    ...nativeListenerProps,
    /** Color: `accent`, `neutral`, `danger`, `success` or `warning`. */
    variant: { type: String as PropType<UndSwipeActionElement['variant']>, default: undefined },
    /** Disables the action. */
    disabled: { type: Boolean as PropType<UndSwipeActionElement['disabled']>, default: undefined },
    /** Accessible name when the visible label is an icon only. */
    label: { type: String as PropType<UndSwipeActionElement['label']>, default: undefined },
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
        'und-swipe-action',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
