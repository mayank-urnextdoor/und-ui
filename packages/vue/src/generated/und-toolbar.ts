// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/toolbar.js';
import type { UndToolbar as UndToolbarElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A single tab stop with arrow-key navigation across its controls. */
export const UndToolbar = defineComponent({
  name: 'UndToolbar',
  props: {
    ...nativeListenerProps,
    /** Height of the bar and of its controls: `sm`, `md` (default) or `lg`. Give the controls the same `size`. */
    size: { type: String as PropType<UndToolbarElement['size']>, default: undefined },
    /** `muted` fills the bar with the canvas colour. */
    variant: { type: String as PropType<UndToolbarElement['variant']>, default: undefined },
    /** Space-separated edges that get a divider line: `top`, `bottom`. */
    dividers: { type: String as PropType<UndToolbarElement['dividers']>, default: undefined },
    /** Accessible name of the toolbar (`aria-label`). Required when a page has more than one toolbar. */
    label: { type: String as PropType<UndToolbarElement['label']>, default: undefined },
    /** Layout and arrow-key axis. */
    orientation: { type: String as PropType<UndToolbarElement['orientation']>, default: undefined },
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
        'und-toolbar',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
