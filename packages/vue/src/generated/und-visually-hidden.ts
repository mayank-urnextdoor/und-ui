// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/visually-hidden.js';
import type { UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Screen-reader-only content. */
export const UndVisuallyHidden = defineComponent({
  name: 'UndVisuallyHidden',
  props: {
    ...nativeListenerProps,
    /** Show the content while something inside it has focus (skip links). */
    focusable: { type: Boolean as PropType<UndVisuallyHiddenElement['focusable']>, default: undefined },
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
        'und-visually-hidden',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
