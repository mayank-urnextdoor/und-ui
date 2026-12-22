// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/power-search.js';
import type { UndPowerSearch as UndPowerSearchElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Structured search with filter tokens, operators and suggestions. */
export const UndPowerSearch = defineComponent({
  name: 'UndPowerSearch',
  props: {
    ...nativeListenerProps,
    /** The fields the user can filter by. */
    fields: { type: null as unknown as PropType<UndPowerSearchElement['fields']>, default: undefined },
    /** The applied filters. Set it to replace them. */
    filters: { type: null as unknown as PropType<UndPowerSearchElement['filters']>, default: undefined },
    /** Accessible name of the search input. Default "Search". */
    label: { type: String as PropType<UndPowerSearchElement['label']>, default: undefined },
    /** Placeholder shown while there are no filters. */
    placeholder: { type: String as PropType<UndPowerSearchElement['placeholder']>, default: undefined },
    /** Form field name; the form receives the query text. */
    name: { type: String as PropType<UndPowerSearchElement['name']>, default: undefined },
    /** Size of the control. */
    size: { type: String as PropType<UndPowerSearchElement['size']>, default: undefined },
    /** Disables the control. */
    disabled: { type: Boolean as PropType<UndPowerSearchElement['disabled']>, default: undefined },
    /** Shows the filters without letting the user change them. */
    readOnly: { type: Boolean as PropType<UndPowerSearchElement['readOnly']>, default: undefined },
    /** Only structured filters: free text is not accepted. */
    strict: { type: Boolean as PropType<UndPowerSearchElement['strict']>, default: undefined },
    /** Hides the clear-all button. */
    noClear: { type: Boolean as PropType<UndPowerSearchElement['noClear']>, default: undefined },
    /** Field key that free text is stored under (default `''`, a plain text search). */
    contentField: { type: String as PropType<UndPowerSearchElement['contentField']>, default: undefined },
    /** Maximum suggestions for typed text (the empty input lists every field). */
    maxResults: { type: Number as PropType<UndPowerSearchElement['maxResults']>, default: undefined },
    /** Number of results the current filters match, shown at the end of the field ("5 results"). Unset: nothing is shown. */
    resultCount: { type: Number as PropType<UndPowerSearchElement['resultCount']>, default: undefined },
    /** How a token is edited when activated: `popover` (default) opens a filter editor with field, operator and value selectors and Delete, Cancel and Apply; `inline` puts the filter back into the input to retype it. Free-text filters are always edited inline. */
    editMode: { type: String as PropType<UndPowerSearchElement['editMode']>, default: undefined },
    /** Whether the suggestions are open. */
    open: { type: Boolean as PropType<UndPowerSearchElement['open']>, default: undefined },
    /** The text currently in the input. */
    inputValue: { type: String as PropType<UndPowerSearchElement['inputValue']>, default: undefined },
    /** The filters as query text (for example `status:open "road repair"`). Setting it parses the text with the current `fields`; invalid terms are dropped. */
    value: { type: String as PropType<UndPowerSearchElement['value']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndPowerSearchElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: Event) => true,
    'change': (_event: Event) => true,
    'und-change': (_event: CustomEvent<unknown>) => true,
    'und-open-change': (_event: CustomEvent<{ open: boolean }>) => true,
    'update:modelValue': (_value: UndPowerSearchElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-power-search',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onUndChange: (event: CustomEvent<unknown>) => emit('und-change', event),
        onUndOpenChange: (event: CustomEvent<{ open: boolean }>) => emit('und-open-change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndPowerSearchElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndPowerSearchElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
