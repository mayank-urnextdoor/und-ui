// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/selectable-card-group.js';
import type { UndSelectableCardGroup as UndSelectableCardGroupElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A labelled radio or checkbox group of selectable cards. */
export const UndSelectableCardGroup = defineComponent({
  name: 'UndSelectableCardGroup',
  props: {
    ...nativeListenerProps,
    /** Visible group label; names the group. */
    label: { type: String as PropType<UndSelectableCardGroupElement['label']>, default: undefined },
    /** Hint under the label, referenced by `aria-describedby`. */
    description: { type: String as PropType<UndSelectableCardGroupElement['description']>, default: undefined },
    /** Error message under the cards; marks every card's input invalid. */
    error: { type: String as PropType<UndSelectableCardGroupElement['error']>, default: undefined },
    /** Form name given to every card's input (a generated one when unset). */
    name: { type: String as PropType<UndSelectableCardGroupElement['name']>, default: undefined },
    /** `single` (default): one choice, radio semantics. `multiple`: any number, checkbox semantics. */
    type: { type: String as PropType<UndSelectableCardGroupElement['type']>, default: undefined },
    /** `horizontal` (default): cards in a wrapping row. `vertical`: one column. */
    orientation: { type: String as PropType<UndSelectableCardGroupElement['orientation']>, default: undefined },
    /** Disables every card. */
    disabled: { type: Boolean as PropType<UndSelectableCardGroupElement['disabled']>, default: undefined },
    /** Shows the "Required" marker after the label. */
    required: { type: Boolean as PropType<UndSelectableCardGroupElement['required']>, default: undefined },
    /** Hides the label and description visually (they still name the group). */
    labelHidden: { type: Boolean as PropType<UndSelectableCardGroupElement['labelHidden']>, default: undefined },
    /** Initial choice: the `value` of the card to check (comma-separated for `multiple`). Read the live selection with the `value` property. */
    initialValue: { type: String as PropType<UndSelectableCardGroupElement['initialValue']>, default: undefined },
    /** The chosen value (`single`, `''` when none) or values (`multiple`). */
    value: { type: null as unknown as PropType<UndSelectableCardGroupElement['value']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: null as unknown as PropType<UndSelectableCardGroupElement['value']>, default: undefined },
  },
  emits: {
    'change': (_event: Event) => true,
    'update:modelValue': (_value: UndSelectableCardGroupElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-selectable-card-group',
        {
          ...defined,
        onChange: (event: Event) => {
          emit('change', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndSelectableCardGroupElement).value);
        },
        },
        slots.default?.(),
      );
    };
  },
});
