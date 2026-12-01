// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/skeleton.js';
import type { UndSkeleton as UndSkeletonElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Placeholder shapes for loading content. */
export const UndSkeleton = defineComponent({
  name: 'UndSkeleton',
  props: {
    ...nativeListenerProps,
    /** Placeholder shape. */
    shape: { type: String as PropType<UndSkeletonElement['shape']>, default: undefined },
    /** Number of text lines (`text` shape). The last of several lines is shorter. */
    lines: { type: Number as PropType<UndSkeletonElement['lines']>, default: undefined },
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
        'und-skeleton',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
