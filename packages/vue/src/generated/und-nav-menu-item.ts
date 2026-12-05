// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/nav-menu-item.js';
import type { UndNavMenuItem as UndNavMenuItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An item of a navigation menu. */
export const UndNavMenuItem = defineComponent({
  name: 'UndNavMenuItem',
  props: {
    ...nativeListenerProps,
    /** Follows this address when chosen. Only http(s), mailto, tel and relative URLs are followed. */
    href: { type: String as PropType<UndNavMenuItemElement['href']>, default: undefined },
    /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
    target: { type: String as PropType<UndNavMenuItemElement['target']>, default: undefined },
    /** Link relationship. */
    rel: { type: String as PropType<UndNavMenuItemElement['rel']>, default: undefined },
    /** Disables the item. It takes focus but cannot be chosen. */
    disabled: { type: Boolean as PropType<UndNavMenuItemElement['disabled']>, default: undefined },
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
        'und-nav-menu-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
