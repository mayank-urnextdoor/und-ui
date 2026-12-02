// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tree-item.js';
import type { UndTreeItem as UndTreeItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A node in a tree list. */
export const UndTreeItem = defineComponent({
  name: 'UndTreeItem',
  props: {
    ...nativeListenerProps,
    /** Identifies the item in `und-select` events. Defaults to its label text. */
    value: { type: String as PropType<UndTreeItemElement['value']>, default: undefined },
    /** Whether the branch is open. */
    expanded: { type: Boolean as PropType<UndTreeItemElement['expanded']>, default: undefined },
    /** Whether the item is selected (see `selection` on the tree). */
    selected: { type: Boolean as PropType<UndTreeItemElement['selected']>, default: undefined },
    /** Disables the item: it is skipped by the arrow keys and cannot be selected. */
    disabled: { type: Boolean as PropType<UndTreeItemElement['disabled']>, default: undefined },
    /** The item has children that are not in the DOM yet. Opening it fires `und-load-children`. */
    lazy: { type: Boolean as PropType<UndTreeItemElement['lazy']>, default: undefined },
    /** Children are loading: shows a spinner and sets `aria-busy`. Set by the element when it asks for children; clear it when they arrive or fail. */
    loading: { type: Boolean as PropType<UndTreeItemElement['loading']>, default: undefined },
  },
  emits: {
    'und-expand-change': (_event: CustomEvent<unknown>) => true,
    'und-load-children': (_event: CustomEvent<{ value: string }>) => true,
    'und-activate': (_event: CustomEvent<{ value: string }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-tree-item',
        {
          ...defined,
        onUndExpandChange: (event: CustomEvent<unknown>) => emit('und-expand-change', event),
        onUndLoadChildren: (event: CustomEvent<{ value: string }>) => emit('und-load-children', event),
        onUndActivate: (event: CustomEvent<{ value: string }>) => emit('und-activate', event),
        },
        slots.default?.(),
      );
    };
  },
});
