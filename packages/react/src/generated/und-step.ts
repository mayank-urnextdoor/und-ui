'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/step.js';
import type { UndStep as UndStepElement } from '@und-ui/core';

export interface UndStepProps
  extends Omit<HTMLAttributes<UndStepElement>, 'label' | 'description' | 'status' | 'indicator' | 'optional' | 'optionalLabel' | 'state' | 'orientation' | 'onTrack' | 'index' | 'total' | 'clickable'> {
  /** Visible label (or pass the label as children). */
  label?: UndStepElement['label'];
  /** Supporting text under the label. */
  description?: UndStepElement['description'];
  /** Flags the step: `error` (red cross), `success` (green check) or `accent` (current-step mark). Otherwise the stepper derives the look from `current`. */
  status?: UndStepElement['status'];
  /** The indicator: `auto` (check, current mark or number), `number`, or `none`. Put an icon in `slot="indicator"` for a custom one. */
  indicator?: UndStepElement['indicator'];
  /** Marks the step as optional and shows `optional-label` next to the label. */
  optional?: UndStepElement['optional'];
  /** Text shown next to the label of an optional step. */
  optionalLabel?: UndStepElement['optionalLabel'];
  /** The step's state, managed by `und-stepper`. */
  state?: UndStepElement['state'];
  /** Layout, managed by `und-stepper`. */
  orientation?: UndStepElement['orientation'];
  onTrack?: UndStepElement['onTrack'];
  index?: UndStepElement['index'];
  total?: UndStepElement['total'];
  clickable?: UndStepElement['clickable'];
  ref?: Ref<UndStepElement>;
}

/** One step in a stepper. */
export function UndStep(props: UndStepProps): ReactElement {
  return createElement('und-step', props);
}
