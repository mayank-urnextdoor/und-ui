// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/toggle-button-group.js';
import type { UndToggleButtonGroup as UndToggleButtonGroupElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A group of toggle buttons with single or multiple selection. */
export const UndToggleButtonGroup = defineComponent({
  name: 'UndToggleButtonGroup',
  props: {
    ...nativeListenerProps,
    /** Allows more than one pressed item. */
    multiple: { type: Boolean as PropType<UndToggleButtonGroupElement['multiple']>, default: undefined },
    /** Values of the pressed items. As an attribute: space-separated values (use the property for values that contain spaces). The initial value is what a form reset restores. */
    value: { type: null as unknown as PropType<UndToggleButtonGroupElement['value']>, default: undefined },
    /** Name submitted with the form data, once per pressed item. */
    name: { type: String as PropType<UndToggleButtonGroupElement['name']>, default: undefined },
    /** Requires a selection: in single mode the pressed item cannot be cleared, and the form does not submit while nothing is pressed. */
    required: { type: Boolean as PropType<UndToggleButtonGroupElement['required']>, default: undefined },
    /** Disables every item. */
    disabled: { type: Boolean as PropType<UndToggleButtonGroupElement['disabled']>, default: undefined },
    /** `attached` joins the buttons into one strip; `separated` spaces them. */
    variant: { type: String as PropType<UndToggleButtonGroupElement['variant']>, default: undefined },
    /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
    label: { type: String as PropType<UndToggleButtonGroupElement['label']>, default: undefined },
    /** Direction the buttons are laid out in. */
    orientation: { type: String as PropType<UndToggleButtonGroupElement['orientation']>, default: undefined },
    /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
    elevation: { type: String as PropType<UndToggleButtonGroupElement['elevation']>, default: undefined },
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
        'und-toggle-button-group',
        {
          ...defined,
        onUndChange: (event: CustomEvent<unknown>) => emit('und-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
