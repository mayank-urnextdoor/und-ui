// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/tokenizer.js';
import type { UndTokenizer as UndTokenizerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A tag input with removable tokens and optional suggestions. */
export const UndTokenizer = defineComponent({
  name: 'UndTokenizer',
  props: {
    ...nativeListenerProps,
    /** Hides the label (and description) visually; the label stays the accessible name. */
    labelHidden: { type: Boolean as PropType<UndTokenizerElement['labelHidden']>, default: undefined },
    /** Shows an "optional" marker after the label. */
    optional: { type: Boolean as PropType<UndTokenizerElement['optional']>, default: undefined },
    /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
    status: { type: String as PropType<UndTokenizerElement['status']>, default: undefined },
    /** Message shown for `status`. */
    statusMessage: { type: String as PropType<UndTokenizerElement['statusMessage']>, default: undefined },
    /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
    statusVariant: { type: String as PropType<UndTokenizerElement['statusVariant']>, default: undefined },
    /** Shows a button that removes every token while there are tokens. */
    clearable: { type: Boolean as PropType<UndTokenizerElement['clearable']>, default: undefined },
    /** Accessible name of the clear-all button. */
    clearLabel: { type: String as PropType<UndTokenizerElement['clearLabel']>, default: undefined },
    /** Tokens that do not fit on one line while the field is not focused: `wrap` (default, every token shows), `inline` (one line and a "+N more" count; focusing expands the field in place) or `layer` (the same, but the expanded field overlays the content below instead of pushing it down). */
    overflow: { type: String as PropType<UndTokenizerElement['overflow']>, default: undefined },
    /** Text of the hidden-token count; `{count}` is replaced. */
    moreLabel: { type: String as PropType<UndTokenizerElement['moreLabel']>, default: undefined },
    /** The token values. Set it to replace the tokens; the form gets one entry per value. Until it is set, `<option selected>` children are the first tokens. */
    value: { type: null as unknown as PropType<UndTokenizerElement['value']>, default: undefined },
    /** Suggestions as data. When set, light-DOM options are ignored. */
    options: { type: null as unknown as PropType<UndTokenizerElement['options']>, default: undefined },
    /** Visible label text, shown above the field and used as its accessible name. */
    label: { type: String as PropType<UndTokenizerElement['label']>, default: undefined },
    /** Help text under the label, announced as the input's description. */
    description: { type: String as PropType<UndTokenizerElement['description']>, default: undefined },
    /** Error message. Marks the input invalid and shows the message with a visually hidden "Error:" prefix. */
    error: { type: String as PropType<UndTokenizerElement['error']>, default: undefined },
    /** Placeholder text of the input (hidden once there are tokens). */
    placeholder: { type: String as PropType<UndTokenizerElement['placeholder']>, default: undefined },
    /** Form field name; each token is submitted as its own entry. */
    name: { type: String as PropType<UndTokenizerElement['name']>, default: undefined },
    /** Size of the control. */
    size: { type: String as PropType<UndTokenizerElement['size']>, default: undefined },
    /** Disables the control. */
    disabled: { type: Boolean as PropType<UndTokenizerElement['disabled']>, default: undefined },
    /** Requires at least one token. */
    required: { type: Boolean as PropType<UndTokenizerElement['required']>, default: undefined },
    /** Whether the suggestions are open. */
    open: { type: Boolean as PropType<UndTokenizerElement['open']>, default: undefined },
    /** Maximum number of tokens (0 means no limit). */
    max: { type: Number as PropType<UndTokenizerElement['max']>, default: undefined },
    /** Accept free text as a token. When off, only listed options can be added. */
    allowCustom: { type: Boolean as PropType<UndTokenizerElement['allowCustom']>, default: undefined },
    /** Allow the same value twice. */
    allowDuplicates: { type: Boolean as PropType<UndTokenizerElement['allowDuplicates']>, default: undefined },
    /** Turn pending text into a token when focus leaves the control. */
    addOnBlur: { type: Boolean as PropType<UndTokenizerElement['addOnBlur']>, default: undefined },
    /** Characters that end a token while typing or pasting (Enter always does). */
    separators: { type: String as PropType<UndTokenizerElement['separators']>, default: undefined },
    /** Accessible name of each remove button; `{label}` is replaced by the token text. */
    removeLabel: { type: String as PropType<UndTokenizerElement['removeLabel']>, default: undefined },
    /** Announcement after adding; `{label}` is replaced. */
    addedMessage: { type: String as PropType<UndTokenizerElement['addedMessage']>, default: undefined },
    /** Announcement after removing; `{label}` is replaced. */
    removedMessage: { type: String as PropType<UndTokenizerElement['removedMessage']>, default: undefined },
    /** Announcement when the limit is reached; `{max}` is replaced. */
    maxMessage: { type: String as PropType<UndTokenizerElement['maxMessage']>, default: undefined },
    /** The text currently in the input. */
    inputValue: { type: String as PropType<UndTokenizerElement['inputValue']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: null as unknown as PropType<UndTokenizerElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: Event) => true,
    'change': (_event: Event) => true,
    'und-change': (_event: CustomEvent<unknown>) => true,
    'und-open-change': (_event: CustomEvent<{ open: boolean }>) => true,
    'update:modelValue': (_value: UndTokenizerElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-tokenizer',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onUndChange: (event: CustomEvent<unknown>) => emit('und-change', event),
        onUndOpenChange: (event: CustomEvent<{ open: boolean }>) => emit('und-open-change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndTokenizerElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndTokenizerElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
