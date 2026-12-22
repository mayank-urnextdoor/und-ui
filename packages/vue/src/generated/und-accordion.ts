// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/accordion.js';
import type { UndAccordion as UndAccordionElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Stacked headers that show and hide sections of content. */
export const UndAccordion = defineComponent({
  name: 'UndAccordion',
  props: {
    ...nativeListenerProps,
    /** `single` keeps at most one item open; `multiple` lets items open independently. */
    type: { type: String as PropType<UndAccordionElement['type']>, default: undefined },
    /** `divided` separates items with hairlines; `card` draws every item as its own card, 8px apart. */
    variant: { type: String as PropType<UndAccordionElement['variant']>, default: undefined },
    /** Header spacing of divided rows: `compact` (4px), `balanced` (8px, the default) or `spacious` (12px), as Astryx CollapsibleGroup density. */
    density: { type: String as PropType<UndAccordionElement['density']>, default: undefined },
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
        'und-accordion',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
