// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/form-field.js';
import type { UndFormField as UndFormFieldElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Label, description and error wiring for any form control. */
export const UndFormField = defineComponent({
  name: 'UndFormField',
  props: {
    ...nativeListenerProps,
    /** Visible label text. */
    label: { type: String as PropType<UndFormFieldElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndFormFieldElement['description']>, default: undefined },
    /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
    error: { type: String as PropType<UndFormFieldElement['error']>, default: undefined },
    /** Marks the control required (also sets `required` on a native control). */
    required: { type: Boolean as PropType<UndFormFieldElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. */
    optional: { type: Boolean as PropType<UndFormFieldElement['optional']>, default: undefined },
    /** Non-blocking status: `warning` or `success` (or `error`, which marks the control invalid without a custom validity message). A non-empty `error` always wins. */
    status: { type: String as PropType<UndFormFieldElement['status']>, default: undefined },
    /** Message shown for `status`. */
    statusMessage: { type: String as PropType<UndFormFieldElement['statusMessage']>, default: undefined },
    /** `detached` (default: its own box with an icon) or `attached` (tucked under a bordered control such as a native input styled as a text field). */
    statusVariant: { type: String as PropType<UndFormFieldElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree. */
    labelHidden: { type: Boolean as PropType<UndFormFieldElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader). */
    labelTooltip: { type: String as PropType<UndFormFieldElement['labelTooltip']>, default: undefined },
    /** Shows the label as disabled (and disables a native control inside). */
    disabled: { type: Boolean as PropType<UndFormFieldElement['disabled']>, default: undefined },
  },
  emits: {
  },
  setup(props, { slots }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-form-field',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
