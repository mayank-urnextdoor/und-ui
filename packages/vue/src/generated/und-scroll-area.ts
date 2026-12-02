// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/scroll-area.js';
import type { UndScrollArea as UndScrollAreaElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A scroll container that is focusable when it overflows, with edge fades. */
export const UndScrollArea = defineComponent({
  name: 'UndScrollArea',
  props: {
    ...nativeListenerProps,
    /** Scroll direction: `vertical` (default), `horizontal`, or `both`. Edge fades follow the main axis (the block axis for `both`). */
    orientation: { type: String as PropType<UndScrollAreaElement['orientation']>, default: undefined },
    /** Accessible name. With it, an overflowing area is exposed as a region landmark. */
    label: { type: String as PropType<UndScrollAreaElement['label']>, default: undefined },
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
        'und-scroll-area',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
