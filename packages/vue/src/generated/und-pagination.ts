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
    /** What sits between the previous and next controls: numbered `pages` (default), a row of `dots` (one per page), `compact` text such as "Page 5 of 10", or `count` text such as "21–40 of 200" (needs `page-size` and `item-count`). */
    variant: { type: String as PropType<UndPaginationElement['variant']>, default: undefined },
    /** Items per page, for the `count` variant. */
    pageSize: { type: Number as PropType<UndPaginationElement['pageSize']>, default: undefined },
    /** Comma-separated page sizes (`10,25,50`). Shows a page-size select; choosing a size fires `und-page-size-change` and resets to page 1. */
    pageSizeOptions: { type: String as PropType<UndPaginationElement['pageSizeOptions']>, default: undefined },
    /** Control size: `md` (default) or `sm`. */
    size: { type: String as PropType<UndPaginationElement['size']>, default: undefined },
    /** Accessible name of the page-size select. */
    pageSizeLabel: { type: String as PropType<UndPaginationElement['pageSizeLabel']>, default: undefined },
    /** Total items, for the `count` variant. */
    itemCount: { type: Number as PropType<UndPaginationElement['itemCount']>, default: undefined },
    /** Text of the `compact` variant; `{page}` and `{total}` are replaced. */
    compactLabel: { type: String as PropType<UndPaginationElement['compactLabel']>, default: undefined },
    /** Text of the `count` variant; `{start}`, `{end}` and `{count}` are replaced. */
    countLabel: { type: String as PropType<UndPaginationElement['countLabel']>, default: undefined },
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
