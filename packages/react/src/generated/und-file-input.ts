'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/file-input.js';
import type { UndFileInput as UndFileInputElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndFileInputProps
  extends Omit<HTMLAttributes<UndFileInputElement>, 'accept' | 'multiple' | 'maxSize' | 'maxFiles' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'onChange' | 'onUndReject'> {
  /** Accepted file types, as on a native file input: extensions (`.pdf`), MIME types (`image/png`) or wildcards (`image/*`), comma-separated. */
  accept?: UndFileInputElement['accept'];
  /** Allows choosing and dropping several files. */
  multiple?: UndFileInputElement['multiple'];
  /** Largest accepted size of one file, in bytes. */
  maxSize?: UndFileInputElement['maxSize'];
  /** Largest number of files (with `multiple`). */
  maxFiles?: UndFileInputElement['maxFiles'];
  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  label?: UndFileInputElement['label'];
  /** Help text under the label, referenced by `aria-describedby`. */
  description?: UndFileInputElement['description'];
  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  error?: UndFileInputElement['error'];
  /** Requires a value before the form submits (native constraint validation). */
  required?: UndFileInputElement['required'];
  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  optional?: UndFileInputElement['optional'];
  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  disabled?: UndFileInputElement['disabled'];
  /** Name submitted with the form data. */
  name?: UndFileInputElement['name'];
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
