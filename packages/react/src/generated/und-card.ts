'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/card.js';
import type { UndCard as UndCardElement } from '@und-ui/core';

export interface UndCardProps
  extends Omit<HTMLAttributes<UndCardElement>, 'variant' | 'padding' | 'elevation' | 'headingLevel' | 'href' | 'target' | 'rel'> {
  /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
  variant?: UndCardElement['variant'];
  /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
  padding?: UndCardElement['padding'];
  /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
  elevation?: UndCardElement['elevation'];
  /** Level of the heading (1 to 6), so the card fits the page outline. */
  headingLevel?: UndCardElement['headingLevel'];
  /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  href?: UndCardElement['href'];
  /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  target?: UndCardElement['target'];
  /** Link relationship (with `href`). */
  rel?: UndCardElement['rel'];
  ref?: Ref<UndCardElement>;
}

/** Groups related content and actions on a surface. */
export function UndCard(props: UndCardProps): ReactElement {
  return createElement('und-card', props);
}
