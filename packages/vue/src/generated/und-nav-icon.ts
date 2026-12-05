// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/nav-icon.js';
import type { UndNavIcon as UndNavIconElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A round accent-colored container for a navigation logo icon. */
export const UndNavIcon = defineComponent({
  name: 'UndNavIcon',
  props: {
    ...nativeListenerProps,
    /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
    label: { type: String as PropType<UndNavIconElement['label']>, default: undefined },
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
        'und-nav-icon',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
