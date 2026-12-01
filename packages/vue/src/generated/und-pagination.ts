// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/pagination.js';
import type { UndPagination as UndPaginationElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Moves between the pages of a long list. */
export const UndPagination = defineComponent({
  name: 'UndPagination',
  props: {
    ...nativeListenerProps,
    /** The current page (1-based). */
    page: { type: Number as PropType<UndPaginationElement['page']>, default: undefined },
    /** Number of pages. */
    total: { type: Number as PropType<UndPaginationElement['total']>, default: undefined },
    /** Pages shown on each side of the current page. */
    siblings: { type: Number as PropType<UndPaginationElement['siblings']>, default: undefined },
    /** Pages always shown at the start and the end. */
    boundaries: { type: Number as PropType<UndPaginationElement['boundaries']>, default: undefined },
    /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
    hrefTemplate: { type: String as PropType<UndPaginationElement['hrefTemplate']>, default: undefined },
    /** Accessible name of the navigation landmark (localise it). */
    label: { type: String as PropType<UndPaginationElement['label']>, default: undefined },
    /** Accessible name of the previous-page control (localise it). */
    previousLabel: { type: String as PropType<UndPaginationElement['previousLabel']>, default: undefined },
    /** Accessible name of the next-page control (localise it). */
    nextLabel: { type: String as PropType<UndPaginationElement['nextLabel']>, default: undefined },
    /** Accessible name of each page; `{page}` is replaced by the formatted number. */
    pageLabel: { type: String as PropType<UndPaginationElement['pageLabel']>, default: undefined },
  },
  emits: {
    'und-page-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-pagination',
        {
          ...defined,
        onUndPageChange: (event: CustomEvent<unknown>) => emit('und-page-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
