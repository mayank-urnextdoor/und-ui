// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/selectable-card.js';
import type { UndSelectableCard as UndSelectableCardElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A card that is a checkbox or radio, selectable anywhere on the card. */
export const UndSelectableCard = defineComponent({
  name: 'UndSelectableCard',
  props: {
    ...nativeListenerProps,
    /** Resting shadow depth: `none` (default), `low`, `med` or `high`. The selection ring layers on top. */
    elevation: { type: String as PropType<UndSelectableCardElement['elevation']>, default: undefined },
    /** Fills the card with a tone (`blue`, `cyan`, `green`, `orange`, `pink`, `purple`, `red`, `teal`, `yellow`, `gray`); the selection ring takes the tone's edge colour. */
    color: { type: String as PropType<UndSelectableCardElement['color']>, default: undefined },
    /** `checkbox` toggles on its own; `radio` selects one card of those that share a `name`. */
    type: { type: String as PropType<UndSelectableCardElement['type']>, default: undefined },
    /** Hides the check circle or box: the selected ring alone shows the state. The native input stays for keyboard, forms and assistive technology. */
    hideIndicator: { type: Boolean as PropType<UndSelectableCardElement['hideIndicator']>, default: undefined },
    /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
    checked: { type: Boolean as PropType<UndSelectableCardElement['checked']>, default: undefined },
    /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
    defaultChecked: { type: Boolean as PropType<UndSelectableCardElement['defaultChecked']>, default: undefined },
    /** Value submitted with `name` when checked. */
    value: { type: String as PropType<UndSelectableCardElement['value']>, default: undefined },
    /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
    label: { type: String as PropType<UndSelectableCardElement['label']>, default: undefined },
    /** Help text under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndSelectableCardElement['description']>, default: undefined },
    /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
    error: { type: String as PropType<UndSelectableCardElement['error']>, default: undefined },
    /** Requires a value before the form submits (native constraint validation). */
    required: { type: Boolean as PropType<UndSelectableCardElement['required']>, default: undefined },
    /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
    optional: { type: Boolean as PropType<UndSelectableCardElement['optional']>, default: undefined },
    /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
    disabled: { type: Boolean as PropType<UndSelectableCardElement['disabled']>, default: undefined },
    /** Name submitted with the form data. */
    name: { type: String as PropType<UndSelectableCardElement['name']>, default: undefined },
    /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
    status: { type: String as PropType<UndSelectableCardElement['status']>, default: undefined },
    /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
    statusMessage: { type: String as PropType<UndSelectableCardElement['statusMessage']>, default: undefined },
    /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
    statusVariant: { type: String as PropType<UndSelectableCardElement['statusVariant']>, default: undefined },
    /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
    labelHidden: { type: Boolean as PropType<UndSelectableCardElement['labelHidden']>, default: undefined },
    /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
    labelTooltip: { type: String as PropType<UndSelectableCardElement['labelTooltip']>, default: undefined },
    /** `v-model` value, bound to `checked`. */
    modelValue: { type: Boolean as PropType<UndSelectableCardElement['checked']>, default: undefined },
  },
  emits: {
    'input': (_event: InputEvent) => true,
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndSelectableCardElement['checked']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['checked'] = props.modelValue;
      return h(
        'und-selectable-card',
        {
          ...defined,
        onInput: (event: InputEvent) => emit('input', event),
        onChange: (event: Event) => {
          emit('change', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndSelectableCardElement).checked);
        },
        },
        slots.default?.(),
      );
    };
  },
});
