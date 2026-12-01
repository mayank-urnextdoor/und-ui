// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tab.js';
import type { UndTab as UndTabElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A tab in a tab list. */
export const UndTab = defineComponent({
  name: 'UndTab',
  props: {
    ...nativeListenerProps,
    /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
    value: { type: String as PropType<UndTabElement['value']>, default: undefined },
    /** Disables the tab. Arrow keys skip it and it cannot be selected. */
    disabled: { type: Boolean as PropType<UndTabElement['disabled']>, default: undefined },
    /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
    selected: { type: Boolean as PropType<UndTabElement['selected']>, default: undefined },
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
        'und-tab',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
