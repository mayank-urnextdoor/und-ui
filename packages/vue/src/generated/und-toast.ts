// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/toast.js';
import type { UndToast as UndToastElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A brief notification. */
export const UndToast = defineComponent({
  name: 'UndToast',
  props: {
    ...nativeListenerProps,
    /** The title. */
    label: { type: String as PropType<UndToastElement['label']>, default: undefined },
    /** Color intent. */
    tone: { type: String as PropType<UndToastElement['tone']>, default: undefined },
    /** Look of the card: `inverted` (default, dark on a light page; `danger` paints it in the danger color) or `surface` (a raised card with a stripe in the tone color). */
    variant: { type: String as PropType<UndToastElement['variant']>, default: undefined },
    /** Time in ms before the toast dismisses itself; `0` keeps it until closed. Defaults to 5000, or 0 when the toast has an action. */
    duration: { type: Number as PropType<UndToastElement['duration']>, default: undefined },
    /** `assertive` interrupts the screen reader; reserve it for errors. */
    priority: { type: String as PropType<UndToastElement['priority']>, default: undefined },
    /** Shows the close button (default). Set `dismissible="false"` to hide it; Escape and swipe still work. */
    dismissible: { type: Boolean as PropType<UndToastElement['dismissible']>, default: undefined },
    /** Accessible name of the close button. */
    closeLabel: { type: String as PropType<UndToastElement['closeLabel']>, default: undefined },
  },
  emits: {
    'und-dismiss': (_event: CustomEvent<{ reason: string }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-toast',
        {
          ...defined,
        onUndDismiss: (event: CustomEvent<{ reason: string }>) => emit('und-dismiss', event),
        },
        slots.default?.(),
      );
    };
  },
});
