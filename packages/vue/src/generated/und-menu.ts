// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/menu.js';
import type { UndMenu as UndMenuElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A button that opens a menu of actions. */
export const UndMenu = defineComponent({
  name: 'UndMenu',
  props: {
    ...nativeListenerProps,
    /** Whether the menu is open. */
    open: { type: Boolean as PropType<UndMenuElement['open']>, default: undefined },
    /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
    placement: { type: String as PropType<UndMenuElement['placement']>, default: undefined },
    /** Accessible name of the menu. Defaults to the trigger's name. */
    label: { type: String as PropType<UndMenuElement['label']>, default: undefined },
    /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
    presentation: { type: String as PropType<UndMenuElement['presentation']>, default: undefined },
  },
  emits: {
    'und-open-change': (_event: CustomEvent<{ open: boolean }>) => true,
    'und-select': (_event: CustomEvent<{ value: string; checked: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-menu',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean }>) => emit('und-open-change', event),
        onUndSelect: (event: CustomEvent<{ value: string; checked: boolean }>) => emit('und-select', event),
        },
        slots.default?.(),
      );
    };
  },
});
