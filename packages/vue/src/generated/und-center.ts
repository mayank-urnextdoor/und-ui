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
