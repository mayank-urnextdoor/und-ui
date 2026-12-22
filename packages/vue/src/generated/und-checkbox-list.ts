// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/checkbox-list.js';
import type { UndCheckboxList as UndCheckboxListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A labelled list of checkbox options as card-like rows with descriptions. */
export const UndCheckboxList = defineComponent({
  name: 'UndCheckboxList',
  props: {
    ...nativeListenerProps,
    /** Draws a hairline between rows. */
    dividers: { type: Boolean as PropType<UndCheckboxListElement['dividers']>, default: undefined },
    /** Visible group label (referenced by `aria-labelledby`). */
    label: { type: String as PropType<UndCheckboxListElement['label']>, default: undefined },
    /** Help text for the group, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndCheckboxListElement['description']>, default: undefined },
    /** Error message for the group. Setting it marks the options invalid. */
    error: { type: String as PropType<UndCheckboxListElement['error']>, default: undefined },
    /** Name shared by the options and submitted with the form data (one entry per checked option). */
    name: { type: String as PropType<UndCheckboxListElement['name']>, default: undefined },
    /** Requires at least one checked option before the form submits. */
    required: { type: Boolean as PropType<UndCheckboxListElement['required']>, default: undefined },
    /** Disables every option. */
    disabled: { type: Boolean as PropType<UndCheckboxListElement['disabled']>, default: undefined },
    /** Values of the checked options, in DOM order. Setting it checks exactly those options. */
    value: { type: null as unknown as PropType<UndCheckboxListElement['value']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: null as unknown as PropType<UndCheckboxListElement['value']>, default: undefined },
  },
  emits: {
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndCheckboxListElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-checkbox-list',
        {
          ...defined,
        onChange: (event: Event) => {
          emit('change', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndCheckboxListElement).value);
        },
        },
        slots.default?.(),
      );
    };
  },
});
