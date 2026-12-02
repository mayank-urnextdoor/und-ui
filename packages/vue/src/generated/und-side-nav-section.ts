// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/side-nav-section.js';
import type { UndSideNavSection as UndSideNavSectionElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A collapsible group of nav items. */
export const UndSideNavSection = defineComponent({
  name: 'UndSideNavSection',
  props: {
    ...nativeListenerProps,
    /** The text of the section button. */
    label: { type: String as PropType<UndSideNavSectionElement['label']>, default: undefined },
    /** Whether the nested items are shown. */
    expanded: { type: Boolean as PropType<UndSideNavSectionElement['expanded']>, default: undefined },
    /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
    rail: { type: Boolean as PropType<UndSideNavSectionElement['rail']>, default: undefined },
  },
  emits: {
    'und-toggle': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-side-nav-section',
        {
          ...defined,
        onUndToggle: (event: CustomEvent<unknown>) => emit('und-toggle', event),
        },
        slots.default?.(),
      );
    };
  },
});
