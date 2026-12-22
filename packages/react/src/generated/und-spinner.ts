'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/spinner.js';
import type { UndSpinner as UndSpinnerElement } from '@und-ui/core';

export interface UndSpinnerProps
  extends Omit<HTMLAttributes<UndSpinnerElement>, 'size' | 'shade' | 'label' | 'decorative' | 'showLabel'> {
  /** Size of the spinner. */
  size?: UndSpinnerElement['size'];
  /** Colour: `default` (accent), `subtle` (secondary text colour), `on-media` (white, for dark or photo backgrounds) or `inherit` (the current text colour, such as inside a button). */
  shade?: UndSpinnerElement['shade'];
  /** Accessible name. Localize it. */
  label?: UndSpinnerElement['label'];
  /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
  decorative?: UndSpinnerElement['decorative'];
  /** Shows the `label` text under the ring. Rich content (a title and a hint) can be slotted instead; the `label` attribute stays the spoken name. */
  showLabel?: UndSpinnerElement['showLabel'];
  ref?: Ref<UndSpinnerElement>;
}

/** Shows that something is loading. */
export function UndSpinner(props: UndSpinnerProps): ReactElement {
  return createElement('und-spinner', props);
}
