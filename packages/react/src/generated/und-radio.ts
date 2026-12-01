'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/radio.js';
import type { UndRadio as UndRadioElement } from '@und-ui/core';

export interface UndRadioProps
  extends Omit<HTMLAttributes<UndRadioElement>, 'value' | 'label' | 'description' | 'checked' | 'disabled'> {
  /** Value submitted, and the group's `value`, when this option is checked. */
  value?: UndRadioElement['value'];
  /** Visible label text (or pass the label as children). */
  label?: UndRadioElement['label'];
  /** Help text under the option label. */
  description?: UndRadioElement['description'];
  /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
  checked?: UndRadioElement['checked'];
  /** Disables this option only. */
  disabled?: UndRadioElement['disabled'];
  ref?: Ref<UndRadioElement>;
}

/** One option of a radio group. */
export function UndRadio(props: UndRadioProps): ReactElement {
  return createElement('und-radio', props);
}
