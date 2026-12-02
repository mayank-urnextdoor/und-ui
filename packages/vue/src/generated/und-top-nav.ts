// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/top-nav.js';
import type { UndTopNav as UndTopNavElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A horizontal site navigation bar with dropdown and mega menus. */
export const UndTopNav = defineComponent({
  name: 'UndTopNav',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the navigation landmark (localise it). */
    label: { type: String as PropType<UndTopNavElement['label']>, default: undefined },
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
        'und-top-nav',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
