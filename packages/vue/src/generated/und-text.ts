// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/text.js';
import type { UndText as UndTextElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Text with size, weight, tone and optional line clamping. */
export const UndText = defineComponent({
  name: 'UndText',
  props: {
    ...nativeListenerProps,
    /** Type scale step. `inherit` keeps the surrounding font size and line height. */
    size: { type: String as PropType<UndTextElement['size']>, default: undefined },
    /** Font weight. Unset keeps the weight of the size. */
    weight: { type: String as PropType<UndTextElement['weight']>, default: undefined },
    /** Color intent. */
    tone: { type: String as PropType<UndTextElement['tone']>, default: undefined },
    /** Clamps the text to this many lines and ends it with an ellipsis (visual only; the full text stays available to assistive technology). Unset or 0 shows all of it. A clamped text is block level. */
    lines: { type: Number as PropType<UndTextElement['lines']>, default: undefined },
    /** Lays the text out as a block instead of inline. */
    block: { type: Boolean as PropType<UndTextElement['block']>, default: undefined },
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
        'und-text',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
