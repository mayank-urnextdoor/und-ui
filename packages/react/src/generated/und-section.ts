'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/section.js';
import type { UndSection as UndSectionElement } from '@und-ui/core';

export interface UndSectionProps
  extends Omit<HTMLAttributes<UndSectionElement>, 'label' | 'padding' | 'tone'> {
  /** Accessible name of the region. Takes precedence over the heading text. */
  label?: UndSectionElement['label'];
  /** Inner padding, a space token step (`0` to `32`). */
  padding?: UndSectionElement['padding'];
  /** Background: `default` (none) or `subtle`. */
  tone?: UndSectionElement['tone'];
  ref?: Ref<UndSectionElement>;
}

/** A page section that becomes a named region landmark when labelled. */
export function UndSection(props: UndSectionProps): ReactElement {
  return createElement('und-section', props);
}
