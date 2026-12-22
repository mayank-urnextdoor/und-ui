'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/stepper.js';
import type { UndStepper as UndStepperElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndStepperProps
  extends Omit<HTMLAttributes<UndStepperElement>, 'indicatorPosition' | 'minimumStepWidth' | 'collapsed' | 'current' | 'orientation' | 'label' | 'clickable' | 'nonLinear' | 'onUndStepSelect'> {
  /** Where the indicator sits: `inline` (default, a rail above or beside each step) or `on-track` (indicators joined by a connector line). */
  indicatorPosition?: UndStepperElement['indicatorPosition'];
  /** Horizontal only: when the steps would each get less than this width (px), the stepper collapses to the current step with previous and next buttons. */
  minimumStepWidth?: UndStepperElement['minimumStepWidth'];
  /** Set while the horizontal stepper is collapsed to the current step. */
  collapsed?: UndStepperElement['collapsed'];
  /** Zero-based position of the current step. A value past the last step marks every step completed. */
  current?: UndStepperElement['current'];
  /** Layout of the steps. */
  orientation?: UndStepperElement['orientation'];
  /** Accessible name of the list (`aria-label`), for example "Checkout progress". */
  label?: UndStepperElement['label'];
  /** Makes the steps the user can go to buttons. */
  clickable?: UndStepperElement['clickable'];
  /** With `clickable`, lets the user go to any step, not only completed ones. */
  nonLinear?: UndStepperElement['nonLinear'];
  /** The user chose a step. Cancelable: `preventDefault()` keeps `current` where it is. */
  onUndStepSelect?: (event: UndEvent<CustomEvent<unknown>, UndStepperElement>) => void;
  ref?: Ref<UndStepperElement>;
}

/** Shows progress through a sequence of steps. */
export function UndStepper(props: UndStepperProps): ReactElement {
  const { onUndStepSelect, ...rest } = props;
  return createElement('und-stepper', {
    ...rest,
    'onund-step-select': onUndStepSelect,
  });
}
