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
    /** Inner padding, a space token step (`0` to `32`). */
    padding: { type: String as PropType<UndSectionElement['padding']>, default: undefined },
    /** Background: `default` (none) or `subtle`. */
    tone: { type: String as PropType<UndSectionElement['tone']>, default: undefined },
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
