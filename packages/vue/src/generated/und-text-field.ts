// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/text-field.js';
import type { UndTextField as UndTextFieldElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A labelled single-line text input with description and error. */
export const UndTextField = defineComponent({
  name: 'UndTextField',
  props: {
    ...nativeListenerProps,
    /** Shows a clear button while the input has a value. */
    clearable: { type: Boolean as PropType<UndTextFieldElement['clearable']>, default: undefined },
    /** Shows a spinner at the end of the input (async validation, search). */
    loading: { type: Boolean as PropType<UndTextFieldElement['loading']>, default: undefined },
    /** Input type. */
    type: { type: String as PropType<UndTextFieldElement['type']>, default: undefined },
    /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
    value: { type: String as PropType<UndTextFieldElement['value']>, default: undefined },
    /** Value restored on form reset (defaults to the initial `value`). */
    defaultValue: { type: String as PropType<UndTextFieldElement['defaultValue']>, default: undefined },
    /** Size of the field. */
    size: { type: String as PropType<UndTextFieldElement['size']>, default: undefined },
    /** Makes the value read-only (still focusable and submitted). */
    readOnly: { type: Boolean as PropType<UndTextFieldElement['readOnly']>, default: undefined },
    /** Placeholder hint. Never a substitute for a label. */
    placeholder: { type: String as PropType<UndTextFieldElement['placeholder']>, default: undefined },
    /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
    autocomplete: { type: String as PropType<UndTextFieldElement['autocomplete']>, default: undefined },
    /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
    inputMode: { type: String as PropType<UndTextFieldElement['inputMode']>, default: undefined },
    /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
    enterKeyHint: { type: String as PropType<UndTextFieldElement['enterKeyHint']>, default: undefined },
    /** Minimum length (native validation). */
    minLength: { type: Number as PropType<UndTextFieldElement['minLength']>, default: undefined },
    /** Maximum length (native, counted in UTF-16 code units). */
    maxLength: { type: Number as PropType<UndTextFieldElement['maxLength']>, default: undefined },
    /** Pattern the value must match (native validation). */
    pattern: { type: String as PropType<UndTextFieldElement['pattern']>, default: undefined },
    /** Minimum for `type="number"`. */
    min: { type: String as PropType<UndTextFieldElement['min']>, default: undefined },
    /** Maximum for `type="number"`. */
    max: { type: String as PropType<UndTextFieldElement['max']>, default: undefined },
    /** Step for `type="number"`. */
    step: { type: String as PropType<UndTextFieldElement['step']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndTextFieldElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndTextFieldElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndTextFieldElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndTextFieldElement['required']>, default: undefined },
    /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndTextFieldElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndTextFieldElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndTextFieldElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndTextFieldElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndTextFieldElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndTextFieldElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndTextFieldElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndTextFieldElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndTextFieldElement['value']>, default: undefined },
  },
  emits: {
    'und-clear': (_event: CustomEvent<unknown>) => true,
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndTextFieldElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-text-field',
        {
          ...defined,
        onUndClear: (event: CustomEvent<unknown>) => emit('und-clear', event),
        onChange: (event: Event) => emit('change', event),
        onInput: (event: InputEvent) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndTextFieldElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndTextFieldElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
