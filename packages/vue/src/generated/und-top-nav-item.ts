// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/top-nav-item.js';
import type { UndTopNavItem as UndTopNavItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A top-level navigation link. */
export const UndTopNavItem = defineComponent({
  name: 'UndTopNavItem',
  props: {
    ...nativeListenerProps,
    /** Link target. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`); anything else renders without `href`. */
    href: { type: String as PropType<UndTopNavItemElement['href']>, default: undefined },
    /** Marks this item as the current page. */
    current: { type: Boolean as PropType<UndTopNavItemElement['current']>, default: undefined },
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
        'und-top-nav-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
