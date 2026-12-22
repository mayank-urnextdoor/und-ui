'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/complex-select.js';
import type { UndComplexSelect as UndComplexSelectElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndComplexSelectProps
  extends Omit<HTMLAttributes<UndComplexSelectElement>, 'presentation' | 'label' | 'description' | 'error' | 'placeholder' | 'triggerLabel' | 'size' | 'disabled' | 'required' | 'open' | 'placement' | 'variant' | 'labelHidden' | 'optional' | 'status' | 'statusMessage' | 'statusVariant' | 'onUndOpenChange'> {
  /** Where the content opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
  presentation?: UndComplexSelectElement['presentation'];
  /** Visible label text; also names the trigger and the popup. */
  label?: UndComplexSelectElement['label'];
  /** Help text under the label. */
  description?: UndComplexSelectElement['description'];
  /** Error message shown under the trigger. */
  error?: UndComplexSelectElement['error'];
  /** Trigger text while `trigger-label` is empty. */
  placeholder?: UndComplexSelectElement['placeholder'];
  /** What the trigger shows: the current value in words. */
  triggerLabel?: UndComplexSelectElement['triggerLabel'];
  /** Size of the trigger. */
  size?: UndComplexSelectElement['size'];
  /** Disables the trigger. */
  disabled?: UndComplexSelectElement['disabled'];
  /** Shows the "required" marker after the label. */
  required?: UndComplexSelectElement['required'];
  /** Whether the popup is open. */
  open?: UndComplexSelectElement['open'];
  /** Where the popup opens relative to the trigger. */
  placement?: UndComplexSelectElement['placement'];
  /** Look of the trigger: `default` or `ghost`. */
  variant?: UndComplexSelectElement['variant'];
  /** Hides the label visually; it stays the accessible name. */
  labelHidden?: UndComplexSelectElement['labelHidden'];
  /** Shows an "optional" marker after the label. */
  optional?: UndComplexSelectElement['optional'];
  /** Non-blocking status: `warning` or `success`. */
  status?: UndComplexSelectElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndComplexSelectElement['statusMessage'];
  /** Where the status or error message sits: `attached`, `detached` or `tooltip`. */
  statusVariant?: UndComplexSelectElement['statusVariant'];
  /** The popup opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<unknown>, UndComplexSelectElement>) => void;
  ref?: Ref<UndComplexSelectElement>;
}

/** A select-style trigger that opens custom content. */
export function UndComplexSelect(props: UndComplexSelectProps): ReactElement {
  const { onUndOpenChange, ...rest } = props;
  return createElement('und-complex-select', {
    ...rest,
    'onund-open-change': onUndOpenChange,
  });
}
