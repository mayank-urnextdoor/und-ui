// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/top-nav-menu.js';
import type { UndTopNavMenu as UndTopNavMenuElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A navigation item that reveals a panel of links. */
export const UndTopNavMenu = defineComponent({
  name: 'UndTopNavMenu',
  props: {
    ...nativeListenerProps,
    /** Whether the panel is open. */
    open: { type: Boolean as PropType<UndTopNavMenuElement['open']>, default: undefined },
    /** The button label. Use the `label` slot for rich content. */
    label: { type: String as PropType<UndTopNavMenuElement['label']>, default: undefined },
    /** `dropdown` is a small panel under the button; `mega` spans the bar with columns and an optional featured card. */
    variant: { type: String as PropType<UndTopNavMenuElement['variant']>, default: undefined },
  },
  emits: {
    'und-open-change': (_event: CustomEvent<{ open: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-top-nav-menu',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean }>) => emit('und-open-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
