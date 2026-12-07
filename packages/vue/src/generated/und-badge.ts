// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/badge.js';
import type { UndBadge as UndBadgeElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Static status, count or category label. */
export const UndBadge = defineComponent({
  name: 'UndBadge',
  props: {
    ...nativeListenerProps,
    /** Color intent. */
    tone: { type: String as PropType<UndBadgeElement['tone']>, default: undefined },
    /** Visual style. Unset: status tones (`info`, `success`, `warning`, `danger`) are solid and every other badge is a soft tint (the Astryx look). */
    variant: { type: String as PropType<UndBadgeElement['variant']>, default: undefined },
    /** Size of the badge. */
    size: { type: String as PropType<UndBadgeElement['size']>, default: undefined },
    /** Shows a status dot before the text (decorative; the text carries the meaning). */
    dot: { type: Boolean as PropType<UndBadgeElement['dot']>, default: undefined },
    /** Categorical colour (a tinted fill with dark text); overrides `tone`. */
    color: { type: String as PropType<UndBadgeElement['color']>, default: undefined },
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
        'und-badge',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
