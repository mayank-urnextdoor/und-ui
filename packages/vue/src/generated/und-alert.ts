// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/alert.js';
import type { UndAlert as UndAlertElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Shows a short, important message in context. */
export const UndAlert = defineComponent({
  name: 'UndAlert',
  props: {
    ...nativeListenerProps,
    /** Color intent and default icon. */
    tone: { type: String as PropType<UndAlertElement['tone']>, default: undefined },
    /** Live region behaviour. `off` (default) for content present on load; `polite` (role `status`) or `assertive` (role `alert`) for messages that appear or change while the user works. */
    live: { type: String as PropType<UndAlertElement['live']>, default: undefined },
    /** Shows a dismiss button. Pressing it fires `und-dismiss` and hides the alert. */
    dismissible: { type: Boolean as PropType<UndAlertElement['dismissible']>, default: undefined },
    /** Accessible name of the dismiss button (localise it). */
    dismissLabel: { type: String as PropType<UndAlertElement['dismissLabel']>, default: undefined },
  },
  emits: {
    'und-dismiss': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-alert',
        {
          ...defined,
        onUndDismiss: (event: CustomEvent<unknown>) => emit('und-dismiss', event),
        },
        slots.default?.(),
      );
    };
  },
});
