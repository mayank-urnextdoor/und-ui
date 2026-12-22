// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/menu-item.js';
import type { UndMenuItem as UndMenuItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An item in a menu. */
export const UndMenuItem = defineComponent({
  name: 'UndMenuItem',
  props: {
    ...nativeListenerProps,
    /** `normal` runs a command; `checkbox` toggles; `radio` picks one of the items that share a `name` (or an `und-menu-group`). */
    type: { type: String as PropType<UndMenuItemElement['type']>, default: undefined },
    /** Value reported by `und-select`. Defaults to the label text. */
    value: { type: String as PropType<UndMenuItemElement['value']>, default: undefined },
    /** Checked state of checkbox and radio items. */
    checked: { type: Boolean as PropType<UndMenuItemElement['checked']>, default: undefined },
    /** Disables the item. Arrow keys skip it. */
    disabled: { type: Boolean as PropType<UndMenuItemElement['disabled']>, default: undefined },
    /** Radio group name (radio items only). */
    name: { type: String as PropType<UndMenuItemElement['name']>, default: undefined },
    /** Keeps the menu open after a normal item is chosen. Checkbox and radio items always keep it open. */
    keepOpen: { type: Boolean as PropType<UndMenuItemElement['keepOpen']>, default: undefined },
    /** Secondary text under the label (plain text), announced as the item's description. */
    description: { type: String as PropType<UndMenuItemElement['description']>, default: undefined },
    /** `destructive` colours the label, description and icon as a dangerous action. The hover and focus fill stay neutral. */
    variant: { type: String as PropType<UndMenuItemElement['variant']>, default: undefined },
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
        'und-menu-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
