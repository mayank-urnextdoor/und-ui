// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/step.js';
import type { UndStep as UndStepElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** One step in a stepper. */
export const UndStep = defineComponent({
  name: 'UndStep',
  props: {
    ...nativeListenerProps,
    /** Visible label (or pass the label as children). */
    label: { type: String as PropType<UndStepElement['label']>, default: undefined },
    /** Supporting text under the label. */
    description: { type: String as PropType<UndStepElement['description']>, default: undefined },
    /** Set to `error` to flag the step. Otherwise the stepper derives the state. */
    status: { type: String as PropType<UndStepElement['status']>, default: undefined },
    /** The step's state, managed by `und-stepper`. */
    state: { type: String as PropType<UndStepElement['state']>, default: undefined },
    /** Layout, managed by `und-stepper`. */
    orientation: { type: String as PropType<UndStepElement['orientation']>, default: undefined },
    index: { type: Number as PropType<UndStepElement['index']>, default: undefined },
    total: { type: Number as PropType<UndStepElement['total']>, default: undefined },
    clickable: { type: Boolean as PropType<UndStepElement['clickable']>, default: undefined },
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
        'und-step',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
