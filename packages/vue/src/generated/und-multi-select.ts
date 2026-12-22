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
    /** Where the list opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list or the search field owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
    presentation: { type: String as PropType<UndMultiSelectElement['presentation']>, default: undefined },
    /** Look of the trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
    variant: { type: String as PropType<UndMultiSelectElement['variant']>, default: undefined },
    /** Hides the label (and description) visually; the label stays the accessible name. */
    labelHidden: { type: Boolean as PropType<UndMultiSelectElement['labelHidden']>, default: undefined },
    /** Shows an "optional" marker after the label. */
    optional: { type: Boolean as PropType<UndMultiSelectElement['optional']>, default: undefined },
    /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
    status: { type: String as PropType<UndMultiSelectElement['status']>, default: undefined },
    /** Message shown for `status`. */
    statusMessage: { type: String as PropType<UndMultiSelectElement['statusMessage']>, default: undefined },
    /** Where the status or error message sits: `attached` (default), `detached`, or `tooltip` (only the icon; the message is its tooltip and part of the trigger's description). */
    statusVariant: { type: String as PropType<UndMultiSelectElement['statusVariant']>, default: undefined },
    /** Adds a "Select all" option at the top of the list. It is checked when every enabled option is chosen and mixed when some are. */
    selectAll: { type: Boolean as PropType<UndMultiSelectElement['selectAll']>, default: undefined },
    /** Text of the "Select all" option. */
    selectAllLabel: { type: String as PropType<UndMultiSelectElement['selectAllLabel']>, default: undefined },
    /** Adds a search field at the top of the popup that filters the options by label. Focus moves into it when the popup opens. */
    search: { type: Boolean as PropType<UndMultiSelectElement['search']>, default: undefined },
    /** Accessible name of the search field. */
    searchLabel: { type: String as PropType<UndMultiSelectElement['searchLabel']>, default: undefined },
    /** Placeholder of the search field. */
    searchPlaceholder: { type: String as PropType<UndMultiSelectElement['searchPlaceholder']>, default: undefined },
    /** Text shown when the search matches no option. */
    noResultsText: { type: String as PropType<UndMultiSelectElement['noResultsText']>, default: undefined },
    /** What the trigger shows: `auto` (labels up to `summary-max`, then a count), `count`, `labels` (every label, truncated) or `badges`. */
    triggerDisplay: { type: String as PropType<UndMultiSelectElement['triggerDisplay']>, default: undefined },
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
