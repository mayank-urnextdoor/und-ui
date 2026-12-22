// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/list-input.js';
import type { UndListInput as UndListInputElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An editable, optionally reorderable list of records of form controls. */
export const UndListInput = defineComponent({
  name: 'UndListInput',
  props: {
    ...nativeListenerProps,
    /** Visible label; names the list. */
    label: { type: String as PropType<UndListInputElement['label']>, default: undefined },
    /** Hint under the label. */
    description: { type: String as PropType<UndListInputElement['description']>, default: undefined },
    /** Singular noun for one record, used in button names and announcements ("tag", "guest"). */
    itemName: { type: String as PropType<UndListInputElement['itemName']>, default: undefined },
    /** Shows the "Required" marker after the label. */
    required: { type: Boolean as PropType<UndListInputElement['required']>, default: undefined },
    /** Disables Add, Remove, reordering and every control. */
    disabled: { type: Boolean as PropType<UndListInputElement['disabled']>, default: undefined },
    /** Adds a reorder handle to each record. */
    reorderable: { type: Boolean as PropType<UndListInputElement['reorderable']>, default: undefined },
    /** Most records allowed; Add hides at the limit. */
    maxItems: { type: Number as PropType<UndListInputElement['maxItems']>, default: undefined },
    /** List status: `error`, `warning` or `success`, shown with `status-message` under the list. */
    status: { type: String as PropType<UndListInputElement['status']>, default: undefined },
    /** Message for the list `status`. */
    statusMessage: { type: String as PropType<UndListInputElement['statusMessage']>, default: undefined },
    /** Initial records as JSON (`[{"email":"a@b.co"}]`). Read the live records with `value`. */
    initialValue: { type: String as PropType<UndListInputElement['initialValue']>, default: undefined },
    /** The records: one object per row, field name to control value. */
    value: { type: null as unknown as PropType<UndListInputElement['value']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: null as unknown as PropType<UndListInputElement['value']>, default: undefined },
  },
  emits: {
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndListInputElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-list-input',
        {
          ...defined,
        onChange: (event: Event) => {
          emit('change', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndListInputElement).value);
        },
        },
        slots.default?.(),
      );
    };
  },
});
