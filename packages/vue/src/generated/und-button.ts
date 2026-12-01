// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/button.js';
import type { UndButton as UndButtonElement } from '@und-ui/core';

/** Triggers an action or submits a form. */
export const UndButton = defineComponent({
  name: 'UndButton',
  props: {
    /** Visual style. */
    variant: { type: String as PropType<UndButtonElement['variant']>, default: undefined },
    /** Color intent. */
    tone: { type: String as PropType<UndButtonElement['tone']>, default: undefined },
    /** Size of the button. */
    size: { type: String as PropType<UndButtonElement['size']>, default: undefined },
    /** Behaviour inside a form, as on a native button. */
    type: { type: String as PropType<UndButtonElement['type']>, default: undefined },
    /** Disables the button. It is removed from the tab order, as natively. For a focusable "disabled with explanation" button, use `loading` or wait for the planned `disabled-focusable` option. */
    disabled: { type: Boolean as PropType<UndButtonElement['disabled']>, default: undefined },
    /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
    loading: { type: Boolean as PropType<UndButtonElement['loading']>, default: undefined },
    /** Text announced through a polite live region when `loading` turns on. */
    loadingLabel: { type: String as PropType<UndButtonElement['loadingLabel']>, default: undefined },
    /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner button). Prefer visible text when you can. */
    label: { type: String as PropType<UndButtonElement['label']>, default: undefined },
    /** Name submitted with the form data when this button submits the form. */
    name: { type: String as PropType<UndButtonElement['name']>, default: undefined },
    /** Value submitted with `name` when this button submits the form. */
    value: { type: String as PropType<UndButtonElement['value']>, default: undefined },
    /** Stretches the button to the inline size of its container. */
    fullWidth: { type: Boolean as PropType<UndButtonElement['fullWidth']>, default: undefined },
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
        'und-button',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
