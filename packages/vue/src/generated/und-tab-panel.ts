// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tab-panel.js';
import type { UndTabPanel as UndTabPanelElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** The content of a tab. */
export const UndTabPanel = defineComponent({
  name: 'UndTabPanel',
  props: {
    ...nativeListenerProps,
    /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
    value: { type: String as PropType<UndTabPanelElement['value']>, default: undefined },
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
        'und-tab-panel',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
