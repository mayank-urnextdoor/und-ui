'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/richtext/rich-text-editor.js';
import type { UndRichTextEditor as UndRichTextEditorElement } from '@und-ui/richtext';
import { useControlledProp, type UndEvent } from '../shared.js';

export interface UndRichTextEditorProps
  extends Omit<HTMLAttributes<UndRichTextEditorElement>, 'label' | 'description' | 'placeholder' | 'name' | 'markdownName' | 'disabled' | 'readOnly' | 'required' | 'noToolbar' | 'value' | 'onInput' | 'onChange'> {
  /** Accessible name (and visible label) of the editing area. */
  label?: UndRichTextEditorElement['label'];
  /** Help text under the label (read as the editing area's description). */
  description?: UndRichTextEditorElement['description'];
  /** Text shown while the editor is empty. */
  placeholder?: UndRichTextEditorElement['placeholder'];
  /** Form field name for the sanitized HTML. */
  name?: UndRichTextEditorElement['name'];
  /** Form field name for the Markdown version (optional). */
  markdownName?: UndRichTextEditorElement['markdownName'];
  /** Disables editing and the toolbar. A disabled ancestor fieldset also disables it. */
  disabled?: UndRichTextEditorElement['disabled'];
  /** Shows the content without allowing edits. */
  readOnly?: UndRichTextEditorElement['readOnly'];
  /** Requires some text before the form submits. */
  required?: UndRichTextEditorElement['required'];
  /** Hides the toolbar (keyboard shortcuts and Markdown shortcuts still work). */
  noToolbar?: UndRichTextEditorElement['noToolbar'];
  /** The content as sanitized HTML. Setting it sanitizes the input (never trust it), so assigning user or server HTML is safe. */
  value?: UndRichTextEditorElement['value'];
  /** The content changed. */
  onInput?: (event: UndEvent<Event, UndRichTextEditorElement>) => void;
  /** The content changed and the editor lost focus. */
  onChange?: (event: UndEvent<CustomEvent<unknown>, UndRichTextEditorElement>) => void;
  ref?: Ref<UndRichTextEditorElement>;
}

/** A small, security-first rich text editor with Markdown shortcuts. */
export function UndRichTextEditor(props: UndRichTextEditorProps): ReactElement {
  const { onInput, onChange, ref, ...rest } = props;
  // Controlled when `value` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<UndRichTextEditorElement, 'value'>('value', props.value, ref);
  return createElement('und-rich-text-editor', {
    ...rest,
    ref: controlled.ref,
    'oninput': (event: UndEvent<Event, UndRichTextEditorElement>) => {
      onInput?.(event);
      controlled.settle();
    },
    'onchange': onChange,
  });
}
