// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/list.js';
import type { UndList as UndListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An ordered, unordered or plain list. */
export const UndList = defineComponent({
  name: 'UndList',
  props: {
    ...nativeListenerProps,
    /** Marker kind: bullets, numbers or none. */
    type: { type: String as PropType<UndListElement['type']>, default: undefined },
    /** Number of the first item when `type` is `ordered`. */
    start: { type: Number as PropType<UndListElement['start']>, default: undefined },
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
        'und-list',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
