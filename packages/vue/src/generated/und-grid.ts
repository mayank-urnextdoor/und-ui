// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/grid.js';
import type { UndGrid as UndGridElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A responsive grid with a minimum column width or a fixed column count. */
export const UndGrid = defineComponent({
  name: 'UndGrid',
  props: {
    ...nativeListenerProps,
    /** A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`. */
    columns: { type: String as PropType<UndGridElement['columns']>, default: undefined },
    /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`. */
    min: { type: String as PropType<UndGridElement['min']>, default: undefined },
    /** Gap between cells, a space token step (`0` to `32`). */
    gap: { type: String as PropType<UndGridElement['gap']>, default: undefined },
    /** Cross-axis alignment of the items. */
    alignItems: { type: String as PropType<UndGridElement['alignItems']>, default: undefined },
    /** Back-fills holes left by wide items (visual order may differ from DOM order). */
    dense: { type: Boolean as PropType<UndGridElement['dense']>, default: undefined },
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
        'und-grid',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
