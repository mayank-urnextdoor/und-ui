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
    /** Label column placement: `stacked` puts the label above the value, `inline` puts it beside the value. */
    layout: { type: String as PropType<UndMetadataListElement['layout']>, default: undefined },
    /** Draws a rule between rows. */
    divided: { type: Boolean as PropType<UndMetadataListElement['divided']>, default: undefined },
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
