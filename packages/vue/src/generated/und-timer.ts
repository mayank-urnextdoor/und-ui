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
    /** Counts up from this moment (an ISO 8601 string or epoch milliseconds) and starts on its own, so `elapsed` shows the time since then. */
    startTime: { type: String as PropType<UndTimerElement['startTime']>, default: undefined },
    /** Text format: `digital` (default, `05:09`), `clock` (`5:09`, `1:05:09`) or `elapsed` (`5m 09s`, `1h 05m`). */
    format: { type: String as PropType<UndTimerElement['format']>, default: undefined },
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
