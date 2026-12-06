// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/select.js';
import type { UndSelect as UndSelectElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Chooses one option from a list. */
export const UndSelect = defineComponent({
  name: 'UndSelect',
  props: {
    ...nativeListenerProps,
    /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
    mode: { type: String as PropType<UndSelectElement['mode']>, default: undefined },
    /** Size of the control. */
    size: { type: String as PropType<UndSelectElement['size']>, default: undefined },
    /** Visible label text, shown above the select as on `und-text-field`. It is also the accessible name; a `<label for>` on the inner select, `aria-labelledby` or `aria-label` works too. */
    label: { type: String as PropType<UndSelectElement['label']>, default: undefined },
    /** Help text under the label, announced as the select's description. */
    description: { type: String as PropType<UndSelectElement['description']>, default: undefined },
    /** Error message. Marks the select invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
    error: { type: String as PropType<UndSelectElement['error']>, default: undefined },
    /** Text shown in the custom trigger while the value is empty. */
    placeholder: { type: String as PropType<UndSelectElement['placeholder']>, default: undefined },
    /** Form field name in custom mode. Defaults to the inner select's `name`. */
    name: { type: String as PropType<UndSelectElement['name']>, default: undefined },
    /** Disables the control. */
    disabled: { type: Boolean as PropType<UndSelectElement['disabled']>, default: undefined },
    /** Requires a non-empty value (the inner select's `required` also counts). */
    required: { type: Boolean as PropType<UndSelectElement['required']>, default: undefined },
    /** Whether the custom listbox is open. */
    open: { type: Boolean as PropType<UndSelectElement['open']>, default: undefined },
    /** The current value: the `value` of the selected option. */
    value: { type: String as PropType<UndSelectElement['value']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndSelectElement['value']>, default: undefined },
  },
  emits: {
    'change': (_event: Event) => true,
    'input': (_event: Event) => true,
    'und-open-change': (_event: CustomEvent<unknown>) => true,
    'update:modelValue': (_value: UndSelectElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-select',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onUndOpenChange: (event: CustomEvent<unknown>) => emit('und-open-change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndSelectElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndSelectElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
