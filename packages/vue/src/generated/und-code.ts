// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/code.js';
import type { UndCode as UndCodeElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Inline code. */
export const UndCode = defineComponent({
  name: 'UndCode',
  props: {
    ...nativeListenerProps,
    /** Text color: `default`, `muted` or `inherit` (the surrounding color). */
    tone: { type: String as PropType<UndCodeElement['tone']>, default: undefined },
    /** `inherit` adopts the surrounding font size instead of the code size. */
    size: { type: String as PropType<UndCodeElement['size']>, default: undefined },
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
        'und-code',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
