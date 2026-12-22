// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/side-nav-heading.js';
import type { UndSideNavHeading as UndSideNavHeadingElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A group heading. */
export const UndSideNavHeading = defineComponent({
  name: 'UndSideNavHeading',
  props: {
    ...nativeListenerProps,
    /** Smaller text under a `title` heading (an account name, a plan). */
    subheading: { type: String as PropType<UndSideNavHeadingElement['subheading']>, default: undefined },
    /** Accessible name of the chevron button that opens the `menu` slot. */
    menuLabel: { type: String as PropType<UndSideNavHeadingElement['menuLabel']>, default: undefined },
    /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
    rail: { type: Boolean as PropType<UndSideNavHeadingElement['rail']>, default: undefined },
    /** `group` (default) is a small group label; `title` is the app heading. */
    variant: { type: String as PropType<UndSideNavHeadingElement['variant']>, default: undefined },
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
        'und-side-nav-heading',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
