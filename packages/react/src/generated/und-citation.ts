'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/citation.js';
import type { UndCitation as UndCitationElement } from '@und-ui/core';

export interface UndCitationProps
  extends Omit<HTMLAttributes<UndCitationElement>, 'index' | 'href' | 'target' | 'label' | 'sourceTitle' | 'variant' | 'src'> {
  /** The citation number (1-based). */
  index?: UndCitationElement['index'];
  /** Link to the source. Only http, https, mailto, tel and relative URLs render as a link. */
  href?: UndCitationElement['href'];
  /** Link target (default `_blank`). */
  target?: UndCitationElement['target'];
  /** Accessible name of the link, with `{n}` for the number (default `Source {n}`). The source title is appended when set. */
  label?: UndCitationElement['label'];
  /** Title of the source, used in the accessible name. */
  sourceTitle?: UndCitationElement['sourceTitle'];
  /** `number` (default) shows a small numbered badge; `label` shows a pill with the source title (or the number) and an optional `src` icon. */
  variant?: UndCitationElement['variant'];
  /** Image URL of a favicon or logo for the `label` variant. Only safe image URLs are used. */
  src?: UndCitationElement['src'];
  ref?: Ref<UndCitationElement>;
}

/** Numbered source reference that links out, with an optional preview. */
export function UndCitation(props: UndCitationProps): ReactElement {
  return createElement('und-citation', props);
}
