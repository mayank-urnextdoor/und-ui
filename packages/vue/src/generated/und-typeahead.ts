// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/typeahead.js';
import type { UndTypeahead as UndTypeaheadElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A search input with asynchronously loaded suggestions. */
export const UndTypeahead = defineComponent({
  name: 'UndTypeahead',
  props: {
    ...nativeListenerProps,
    /** Fewest characters that start a search and open the popup. */
    minLength: { type: Number as PropType<UndTypeaheadElement['minLength']>, default: undefined },
    /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
    filter: { type: String as PropType<UndTypeaheadElement['filter']>, default: undefined },
    /** Delay in ms before `und-search` fires after typing (0 fires at once). */
    debounce: { type: Number as PropType<UndTypeaheadElement['debounce']>, default: undefined },
    /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
    openOnFocus: { type: Boolean as PropType<UndTypeaheadElement['openOnFocus']>, default: undefined },
    /** Most options shown at once (0: no limit). */
    maxResults: { type: Number as PropType<UndTypeaheadElement['maxResults']>, default: undefined },
    /** Hides the label (and description) visually; the label stays the accessible name. */
    labelHidden: { type: Boolean as PropType<UndTypeaheadElement['labelHidden']>, default: undefined },
    /** Shows an "optional" marker after the label. */
    optional: { type: Boolean as PropType<UndTypeaheadElement['optional']>, default: undefined },
    /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
    status: { type: String as PropType<UndTypeaheadElement['status']>, default: undefined },
    /** Message shown for `status`. */
    statusMessage: { type: String as PropType<UndTypeaheadElement['statusMessage']>, default: undefined },
    /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
    statusVariant: { type: String as PropType<UndTypeaheadElement['statusVariant']>, default: undefined },
    /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
    value: { type: String as PropType<UndTypeaheadElement['value']>, default: undefined },
    /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
    label: { type: String as PropType<UndTypeaheadElement['label']>, default: undefined },
    /** Help text under the label, announced as the input's description. */
    description: { type: String as PropType<UndTypeaheadElement['description']>, default: undefined },
    /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
    error: { type: String as PropType<UndTypeaheadElement['error']>, default: undefined },
    /** Placeholder text of the input. */
    placeholder: { type: String as PropType<UndTypeaheadElement['placeholder']>, default: undefined },
    /** Form field name. */
    name: { type: String as PropType<UndTypeaheadElement['name']>, default: undefined },
    /** Size of the control. */
    size: { type: String as PropType<UndTypeaheadElement['size']>, default: undefined },
    /** Disables the control. */
    disabled: { type: Boolean as PropType<UndTypeaheadElement['disabled']>, default: undefined },
    /** Requires a non-empty value. */
    required: { type: Boolean as PropType<UndTypeaheadElement['required']>, default: undefined },
    /** Whether the listbox is open. */
    open: { type: Boolean as PropType<UndTypeaheadElement['open']>, default: undefined },
    /** Accept free text as the value instead of only listed options. */
    allowCustomValue: { type: Boolean as PropType<UndTypeaheadElement['allowCustomValue']>, default: undefined },
    /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
    loading: { type: Boolean as PropType<UndTypeaheadElement['loading']>, default: undefined },
    /** Text shown (and announced) when no option matches. */
    noResultsText: { type: String as PropType<UndTypeaheadElement['noResultsText']>, default: undefined },
    /** Text shown while `loading`. */
    loadingText: { type: String as PropType<UndTypeaheadElement['loadingText']>, default: undefined },
    /** Options as data. When set, light-DOM options are ignored. */
    options: { type: null as unknown as PropType<UndTypeaheadElement['options']>, default: undefined },
    /** The text currently in the input. */
    inputValue: { type: String as PropType<UndTypeaheadElement['inputValue']>, default: undefined },
    /** Builds the polite announcement for the number of visible options. Override it to localise. */
    resultsMessage: { type: null as unknown as PropType<UndTypeaheadElement['resultsMessage']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndTypeaheadElement['value']>, default: undefined },
  },
  emits: {
    'und-search': (_event: CustomEvent<unknown>) => true,
    'change': (_event: Event) => true,
    'input': (_event: Event) => true,
    'und-open-change': (_event: CustomEvent<unknown>) => true,
    'update:modelValue': (_value: UndTypeaheadElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-typeahead',
        {
          ...defined,
        onUndSearch: (event: CustomEvent<unknown>) => emit('und-search', event),
        onChange: (event: Event) => emit('change', event),
        onUndOpenChange: (event: CustomEvent<unknown>) => emit('und-open-change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndTypeaheadElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndTypeaheadElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
