// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/divider.js';
import type { UndDivider as UndDividerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Separates content, optionally with a label. */
export const UndDivider = defineComponent({
  name: 'UndDivider',
  props: {
    ...nativeListenerProps,
    /** Direction of the line. */
    orientation: { type: String as PropType<UndDividerElement['orientation']>, default: undefined },
    /** Weight of the line: `subtle` (default) or `strong`. */
    variant: { type: String as PropType<UndDividerElement['variant']>, default: undefined },
    /** Reaches past the container padding to its edges (`--und-divider-bleed`). */
    fullBleed: { type: Boolean as PropType<UndDividerElement['fullBleed']>, default: undefined },
    /** Purely visual: hides the divider from assistive technology. */
    decorative: { type: Boolean as PropType<UndDividerElement['decorative']>, default: undefined },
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
        'und-divider',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
