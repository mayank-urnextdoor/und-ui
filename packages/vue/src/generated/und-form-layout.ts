// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/form-layout.js';
import type { UndFormLayout as UndFormLayoutElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Aligns form fields in label and field columns, stacked on narrow screens. */
export const UndFormLayout = defineComponent({
  name: 'UndFormLayout',
  props: {
    ...nativeListenerProps,
    /** Field arrangement: `vertical` (stacked, labels on top), `horizontal` (one equal column per field) or `horizontal-labels` (a label column, stacking when narrow; same as the default). Overrides `labels`. */
    direction: { type: String as PropType<UndFormLayoutElement['direction']>, default: undefined },
    /** Label position: `side` (default, a label column) or `top` (always stacked). */
    labels: { type: String as PropType<UndFormLayoutElement['labels']>, default: undefined },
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
        'und-form-layout',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
