// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/icon.js';
import type { UndIcon as UndIconElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An SVG icon drawn from registered path data. */
export const UndIcon = defineComponent({
  name: 'UndIcon',
  props: {
    ...nativeListenerProps,
    /** Name of a registered icon. */
    name: { type: String as PropType<UndIconElement['name']>, default: undefined },
    /** An icon given directly (property only): path data, an array of `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`. */
    definition: { type: null as unknown as PropType<UndIconElement['definition']>, default: undefined },
    /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
    label: { type: String as PropType<UndIconElement['label']>, default: undefined },
    /** Fixed size: `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32 px (`xsm` is an alias of `xs`). Without it the icon is `1em` (or `--und-icon-size`). */
    size: { type: String as PropType<UndIconElement['size']>, default: undefined },
    /** Color from the theme: primary, secondary, tertiary, disabled, accent, info, success, warning, danger (or error), or a hue (blue, red, green, gray, cyan, teal, yellow, orange, pink, purple). Unset inherits the text color. */
    tone: { type: String as PropType<UndIconElement['tone']>, default: undefined },
    /** Mirrors the icon in right-to-left text (arrows, chevrons, "back"). */
    flipRtl: { type: Boolean as PropType<UndIconElement['flipRtl']>, default: undefined },
    /** Fills the shapes with the icon color as well as stroking them, for solid glyphs (a filled star in a rating, a filled heart). */
    filled: { type: Boolean as PropType<UndIconElement['filled']>, default: undefined },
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
        'und-icon',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
