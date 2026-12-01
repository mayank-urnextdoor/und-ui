// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/menu-separator.js';
import type { UndMenuSeparator as UndMenuSeparatorElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A divider between menu items. */
export const UndMenuSeparator = defineComponent({
  name: 'UndMenuSeparator',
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
        'und-menu-separator',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
