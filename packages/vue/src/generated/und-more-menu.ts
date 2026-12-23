// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/more-menu.js';
import type { UndMoreMenu as UndMoreMenuElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An icon button that opens a menu of extra actions. */
export const UndMoreMenu = defineComponent({
  name: 'UndMoreMenu',
  props: {
    ...nativeListenerProps,
    /** Trigger style: `ghost` (default, no fill) or `secondary` (a muted fill, like a secondary button). */
    variant: { type: String as PropType<UndMoreMenuElement['variant']>, default: undefined },
    /** Accessible name of the icon button. */
    triggerLabel: { type: String as PropType<UndMoreMenuElement['triggerLabel']>, default: undefined },
    /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
    placement: { type: String as PropType<UndMoreMenuElement['placement']>, default: undefined },
    /** Whether the menu is open. */
    open: { type: Boolean as PropType<UndMoreMenuElement['open']>, default: undefined },
    /** Accessible name of the menu. Defaults to the trigger's name. */
    label: { type: String as PropType<UndMoreMenuElement['label']>, default: undefined },
    /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
    presentation: { type: String as PropType<UndMoreMenuElement['presentation']>, default: undefined },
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
        'und-more-menu',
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
