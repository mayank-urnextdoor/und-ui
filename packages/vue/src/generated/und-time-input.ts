// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/time-input.js';
import type { UndTimeInput as UndTimeInputElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A text time field with a locale-aware 12 or 24-hour format. */
export const UndTimeInput = defineComponent({
  name: 'UndTimeInput',
  props: {
    ...nativeListenerProps,
    /** Shows a clear button while the field has a value. */
    clearable: { type: Boolean as PropType<UndTimeInputElement['clearable']>, default: undefined },
    /** Shows and accepts seconds. The value is then `HH:MM:SS`. */
    seconds: { type: Boolean as PropType<UndTimeInputElement['seconds']>, default: undefined },
    /** The time, `HH:MM` (24-hour), or empty. */
    value: { type: String as PropType<UndTimeInputElement['value']>, default: undefined },
    /** Value restored on form reset (defaults to the initial `value`). */
    defaultValue: { type: String as PropType<UndTimeInputElement['defaultValue']>, default: undefined },
    /** Earliest allowed time, `HH:MM`. */
    min: { type: String as PropType<UndTimeInputElement['min']>, default: undefined },
    /** Latest allowed time, `HH:MM`. */
    max: { type: String as PropType<UndTimeInputElement['max']>, default: undefined },
    /** Minutes added or removed by the Up and Down Arrow keys. */
    step: { type: Number as PropType<UndTimeInputElement['step']>, default: undefined },
    /** BCP 47 tag for the format. Defaults to the page language. */
    locale: { type: String as PropType<UndTimeInputElement['locale']>, default: undefined },
    /** `auto` follows the locale (`en-IN` is 12-hour, `de` is 24-hour); `12` and `24` force it. */
    hourCycle: { type: String as PropType<UndTimeInputElement['hourCycle']>, default: undefined },
    /** Size of the field. */
    size: { type: String as PropType<UndTimeInputElement['size']>, default: undefined },
    /** Makes the value read-only. */
    readOnly: { type: Boolean as PropType<UndTimeInputElement['readOnly']>, default: undefined },
    /** Placeholder. Defaults to the format pattern, such as `hh:mm am`. */
    placeholder: { type: String as PropType<UndTimeInputElement['placeholder']>, default: undefined },
    /** Autofill hint. Off by default. */
    autocomplete: { type: String as PropType<UndTimeInputElement['autocomplete']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndTimeInputElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndTimeInputElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndTimeInputElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndTimeInputElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndTimeInputElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndTimeInputElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndTimeInputElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndTimeInputElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndTimeInputElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndTimeInputElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndTimeInputElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndTimeInputElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndTimeInputElement['value']>, default: undefined },
  },
  emits: {
    'und-change': (_event: CustomEvent<{ value: string }>) => true,
    'input': (_event: Event) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndTimeInputElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-time-input',
        {
          ...defined,
        onUndChange: (event: CustomEvent<{ value: string }>) => emit('und-change', event),
        onChange: (event: Event) => emit('change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndTimeInputElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndTimeInputElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
