// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/button-group.js';
import type { UndButtonGroup as UndButtonGroupElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Groups related buttons visually and as a named group. */
export const UndButtonGroup = defineComponent({
  name: 'UndButtonGroup',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
    label: { type: String as PropType<UndButtonGroupElement['label']>, default: undefined },
    /** `attached` joins the buttons into one strip; `separated` spaces them. */
    variant: { type: String as PropType<UndButtonGroupElement['variant']>, default: undefined },
    /** Direction the buttons are laid out in. */
    orientation: { type: String as PropType<UndButtonGroupElement['orientation']>, default: undefined },
    /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
    elevation: { type: String as PropType<UndButtonGroupElement['elevation']>, default: undefined },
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
        'und-button-group',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
