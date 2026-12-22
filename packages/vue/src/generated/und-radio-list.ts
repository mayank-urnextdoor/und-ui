// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/radio-list.js';
import type { UndRadioList as UndRadioListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A labelled list of radio options as card-like rows with descriptions. */
export const UndRadioList = defineComponent({
  name: 'UndRadioList',
  props: {
    ...nativeListenerProps,
    /** Draws a hairline between rows. */
    dividers: { type: Boolean as PropType<UndRadioListElement['dividers']>, default: undefined },
    /** Visible group label (referenced by `aria-labelledby`). */
    label: { type: String as PropType<UndRadioListElement['label']>, default: undefined },
    /** Help text for the group, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndRadioListElement['description']>, default: undefined },
    /** Error message for the group. Setting it marks the group invalid. */
    error: { type: String as PropType<UndRadioListElement['error']>, default: undefined },
    /** Value of the checked option (`''` when none is checked). */
    value: { type: String as PropType<UndRadioListElement['value']>, default: undefined },
    /** Value checked after a form reset (defaults to the initial value). */
    defaultValue: { type: String as PropType<UndRadioListElement['defaultValue']>, default: undefined },
    /** Name shared by the options and submitted with the form data. */
    name: { type: String as PropType<UndRadioListElement['name']>, default: undefined },
    /** Requires a choice before the form submits. */
    required: { type: Boolean as PropType<UndRadioListElement['required']>, default: undefined },
    /** Disables every option. */
    disabled: { type: Boolean as PropType<UndRadioListElement['disabled']>, default: undefined },
    /** Layout of the options. Arrow keys work in both directions either way. */
    orientation: { type: String as PropType<UndRadioListElement['orientation']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndRadioListElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndRadioListElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-radio-list',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onInput: (event: InputEvent) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndRadioListElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndRadioListElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
