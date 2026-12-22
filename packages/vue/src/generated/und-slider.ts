// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/slider.js';
import type { UndSlider as UndSliderElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A slider for a value or a range, with Intl-formatted value text. */
export const UndSlider = defineComponent({
  name: 'UndSlider',
  props: {
    ...nativeListenerProps,
    /** `text` shows the formatted value after the track (`none`, the default, shows nothing). */
    valueDisplay: { type: String as PropType<UndSliderElement['valueDisplay']>, default: undefined },
    /** Unit for the shown and announced value, as an `Intl.NumberFormat` unit (`percent`, `fahrenheit`, `kilobyte`): "72°F". Ignored when `formatOptions` is set. */
    unit: { type: String as PropType<UndSliderElement['unit']>, default: undefined },
    /** Tick marks along the track: comma-separated values, each optionally `value:label` (`0,25,50,75,100` labels each tick with its value; `0:Low,100:High`). */
    marks: { type: String as PropType<UndSliderElement['marks']>, default: undefined },
    /** The value (single mode) or the start of the range (range mode). */
    value: { type: Number as PropType<UndSliderElement['value']>, default: undefined },
    /** The end of the range (range mode). Defaults to `max`. */
    valueEnd: { type: Number as PropType<UndSliderElement['valueEnd']>, default: undefined },
    /** Smallest value. */
    min: { type: Number as PropType<UndSliderElement['min']>, default: undefined },
    /** Largest value. */
    max: { type: Number as PropType<UndSliderElement['max']>, default: undefined },
    /** Granularity of the value (arrow keys move one step). */
    step: { type: Number as PropType<UndSliderElement['step']>, default: undefined },
    /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
    largeStep: { type: Number as PropType<UndSliderElement['largeStep']>, default: undefined },
    /** Two thumbs: `value` is the start and `value-end` the end of the range. */
    range: { type: Boolean as PropType<UndSliderElement['range']>, default: undefined },
    /** Accessible name suffix of the start thumb in range mode. */
    startLabel: { type: String as PropType<UndSliderElement['startLabel']>, default: undefined },
    /** Accessible name suffix of the end thumb in range mode. */
    endLabel: { type: String as PropType<UndSliderElement['endLabel']>, default: undefined },
    /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
    formatOptions: { type: null as unknown as PropType<UndSliderElement['formatOptions']>, default: undefined },
    /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
    valueText: { type: null as unknown as PropType<UndSliderElement['valueText']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndSliderElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndSliderElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndSliderElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndSliderElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndSliderElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndSliderElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndSliderElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndSliderElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndSliderElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndSliderElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndSliderElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndSliderElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: Number as PropType<UndSliderElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndSliderElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-slider',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onInput: (event: InputEvent) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndSliderElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndSliderElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
