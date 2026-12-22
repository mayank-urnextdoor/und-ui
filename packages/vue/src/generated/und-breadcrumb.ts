// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/breadcrumb.js';
import type { UndBreadcrumb as UndBreadcrumbElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Shows where the current page sits in the site hierarchy. */
export const UndBreadcrumb = defineComponent({
  name: 'UndBreadcrumb',
  props: {
    ...nativeListenerProps,
    /** Text size and tone: `default` or `supporting` (smaller, secondary). */
    variant: { type: String as PropType<UndBreadcrumbElement['variant']>, default: undefined },
    /** Glyph between the steps: `slash` (default), `chevron`, or any short text such as `→` or `·`. */
    separator: { type: String as PropType<UndBreadcrumbElement['separator']>, default: undefined },
    /** Accessible name of the navigation landmark (localise it). */
    label: { type: String as PropType<UndBreadcrumbElement['label']>, default: undefined },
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
        'und-breadcrumb',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
