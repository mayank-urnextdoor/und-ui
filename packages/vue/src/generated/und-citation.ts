// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/citation.js';
import type { UndCitation as UndCitationElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Numbered source reference that links out, with an optional preview. */
export const UndCitation = defineComponent({
  name: 'UndCitation',
  props: {
    ...nativeListenerProps,
    /** The citation number (1-based). */
    index: { type: Number as PropType<UndCitationElement['index']>, default: undefined },
    /** Link to the source. Only http, https, mailto, tel and relative URLs render as a link. */
    href: { type: String as PropType<UndCitationElement['href']>, default: undefined },
    /** Link target (default `_blank`). */
    target: { type: String as PropType<UndCitationElement['target']>, default: undefined },
    /** Accessible name of the link, with `{n}` for the number (default `Source {n}`). The source title is appended when set. */
    label: { type: String as PropType<UndCitationElement['label']>, default: undefined },
    /** Title of the source, used in the accessible name. */
    sourceTitle: { type: String as PropType<UndCitationElement['sourceTitle']>, default: undefined },
    /** `number` (default) shows a small numbered badge; `label` shows a pill with the source title (or the number) and an optional `src` icon. */
    variant: { type: String as PropType<UndCitationElement['variant']>, default: undefined },
    /** Image URL of a favicon or logo for the `label` variant. Only safe image URLs are used. */
    src: { type: String as PropType<UndCitationElement['src']>, default: undefined },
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
        'und-citation',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
