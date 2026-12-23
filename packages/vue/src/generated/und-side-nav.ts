// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/side-nav.js';
import type { UndSideNav as UndSideNavElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Vertical navigation with sections and a collapsible rail. */
export const UndSideNav = defineComponent({
  name: 'UndSideNav',
  props: {
    ...nativeListenerProps,
    /** Set by `und-app-shell` while the nav is shown in its narrow-layout drawer: the nav fills the panel and its `title` heading moves to the drawer header. */
    inDrawer: { type: Boolean as PropType<UndSideNavElement['inDrawer']>, default: undefined },
    /** Accessible name of the navigation landmark (localise it). */
    label: { type: String as PropType<UndSideNavElement['label']>, default: undefined },
    /** Collapsed to an icon rail. */
    collapsed: { type: Boolean as PropType<UndSideNavElement['collapsed']>, default: undefined },
    /** Shows the button that collapses and expands the nav. */
    collapsible: { type: Boolean as PropType<UndSideNavElement['collapsible']>, default: undefined },
    /** Name of the collapse button while the nav is expanded. */
    collapseLabel: { type: String as PropType<UndSideNavElement['collapseLabel']>, default: undefined },
    /** Name of the collapse button while the nav is collapsed. */
    expandLabel: { type: String as PropType<UndSideNavElement['expandLabel']>, default: undefined },
  },
  emits: {
    'und-collapse-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-side-nav',
        {
          ...defined,
        onUndCollapseChange: (event: CustomEvent<unknown>) => emit('und-collapse-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
