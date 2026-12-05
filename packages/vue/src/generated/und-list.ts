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
    /** Marker shape: `disc`, `circle` or `square` bullets for an unordered list; `decimal`, `lower-alpha` or `lower-roman` counters for an ordered one. Unset: `disc` and `decimal`. */
    marker: { type: String as PropType<UndListElement['marker']>, default: undefined },
    /** Row height: `compact`, `balanced` (default) or `spacious`. */
    density: { type: String as PropType<UndListElement['density']>, default: undefined },
    /** Where the row text sits: `padded` (default) inside the row padding, `flush` on the list's edge, `outset` on the edge with row fills reaching past it. */
    edge: { type: String as PropType<UndListElement['edge']>, default: undefined },
    /** Draws a rule between rows. */
    dividers: { type: Boolean as PropType<UndListElement['dividers']>, default: undefined },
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
