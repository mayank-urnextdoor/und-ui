// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/textarea.js';
import type { UndTextarea as UndTextareaElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A labelled multi-line text input that can grow with its content. */
export const UndTextarea = defineComponent({
  name: 'UndTextarea',
  props: {
    ...nativeListenerProps,
    /** Size: `lg` adds block padding (`sm` and `md` match Astryx and look alike). */
    size: { type: String as PropType<UndTextareaElement['size']>, default: undefined },
    /** Shows a character counter in the bottom corner. With `maxlength` it reads "12/200" and turns red at the limit. */
    showCount: { type: Boolean as PropType<UndTextareaElement['showCount']>, default: undefined },
    /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
    value: { type: String as PropType<UndTextareaElement['value']>, default: undefined },
    /** Value restored on form reset (defaults to the initial `value`). */
    defaultValue: { type: String as PropType<UndTextareaElement['defaultValue']>, default: undefined },
    /** Visible rows (the minimum while auto-resizing). */
    rows: { type: Number as PropType<UndTextareaElement['rows']>, default: undefined },
    /** Grows the field with its content (up to `--und-textarea-max-height`). */
    autoResize: { type: Boolean as PropType<UndTextareaElement['autoResize']>, default: undefined },
    /** Which directions the user can resize the field in. */
    resize: { type: String as PropType<UndTextareaElement['resize']>, default: undefined },
    /** Makes the value read-only (still focusable and submitted). */
    readOnly: { type: Boolean as PropType<UndTextareaElement['readOnly']>, default: undefined },
    /** Placeholder hint. Never a substitute for a label. */
    placeholder: { type: String as PropType<UndTextareaElement['placeholder']>, default: undefined },
    /** Autofill hint, passed through (WCAG 1.3.5). */
    autocomplete: { type: String as PropType<UndTextareaElement['autocomplete']>, default: undefined },
    /** Minimum length (native validation). */
    minLength: { type: Number as PropType<UndTextareaElement['minLength']>, default: undefined },
    /** Maximum length (native, counted in UTF-16 code units). */
    maxLength: { type: Number as PropType<UndTextareaElement['maxLength']>, default: undefined },
    /** Shows a spinner inside the box and marks the textarea `aria-busy`. */
    loading: { type: Boolean as PropType<UndTextareaElement['loading']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndTextareaElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndTextareaElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndTextareaElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndTextareaElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndTextareaElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndTextareaElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndTextareaElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndTextareaElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndTextareaElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndTextareaElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndTextareaElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndTextareaElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndTextareaElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndTextareaElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-textarea',
        {
          ...defined,
        onChange: (event: Event) => emit('change', event),
        onInput: (event: InputEvent) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndTextareaElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndTextareaElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
