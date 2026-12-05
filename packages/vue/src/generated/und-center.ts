// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/center.js';
import type { UndCenter as UndCenterElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Centers content with a maximum width and gutters. */
export const UndCenter = defineComponent({
  name: 'UndCenter',
  props: {
    ...nativeListenerProps,
    /** Maximum width: `content` (default), `prose`, `wide`, or `none`. */
    max: { type: String as PropType<UndCenterElement['max']>, default: undefined },
    /** Centers each child by its own width instead of stretching it. */
    intrinsic: { type: Boolean as PropType<UndCenterElement['intrinsic']>, default: undefined },
    /** Centers the text too. */
    text: { type: Boolean as PropType<UndCenterElement['text']>, default: undefined },
    /** Astryx flex centering: `both`, `horizontal` or `vertical`. Unset keeps the max-width column. */
    axis: { type: String as PropType<UndCenterElement['axis']>, default: undefined },
    /** An inline flex box that centers its content (both axes unless `axis` says otherwise). */
    inline: { type: Boolean as PropType<UndCenterElement['inline']>, default: undefined },
    /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Replaces the gutter. */
    padding: { type: String as PropType<UndCenterElement['padding']>, default: undefined },
    /** Inline (start and end) padding, a space step. Wins over `padding`. */
    paddingInline: { type: String as PropType<UndCenterElement['paddingInline']>, default: undefined },
    /** Block (top and bottom) padding, a space step. Wins over `padding`. */
    paddingBlock: { type: String as PropType<UndCenterElement['paddingBlock']>, default: undefined },
    /** Inline-start padding, a space step. Wins over `padding-inline`. */
    paddingInlineStart: { type: String as PropType<UndCenterElement['paddingInlineStart']>, default: undefined },
    /** Inline-end padding, a space step. Wins over `padding-inline`. */
    paddingInlineEnd: { type: String as PropType<UndCenterElement['paddingInlineEnd']>, default: undefined },
    /** Block-start padding, a space step. Wins over `padding-block`. */
    paddingBlockStart: { type: String as PropType<UndCenterElement['paddingBlockStart']>, default: undefined },
    /** Block-end padding, a space step. Wins over `padding-block`. */
    paddingBlockEnd: { type: String as PropType<UndCenterElement['paddingBlockEnd']>, default: undefined },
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
        'und-center',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
