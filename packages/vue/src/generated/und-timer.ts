// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/timer.js';
import type { UndTimer as UndTimerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An elapsed-time or countdown timer with start, pause and reset. */
export const UndTimer = defineComponent({
  name: 'UndTimer',
  props: {
    ...nativeListenerProps,
    /** `elapsed` counts up from zero; `countdown` counts down from `duration`. */
    mode: { type: String as PropType<UndTimerElement['mode']>, default: undefined },
    /** Countdown length in seconds. */
    duration: { type: Number as PropType<UndTimerElement['duration']>, default: undefined },
    /** Starts when connected. */
    autostart: { type: Boolean as PropType<UndTimerElement['autostart']>, default: undefined },
    /** Accessible name. */
    label: { type: String as PropType<UndTimerElement['label']>, default: undefined },
    /** Announced when a countdown reaches zero. */
    completeLabel: { type: String as PropType<UndTimerElement['completeLabel']>, default: undefined },
    /** Speak the time every this many seconds while running (0 never). */
    announceEvery: { type: Number as PropType<UndTimerElement['announceEvery']>, default: undefined },
  },
  emits: {
    'und-tick': (_event: CustomEvent<unknown>) => true,
    'und-complete': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-timer',
        {
          ...defined,
        onUndTick: (event: CustomEvent<unknown>) => emit('und-tick', event),
        onUndComplete: (event: CustomEvent<unknown>) => emit('und-complete', event),
        },
        slots.default?.(),
      );
    };
  },
});
