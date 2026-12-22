// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/layout.js';
import type { UndLayout as UndLayoutElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Header, start, content, end and footer regions with scroll containment. */
export const UndLayout = defineComponent({
  name: 'UndLayout',
  props: {
    ...nativeListenerProps,
    /** `fill` fits the container and scrolls the content inside; `auto` grows with the content and lets the page scroll. */
    height: { type: String as PropType<UndLayoutElement['height']>, default: undefined },
    /** Maximum width the header, content and footer children align to, as any CSS length (`60ch`, `960px`). */
    contentWidth: { type: String as PropType<UndLayoutElement['contentWidth']>, default: undefined },
    /** Inset of the regions, a space token step (`0` is full bleed). */
    padding: { type: String as PropType<UndLayoutElement['padding']>, default: undefined },
    /** Inset of the content region only (a space step). `0` lets children such as `und-section` run edge to edge while the header and footer keep `padding`. */
    contentPadding: { type: String as PropType<UndLayoutElement['contentPadding']>, default: undefined },
    /** Draws a divider between the header, the footer and the panels and the rest. */
    dividers: { type: Boolean as PropType<UndLayoutElement['dividers']>, default: undefined },
    /** Names the start panel and exposes it as a region. */
    startLabel: { type: String as PropType<UndLayoutElement['startLabel']>, default: undefined },
    /** Names the end panel and exposes it as a region. */
    endLabel: { type: String as PropType<UndLayoutElement['endLabel']>, default: undefined },
    /** Adds a draggable, keyboard-operable handle that resizes the start panel. */
    startResizable: { type: Boolean as PropType<UndLayoutElement['startResizable']>, default: undefined },
    /** Adds a draggable, keyboard-operable handle that resizes the end panel. */
    endResizable: { type: Boolean as PropType<UndLayoutElement['endResizable']>, default: undefined },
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
        'und-layout',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
