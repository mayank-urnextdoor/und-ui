// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/transfer-list.js';
import type { UndTransferList as UndTransferListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Chooses and orders a subset of options with two lists. */
export const UndTransferList = defineComponent({
  name: 'UndTransferList',
  props: {
    ...nativeListenerProps,
    /** Options as data. When set, `<option>` children are ignored. */
    options: { type: null as unknown as PropType<UndTransferListElement['options']>, default: undefined },
    /** Accessible name of the whole control, shown above it. */
    label: { type: String as PropType<UndTransferListElement['label']>, default: undefined },
    /** Hides the label visually; it stays the accessible name. */
    labelHidden: { type: Boolean as PropType<UndTransferListElement['labelHidden']>, default: undefined },
    /** Supporting text under the label. */
    description: { type: String as PropType<UndTransferListElement['description']>, default: undefined },
    /** Form field name; each selected value is submitted as its own entry. */
    name: { type: String as PropType<UndTransferListElement['name']>, default: undefined },
    /** Heading of the selected list. Default "Selected". */
    selectedLabel: { type: String as PropType<UndTransferListElement['selectedLabel']>, default: undefined },
    /** Heading of the available list. Default "Available". */
    availableLabel: { type: String as PropType<UndTransferListElement['availableLabel']>, default: undefined },
    /** Shows a search field that filters both lists by label, description and group. */
    search: { type: Boolean as PropType<UndTransferListElement['search']>, default: undefined },
    /** Accessible name of the search field. Default "Search {label}". */
    searchLabel: { type: String as PropType<UndTransferListElement['searchLabel']>, default: undefined },
    /** Placeholder of the search field. */
    searchPlaceholder: { type: String as PropType<UndTransferListElement['searchPlaceholder']>, default: undefined },
    /** Shows "Add all" for the available options that can move. */
    selectAll: { type: Boolean as PropType<UndTransferListElement['selectAll']>, default: undefined },
    /** Shows "Clear" for the selected options that can move. */
    clearable: { type: Boolean as PropType<UndTransferListElement['clearable']>, default: undefined },
    /** Lets the selected options be reordered with a handle on each row. */
    reorderable: { type: Boolean as PropType<UndTransferListElement['reorderable']>, default: undefined },
    /** Disables every transfer, reorder and bulk action. */
    disabled: { type: Boolean as PropType<UndTransferListElement['disabled']>, default: undefined },
    /** Shown while nothing is selected. */
    selectedEmptyText: { type: String as PropType<UndTransferListElement['selectedEmptyText']>, default: undefined },
    /** Shown while every option is selected. */
    availableEmptyText: { type: String as PropType<UndTransferListElement['availableEmptyText']>, default: undefined },
    /** Shown in a list while the search matches none of its options. */
    noResultsText: { type: String as PropType<UndTransferListElement['noResultsText']>, default: undefined },
    /** The selected values, in order. Until it is set, `<option selected>` children are selected. */
    value: { type: null as unknown as PropType<UndTransferListElement['value']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: null as unknown as PropType<UndTransferListElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: Event) => true,
    'change': (_event: Event) => true,
    'und-change': (_event: CustomEvent<unknown>) => true,
    'update:modelValue': (_value: UndTransferListElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-transfer-list',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onUndChange: (event: CustomEvent<unknown>) => emit('und-change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndTransferListElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndTransferListElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
