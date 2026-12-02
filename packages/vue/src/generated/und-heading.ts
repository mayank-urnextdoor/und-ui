// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/heading.js';
import type { UndHeading as UndHeadingElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A heading with level semantics and an independent visual size. */
export const UndHeading = defineComponent({
  name: 'UndHeading',
  props: {
    ...nativeListenerProps,
    /** Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything else falls back to 2. */
    level: { type: Number as PropType<UndHeadingElement['level']>, default: undefined },
    /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 to 6 `sm`). */
    size: { type: String as PropType<UndHeadingElement['size']>, default: undefined },
    /** Color intent. */
    tone: { type: String as PropType<UndHeadingElement['tone']>, default: undefined },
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
        'und-heading',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
