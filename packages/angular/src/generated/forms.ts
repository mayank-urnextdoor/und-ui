// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// ControlValueAccessor directives: ngModel, formControl and formControlName on
// UND UI form controls. Import from `@und-ui/angular/forms` (needs @angular/forms).
import { Directive, ElementRef, forwardRef, inject } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import type { UndCheckbox as UndCheckboxElement, UndCombobox as UndComboboxElement, UndRadioGroup as UndRadioGroupElement, UndSelect as UndSelectElement, UndSlider as UndSliderElement, UndSwitch as UndSwitchElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement } from '@und-ui/core';

/** Connects `<und-checkbox>` to Angular forms through `checked`. */
@Directive({
  selector: 'und-checkbox[ngModel], und-checkbox[formControl], und-checkbox[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndCheckboxValueAccessor), multi: true },
  ],
})
export class UndCheckboxValueAccessor implements ControlValueAccessor {
  readonly #el: UndCheckboxElement = inject<ElementRef<UndCheckboxElement>>(ElementRef).nativeElement;
  #onChange: (value: UndCheckboxElement['checked']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndCheckboxElement['checked'] | null): void {
    this.#el.checked = value ?? false;
  }

  registerOnChange(fn: (value: UndCheckboxElement['checked']) => void): void {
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
    this.#onChange(this.#el.checked);
  }
}

/** Connects `<und-combobox>` to Angular forms through `value`. */
@Directive({
  selector: 'und-combobox[ngModel], und-combobox[formControl], und-combobox[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndComboboxValueAccessor), multi: true },
  ],
})
export class UndComboboxValueAccessor implements ControlValueAccessor {
  readonly #el: UndComboboxElement = inject<ElementRef<UndComboboxElement>>(ElementRef).nativeElement;
  #onChange: (value: UndComboboxElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndComboboxElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndComboboxElement['value']) => void): void {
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

/** Connects `<und-radio-group>` to Angular forms through `value`. */
@Directive({
  selector: 'und-radio-group[ngModel], und-radio-group[formControl], und-radio-group[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndRadioGroupValueAccessor), multi: true },
  ],
})
export class UndRadioGroupValueAccessor implements ControlValueAccessor {
  readonly #el: UndRadioGroupElement = inject<ElementRef<UndRadioGroupElement>>(ElementRef).nativeElement;
  #onChange: (value: UndRadioGroupElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndRadioGroupElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndRadioGroupElement['value']) => void): void {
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

/** Connects `<und-select>` to Angular forms through `value`. */
@Directive({
  selector: 'und-select[ngModel], und-select[formControl], und-select[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSelectValueAccessor), multi: true },
  ],
})
export class UndSelectValueAccessor implements ControlValueAccessor {
  readonly #el: UndSelectElement = inject<ElementRef<UndSelectElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSelectElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSelectElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndSelectElement['value']) => void): void {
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

/** Connects `<und-slider>` to Angular forms through `value`. */
@Directive({
  selector: 'und-slider[ngModel], und-slider[formControl], und-slider[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSliderValueAccessor), multi: true },
  ],
})
export class UndSliderValueAccessor implements ControlValueAccessor {
  readonly #el: UndSliderElement = inject<ElementRef<UndSliderElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSliderElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSliderElement['value'] | null): void {
    this.#el.value = value ?? 0;
  }

  registerOnChange(fn: (value: UndSliderElement['value']) => void): void {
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

/** Connects `<und-switch>` to Angular forms through `checked`. */
@Directive({
  selector: 'und-switch[ngModel], und-switch[formControl], und-switch[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSwitchValueAccessor), multi: true },
  ],
})
export class UndSwitchValueAccessor implements ControlValueAccessor {
  readonly #el: UndSwitchElement = inject<ElementRef<UndSwitchElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSwitchElement['checked']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSwitchElement['checked'] | null): void {
    this.#el.checked = value ?? false;
  }

  registerOnChange(fn: (value: UndSwitchElement['checked']) => void): void {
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
    this.#onChange(this.#el.checked);
  }
}

/** Connects `<und-text-field>` to Angular forms through `value`. */
@Directive({
  selector: 'und-text-field[ngModel], und-text-field[formControl], und-text-field[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTextFieldValueAccessor), multi: true },
  ],
})
export class UndTextFieldValueAccessor implements ControlValueAccessor {
  readonly #el: UndTextFieldElement = inject<ElementRef<UndTextFieldElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTextFieldElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTextFieldElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndTextFieldElement['value']) => void): void {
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

/** Connects `<und-textarea>` to Angular forms through `value`. */
@Directive({
  selector: 'und-textarea[ngModel], und-textarea[formControl], und-textarea[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTextareaValueAccessor), multi: true },
  ],
})
export class UndTextareaValueAccessor implements ControlValueAccessor {
  readonly #el: UndTextareaElement = inject<ElementRef<UndTextareaElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTextareaElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTextareaElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndTextareaElement['value']) => void): void {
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
export const UND_UI_FORMS = [UndCheckboxValueAccessor, UndComboboxValueAccessor, UndRadioGroupValueAccessor, UndSelectValueAccessor, UndSliderValueAccessor, UndSwitchValueAccessor, UndTextFieldValueAccessor, UndTextareaValueAccessor] as const;
