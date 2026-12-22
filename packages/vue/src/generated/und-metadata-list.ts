// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/metadata-list.js';
import type { UndMetadataList as UndMetadataListElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Label and value pairs as a description list. */
export const UndMetadataList = defineComponent({
  name: 'UndMetadataList',
  props: {
    ...nativeListenerProps,
    /** Label placement: `stacked` puts the label above the value, `inline` puts it beside the value and `horizontal` flows stacked pairs in a wrapping row. */
    layout: { type: String as PropType<UndMetadataListElement['layout']>, default: undefined },
    /** Draws a rule between rows. */
    divided: { type: Boolean as PropType<UndMetadataListElement['divided']>, default: undefined },
    /** `multi` fills the width with columns at least `--und-metadata-list-column-min` wide. */
    columns: { type: String as PropType<UndMetadataListElement['columns']>, default: undefined },
    /** Shows only this many rows, plus a button to reveal the rest. 0 shows all. */
    maxItems: { type: Number as PropType<UndMetadataListElement['maxItems']>, default: undefined },
    /** Text of the button that reveals the hidden rows (localise it). */
    showMoreLabel: { type: String as PropType<UndMetadataListElement['showMoreLabel']>, default: undefined },
    /** Text of the button that hides the extra rows again (localise it). */
    showLessLabel: { type: String as PropType<UndMetadataListElement['showLessLabel']>, default: undefined },
    /** A title above the list (Astryx `title`); it also names the list. */
    heading: { type: String as PropType<UndMetadataListElement['heading']>, default: undefined },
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
        'und-metadata-list',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
