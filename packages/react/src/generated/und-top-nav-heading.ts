'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/top-nav-heading.js';
import type { UndTopNavHeading as UndTopNavHeadingElement } from '@und-ui/core';

export interface UndTopNavHeadingProps
  extends Omit<HTMLAttributes<UndTopNavHeadingElement>, 'href' | 'heading'> {
  /** Link target of the whole heading. */
  href?: UndTopNavHeadingElement['href'];
  /** The heading text (or put text in the default slot). */
  heading?: UndTopNavHeadingElement['heading'];
  ref?: Ref<UndTopNavHeadingElement>;
}

/** A navigation bar heading with an optional logo. */
export function UndTopNavHeading(props: UndTopNavHeadingProps): ReactElement {
  return createElement('und-top-nav-heading', props);
}
