// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/blockquote.js';
import type { UndBlockquote as UndBlockquoteElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A quotation with an optional attribution. */
export const UndBlockquote = defineComponent({
  name: 'UndBlockquote',
  props: {
    ...nativeListenerProps,
    /** URL of the source, set on the `blockquote`. Only http(s), mailto, tel and relative URLs are used; anything else is dropped. */
    cite: { type: String as PropType<UndBlockquoteElement['cite']>, default: undefined },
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
        'und-blockquote',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
