// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/switch.js';
import type { UndSwitch as UndSwitchElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An on/off switch with label, description and error. */
export const UndSwitch = defineComponent({
  name: 'UndSwitch',
  props: {
    ...nativeListenerProps,
    /** Which side of the switch the label sits on: `end` (default) or `start`. */
    labelPosition: { type: String as PropType<UndSwitchElement['labelPosition']>, default: undefined },
    /** `hug` (default) keeps the label next to the switch; `spread` pushes the label and the switch to opposite ends of the row (settings lists). */
    labelSpacing: { type: String as PropType<UndSwitchElement['labelSpacing']>, default: undefined },
    /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
    checked: { type: Boolean as PropType<UndSwitchElement['checked']>, default: undefined },
    /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
    defaultChecked: { type: Boolean as PropType<UndSwitchElement['defaultChecked']>, default: undefined },
    /** Value submitted with `name` when checked. */
    value: { type: String as PropType<UndSwitchElement['value']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndSwitchElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndSwitchElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndSwitchElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndSwitchElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndSwitchElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndSwitchElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndSwitchElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndSwitchElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndSwitchElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndSwitchElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndSwitchElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndSwitchElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `checked`. */
    modelValue: { type: Boolean as PropType<UndSwitchElement['checked']>, default: undefined },
  },
  emits: {
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndSwitchElement['checked']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['checked'] = props.modelValue;
      return h(
        'und-switch',
        {
          ...defined,
        onInput: (event: InputEvent) => emit('input', event),
        onChange: (event: Event) => {
          emit('change', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndSwitchElement).checked);
        },
        },
        slots.default?.(),
      );
    };
  },
});
