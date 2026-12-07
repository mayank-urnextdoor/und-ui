// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tab-menu.js';
import type { UndTabMenu as UndTabMenuElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Tab-styled links between pages. */
export const UndTabMenu = defineComponent({
  name: 'UndTabMenu',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the navigation landmark (localise it). */
    label: { type: String as PropType<UndTabMenuElement['label']>, default: undefined },
    /** Layout of the links. */
    orientation: { type: String as PropType<UndTabMenuElement['orientation']>, default: undefined },
    /** Draws a rail under horizontal links (vertical links always have one). */
    divider: { type: Boolean as PropType<UndTabMenuElement['divider']>, default: undefined },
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
        'und-tab-menu',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
