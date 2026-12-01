'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/link.js';
import type { UndLink as UndLinkElement } from '@und-ui/core';

export interface UndLinkProps
  extends Omit<HTMLAttributes<UndLinkElement>, 'href' | 'target' | 'rel' | 'download' | 'variant' | 'underline' | 'newTabLabel'> {
  /** Destination URL. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  href?: UndLinkElement['href'];
  /** Browsing context. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`; `_blank` also adds an icon and a "(opens in new tab)" note for assistive technology. */
  target?: UndLinkElement['target'];
  /** Link relationship tokens. */
  rel?: UndLinkElement['rel'];
  /** Downloads the resource, optionally under this file name. */
  download?: UndLinkElement['download'];
  /** `inline` sits in running text and is always underlined; `standalone` is a link on its own line (underline on hover); `subtle` takes the surrounding text color. */
  variant?: UndLinkElement['variant'];
  /** Overrides the variant's underline. Inline links in body text should stay underlined (WCAG 1.4.1). */
  underline?: UndLinkElement['underline'];
  /** Text appended for assistive technology when `target="_blank"`. Localize it. */
  newTabLabel?: UndLinkElement['newTabLabel'];
  ref?: Ref<UndLinkElement>;
}

/** Navigates to another page or resource. */
export function UndLink(props: UndLinkProps): ReactElement {
  return createElement('und-link', props);
}
