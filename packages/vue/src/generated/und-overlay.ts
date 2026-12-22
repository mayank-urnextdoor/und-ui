// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/overlay.js';
import type { UndOverlay as UndOverlayElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Content laid over media, always shown or revealed on hover and focus. */
export const UndOverlay = defineComponent({
  name: 'UndOverlay',
  props: {
    ...nativeListenerProps,
    /** The scrim behind the content: `dark` (default; content in the dark scheme), `light` (content in the light scheme) or `none`. */
    scrim: { type: String as PropType<UndOverlayElement['scrim']>, default: undefined },
    /** Where the content layer sits: `fill` (default, the whole media), `bottom` or `top` (a strip that hugs its content). */
    position: { type: String as PropType<UndOverlayElement['position']>, default: undefined },
    /** Horizontal alignment of the content: `start`, `center` or `end` (default). `center` also centres it vertically in a `fill` layer. */
    align: { type: String as PropType<UndOverlayElement['align']>, default: undefined },
    /** When the content shows: `always` (default), `hover` (pointer over the media, or focus inside it), `hover-or-focus` (the same) or `focus`. */
    showOn: { type: String as PropType<UndOverlayElement['showOn']>, default: undefined },
    /** Controls visibility from code: `open` shows the content, `open="false"` hides it (and makes it inert). Unset follows `show-on`. */
    open: { type: Boolean as PropType<UndOverlayElement['open']>, default: undefined },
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
        'und-overlay',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
