'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/accordion.js';
import type { UndAccordion as UndAccordionElement } from '@und-ui/core';

export interface UndAccordionProps
  extends Omit<HTMLAttributes<UndAccordionElement>, 'type' | 'variant' | 'density'> {
  /** `single` keeps at most one item open; `multiple` lets items open independently. */
  type?: UndAccordionElement['type'];
  /** `divided` separates items with hairlines; `card` draws every item as its own card, 8px apart. */
  variant?: UndAccordionElement['variant'];
  /** Header spacing of divided rows: `compact` (4px), `balanced` (8px, the default) or `spacious` (12px), as Astryx CollapsibleGroup density. */
  density?: UndAccordionElement['density'];
  ref?: Ref<UndAccordionElement>;
}

/** Stacked headers that show and hide sections of content. */
export function UndAccordion(props: UndAccordionProps): ReactElement {
  return createElement('und-accordion', props);
}
