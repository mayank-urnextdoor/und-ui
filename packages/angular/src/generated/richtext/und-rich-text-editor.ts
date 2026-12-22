// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/richtext/rich-text-editor.js';
import type { UndRichTextEditor as UndRichTextEditorElement } from '@und-ui/richtext';

/** A small, security-first rich text editor with Markdown shortcuts.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-rich-text-editor',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndRichTextEditor {
  readonly #el: UndRichTextEditorElement = inject<ElementRef<UndRichTextEditorElement>>(ElementRef).nativeElement;

  /** Accessible name (and visible label) of the editing area. */
  @Input()
  set label(value: UndRichTextEditorElement['label']) {
    this.#el.label = value;
  }
  get label(): UndRichTextEditorElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label (read as the editing area's description). */
  @Input()
  set description(value: UndRichTextEditorElement['description']) {
    this.#el.description = value;
  }
  get description(): UndRichTextEditorElement['description'] {
    return this.#el.description;
  }

  /** Text shown while the editor is empty. */
  @Input()
  set placeholder(value: UndRichTextEditorElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndRichTextEditorElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Form field name for the sanitized HTML. */
  @Input()
  set name(value: UndRichTextEditorElement['name']) {
    this.#el.name = value;
  }
  get name(): UndRichTextEditorElement['name'] {
    return this.#el.name;
  }

  /** Form field name for the Markdown version (optional). */
  @Input()
  set markdownName(value: UndRichTextEditorElement['markdownName']) {
    this.#el.markdownName = value;
  }
  get markdownName(): UndRichTextEditorElement['markdownName'] {
    return this.#el.markdownName;
  }

  /** Disables editing and the toolbar. A disabled ancestor fieldset also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndRichTextEditorElement['disabled'] {
    return this.#el.disabled;
  }

  /** Shows the content without allowing edits. */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndRichTextEditorElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Requires some text before the form submits. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndRichTextEditorElement['required'] {
    return this.#el.required;
  }

  /** Hides the toolbar (keyboard shortcuts and Markdown shortcuts still work). */
  @Input({ transform: booleanAttribute })
  set noToolbar(value: boolean) {
    this.#el.noToolbar = value;
  }
  get noToolbar(): UndRichTextEditorElement['noToolbar'] {
    return this.#el.noToolbar;
  }

  /** The content as sanitized HTML. Setting it sanitizes the input (never trust it), so assigning user or server HTML is safe. */
  @Input()
  set value(value: UndRichTextEditorElement['value']) {
    this.#el.value = value;
  }
  get value(): UndRichTextEditorElement['value'] {
    return this.#el.value;
  }
}
