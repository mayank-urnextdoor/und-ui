// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/indicator.js';
import type { UndIndicator as UndIndicatorElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A decorative checkbox, radio or check mark for custom controls. */
export const UndIndicator = defineComponent({
  name: 'UndIndicator',
  props: {
    ...nativeListenerProps,
    /** The picture: `checkbox` (a box with a check or a bar), `radio` (a circle with a dot) or `check` (a bare check mark, drawn only when checked). */
    type: { type: String as PropType<UndIndicatorElement['type']>, default: undefined },
    /** The state to draw. `indeterminate` is a checkbox-only state; the other types treat it as checked. */
    state: { type: String as PropType<UndIndicatorElement['state']>, default: undefined },
    /** Size: `sm` (20px) or `md` (24px). */
    size: { type: String as PropType<UndIndicatorElement['size']>, default: undefined },
    /** Draws the disabled look. Purely visual: the owning control keeps the real disabled semantics. */
    disabled: { type: Boolean as PropType<UndIndicatorElement['disabled']>, default: undefined },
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
        'und-indicator',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
