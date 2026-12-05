// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/progress.js';
import type { UndProgress as UndProgressElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Determinate or indeterminate progress, as a bar or a ring. */
export const UndProgress = defineComponent({
  name: 'UndProgress',
  props: {
    ...nativeListenerProps,
    /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
    value: { type: Number as PropType<UndProgressElement['value']>, default: undefined },
    /** Value at completion. */
    max: { type: Number as PropType<UndProgressElement['max']>, default: undefined },
    /** A horizontal bar or a ring. */
    variant: { type: String as PropType<UndProgressElement['variant']>, default: undefined },
    /** Color intent of the indicator (`neutral` is the secondary text colour). */
    tone: { type: String as PropType<UndProgressElement['tone']>, default: undefined },
    /** Thickness (linear) or diameter (circular). */
    size: { type: String as PropType<UndProgressElement['size']>, default: undefined },
    /** Accessible name, such as "Uploading photo". Required. */
    label: { type: String as PropType<UndProgressElement['label']>, default: undefined },
    /** Overrides the spoken value, such as "3 of 10 files". */
    valueText: { type: String as PropType<UndProgressElement['valueText']>, default: undefined },
    /** Shows the label above the bar. */
    showLabel: { type: Boolean as PropType<UndProgressElement['showLabel']>, default: undefined },
    /** Shows the value text above the bar, at the inline end (not when indeterminate). */
    showValue: { type: Boolean as PropType<UndProgressElement['showValue']>, default: undefined },
    /** Dims the bar and its text, for a cancelled or paused task. */
    disabled: { type: Boolean as PropType<UndProgressElement['disabled']>, default: undefined },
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
        'und-progress',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
