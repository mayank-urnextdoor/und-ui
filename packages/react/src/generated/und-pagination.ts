'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/pagination.js';
import type { UndPagination as UndPaginationElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndPaginationProps
  extends Omit<HTMLAttributes<UndPaginationElement>, 'page' | 'total' | 'siblings' | 'boundaries' | 'hrefTemplate' | 'label' | 'previousLabel' | 'nextLabel' | 'pageLabel' | 'onUndPageChange'> {
  /** The current page (1-based). */
  page?: UndPaginationElement['page'];
  /** Number of pages. */
  total?: UndPaginationElement['total'];
  /** Pages shown on each side of the current page. */
  siblings?: UndPaginationElement['siblings'];
  /** Pages always shown at the start and the end. */
  boundaries?: UndPaginationElement['boundaries'];
  /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
  hrefTemplate?: UndPaginationElement['hrefTemplate'];
  /** Accessible name of the navigation landmark (localise it). */
  label?: UndPaginationElement['label'];
  /** Accessible name of the previous-page control (localise it). */
  previousLabel?: UndPaginationElement['previousLabel'];
  /** Accessible name of the next-page control (localise it). */
  nextLabel?: UndPaginationElement['nextLabel'];
  /** Accessible name of each page; `{page}` is replaced by the formatted number. */
  pageLabel?: UndPaginationElement['pageLabel'];
  /** Before the page changes. Cancelable: call `preventDefault()` to handle navigation yourself. */
  onUndPageChange?: (event: UndEvent<CustomEvent<unknown>, UndPaginationElement>) => void;
  ref?: Ref<UndPaginationElement>;
}

/** Moves between the pages of a long list. */
export function UndPagination(props: UndPaginationProps): ReactElement {
  const { onUndPageChange, ...rest } = props;
  return createElement('und-pagination', {
    ...rest,
    'onund-page-change': onUndPageChange,
  });
}
