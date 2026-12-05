// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/nav-item.js';
import type { UndNavItem as UndNavItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A navigation link or button row with a current-page state. */
export const UndNavItem = defineComponent({
  name: 'UndNavItem',
  props: {
    ...nativeListenerProps,
    /** Size: `sm`, `md` or `lg` (minimum height 32, 40 or 48px). */
    size: { type: String as PropType<UndNavItemElement['size']>, default: undefined },
    /** Marks the current page (`aria-current="page"`). */
    current: { type: Boolean as PropType<UndNavItemElement['current']>, default: undefined },
    /** Disables the item. A disabled link has no destination. */
    disabled: { type: Boolean as PropType<UndNavItemElement['disabled']>, default: undefined },
    /** Renders a native link. Only http(s), mailto, tel and relative URLs are linked. */
    href: { type: String as PropType<UndNavItemElement['href']>, default: undefined },
    /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
    target: { type: String as PropType<UndNavItemElement['target']>, default: undefined },
    /** Link relationship. */
    rel: { type: String as PropType<UndNavItemElement['rel']>, default: undefined },
    /** Accessible name for an icon-only item. */
    label: { type: String as PropType<UndNavItemElement['label']>, default: undefined },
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
        'und-nav-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
