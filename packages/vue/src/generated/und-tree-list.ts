// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tree-list.js';
import type { UndTreeList as UndTreeListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A hierarchical list with expandable branches and selection. */
export const UndTreeList = defineComponent({
  name: 'UndTreeList',
  props: {
    ...nativeListenerProps,
    /** `line-guides` (default) draws a hairline under each parent's chevron; `no-guides` leaves the nested items without one. */
    variant: { type: String as PropType<UndTreeListElement['variant']>, default: undefined },
    /** Accessible name of the tree (localise it). */
    label: { type: String as PropType<UndTreeListElement['label']>, default: undefined },
    /** `single` keeps one selected item, `multiple` allows many, `none` turns selection off (items are only expanded and activated). */
    selection: { type: String as PropType<UndTreeListElement['selection']>, default: undefined },
    /** Row height: `compact` (4 px row padding), `balanced` (8 px, default) or `spacious` (12 px). */
    density: { type: String as PropType<UndTreeListElement['density']>, default: undefined },
    /** The values of the selected items. Setting it selects the items with those values. */
    value: { type: null as unknown as PropType<UndTreeListElement['value']>, default: undefined },
  },
  emits: {
    'und-select': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-tree-list',
        {
          ...defined,
        onUndSelect: (event: CustomEvent<unknown>) => emit('und-select', event),
        },
        slots.default?.(),
      );
    };
  },
});
