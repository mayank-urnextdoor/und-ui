// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/card.js';
import type { UndCard as UndCardElement } from '@und-ui/core';

/** Groups related content and actions on a surface. */
export const UndCard = defineComponent({
  name: 'UndCard',
  props: {
    /** Surface style. */
    variant: { type: String as PropType<UndCardElement['variant']>, default: undefined },
    /** Level of the heading (1 to 6), so the card fits the page outline. */
    headingLevel: { type: Number as PropType<UndCardElement['headingLevel']>, default: undefined },
    /** Makes the card interactive: the heading becomes a link whose hit area covers the card. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
    href: { type: String as PropType<UndCardElement['href']>, default: undefined },
    /** Link target (with `href`). `_blank` adds `rel="noopener noreferrer"`. */
    target: { type: String as PropType<UndCardElement['target']>, default: undefined },
    /** Link relationship (with `href`). */
    rel: { type: String as PropType<UndCardElement['rel']>, default: undefined },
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
        'und-card',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
