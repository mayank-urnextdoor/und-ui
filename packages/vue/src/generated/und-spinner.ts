// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/spinner.js';
import type { UndSpinner as UndSpinnerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Shows that something is loading. */
export const UndSpinner = defineComponent({
  name: 'UndSpinner',
  props: {
    ...nativeListenerProps,
    /** Size of the spinner. */
    size: { type: String as PropType<UndSpinnerElement['size']>, default: undefined },
    /** Colour: `default` (accent), `subtle` (secondary text colour), `on-media` (white, for dark or photo backgrounds) or `inherit` (the current text colour, such as inside a button). */
    shade: { type: String as PropType<UndSpinnerElement['shade']>, default: undefined },
    /** Accessible name. Localize it. */
    label: { type: String as PropType<UndSpinnerElement['label']>, default: undefined },
    /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
    decorative: { type: Boolean as PropType<UndSpinnerElement['decorative']>, default: undefined },
    /** Shows the `label` text under the ring. Rich content (a title and a hint) can be slotted instead; the `label` attribute stays the spoken name. */
    showLabel: { type: Boolean as PropType<UndSpinnerElement['showLabel']>, default: undefined },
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
        'und-spinner',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
