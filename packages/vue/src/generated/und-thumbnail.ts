// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/thumbnail.js';
import type { UndThumbnail as UndThumbnailElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An image with an aspect ratio and a fallback. */
export const UndThumbnail = defineComponent({
  name: 'UndThumbnail',
  props: {
    ...nativeListenerProps,
    /** Image URL. Only http(s), blob, `data:image/...` and relative URLs load. */
    src: { type: String as PropType<UndThumbnailElement['src']>, default: undefined },
    /** Text alternative. Required; `""` marks the image decorative. */
    alt: { type: String as PropType<UndThumbnailElement['alt']>, default: undefined },
    /** Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1. */
    ratio: { type: String as PropType<UndThumbnailElement['ratio']>, default: undefined },
    /** How the image fills the box. */
    fit: { type: String as PropType<UndThumbnailElement['fit']>, default: undefined },
    /** Image loading strategy. */
    loading: { type: String as PropType<UndThumbnailElement['loading']>, default: undefined },
  },
  emits: {
    'und-load': (_event: CustomEvent<undefined>) => true,
    'und-error': (_event: CustomEvent<undefined>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-thumbnail',
        {
          ...defined,
        onUndLoad: (event: CustomEvent<undefined>) => emit('und-load', event),
        onUndError: (event: CustomEvent<undefined>) => emit('und-error', event),
        },
        slots.default?.(),
      );
    };
  },
});
