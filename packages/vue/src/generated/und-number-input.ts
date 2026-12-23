// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/number-input.js';
import type { UndNumberInput as UndNumberInputElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A labelled number input with steppers and locale-aware formatting. */
export const UndNumberInput = defineComponent({
  name: 'UndNumberInput',
  props: {
    ...nativeListenerProps,
    /** The numeric value, or `null` when empty. The `value` attribute also sets the default that a form reset restores. */
    value: { type: null as unknown as PropType<UndNumberInputElement['value']>, default: undefined },
    /** Value restored on form reset (defaults to the initial `value`). */
    defaultValue: { type: null as unknown as PropType<UndNumberInputElement['defaultValue']>, default: undefined },
    /** Smallest allowed value. Typed values are clamped to it on commit. */
    min: { type: Number as PropType<UndNumberInputElement['min']>, default: undefined },
    /** Largest allowed value. Typed values are clamped to it on commit. */
    max: { type: Number as PropType<UndNumberInputElement['max']>, default: undefined },
    /** Amount of Up, Down and the stepper buttons. */
    step: { type: Number as PropType<UndNumberInputElement['step']>, default: undefined },
    /** Amount of Page Up and Page Down (default: ten steps). */
    largeStep: { type: Number as PropType<UndNumberInputElement['largeStep']>, default: undefined },
    /** BCP 47 locale used to format and parse (for example `en-IN`, `de-DE`, `hi-IN-u-nu-deva`). Defaults to the page language. */
    locale: { type: String as PropType<UndNumberInputElement['locale']>, default: undefined },
    /** ISO 4217 currency code (`INR`): formats as money. */
    currency: { type: String as PropType<UndNumberInputElement['currency']>, default: undefined },
    /** Fewest fraction digits shown. */
    minimumFractionDigits: { type: Number as PropType<UndNumberInputElement['minimumFractionDigits']>, default: undefined },
    /** Most fraction digits shown (default 3, or the digits of `step`). */
    maximumFractionDigits: { type: Number as PropType<UndNumberInputElement['maximumFractionDigits']>, default: undefined },
    /** Turns thousands grouping off. */
    noGrouping: { type: Boolean as PropType<UndNumberInputElement['noGrouping']>, default: undefined },
    /** Hides the stepper buttons (keyboard and wheel-free stepping still work). */
    noSteppers: { type: Boolean as PropType<UndNumberInputElement['noSteppers']>, default: undefined },
    /** Size of the field. */
    size: { type: String as PropType<UndNumberInputElement['size']>, default: undefined },
    /** Makes the value read-only (still focusable and submitted). */
    readOnly: { type: Boolean as PropType<UndNumberInputElement['readOnly']>, default: undefined },
    /** Placeholder hint. Never a substitute for a label. */
    placeholder: { type: String as PropType<UndNumberInputElement['placeholder']>, default: undefined },
    /** Shows a clear button while the field has a value. */
    clearable: { type: Boolean as PropType<UndNumberInputElement['clearable']>, default: undefined },
    /** Unit text shown after the number ("kg", "%"), outside the value. */
    units: { type: String as PropType<UndNumberInputElement['units']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndNumberInputElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndNumberInputElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndNumberInputElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndNumberInputElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndNumberInputElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndNumberInputElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndNumberInputElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndNumberInputElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndNumberInputElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndNumberInputElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndNumberInputElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndNumberInputElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: null as unknown as PropType<UndNumberInputElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'und-value-change': (_event: CustomEvent<unknown>) => true,
    'und-clear': (_event: CustomEvent<unknown>) => true,
    'update:modelValue': (_value: UndNumberInputElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-number-input',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onUndValueChange: (event: CustomEvent<unknown>) => emit('und-value-change', event),
        onUndClear: (event: CustomEvent<unknown>) => emit('und-clear', event),
        onInput: (event: InputEvent) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndNumberInputElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndNumberInputElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
