// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/breadcrumb-item.js';
import type { UndBreadcrumbItem as UndBreadcrumbItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A breadcrumb step. */
export const UndBreadcrumbItem = defineComponent({
  name: 'UndBreadcrumbItem',
  props: {
    ...nativeListenerProps,
    /** Turns the item into a menu button. Put `und-menu-item` children with `slot="menu"` inside the item; the label is the trigger. */
    menu: { type: Boolean as PropType<UndBreadcrumbItemElement['menu']>, default: undefined },
    /** Link target. Without it the item renders as plain text. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
    href: { type: String as PropType<UndBreadcrumbItemElement['href']>, default: undefined },
    /** Marks this item as the current page. By default the last item is current. */
    current: { type: Boolean as PropType<UndBreadcrumbItemElement['current']>, default: undefined },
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
        'und-breadcrumb-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
