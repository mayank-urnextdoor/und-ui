// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/top-nav-heading.js';
import type { UndTopNavHeading as UndTopNavHeadingElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A navigation bar heading with an optional logo. */
export const UndTopNavHeading = defineComponent({
  name: 'UndTopNavHeading',
  props: {
    ...nativeListenerProps,
    /** Link target of the whole heading. */
    href: { type: String as PropType<UndTopNavHeadingElement['href']>, default: undefined },
    /** The heading text (or put text in the default slot). */
    heading: { type: String as PropType<UndTopNavHeadingElement['heading']>, default: undefined },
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
        'und-top-nav-heading',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
