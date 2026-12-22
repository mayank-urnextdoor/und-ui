// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/segmented-control.js';
import type { UndSegmentedControl as UndSegmentedControlElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A single-choice control of adjacent segments with an animated indicator. */
export const UndSegmentedControl = defineComponent({
  name: 'UndSegmentedControl',
  props: {
    ...nativeListenerProps,
    /** Layout of the segments. Unlike a plain radio group, a segmented control is horizontal by default. The arrow keys work in both directions either way. */
    orientation: { type: String as PropType<UndSegmentedControlElement['orientation']>, default: undefined },
    /** `md` (default) or `sm` (20px segments, 12px text). */
    size: { type: String as PropType<UndSegmentedControlElement['size']>, default: undefined },
    /** `hug` (default) sizes segments to their content; `fill` stretches the control to its container and shares the width equally. */
    layout: { type: String as PropType<UndSegmentedControlElement['layout']>, default: undefined },
    /** Visible group label (referenced by `aria-labelledby`). */
    label: { type: String as PropType<UndSegmentedControlElement['label']>, default: undefined },
    /** Help text for the group, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndSegmentedControlElement['description']>, default: undefined },
    /** Error message for the group. Setting it marks the group invalid. */
    error: { type: String as PropType<UndSegmentedControlElement['error']>, default: undefined },
    /** Value of the checked option (`''` when none is checked). */
    value: { type: String as PropType<UndSegmentedControlElement['value']>, default: undefined },
    /** Value checked after a form reset (defaults to the initial value). */
    defaultValue: { type: String as PropType<UndSegmentedControlElement['defaultValue']>, default: undefined },
    /** Name shared by the options and submitted with the form data. */
    name: { type: String as PropType<UndSegmentedControlElement['name']>, default: undefined },
    /** Requires a choice before the form submits. */
    required: { type: Boolean as PropType<UndSegmentedControlElement['required']>, default: undefined },
    /** Disables every option. */
    disabled: { type: Boolean as PropType<UndSegmentedControlElement['disabled']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndSegmentedControlElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndSegmentedControlElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-segmented-control',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onInput: (event: InputEvent) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndSegmentedControlElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndSegmentedControlElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
