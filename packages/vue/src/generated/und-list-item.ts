// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/list-item.js';
import type { UndListItem as UndListItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An entry of an und-list. */
export const UndListItem = defineComponent({
  name: 'UndListItem',
  props: {
    ...nativeListenerProps,
    /** Makes the row a link to this URL (checked against the safe URL schemes). */
    href: { type: String as PropType<UndListItemElement['href']>, default: undefined },
    /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
    target: { type: String as PropType<UndListItemElement['target']>, default: undefined },
    /** Link relationship. */
    rel: { type: String as PropType<UndListItemElement['rel']>, default: undefined },
    /** Makes the row a button (when it has no `href`); listen for `click`. */
    interactive: { type: Boolean as PropType<UndListItemElement['interactive']>, default: undefined },
    /** Highlights the row as the current or chosen one. */
    selected: { type: Boolean as PropType<UndListItemElement['selected']>, default: undefined },
    /** Dims the row and turns its link or button off. */
    disabled: { type: Boolean as PropType<UndListItemElement['disabled']>, default: undefined },
    context: { type: null as unknown as PropType<UndListItemElement['context']>, default: undefined },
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
        'und-list-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
