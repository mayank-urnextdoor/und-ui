'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/accordion.js';
import type { UndAccordion as UndAccordionElement } from '@und-ui/core';

export interface UndAccordionProps
  extends Omit<HTMLAttributes<UndAccordionElement>, 'type'> {
  /** `single` keeps at most one item open; `multiple` lets items open independently. */
  type?: UndAccordionElement['type'];
  ref?: Ref<UndAccordionElement>;
}

/** Stacked headers that show and hide sections of content. */
export function UndAccordion(props: UndAccordionProps): ReactElement {
  return createElement('und-accordion', props);
}
