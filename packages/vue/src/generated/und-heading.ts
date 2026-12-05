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
    /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 `sm`, 5 `xs`, 6 `2xs`). */
    size: { type: String as PropType<UndHeadingElement['size']>, default: undefined },
    /** Display type (`display-1` largest to `display-3`); wins over `size`. */
    type: { type: String as PropType<UndHeadingElement['type']>, default: undefined },
    /** Color intent. */
    tone: { type: String as PropType<UndHeadingElement['tone']>, default: undefined },
    /** Font weight. Unset keeps the weight of the size (semibold, or regular for display types). */
    weight: { type: String as PropType<UndHeadingElement['weight']>, default: undefined },
    /** Text alignment (logical: `start`, `center`, `end`). */
    align: { type: String as PropType<UndHeadingElement['align']>, default: undefined },
    /** Line wrapping (default `balance`). */
    textWrap: { type: String as PropType<UndHeadingElement['textWrap']>, default: undefined },
    /** Clamps the heading to this many lines with an ellipsis (visual only). */
    lines: { type: Number as PropType<UndHeadingElement['lines']>, default: undefined },
    /** Draws a line through the text. */
    strikethrough: { type: Boolean as PropType<UndHeadingElement['strikethrough']>, default: undefined },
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
