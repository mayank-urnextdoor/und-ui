'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/file-input.js';
import type { UndFileInput as UndFileInputElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndFileInputProps
  extends Omit<HTMLAttributes<UndFileInputElement>, 'accept' | 'multiple' | 'maxSize' | 'maxFiles' | 'placeholder' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'statusVariant' | 'labelHidden' | 'labelTooltip' | 'onChange' | 'onUndReject'> {
  /** Accepted file types, as on a native file input: extensions (`.pdf`), MIME types (`image/png`) or wildcards (`image/*`), comma-separated. */
  accept?: UndFileInputElement['accept'];
  /** Allows choosing and dropping several files. */
  multiple?: UndFileInputElement['multiple'];
  /** Largest accepted size of one file, in bytes. */
  maxSize?: UndFileInputElement['maxSize'];
  /** Largest number of files (with `multiple`). */
  maxFiles?: UndFileInputElement['maxFiles'];
  /** Prompt text in the drop zone, replacing the built-in "Drag a file here or click to browse". */
  placeholder?: UndFileInputElement['placeholder'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndFileInputElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndFileInputElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndFileInputElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndFileInputElement['required'];
  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  optional?: UndFileInputElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndFileInputElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndFileInputElement['name'];
  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  status?: UndFileInputElement['status'];
  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  statusMessage?: UndFileInputElement['statusMessage'];
  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  statusVariant?: UndFileInputElement['statusVariant'];
  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  labelHidden?: UndFileInputElement['labelHidden'];
  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  labelTooltip?: UndFileInputElement['labelTooltip'];
  /** The selection changed (pick, drop or remove). Read `files` for the accepted files. */
  onChange?: (event: UndEvent<Event, UndFileInputElement>) => void;
  /** Some files were left out; the detail names them and why. */
  onUndReject?: (event: UndEvent<CustomEvent<unknown>, UndFileInputElement>) => void;
  ref?: Ref<UndFileInputElement>;
}

/** A labelled file input with drop zone, file list and validation messages. */
export function UndFileInput(props: UndFileInputProps): ReactElement {
  const { onChange, onUndReject, ...rest } = props;
  return createElement('und-file-input', {
    ...rest,
    'onchange': onChange,
    'onund-reject': onUndReject,
  });
}
