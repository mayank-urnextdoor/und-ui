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
    /** Main axis: `column` (default) or `vertical`, `row` or `horizontal`. */
    direction: { type: String as PropType<UndStackElement['direction']>, default: undefined },
    /** Gap between items, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
    gap: { type: String as PropType<UndStackElement['gap']>, default: undefined },
    /** Cross-axis alignment. */
    alignItems: { type: String as PropType<UndStackElement['alignItems']>, default: undefined },
    /** Main-axis distribution. */
    justifyContent: { type: String as PropType<UndStackElement['justifyContent']>, default: undefined },
    /** Horizontal alignment whatever the direction: the main axis of a row (`start`, `center`, `end`, `between`, `around`, `evenly`), the cross axis of a column (`start`, `center`, `end`, `stretch`). Wins over `align-items` and `justify-content`. */
    hAlign: { type: String as PropType<UndStackElement['hAlign']>, default: undefined },
    /** Vertical alignment whatever the direction: the cross axis of a row (`start`, `center`, `end`, `stretch`), the main axis of a column (`start`, `center`, `end`, `between`, `around`, `evenly`). */
    vAlign: { type: String as PropType<UndStackElement['vAlign']>, default: undefined },
    /** Lets items wrap onto further lines. A bare attribute wraps; the values `wrap`, `wrap-reverse` and `nowrap` are accepted too. */
    wrap: { type: null as unknown as PropType<UndStackElement['wrap']>, default: undefined },
    /** Shrinks to its content instead of filling the line. */
    inline: { type: Boolean as PropType<UndStackElement['inline']>, default: undefined },
    /** Scrolls its own overflow (`overflow: auto`). Give it a size, and an `aria-label` plus `tabindex="0"` when the content has nothing focusable. */
    scrollable: { type: Boolean as PropType<UndStackElement['scrollable']>, default: undefined },
    /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). */
    padding: { type: String as PropType<UndStackElement['padding']>, default: undefined },
    /** Inline (start and end) padding, a space step. Wins over `padding`. */
    paddingInline: { type: String as PropType<UndStackElement['paddingInline']>, default: undefined },
    /** Block (top and bottom) padding, a space step. Wins over `padding`. */
    paddingBlock: { type: String as PropType<UndStackElement['paddingBlock']>, default: undefined },
    /** Inline-start padding, a space step. Wins over `padding-inline`. */
    paddingInlineStart: { type: String as PropType<UndStackElement['paddingInlineStart']>, default: undefined },
    /** Inline-end padding, a space step. Wins over `padding-inline`. */
    paddingInlineEnd: { type: String as PropType<UndStackElement['paddingInlineEnd']>, default: undefined },
    /** Block-start padding, a space step. Wins over `padding-block`. */
    paddingBlockStart: { type: String as PropType<UndStackElement['paddingBlockStart']>, default: undefined },
    /** Block-end padding, a space step. Wins over `padding-block`. */
    paddingBlockEnd: { type: String as PropType<UndStackElement['paddingBlockEnd']>, default: undefined },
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
