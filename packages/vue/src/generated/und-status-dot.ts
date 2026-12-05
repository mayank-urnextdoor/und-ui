// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/status-dot.js';
import type { UndStatusDot as UndStatusDotElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A status marker whose meaning is also in its shape and name. */
export const UndStatusDot = defineComponent({
  name: 'UndStatusDot',
  props: {
    ...nativeListenerProps,
    /** Color intent and shape. */
    tone: { type: String as PropType<UndStatusDotElement['tone']>, default: undefined },
    /** Accessible name of a dot that has no visible text ("Online"). Ignored when the element has text. */
    label: { type: String as PropType<UndStatusDotElement['label']>, default: undefined },
    /** `auto` draws a different shape per tone; `dot` a round dot for every tone (only next to visible text). */
    shape: { type: String as PropType<UndStatusDotElement['shape']>, default: undefined },
    /** Pulses the dot to show ongoing activity (still under reduced motion). */
    pulse: { type: Boolean as PropType<UndStatusDotElement['pulse']>, default: undefined },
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
        'und-status-dot',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
