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
    /** Corner radius: `none`/`0` square, `1` 4px, `2` 8px, `3`/`4` 12px (the default), `rounded` a pill. A circle stays round. */
    radius: { type: String as PropType<UndSkeletonElement['radius']>, default: undefined },
    /** Animation: `pulse` (a stepped fade), `shimmer` (a moving highlight) or `none`. */
    effect: { type: String as PropType<UndSkeletonElement['effect']>, default: undefined },
    /** Position in a group of skeletons; each step delays the fade by 100ms so the group fades in a wave. */
    index: { type: Number as PropType<UndSkeletonElement['index']>, default: undefined },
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
