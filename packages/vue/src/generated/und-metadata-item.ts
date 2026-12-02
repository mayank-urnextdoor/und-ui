// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/metadata-item.js';
import type { UndMetadataItem as UndMetadataItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A label and value pair of an und-metadata-list. */
export const UndMetadataItem = defineComponent({
  name: 'UndMetadataItem',
  props: {
    ...nativeListenerProps,
    /** The term (plain text). */
    label: { type: String as PropType<UndMetadataItemElement['label']>, default: undefined },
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
        'und-metadata-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
