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
    /** Accessible name when there is no `alt` (a placeholder or file chip, for example the file name). Shown to assistive technology only. */
    label: { type: String as PropType<UndThumbnailElement['label']>, default: undefined },
    /** Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1. */
    ratio: { type: String as PropType<UndThumbnailElement['ratio']>, default: undefined },
    /** How the image fills the box. */
    fit: { type: String as PropType<UndThumbnailElement['fit']>, default: undefined },
    /** Image loading strategy. */
    loading: { type: String as PropType<UndThumbnailElement['loading']>, default: undefined },
    /** Shows that the image is uploading or loading: a spinner over the image, or a shimmer while there is no image. Sets `aria-busy` on the host. */
    busy: { type: Boolean as PropType<UndThumbnailElement['busy']>, default: undefined },
    /** Dims the thumbnail and makes the remove button inert. */
    disabled: { type: Boolean as PropType<UndThumbnailElement['disabled']>, default: undefined },
    /** Adds an overlaid remove button that fires `und-remove`. */
    removable: { type: Boolean as PropType<UndThumbnailElement['removable']>, default: undefined },
    /** When the remove button shows: `hover` (on hover and keyboard focus, and always on touch screens) or `always`. */
    showRemoveOn: { type: String as PropType<UndThumbnailElement['showRemoveOn']>, default: undefined },
    /** Accessible name of the remove button (localise it, and name the file, for example "Remove beach.jpg"). */
    removeLabel: { type: String as PropType<UndThumbnailElement['removeLabel']>, default: undefined },
  },
  emits: {
    'und-load': (_event: CustomEvent<undefined>) => true,
    'und-error': (_event: CustomEvent<undefined>) => true,
    'und-remove': (_event: CustomEvent<undefined>) => true,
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
        onUndRemove: (event: CustomEvent<undefined>) => emit('und-remove', event),
        },
        slots.default?.(),
      );
    };
  },
});
