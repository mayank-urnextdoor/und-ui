// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/side-nav-item.js';
import type { UndSideNavItem as UndSideNavItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A navigation link. */
export const UndSideNavItem = defineComponent({
  name: 'UndSideNavItem',
  props: {
    ...nativeListenerProps,
    /** Link target. Without it the item renders as a button. */
    href: { type: String as PropType<UndSideNavItemElement['href']>, default: undefined },
    /** Marks the item as the current page (`aria-current="page"`). */
    current: { type: Boolean as PropType<UndSideNavItemElement['current']>, default: undefined },
    /** Disables the item. */
    disabled: { type: Boolean as PropType<UndSideNavItemElement['disabled']>, default: undefined },
    /** Accessible name when it differs from the text content (icon-only items). */
    label: { type: String as PropType<UndSideNavItemElement['label']>, default: undefined },
    /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
    target: { type: String as PropType<UndSideNavItemElement['target']>, default: undefined },
    /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
    rail: { type: Boolean as PropType<UndSideNavItemElement['rail']>, default: undefined },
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
        'und-side-nav-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
