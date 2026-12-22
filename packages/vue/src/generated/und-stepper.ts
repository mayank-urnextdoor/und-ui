// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/stepper.js';
import type { UndStepper as UndStepperElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Shows progress through a sequence of steps. */
export const UndStepper = defineComponent({
  name: 'UndStepper',
  props: {
    ...nativeListenerProps,
    /** Where the indicator sits: `inline` (default, a rail above or beside each step) or `on-track` (indicators joined by a connector line). */
    indicatorPosition: { type: String as PropType<UndStepperElement['indicatorPosition']>, default: undefined },
    /** Horizontal only: when the steps would each get less than this width (px), the stepper collapses to the current step with previous and next buttons. */
    minimumStepWidth: { type: Number as PropType<UndStepperElement['minimumStepWidth']>, default: undefined },
    /** Set while the horizontal stepper is collapsed to the current step. */
    collapsed: { type: Boolean as PropType<UndStepperElement['collapsed']>, default: undefined },
    /** Zero-based position of the current step. A value past the last step marks every step completed. */
    current: { type: Number as PropType<UndStepperElement['current']>, default: undefined },
    /** Layout of the steps. */
    orientation: { type: String as PropType<UndStepperElement['orientation']>, default: undefined },
    /** Accessible name of the list (`aria-label`), for example "Checkout progress". */
    label: { type: String as PropType<UndStepperElement['label']>, default: undefined },
    /** Makes the steps the user can go to buttons. */
    clickable: { type: Boolean as PropType<UndStepperElement['clickable']>, default: undefined },
    /** With `clickable`, lets the user go to any step, not only completed ones. */
    nonLinear: { type: Boolean as PropType<UndStepperElement['nonLinear']>, default: undefined },
  },
  emits: {
    'und-step-select': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-stepper',
        {
          ...defined,
        onUndStepSelect: (event: CustomEvent<unknown>) => emit('und-step-select', event),
        },
        slots.default?.(),
      );
    };
  },
});
