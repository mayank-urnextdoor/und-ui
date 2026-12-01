'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/spinner.js';
import type { UndSpinner as UndSpinnerElement } from '@und-ui/core';

export interface UndSpinnerProps
  extends Omit<HTMLAttributes<UndSpinnerElement>, 'size' | 'label' | 'decorative'> {
  /** Size of the spinner. */
  size?: UndSpinnerElement['size'];
  /** Accessible name. Localize it. */
  label?: UndSpinnerElement['label'];
  /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
  decorative?: UndSpinnerElement['decorative'];
  ref?: Ref<UndSpinnerElement>;
}

/** Shows that something is loading. */
export function UndSpinner(props: UndSpinnerProps): ReactElement {
  return createElement('und-spinner', props);
}
