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
    /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`, or a number of pixels such as `240` (the Astryx `minWidth`). */
    min: { type: null as unknown as PropType<UndGridElement['min']>, default: undefined },
    /** Gap between cells, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
    gap: { type: String as PropType<UndGridElement['gap']>, default: undefined },
    /** Gap between rows, a space step. Wins over `gap` for rows. */
    rowGap: { type: String as PropType<UndGridElement['rowGap']>, default: undefined },
    /** Gap between columns, a space step. Wins over `gap` for columns. */
    columnGap: { type: String as PropType<UndGridElement['columnGap']>, default: undefined },
    /** Cross-axis alignment of the items. */
    alignItems: { type: String as PropType<UndGridElement['alignItems']>, default: undefined },
    /** Inline-axis alignment of the items in their cells (the Astryx `justify`). */
    justifyItems: { type: String as PropType<UndGridElement['justifyItems']>, default: undefined },
    /** Back-fills holes left by wide items (visual order may differ from DOM order). */
    dense: { type: Boolean as PropType<UndGridElement['dense']>, default: undefined },
    /** Caps the number of responsive columns (1 to 12). The columns that are present still fill the row, so a single column on a phone is full width. Ignored when `columns` is set. */
    maxColumns: { type: String as PropType<UndGridElement['maxColumns']>, default: undefined },
    /** Responsive tracks: `fit` (default) stretches the items to fill the row, `fill` keeps empty tracks so every column has the same width. */
    repeat: { type: String as PropType<UndGridElement['repeat']>, default: undefined },
    /** Height of every implicit row in pixels (`grid-auto-rows`), for masonry-like layouts with `und-grid-item row-span`. */
    rowHeight: { type: String as PropType<UndGridElement['rowHeight']>, default: undefined },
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
