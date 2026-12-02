// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/kbd.js';
import type { UndKbd as UndKbdElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A keyboard key. */
export const UndKbd = defineComponent({
  name: 'UndKbd',
  props: {
    ...nativeListenerProps,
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
        'und-kbd',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
