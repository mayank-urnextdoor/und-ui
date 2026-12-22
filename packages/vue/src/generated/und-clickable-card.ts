// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/clickable-card.js';
import type { UndClickableCard as UndClickableCardElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A whole-card link or button without nested interactive elements. */
export const UndClickableCard = defineComponent({
  name: 'UndClickableCard',
  props: {
    ...nativeListenerProps,
    /** Disables the card. A button is disabled natively; a link is not rendered. */
    disabled: { type: Boolean as PropType<UndClickableCardElement['disabled']>, default: undefined },
    /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
    variant: { type: String as PropType<UndClickableCardElement['variant']>, default: undefined },
    /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
    padding: { type: String as PropType<UndClickableCardElement['padding']>, default: undefined },
    /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
    elevation: { type: String as PropType<UndClickableCardElement['elevation']>, default: undefined },
    /** Level of the heading (1 to 6), so the card fits the page outline. */
    headingLevel: { type: Number as PropType<UndClickableCardElement['headingLevel']>, default: undefined },
    /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
    href: { type: String as PropType<UndClickableCardElement['href']>, default: undefined },
    /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
    target: { type: String as PropType<UndClickableCardElement['target']>, default: undefined },
    /** Link relationship (with `href`). */
    rel: { type: String as PropType<UndClickableCardElement['rel']>, default: undefined },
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
        'und-clickable-card',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
