// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/overflow-list.js';
import type { UndOverflowList as UndOverflowListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A row of items with a "+N more" panel for what does not fit. */
export const UndOverflowList = defineComponent({
  name: 'UndOverflowList',
  props: {
    ...nativeListenerProps,
    /** Wrap items across up to this many rows before collapsing the rest (rows of equal height). 1 keeps one line. */
    maxRows: { type: Number as PropType<UndOverflowListElement['maxRows']>, default: undefined },
    /** Show at most this many items even when more fit; the rest collapse. */
    maxVisible: { type: Number as PropType<UndOverflowListElement['maxVisible']>, default: undefined },
    /** Which end items collapse from: `end` (default) or `start` (the button then comes first). */
    collapseFrom: { type: String as PropType<UndOverflowListElement['collapseFrom']>, default: undefined },
    /** How the button reads: `more` ("+N more", default), `count` (a "+N" chip, for tags) or `menu` ("+N" and a chevron, for toolbars). The accessible name always includes `more-label`. */
    indicator: { type: String as PropType<UndOverflowListElement['indicator']>, default: undefined },
    /** The word after the count on the button ("+3 more"). Localise it; the number is formatted for the page language. */
    moreLabel: { type: String as PropType<UndOverflowListElement['moreLabel']>, default: undefined },
    /** Whether the panel of collapsed items is open. */
    open: { type: Boolean as PropType<UndOverflowListElement['open']>, default: undefined },
  },
  emits: {
    'und-overflow-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-overflow-list',
        {
          ...defined,
        onUndOverflowChange: (event: CustomEvent<unknown>) => emit('und-overflow-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
