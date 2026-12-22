'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/top-nav-featured-card.js';
import type { UndTopNavFeaturedCard as UndTopNavFeaturedCardElement } from '@und-ui/core';

export interface UndTopNavFeaturedCardProps
  extends Omit<HTMLAttributes<UndTopNavFeaturedCardElement>, 'heading' | 'description' | 'image' | 'imageAlt' | 'linkLabel' | 'linkHref'> {
  heading?: UndTopNavFeaturedCardElement['heading'];
  description?: UndTopNavFeaturedCardElement['description'];
  /** Image URL. */
  image?: UndTopNavFeaturedCardElement['image'];
  /** Alternative text of the image (empty for a decorative one). */
  imageAlt?: UndTopNavFeaturedCardElement['imageAlt'];
  /** Text of the link. */
  linkLabel?: UndTopNavFeaturedCardElement['linkLabel'];
  /** Target of the link. */
  linkHref?: UndTopNavFeaturedCardElement['linkHref'];
  ref?: Ref<UndTopNavFeaturedCardElement>;
}

/** A featured card for a mega menu panel. */
export function UndTopNavFeaturedCard(props: UndTopNavFeaturedCardProps): ReactElement {
  return createElement('und-top-nav-featured-card', props);
}
