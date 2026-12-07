// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/resize-handle.js';
import type { UndResizeHandle as UndResizeHandleElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A keyboard and pointer splitter that resizes the adjacent pane. */
export const UndResizeHandle = defineComponent({
  name: 'UndResizeHandle',
  props: {
    ...nativeListenerProps,
    /** `vertical` (default): a vertical bar that resizes width. `horizontal`: a horizontal bar that resizes height. */
    orientation: { type: String as PropType<UndResizeHandleElement['orientation']>, default: undefined },
    /** Size of the resized element as a percentage of its container. Unset: measured from the layout. */
    value: { type: Number as PropType<UndResizeHandleElement['value']>, default: undefined },
    /** Smallest size, in percent. */
    min: { type: Number as PropType<UndResizeHandleElement['min']>, default: undefined },
    /** Largest size, in percent. */
    max: { type: Number as PropType<UndResizeHandleElement['max']>, default: undefined },
    /** Percent moved by one arrow key press. */
    step: { type: Number as PropType<UndResizeHandleElement['step']>, default: undefined },
    /** Lets Enter collapse the element to nothing and restore it. */
    collapsible: { type: Boolean as PropType<UndResizeHandleElement['collapsible']>, default: undefined },
    /** The element is collapsed (size zero). */
    collapsed: { type: Boolean as PropType<UndResizeHandleElement['collapsed']>, default: undefined },
    /** Id of the element to resize. Default: the previous sibling (the next one with `reverse`; with `for`, add `reverse` when the named element comes after the handle). */
    for: { type: String as PropType<UndResizeHandleElement['for']>, default: undefined },
    /** The element to resize sits after the handle (an end panel), so dragging toward it shrinks it. */
    reverse: { type: Boolean as PropType<UndResizeHandleElement['reverse']>, default: undefined },
    /** Shows the grab pill only on hover, keyboard focus and drag instead of at rest. */
    hoverPill: { type: Boolean as PropType<UndResizeHandleElement['hoverPill']>, default: undefined },
    /** Accessible name (English default; override per locale). An `aria-label` or `aria-labelledby` attribute wins. */
    label: { type: String as PropType<UndResizeHandleElement['label']>, default: undefined },
  },
  emits: {
    'und-resize': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-resize-handle',
        {
          ...defined,
        onUndResize: (event: CustomEvent<unknown>) => emit('und-resize', event),
        },
        slots.default?.(),
      );
    };
  },
});
