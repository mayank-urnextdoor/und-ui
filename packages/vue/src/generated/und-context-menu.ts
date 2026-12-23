// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/context-menu.js';
import type { UndContextMenu as UndContextMenuElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A menu opened at the pointer by right-click or Shift+F10. */
export const UndContextMenu = defineComponent({
  name: 'UndContextMenu',
  props: {
    ...nativeListenerProps,
    /** Id of the element that opens the menu, in the same tree. Defaults to the parent element. */
    htmlFor: { type: String as PropType<UndContextMenuElement['htmlFor']>, default: undefined },
    /** Leaves the browser's own context menu alone. */
    disabled: { type: Boolean as PropType<UndContextMenuElement['disabled']>, default: undefined },
    /** Accessible name of the menu. Defaults to the trigger's name. */
    label: { type: String as PropType<UndContextMenuElement['label']>, default: undefined },
    /** Whether the menu is open. */
    open: { type: Boolean as PropType<UndContextMenuElement['open']>, default: undefined },
    /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
    placement: { type: String as PropType<UndContextMenuElement['placement']>, default: undefined },
    /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
    presentation: { type: String as PropType<UndContextMenuElement['presentation']>, default: undefined },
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
        'und-context-menu',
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
