// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// ControlValueAccessor directives: ngModel, formControl and formControlName on
// UND UI form controls. Import from `@und-ui/angular/richtext/forms` (needs @angular/forms).
import { Directive, ElementRef, forwardRef, inject } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import type { UndRichTextEditor as UndRichTextEditorElement } from '@und-ui/richtext';

/** Connects `<und-rich-text-editor>` to Angular forms through `value`. */
@Directive({
  selector: 'und-rich-text-editor[ngModel], und-rich-text-editor[formControl], und-rich-text-editor[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndRichTextEditorValueAccessor), multi: true },
  ],
})
export class UndRichTextEditorValueAccessor implements ControlValueAccessor {
  readonly #el: UndRichTextEditorElement = inject<ElementRef<UndRichTextEditorElement>>(ElementRef).nativeElement;
  #onChange: (value: UndRichTextEditorElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndRichTextEditorElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndRichTextEditorElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Every value accessor, for a standalone component's `imports`. */
export const UND_UI_RICHTEXT_FORMS = [UndRichTextEditorValueAccessor] as const;
