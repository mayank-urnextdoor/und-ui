// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/top-nav-menu-item.js';
import type { UndTopNavMenuItem as UndTopNavMenuItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A titled link with icon and description for a navigation panel. */
export const UndTopNavMenuItem = defineComponent({
  name: 'UndTopNavMenuItem',
  props: {
    ...nativeListenerProps,
    /** Link target. */
    href: { type: String as PropType<UndTopNavMenuItemElement['href']>, default: undefined },
    /** The title (or put text in the default slot). */
    label: { type: String as PropType<UndTopNavMenuItemElement['label']>, default: undefined },
    /** One line under the title. */
    description: { type: String as PropType<UndTopNavMenuItemElement['description']>, default: undefined },
    /** Marks the item as the current page. */
    current: { type: Boolean as PropType<UndTopNavMenuItemElement['current']>, default: undefined },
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
        'und-top-nav-menu-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
