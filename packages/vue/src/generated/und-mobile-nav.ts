// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/mobile-nav.js';
import type { UndMobileNav as UndMobileNavElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A menu button with an off-canvas navigation panel. */
export const UndMobileNav = defineComponent({
  name: 'UndMobileNav',
  props: {
    ...nativeListenerProps,
    /** Whether the panel is open. */
    open: { type: Boolean as PropType<UndMobileNavElement['open']>, default: undefined },
    /** The panel title. */
    label: { type: String as PropType<UndMobileNavElement['label']>, default: undefined },
    /** Accessible name of the toggle button (localise it). */
    toggleLabel: { type: String as PropType<UndMobileNavElement['toggleLabel']>, default: undefined },
    /** Accessible name of the panel's close button. */
    closeLabel: { type: String as PropType<UndMobileNavElement['closeLabel']>, default: undefined },
    /** The edge the panel slides from; follows the text direction. Defaults to `end` (the side of the toggle in a top bar, as Astryx). */
    placement: { type: String as PropType<UndMobileNavElement['placement']>, default: undefined },
  },
  emits: {
    'und-open-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-mobile-nav',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<unknown>) => emit('und-open-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
