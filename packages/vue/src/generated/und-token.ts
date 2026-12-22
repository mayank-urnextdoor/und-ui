// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/token.js';
import type { UndToken as UndTokenElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A tag or chip with an optional remove button. */
export const UndToken = defineComponent({
  name: 'UndToken',
  props: {
    ...nativeListenerProps,
    /** Makes the token a button (icon and text): listen for `click`. The remove button stays a separate button after it. */
    clickable: { type: Boolean as PropType<UndTokenElement['clickable']>, default: undefined },
    /** Identifies the token in `und-remove`; defaults to its text. */
    value: { type: String as PropType<UndTokenElement['value']>, default: undefined },
    /** Shows the remove button. */
    removable: { type: Boolean as PropType<UndTokenElement['removable']>, default: undefined },
    /** Disables the remove button. */
    disabled: { type: Boolean as PropType<UndTokenElement['disabled']>, default: undefined },
    /** Accessible name of the remove button; `{label}` is replaced by the token text. */
    removeLabel: { type: String as PropType<UndTokenElement['removeLabel']>, default: undefined },
    /** Height: `sm` 20px, `md` 24px, `lg` 28px. */
    size: { type: String as PropType<UndTokenElement['size']>, default: undefined },
    /** Colour: `default` (a neutral tint) or a categorical colour (a tinted fill with dark text). */
    color: { type: String as PropType<UndTokenElement['color']>, default: undefined },
  },
  emits: {
    'und-remove': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-token',
        {
          ...defined,
        onUndRemove: (event: CustomEvent<unknown>) => emit('und-remove', event),
        },
        slots.default?.(),
      );
    };
  },
});
