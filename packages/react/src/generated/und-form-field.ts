'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/form-field.js';
import type { UndFormField as UndFormFieldElement } from '@und-ui/core';

export interface UndFormFieldProps
  extends Omit<HTMLAttributes<UndFormFieldElement>, 'label' | 'description' | 'error' | 'required' | 'optional' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'disabled'> {
  /** Visible label text. */
  label?: UndFormFieldElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndFormFieldElement['description'];
  /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
  error?: UndFormFieldElement['error'];
  /** Marks the control required (also sets `required` on a native control). */
  required?: UndFormFieldElement['required'];
  /** Shows an "Optional" marker after the label. */
  optional?: UndFormFieldElement['optional'];
  /** Non-blocking status: `warning` or `success` (or `error`, which marks the control invalid without a custom validity message). A non-empty `error` always wins. */
  status?: UndFormFieldElement['status'];
  /** Message shown for `status`. */
  statusMessage?: UndFormFieldElement['statusMessage'];
  /** `detached` (default: its own box with an icon) or `attached` (tucked under a bordered control such as a native input styled as a text field). */
  statusVariant?: UndFormFieldElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree. */
  labelHidden?: UndFormFieldElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader). */
  labelTooltip?: UndFormFieldElement['labelTooltip'];
  /** Shows the label as disabled (and disables a native control inside). */
  disabled?: UndFormFieldElement['disabled'];
  ref?: Ref<UndFormFieldElement>;
}

/** Label, description and error wiring for any form control. */
export function UndFormField(props: UndFormFieldProps): ReactElement {
  return createElement('und-form-field', props);
}
