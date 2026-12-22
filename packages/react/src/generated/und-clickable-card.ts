'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/clickable-card.js';
import type { UndClickableCard as UndClickableCardElement } from '@und-ui/core';

export interface UndClickableCardProps
  extends Omit<HTMLAttributes<UndClickableCardElement>, 'disabled' | 'variant' | 'padding' | 'elevation' | 'headingLevel' | 'href' | 'target' | 'rel'> {
  /** Disables the card. A button is disabled natively; a link is not rendered. */
  disabled?: UndClickableCardElement['disabled'];
  /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
  variant?: UndClickableCardElement['variant'];
  /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
  padding?: UndClickableCardElement['padding'];
  /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
  elevation?: UndClickableCardElement['elevation'];
  /** Level of the heading (1 to 6), so the card fits the page outline. */
  headingLevel?: UndClickableCardElement['headingLevel'];
  /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  href?: UndClickableCardElement['href'];
  /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  target?: UndClickableCardElement['target'];
  /** Link relationship (with `href`). */
  rel?: UndClickableCardElement['rel'];
  ref?: Ref<UndClickableCardElement>;
}

/** A whole-card link or button without nested interactive elements. */
export function UndClickableCard(props: UndClickableCardProps): ReactElement {
  return createElement('und-clickable-card', props);
}
