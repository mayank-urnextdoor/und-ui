// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/menu-group.js';
import type { UndMenuGroup as UndMenuGroupElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A labelled group of menu items. */
export const UndMenuGroup = defineComponent({
  name: 'UndMenuGroup',
  props: {
    ...nativeListenerProps,
    /** The group label, shown above the items and used as the group's name. */
    label: { type: String as PropType<UndMenuGroupElement['label']>, default: undefined },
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
        'und-menu-group',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
