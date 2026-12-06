// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/nav-menu.js';
import type { UndNavMenu as UndNavMenuElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A vertical menu of navigation items for a heading popover. */
export const UndNavMenu = defineComponent({
  name: 'UndNavMenu',
  props: {
    ...nativeListenerProps,
    /** Size: `sm` (160px), `md` (200px) or `lg` (240px) minimum width. The items take their padding from it. */
    size: { type: String as PropType<UndNavMenuElement['size']>, default: undefined },
    /** Accessible name of the menu, when its heading does not name it through `aria-labelledby`. */
    label: { type: String as PropType<UndNavMenuElement['label']>, default: undefined },
    /** A short heading shown above the items. It also names the menu when `label` is not set. Use the `heading` slot for rich content. */
    heading: { type: String as PropType<UndNavMenuElement['heading']>, default: undefined },
  },
  emits: {
    'und-close': (_event: CustomEvent<{ reason: 'select' | 'escape' }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-nav-menu',
        {
          ...defined,
        onUndClose: (event: CustomEvent<{ reason: 'select' | 'escape' }>) => emit('und-close', event),
        },
        slots.default?.(),
      );
    };
  },
});
