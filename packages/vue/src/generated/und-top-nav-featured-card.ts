// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/top-nav-featured-card.js';
import type { UndTopNavFeaturedCard as UndTopNavFeaturedCardElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A featured card for a mega menu panel. */
export const UndTopNavFeaturedCard = defineComponent({
  name: 'UndTopNavFeaturedCard',
  props: {
    ...nativeListenerProps,
    heading: { type: String as PropType<UndTopNavFeaturedCardElement['heading']>, default: undefined },
    description: { type: String as PropType<UndTopNavFeaturedCardElement['description']>, default: undefined },
    /** Image URL. */
    image: { type: String as PropType<UndTopNavFeaturedCardElement['image']>, default: undefined },
    /** Alternative text of the image (empty for a decorative one). */
    imageAlt: { type: String as PropType<UndTopNavFeaturedCardElement['imageAlt']>, default: undefined },
    /** Text of the link. */
    linkLabel: { type: String as PropType<UndTopNavFeaturedCardElement['linkLabel']>, default: undefined },
    /** Target of the link. */
    linkHref: { type: String as PropType<UndTopNavFeaturedCardElement['linkHref']>, default: undefined },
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
        'und-top-nav-featured-card',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
