// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/radio.js';
import type { UndRadio as UndRadioElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** One option of a radio group. */
export const UndRadio = defineComponent({
  name: 'UndRadio',
  props: {
    ...nativeListenerProps,
    /** Value submitted, and the group's `value`, when this option is checked. */
    value: { type: String as PropType<UndRadioElement['value']>, default: undefined },
    /** Visible label text (or pass the label as children). */
    label: { type: String as PropType<UndRadioElement['label']>, default: undefined },
    /** Help text under the option label. */
    description: { type: String as PropType<UndRadioElement['description']>, default: undefined },
    /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
    checked: { type: Boolean as PropType<UndRadioElement['checked']>, default: undefined },
    /** Disables this option only. */
    disabled: { type: Boolean as PropType<UndRadioElement['disabled']>, default: undefined },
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
        'und-radio',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
