// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/table.js';
import type { UndTable as UndTableElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A styled native table with responsive overflow and sortable headers. */
export const UndTable = defineComponent({
  name: 'UndTable',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the scroll region. Defaults to the caption text. */
    label: { type: String as PropType<UndTableElement['label']>, default: undefined },
    /** Cell spacing. */
    density: { type: String as PropType<UndTableElement['density']>, default: undefined },
    /** Shades every other body row. */
    striped: { type: Boolean as PropType<UndTableElement['striped']>, default: undefined },
    /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
    stickyHeader: { type: Boolean as PropType<UndTableElement['stickyHeader']>, default: undefined },
    /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
    sortMessage: { type: String as PropType<UndTableElement['sortMessage']>, default: undefined },
    /** Word used for `{direction}` when sorting ascending. */
    ascendingLabel: { type: String as PropType<UndTableElement['ascendingLabel']>, default: undefined },
    /** Word used for `{direction}` when sorting descending. */
    descendingLabel: { type: String as PropType<UndTableElement['descendingLabel']>, default: undefined },
  },
  emits: {
    'und-sort': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-table',
        {
          ...defined,
        onUndSort: (event: CustomEvent<unknown>) => emit('und-sort', event),
        },
        slots.default?.(),
      );
    };
  },
});
