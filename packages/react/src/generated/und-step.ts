'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/step.js';
import type { UndStep as UndStepElement } from '@und-ui/core';

export interface UndStepProps
  extends Omit<HTMLAttributes<UndStepElement>, 'label' | 'description' | 'status' | 'state' | 'orientation' | 'index' | 'total' | 'clickable'> {
  /** Visible label (or pass the label as children). */
  label?: UndStepElement['label'];
  /** Supporting text under the label. */
  description?: UndStepElement['description'];
  /** Set to `error` to flag the step. Otherwise the stepper derives the state. */
  status?: UndStepElement['status'];
  /** The step's state, managed by `und-stepper`. */
  state?: UndStepElement['state'];
  /** Layout, managed by `und-stepper`. */
  orientation?: UndStepElement['orientation'];
  index?: UndStepElement['index'];
  total?: UndStepElement['total'];
  clickable?: UndStepElement['clickable'];
  ref?: Ref<UndStepElement>;
}

/** One step in a stepper. */
export function UndStep(props: UndStepProps): ReactElement {
  return createElement('und-step', props);
}
