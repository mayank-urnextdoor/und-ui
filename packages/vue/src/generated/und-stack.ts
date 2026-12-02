// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/stack.js';
import type { UndStack as UndStackElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Stacks children in a row or column with a consistent gap. */
export const UndStack = defineComponent({
  name: 'UndStack',
  props: {
    ...nativeListenerProps,
    /** Main axis: `column` (vertical) or `row` (horizontal). */
    direction: { type: String as PropType<UndStackElement['direction']>, default: undefined },
    /** Gap between items, a space token step (`0` to `32`, for example `4`). */
    gap: { type: String as PropType<UndStackElement['gap']>, default: undefined },
    /** Cross-axis alignment. */
    alignItems: { type: String as PropType<UndStackElement['alignItems']>, default: undefined },
    /** Main-axis distribution. */
    justifyContent: { type: String as PropType<UndStackElement['justifyContent']>, default: undefined },
    /** Lets items wrap onto further lines. */
    wrap: { type: Boolean as PropType<UndStackElement['wrap']>, default: undefined },
    /** Shrinks to its content instead of filling the line. */
    inline: { type: Boolean as PropType<UndStackElement['inline']>, default: undefined },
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
        'und-stack',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
