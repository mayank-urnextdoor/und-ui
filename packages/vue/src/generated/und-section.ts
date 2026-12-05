// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/section.js';
import type { UndSection as UndSectionElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A page section that becomes a named region landmark when labelled. */
export const UndSection = defineComponent({
  name: 'UndSection',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the region. Takes precedence over the heading text. */
    label: { type: String as PropType<UndSectionElement['label']>, default: undefined },
    /** Inner padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4` (16 px). */
    padding: { type: String as PropType<UndSectionElement['padding']>, default: undefined },
    /** Inline (start and end) padding, a space step. Wins over `padding`. */
    paddingInline: { type: String as PropType<UndSectionElement['paddingInline']>, default: undefined },
    /** Block (top and bottom) padding, a space step. Wins over `padding`. */
    paddingBlock: { type: String as PropType<UndSectionElement['paddingBlock']>, default: undefined },
    /** Inline-start padding, a space step. Wins over `padding-inline`. */
    paddingInlineStart: { type: String as PropType<UndSectionElement['paddingInlineStart']>, default: undefined },
    /** Inline-end padding, a space step. Wins over `padding-inline`. */
    paddingInlineEnd: { type: String as PropType<UndSectionElement['paddingInlineEnd']>, default: undefined },
    /** Block-start padding, a space step. Wins over `padding-block`. */
    paddingBlockStart: { type: String as PropType<UndSectionElement['paddingBlockStart']>, default: undefined },
    /** Block-end padding, a space step. Wins over `padding-block`. */
    paddingBlockEnd: { type: String as PropType<UndSectionElement['paddingBlockEnd']>, default: undefined },
    /** Background: `section` (default, the surface colour), `transparent` or `muted`. */
    variant: { type: String as PropType<UndSectionElement['variant']>, default: undefined },
    /** Legacy background, wins over `variant`: `default` (none) or `subtle`. */
    tone: { type: String as PropType<UndSectionElement['tone']>, default: undefined },
    /** Sides with a divider border, space separated: `top`, `bottom`, `start`, `end`. */
    dividers: { type: String as PropType<UndSectionElement['dividers']>, default: undefined },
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
        'und-section',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
