'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/indicator.js';
import type { UndIndicator as UndIndicatorElement } from '@und-ui/core';

export interface UndIndicatorProps
  extends Omit<HTMLAttributes<UndIndicatorElement>, 'type' | 'state' | 'size' | 'disabled'> {
  /** The picture: `checkbox` (a box with a check or a bar), `radio` (a circle with a dot) or `check` (a bare check mark, drawn only when checked). */
  type?: UndIndicatorElement['type'];
  /** The state to draw. `indeterminate` is a checkbox-only state; the other types treat it as checked. */
  state?: UndIndicatorElement['state'];
  /** Size: `sm` (20px) or `md` (24px). */
  size?: UndIndicatorElement['size'];
  /** Draws the disabled look. Purely visual: the owning control keeps the real disabled semantics. */
  disabled?: UndIndicatorElement['disabled'];
  ref?: Ref<UndIndicatorElement>;
}

/** A decorative checkbox, radio or check mark for custom controls. */
export function UndIndicator(props: UndIndicatorProps): ReactElement {
  return createElement('und-indicator', props);
}
