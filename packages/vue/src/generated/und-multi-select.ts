// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/multi-select.js';
import type { UndMultiSelect as UndMultiSelectElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Chooses several options from a list. */
export const UndMultiSelect = defineComponent({
  name: 'UndMultiSelect',
  props: {
    ...nativeListenerProps,
    /** The chosen values. Until it is set, options marked `selected` are the chosen ones. */
    value: { type: null as unknown as PropType<UndMultiSelectElement['value']>, default: undefined },
    /** Options as data. When set, light-DOM options are ignored. */
    options: { type: null as unknown as PropType<UndMultiSelectElement['options']>, default: undefined },
    /** Visible label text, shown above the trigger and used as its accessible name. */
    label: { type: String as PropType<UndMultiSelectElement['label']>, default: undefined },
    /** Help text under the label, announced as the trigger's description. */
    description: { type: String as PropType<UndMultiSelectElement['description']>, default: undefined },
    /** Error message. Marks the control invalid and shows the message with a visually hidden "Error:" prefix. */
    error: { type: String as PropType<UndMultiSelectElement['error']>, default: undefined },
    /** Text shown in the trigger while nothing is chosen. */
    placeholder: { type: String as PropType<UndMultiSelectElement['placeholder']>, default: undefined },
    /** Form field name; each chosen value is submitted as its own entry. */
    name: { type: String as PropType<UndMultiSelectElement['name']>, default: undefined },
    /** Size of the control. */
    size: { type: String as PropType<UndMultiSelectElement['size']>, default: undefined },
    /** Disables the control. */
    disabled: { type: Boolean as PropType<UndMultiSelectElement['disabled']>, default: undefined },
    /** Requires at least one choice. */
    required: { type: Boolean as PropType<UndMultiSelectElement['required']>, default: undefined },
    /** Whether the listbox is open. */
    open: { type: Boolean as PropType<UndMultiSelectElement['open']>, default: undefined },
    /** Shows the choices as removable tokens below the trigger; the trigger then only shows the count. */
    tokens: { type: Boolean as PropType<UndMultiSelectElement['tokens']>, default: undefined },
    /** Most labels listed in the trigger before it switches to "N selected". */
    summaryMax: { type: Number as PropType<UndMultiSelectElement['summaryMax']>, default: undefined },
    /** Trigger text for a count; `{count}` is replaced. */
    selectedMessage: { type: String as PropType<UndMultiSelectElement['selectedMessage']>, default: undefined },
    /** Accessible name of each token's remove button; `{label}` is replaced. */
    removeLabel: { type: String as PropType<UndMultiSelectElement['removeLabel']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: null as unknown as PropType<UndMultiSelectElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: Event) => true,
    'change': (_event: Event) => true,
    'und-open-change': (_event: CustomEvent<unknown>) => true,
    'update:modelValue': (_value: UndMultiSelectElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-multi-select',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onUndOpenChange: (event: CustomEvent<unknown>) => emit('und-open-change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndMultiSelectElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndMultiSelectElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
