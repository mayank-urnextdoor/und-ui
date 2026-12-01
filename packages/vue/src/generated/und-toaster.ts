// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/toaster.js';
import type { UndToaster as UndToasterElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** The region that shows toast notifications. */
export const UndToaster = defineComponent({
  name: 'UndToaster',
  props: {
    ...nativeListenerProps,
    /** Corner or edge of the viewport where toasts appear. */
    placement: { type: String as PropType<UndToasterElement['placement']>, default: undefined },
    /** Accessible name of the region. */
    label: { type: String as PropType<UndToasterElement['label']>, default: undefined },
    /** Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to the newest toast. Set it to an empty string to turn it off. */
    hotkey: { type: String as PropType<UndToasterElement['hotkey']>, default: undefined },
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
        'und-toaster',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
