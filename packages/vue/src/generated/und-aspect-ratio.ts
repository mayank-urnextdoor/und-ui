// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/aspect-ratio.js';
import type { UndAspectRatio as UndAspectRatioElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A box with a fixed aspect ratio that fills slotted media. */
export const UndAspectRatio = defineComponent({
  name: 'UndAspectRatio',
  props: {
    ...nativeListenerProps,
    /** Width over height: `16/9`, `4:3` or a number such as `1.5`. */
    ratio: { type: String as PropType<UndAspectRatioElement['ratio']>, default: undefined },
    /** How an image or video fills the box: `cover` (default), `contain`, `fill`. */
    fit: { type: String as PropType<UndAspectRatioElement['fit']>, default: undefined },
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
        'und-aspect-ratio',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
