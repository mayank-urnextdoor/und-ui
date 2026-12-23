// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tabs.js';
import type { UndTabs as UndTabsElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Switches between panels of related content. */
export const UndTabs = defineComponent({
  name: 'UndTabs',
  props: {
    ...nativeListenerProps,
    /** `nav`: a navigation landmark of buttons marked with `aria-current` (Astryx's default). `tabs`: the WAI-ARIA tabs pattern. Unset: `tabs` when the element has `und-tab-panel` children, otherwise `nav`. */
    pattern: { type: String as PropType<UndTabsElement['pattern']>, default: undefined },
    /** `hug` (default) sizes tabs to their content; `fill` shares the width equally. */
    layout: { type: String as PropType<UndTabsElement['layout']>, default: undefined },
    /** Tab size: `md` (default) or `lg`. */
    size: { type: String as PropType<UndTabsElement['size']>, default: undefined },
    /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
    value: { type: String as PropType<UndTabsElement['value']>, default: undefined },
    /** Layout and arrow-key axis of the tab list. */
    orientation: { type: String as PropType<UndTabsElement['orientation']>, default: undefined },
    /** `manual` (default) waits for Enter, Space or a click; `automatic` selects a tab as soon as it receives focus (the behaviour before 0.5). */
    activation: { type: String as PropType<UndTabsElement['activation']>, default: undefined },
    /** Accessible name of the tab list. The `nav` pattern defaults to "Tabs". */
    label: { type: String as PropType<UndTabsElement['label']>, default: undefined },
    /** Draws a rail under a horizontal tab list (a vertical list always has one). */
    divider: { type: Boolean as PropType<UndTabsElement['divider']>, default: undefined },
  },
  emits: {
    'und-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-tabs',
        {
          ...defined,
        onUndChange: (event: CustomEvent<unknown>) => emit('und-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
